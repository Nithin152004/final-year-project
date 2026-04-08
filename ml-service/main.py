"""
Smart Crop Advisory ML Service.
Endpoints: crop prediction, fertilizer recommendations, production techniques, weather forecast.
"""
import os
from typing import Optional

import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from crop_model import predict, predict_top_k
from knowledge_base import get_fertilizer_recommendations, get_production_techniques

app = FastAPI(title="Smart Crop Advisory ML Service", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class CropInput(BaseModel):
    N: float
    P: float
    K: float
    temperature: float
    humidity: float
    ph: float
    rainfall: float


class CropPredictionResponse(BaseModel):
    best_crop: str
    alternatives: list[dict]
    fertilizer_recommendations: dict
    production_techniques: list[str]


class AdvisoryRequest(BaseModel):
    N: Optional[float] = None
    P: Optional[float] = None
    K: Optional[float] = None
    temperature: Optional[float] = None
    humidity: Optional[float] = None
    ph: Optional[float] = None
    rainfall: Optional[float] = None
    crop: Optional[str] = None
    location: Optional[str] = None
    lat: Optional[float] = None
    lon: Optional[float] = None


@app.get("/health")
def health():
    return {"status": "ok", "service": "smart-crop-ml"}


@app.post("/api/predict/crop", response_model=CropPredictionResponse)
def predict_crop(input_data: CropInput):
    """Predict best crop and return fertilizer + technique recommendations."""
    best = predict(
        input_data.N, input_data.P, input_data.K,
        input_data.temperature, input_data.humidity, input_data.ph, input_data.rainfall
    )
    alternatives = predict_top_k(
        input_data.N, input_data.P, input_data.K,
        input_data.temperature, input_data.humidity, input_data.ph, input_data.rainfall,
        k=3
    )
    fertilizer = get_fertilizer_recommendations(
        input_data.N, input_data.P, input_data.K, best
    )
    techniques = get_production_techniques(best)
    return CropPredictionResponse(
        best_crop=best,
        alternatives=alternatives,
        fertilizer_recommendations=fertilizer,
        production_techniques=techniques,
    )


async def _geocode_place(
    place: str, country_code: Optional[str] = None
) -> tuple[float, float, str]:
    """Resolve city/village/pincode to lat, lon using Open-Meteo Geocoding API (free, no key)."""
    url = "https://geocoding-api.open-meteo.com/v1/search"
    params = {"name": place.strip(), "count": 1, "language": "en"}
    if country_code:
        params["country_code"] = country_code.upper()
    async with httpx.AsyncClient(timeout=10.0) as client:
        r = await client.get(url, params=params)
        r.raise_for_status()
        data = r.json()
    results = data.get("results")
    if not results:
        raise HTTPException(status_code=404, detail=f"Place not found: {place}")
    r0 = results[0]
    return r0["latitude"], r0["longitude"], r0.get("name", place)


@app.get("/api/weather/forecast")
async def get_weather_forecast(
    lat: Optional[float] = None,
    lon: Optional[float] = None,
    place: Optional[str] = None,
    country_code: Optional[str] = None,
    days: int = 7,
):
    """
    Get weather forecast using Open-Meteo.
    Provide either (lat, lon) or place (city/village/pincode). Optionally pass country_code (e.g. IN).
    """
    resolved_place = place
    if place and place.strip():
        lat, lon, resolved_place = await _geocode_place(place, country_code=country_code)
    elif lat is None or lon is None:
        raise HTTPException(
            status_code=400,
            detail="Provide either (lat, lon) or place (city/village/pincode)",
        )

    url = "https://api.open-meteo.com/v1/forecast"
    params = {
        "latitude": lat,
        "longitude": lon,
        "daily": "temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode",
        "timezone": "auto",
        "forecast_days": min(days, 16),
    }
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            r = await client.get(url, params=params)
            r.raise_for_status()
            data = r.json()
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Weather API error: {str(e)}")

    daily = data.get("daily", {})
    forecasts = []
    for i in range(len(daily.get("time", []))):
        forecasts.append({
            "date": daily["time"][i],
            "temp_max_c": daily["temperature_2m_max"][i],
            "temp_min_c": daily["temperature_2m_min"][i],
            "precipitation_mm": daily["precipitation_sum"][i],
            "weather_code": daily["weathercode"][i],
        })
    return {
        "location": {"lat": lat, "lon": lon, "place": resolved_place},
        "forecast": forecasts,
    }


@app.post("/api/advisory/full")
async def get_full_advisory(req: AdvisoryRequest):
    """
    Full advisory: crop prediction (if soil data provided), fertilizer, techniques, weather (if lat/lon).
    """
    result = {"crop": None, "fertilizer": None, "techniques": None, "weather": None}

    # Crop prediction if soil/weather params provided
    if all([
        req.N is not None, req.P is not None, req.K is not None,
        req.temperature is not None, req.humidity is not None,
        req.ph is not None, req.rainfall is not None
    ]):
        best = predict(req.N, req.P, req.K, req.temperature, req.humidity, req.ph, req.rainfall)
        result["crop"] = {
            "best": best,
            "alternatives": predict_top_k(req.N, req.P, req.K, req.temperature, req.humidity, req.ph, req.rainfall, k=3),
        }
        result["fertilizer"] = get_fertilizer_recommendations(req.N, req.P, req.K, best)
        result["techniques"] = get_production_techniques(best)
    elif req.crop:
        result["fertilizer"] = get_fertilizer_recommendations(
            req.N or 50, req.P or 50, req.K or 50, req.crop
        )
        result["techniques"] = get_production_techniques(req.crop)
        result["crop"] = {"best": req.crop, "alternatives": []}

    # Weather if lat/lon provided
    if req.lat is not None and req.lon is not None:
        try:
            w = await get_weather_forecast(req.lat, req.lon, days=7)
            result["weather"] = w
        except HTTPException:
            result["weather"] = {"error": "Weather unavailable"}

    return result


@app.get("/api/fertilizer")
def get_fertilizer(N: float, P: float, K: float, crop: str):
    """Get fertilizer recommendations for given soil and crop."""
    return get_fertilizer_recommendations(N, P, K, crop)


@app.get("/api/techniques")
def get_techniques(crop: str):
    """Get production techniques for a crop."""
    return {"crop": crop, "techniques": get_production_techniques(crop)}


if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("ML_SERVICE_PORT", 5000))
    uvicorn.run(app, host="0.0.0.0", port=port)
