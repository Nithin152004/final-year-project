# Smart Crop Advisory – ML Setup

## Overview

The ML service answers:

1. **Best suitable crop** – Based on soil (N, P, K, pH) and weather (temperature, humidity, rainfall)
2. **Weather forecast** – Next 7 days via Open-Meteo API
3. **Fertilizers & manures** – Recommendations from soil analysis and crop needs
4. **Production techniques** – Best practices to increase yield

## Prerequisites

- Python 3.9+
- Node.js (for backend/frontend)

## Quick Start

### 1. Dataset

Ensure `SmartCrop-Dataset.csv` is in one of:

- `config/SmartCrop-Dataset.csv`
- `ml-service/SmartCrop-Dataset.csv`
- `%USERPROFILE%\Downloads\SmartCrop-Dataset.csv`

Or set `CROP_DATASET_PATH` to its path.

### 2. ML Service (Python)

```bash
cd ml-service
pip install -r requirements.txt
python train_model.py    # Train model (first time only)
uvicorn main:app --reload --port 5000
```

### 3. Backend (Node)

```bash
cd backend
npm install
npm run dev
```

### 4. Frontend

```bash
cd frontend
npm install
npm run dev
```

## Using the Smart Advisory

1. Log in as a farmer.
2. Open the **Smart (ML)** tab.
3. Enter soil and weather values:
   - N, P, K (soil nutrients)
   - Temperature, humidity, pH, rainfall
4. Optionally add latitude/longitude for weather forecast.
5. Click **Get recommendations**.

You will see:

- Best suitable crop and alternatives
- Fertilizer and manure suggestions
- Crop-specific production techniques
- 7-day weather forecast (if coordinates provided)

## API Reference

| Endpoint | Method | Body/Params |
|----------|--------|-------------|
| `/api/predict/crop` | POST | `{ N, P, K, temperature, humidity, ph, rainfall }` |
| `/api/weather/forecast` | GET | `?lat=&lon=&days=7` |
| `/api/advisory/full` | POST | `{ N?, P?, K?, temperature?, humidity?, ph?, rainfall?, crop?, lat?, lon? }` |
