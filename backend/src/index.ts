import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const PORT = process.env.PORT || 4000;
const ML_SERVICE_URL =
  process.env.ML_SERVICE_URL || "http://localhost:5000";

// Simple in-memory demo stores for SIH prototype
type FarmerPayload = {
  name: string;
  crop: string;
  location: string;
  sowingDate: string;
  language?: string;
  channel: "app" | "sms" | "ivr";
};

type Farmer = FarmerPayload & { id: string; createdAt: string };

type Query = {
  id: string;
  farmerName: string;
  crop: string;
  question: string;
  status: "open" | "answered";
  answer?: string;
  createdAt: string;
  answeredAt?: string;
};

const farmers: Farmer[] = [];
const queries: Query[] = [];

const generateId = () =>
  Math.random().toString(36).substring(2, 8) + Date.now().toString(36);

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", service: "smart-crop-advisory-backend" });
});

// Register farmer (demo)
app.post("/api/farmers", (req: Request, res: Response) => {
  const { name, crop, location, sowingDate, language, channel } =
    req.body as FarmerPayload;

  if (!name || !crop || !location || !sowingDate || !channel) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const farmer: Farmer = {
    id: generateId(),
    name,
    crop,
    location,
    sowingDate,
    language,
    channel,
    createdAt: new Date().toISOString()
  };

  farmers.push(farmer);

  return res.status(201).json(farmer);
});

// Generate demo advisory for a farmer payload (no persistence required)
app.post("/api/demo/advisory", (req: Request, res: Response) => {
  const payload = req.body as FarmerPayload;

  if (!payload.crop || !payload.location || !payload.sowingDate) {
    return res.status(400).json({ error: "Missing required advisory fields" });
  }

  const advisory = {
    summary: `Demo advisory for ${payload.crop} at ${payload.location}`,
    details: [
      "Stage-specific guidance using ICAR crop calendar.",
      "Nitrogen and irrigation schedule adjusted using IMD forecast.",
      "Pest and disease alerts aligned with latest KVK bulletin."
    ],
    channel: payload.channel
  };

  return res.json(advisory);
});

// --- ML-powered advisory endpoints (proxy to Python ML service) ---

type CropInput = {
  N: number;
  P: number;
  K: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
};

app.post("/api/predict/crop", async (req: Request, res: Response) => {
  const body = req.body as CropInput;
  if (
    typeof body.N !== "number" ||
    typeof body.P !== "number" ||
    typeof body.K !== "number" ||
    typeof body.temperature !== "number" ||
    typeof body.humidity !== "number" ||
    typeof body.ph !== "number" ||
    typeof body.rainfall !== "number"
  ) {
    return res.status(400).json({
      error:
        "Missing or invalid fields: N, P, K, temperature, humidity, ph, rainfall (all numbers)"
    });
  }
  try {
    const r = await fetch(`${ML_SERVICE_URL}/api/predict/crop`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await r.json();
    if (!r.ok) return res.status(r.status).json(data);
    return res.json(data);
  } catch (e) {
    console.error("ML service error:", e);
    return res.status(502).json({
      error: "ML service unavailable. Ensure ml-service is running on port 5000."
    });
  }
});

app.get("/api/weather/forecast", async (req: Request, res: Response) => {
  const lat = parseFloat(req.query.lat as string);
  const lon = parseFloat(req.query.lon as string);
  const place = (req.query.place as string)?.trim();
  const countryCode = (req.query.countryCode as string | undefined)?.trim();
  const days = parseInt(req.query.days as string | undefined) || 7;
  const hasCoords = !isNaN(lat) && !isNaN(lon);
  const hasPlace = place && place.length > 0;
  if (!hasCoords && !hasPlace) {
    return res.status(400).json({
      error: "Provide lat & lon, or place (city/village/pincode)"
    });
  }
  try {
    const params = new URLSearchParams({ days: String(days) });
    if (hasPlace) params.set("place", place);
    if (countryCode) params.set("country_code", countryCode);
    else params.set("lat", String(lat)), params.set("lon", String(lon));
    const r = await fetch(
      `${ML_SERVICE_URL}/api/weather/forecast?${params.toString()}`
    );
    const data = await r.json();
    if (!r.ok) return res.status(r.status).json(data);
    return res.json(data);
  } catch (e) {
    console.error("ML service error:", e);
    return res.status(502).json({
      error: "ML service unavailable. Ensure ml-service is running on port 5000."
    });
  }
});

app.post("/api/advisory/full", async (req: Request, res: Response) => {
  try {
    const r = await fetch(`${ML_SERVICE_URL}/api/advisory/full`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body)
    });
    const data = await r.json();
    if (!r.ok) return res.status(r.status).json(data);
    return res.json(data);
  } catch (e) {
    console.error("ML service error:", e);
    return res.status(502).json({
      error: "ML service unavailable. Ensure ml-service is running on port 5000."
    });
  }
});

// Farmer raises a query
app.post("/api/queries", (req: Request, res: Response) => {
  const { farmerName, crop, question } = req.body as {
    farmerName: string;
    crop: string;
    question: string;
  };

  if (!farmerName || !crop || !question) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const query: Query = {
    id: generateId(),
    farmerName,
    crop,
    question,
    status: "open",
    createdAt: new Date().toISOString()
  };

  queries.push(query);
  return res.status(201).json(query);
});

// Officer: list all queries
app.get("/api/queries", (_req: Request, res: Response) => {
  res.json(queries);
});

// Officer: answer a query
app.patch("/api/queries/:id/answer", (req: Request, res: Response) => {
  const { id } = req.params;
  const { answer } = req.body as { answer: string };

  const query = queries.find((q) => q.id === id);
  if (!query) {
    return res.status(404).json({ error: "Query not found" });
  }

  query.answer = answer;
  query.status = "answered";
  query.answeredAt = new Date().toISOString();

  return res.json(query);
});

// Officer / department summary
app.get("/api/officer/dashboard/summary", (_req: Request, res: Response) => {
  const totalFarmers = farmers.length;
  const totalQueries = queries.length;
  const openQueries = queries.filter((q) => q.status === "open").length;
  const answeredQueries = totalQueries - openQueries;

  res.json({
    totalFarmers,
    totalQueries,
    openQueries,
    answeredQueries
  });
});

app.listen(PORT, () => {
  // Simple startup log; will be visible in dev
  console.log(`Backend listening on port ${PORT}`);
});

