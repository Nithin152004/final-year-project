export type Farmer = {
  id: string;
  name: string;
  crop: string;
  location: string;
  sowingDate: string;
  language?: string;
  channel: "app" | "sms" | "ivr";
  createdAt: string;
};

export type AdvisoryResponse = {
  summary: string;
  details: string[];
  channel: string;
};

export type CropPredictionResponse = {
  best_crop: string;
  alternatives: { crop: string; confidence: number }[];
  fertilizer_recommendations: {
    soil_analysis: { N: number; P: number; K: number };
    deficiencies: { nutrient: string; deficiency: string; suggested: string[] }[];
    crop_schedule: string;
  };
  production_techniques: string[];
};

export type WeatherForecast = {
  location: { lat: number; lon: number; place?: string };
  forecast: {
    date: string;
    temp_max_c: number;
    temp_min_c: number;
    precipitation_mm: number;
    weather_code: number;
  }[];
};

export type FarmerQuery = {
  id: string;
  farmerName: string;
  crop: string;
  question: string;
  status: "open" | "answered";
  answer?: string;
  createdAt: string;
  answeredAt?: string;
};


