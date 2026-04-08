# Smart Crop Advisory ML Service

Machine learning service for crop recommendation, fertilizer advice, production techniques, and weather forecast.

## Features

- **Crop prediction**: Best suitable crop based on N, P, K, temperature, humidity, pH, rainfall (trained on SmartCrop-Dataset)
- **Fertilizer recommendations**: NPK-based suggestions and crop-specific schedules
- **Production techniques**: Best practices to increase yield per crop
- **Weather forecast**: 7-day forecast via Open-Meteo API (free, no key)

## Setup

1. **Install dependencies**
   ```bash
   cd ml-service
   pip install -r requirements.txt
   ```

2. **Dataset**
   Place `SmartCrop-Dataset.csv` in one of:
   - `config/SmartCrop-Dataset.csv` (project root)
   - `ml-service/SmartCrop-Dataset.csv`
   - `~/Downloads/SmartCrop-Dataset.csv`
   - Or set `CROP_DATASET_PATH` env var

3. **Train model** (first run)
   ```bash
   python train_model.py
   ```

4. **Start service**
   ```bash
   uvicorn main:app --reload --port 5000
   ```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/predict/crop` | Predict best crop + fertilizer + techniques |
| GET | `/api/weather/forecast?lat=&lon=&days=7` | Weather forecast |
| POST | `/api/advisory/full` | Full advisory (crop + weather) |
| GET | `/api/fertilizer?N=&P=&K=&crop=` | Fertilizer recommendations |
| GET | `/api/techniques?crop=` | Production techniques |

## Environment

- `ML_SERVICE_PORT` (default: 5000)
- `CROP_DATASET_PATH` - path to SmartCrop-Dataset.csv
