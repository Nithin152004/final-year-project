import { FormEvent, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { BACKEND_BASE_URL } from "../config";
import type {
  AdvisoryResponse,
  Farmer,
  FarmerQuery,
  CropPredictionResponse,
  WeatherForecast,
} from "../types";

type Props = {
  farmer: Farmer;
  onLogout: () => void;
};

type Tab = "advisory" | "smart" | "queries" | "profile";

function DashboardPage({ farmer, onLogout }: Props) {
  const { t, i18n } = useTranslation();
  const [tab, setTab] = useState<Tab>("advisory");
  const [advisory, setAdvisory] = useState<AdvisoryResponse | null>(null);
  const [isLoadingAdvisory, setIsLoadingAdvisory] = useState(false);

  const [question, setQuestion] = useState("");
  const [queries, setQueries] = useState<FarmerQuery[]>([]);
  const [isSending, setIsSending] = useState(false);

  // Smart advisory (ML)
  const [soilInput, setSoilInput] = useState({
    N: 70,
    P: 45,
    K: 40,
    temperature: 25,
    humidity: 80,
    ph: 6.5,
    rainfall: 200,
  });
  const [cropResult, setCropResult] = useState<CropPredictionResponse | null>(null);
  const [weatherResult, setWeatherResult] = useState<WeatherForecast | null>(null);
  const [isLoadingSmart, setIsLoadingSmart] = useState(false);
  const [smartError, setSmartError] = useState<string | null>(null);
  const [weatherPlace, setWeatherPlace] = useState("");

  const loadAdvisory = async () => {
    setIsLoadingAdvisory(true);
    try {
      const res = await fetch(`${BACKEND_BASE_URL}/api/demo/advisory`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: farmer.name,
          crop: farmer.crop,
          location: farmer.location,
          sowingDate: farmer.sowingDate,
          channel: farmer.channel,
          language: i18n.language
        })
      });
      if (!res.ok) return;
      const data: AdvisoryResponse = await res.json();
      setAdvisory(data);
    } catch {
      // ignore for demo
    } finally {
      setIsLoadingAdvisory(false);
    }
  };

  const loadQueries = async () => {
    try {
      const res = await fetch(`${BACKEND_BASE_URL}/api/queries`);
      if (!res.ok) return;
      const all: FarmerQuery[] = await res.json();
      setQueries(all.filter((q) => q.farmerName === farmer.name).reverse());
    } catch {
      // ignore for demo
    }
  };

  const loadSmartAdvisory = async () => {
    setIsLoadingSmart(true);
    setSmartError(null);
    setCropResult(null);
    setWeatherResult(null);
    try {
      const res = await fetch(`${BACKEND_BASE_URL}/api/predict/crop`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(soilInput),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Crop prediction failed");
      }
      const data: CropPredictionResponse = await res.json();
      setCropResult(data);

      if (weatherPlace.trim()) {
        const place = weatherPlace.trim();
        const isIndianPin = /^\d{6}$/.test(place);
        const countryCode = isIndianPin ? "IN" : undefined;
        const weatherUrl = new URL(`${BACKEND_BASE_URL}/api/weather/forecast`);
        weatherUrl.searchParams.set("place", place);
        weatherUrl.searchParams.set("days", "7");
        if (countryCode) weatherUrl.searchParams.set("countryCode", countryCode);
        const wRes = await fetch(
          weatherUrl.toString()
        );
        if (wRes.ok) {
          const wData: WeatherForecast = await wRes.json();
          setWeatherResult(wData);
        } else {
          const errData = await wRes.json().catch(() => ({}));
          const weatherErr = errData.detail
            ? `Weather: ${errData.detail}`
            : "Weather unavailable for that place.";
          setSmartError((prev) => (prev ? `${prev} ${weatherErr}` : weatherErr));
        }
      }
    } catch (e) {
      setSmartError(e instanceof Error ? e.message : "Request failed");
    } finally {
      setIsLoadingSmart(false);
    }
  };

  useEffect(() => {
    void loadAdvisory();
    void loadQueries();
  }, []);

  const handleAsk = async (e: FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setIsSending(true);
    try {
      const res = await fetch(`${BACKEND_BASE_URL}/api/queries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          farmerName: farmer.name,
          crop: farmer.crop,
          question: question.trim()
        })
      });
      if (!res.ok) return;
      const created: FarmerQuery = await res.json();
      setQueries((prev) => [created, ...prev]);
      setQuestion("");
    } catch {
      // ignore
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 pb-10 pt-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs text-slate-400">{t("dashboard.welcome")}</p>
          <h1 className="text-xl font-semibold text-slate-50">
            {farmer.name}
          </h1>
          <p className="mt-1 text-xs text-slate-300">
            {farmer.crop} · {farmer.location}
          </p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="self-start rounded-full border border-slate-600 bg-slate-900 px-3 py-1 text-[11px] text-slate-200 hover:border-rose-400 hover:text-rose-200"
        >
          {t("dashboard.logout")}
        </button>
      </div>

      <div className="mt-4 flex gap-2 text-[11px]">
        {(["advisory", "smart", "queries", "profile"] as Tab[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-full px-3 py-1 ${
              tab === key
                ? "bg-emerald-500 text-slate-950 font-semibold"
                : "border border-slate-600 bg-slate-900 text-slate-200 hover:border-emerald-400/80 hover:text-emerald-200"
            }`}
          >
            {t(`dashboard.tab.${key}`)}
          </button>
        ))}
      </div>

      {tab === "advisory" && (
        <section className="mt-4 grid gap-4 md:grid-cols-[1.3fr,0.9fr]">
          <div className="rounded-2xl border border-emerald-500/30 bg-slate-950/80 p-4 text-xs text-slate-200/90">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-50">
                {t("dashboard.advisoryTitle")}
              </h2>
              <button
                type="button"
                onClick={() => void loadAdvisory()}
                disabled={isLoadingAdvisory}
                className="rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-semibold text-slate-950 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoadingAdvisory
                  ? t("dashboard.refreshing")
                  : t("dashboard.refresh")}
              </button>
            </div>
            {!advisory ? (
              <p className="mt-3 text-[11px] text-slate-400">
                {t("dashboard.noAdvisory")}
              </p>
            ) : (
              <div className="mt-3 space-y-3">
                <p className="text-[11px] font-semibold text-emerald-300">
                  {advisory.summary}
                </p>
                <ul className="list-disc space-y-1 pl-4">
                  {advisory.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <p className="mt-1 text-[11px] text-slate-400">
                  {t("dashboard.channel")}{" "}
                  <span className="font-semibold text-emerald-300">
                    {advisory.channel.toUpperCase()}
                  </span>
                </p>
              </div>
            )}
          </div>
          <div className="space-y-3 text-xs text-slate-200/90">
            <div className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4">
              <h3 className="text-sm font-semibold text-slate-50">
                {t("dashboard.summaryTitle")}
              </h3>
              <ul className="mt-3 space-y-1 text-[11px]">
                <li>
                  {t("dashboard.summaryCrop")}{" "}
                  <span className="font-semibold text-emerald-300">
                    {farmer.crop}
                  </span>
                </li>
                <li>
                  {t("dashboard.summaryLocation")}{" "}
                  <span className="font-semibold text-emerald-300">
                    {farmer.location}
                  </span>
                </li>
                <li>
                  {t("dashboard.summarySowing")}{" "}
                  <span className="font-semibold text-emerald-300">
                    {farmer.sowingDate}
                  </span>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4">
              <h3 className="text-sm font-semibold text-slate-50">
                Today at a glance
              </h3>
              <p className="mt-2 text-[11px] text-slate-400">
                Simple, high-level snapshot based on your location and crop
                (demo data here).
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
                <div className="rounded-lg border border-slate-700 bg-slate-900/70 p-2">
                  <p className="text-[10px] text-slate-400">Weather</p>
                  <p className="font-semibold text-emerald-300">
                    30°C · Partly cloudy
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    Light rain chance in evening.
                  </p>
                </div>
                <div className="rounded-lg border border-slate-700 bg-slate-900/70 p-2">
                  <p className="text-[10px] text-slate-400">Risk level</p>
                  <p className="font-semibold text-amber-300">Low–medium</p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    Watch for leaf pests after rain.
                  </p>
                </div>
                <div className="rounded-lg border border-slate-700 bg-slate-900/70 p-2">
                  <p className="text-[10px] text-slate-400">Tasks</p>
                  <p className="font-semibold text-emerald-300">3 for today</p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    Irrigation · urea split · scouting.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {tab === "smart" && (
        <section className="mt-4 space-y-4">
          <div className="rounded-2xl border border-emerald-500/30 bg-slate-950/80 p-4 text-xs text-slate-200/90">
            <h2 className="text-sm font-semibold text-slate-50">
              Smart Crop Advisory (ML)
            </h2>
            <p className="mt-1 text-[11px] text-slate-400">
              Enter soil nutrients (N, P, K), weather conditions, and your city
              or village for weather forecast.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { key: "N", label: "Nitrogen (N)", min: 0, max: 140 },
                { key: "P", label: "Phosphorus (P)", min: 0, max: 145 },
                { key: "K", label: "Potassium (K)", min: 0, max: 205 },
                { key: "temperature", label: "Temperature (°C)", min: 10, max: 45 },
                { key: "humidity", label: "Humidity (%)", min: 20, max: 100 },
                { key: "ph", label: "Soil pH", min: 3.5, max: 9.5 },
                { key: "rainfall", label: "Rainfall (mm)", min: 20, max: 300 },
              ].map(({ key, label, min, max }) => (
                <div key={key}>
                  <label className="block text-[10px] text-slate-400">
                    {label}
                  </label>
                  <input
                    type="number"
                    step={key === "ph" ? 0.1 : 1}
                    min={min}
                    max={max}
                    value={soilInput[key as keyof typeof soilInput]}
                    onChange={(e) =>
                      setSoilInput((prev) => ({
                        ...prev,
                        [key]: parseFloat(e.target.value) || 0,
                      }))
                    }
                    className="mt-0.5 w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-50 outline-none focus:border-emerald-400"
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-end gap-3">
              <div>
                <label className="block text-[10px] text-slate-400">
                  City / village / pincode (for weather forecast)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Coimbatore / Ooty / 641001"
                  value={weatherPlace}
                  onChange={(e) => setWeatherPlace(e.target.value)}
                  className="mt-0.5 w-56 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-[11px] text-slate-50 placeholder-slate-500 outline-none focus:border-emerald-400"
                />
              </div>
              <div className="self-end">
                <button
                  type="button"
                  onClick={() => void loadSmartAdvisory()}
                  disabled={isLoadingSmart}
                  className="rounded-full bg-emerald-500 px-4 py-2 text-[11px] font-semibold text-slate-950 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoadingSmart ? "Analyzing..." : "Get recommendations"}
                </button>
              </div>
            </div>
            {smartError && (
              <p className="mt-3 text-[11px] text-rose-400">{smartError}</p>
            )}
          </div>

          {cropResult && (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4">
                <h3 className="text-sm font-semibold text-emerald-300">
                  Best suitable crop
                </h3>
                <p className="mt-1 text-lg font-bold capitalize text-slate-50">
                  {cropResult.best_crop}
                </p>
                {cropResult.alternatives.length > 0 && (
                  <p className="mt-2 text-[11px] text-slate-400">
                    Alternatives:{" "}
                    {cropResult.alternatives
                      .map((a) => `${a.crop} (${(a.confidence * 100).toFixed(0)}%)`)
                      .join(", ")}
                  </p>
                )}
              </div>
              <div className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4">
                <h3 className="text-sm font-semibold text-slate-50">
                  Fertilizers & manures
                </h3>
                <ul className="mt-2 space-y-1 text-[11px]">
                  {cropResult.fertilizer_recommendations.deficiencies.map((d) => (
                    <li key={d.nutrient}>
                      <span className="text-slate-400">{d.nutrient}:</span>{" "}
                      {d.suggested.join(", ")}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-[11px] text-emerald-300/90">
                  {cropResult.fertilizer_recommendations.crop_schedule}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4 md:col-span-2">
                <h3 className="text-sm font-semibold text-slate-50">
                  Best techniques to increase production
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px] text-slate-300">
                  {cropResult.production_techniques.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {weatherResult && (
            <div className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4">
              <h3 className="text-sm font-semibold text-slate-50">
                Weather forecast
                {weatherResult.location.place && (
                  <span className="font-normal text-emerald-300">
                    {" "}
                    for {weatherResult.location.place}
                  </span>
                )}{" "}
                (next 7 days)
              </h3>
              <div className="mt-3 grid gap-2 sm:grid-cols-2 md:grid-cols-4">
                {weatherResult.forecast.slice(0, 7).map((d) => (
                  <div
                    key={d.date}
                    className="rounded-lg border border-slate-700 bg-slate-900/70 p-2"
                  >
                    <p className="text-[10px] text-slate-400">{d.date}</p>
                    <p className="font-semibold text-emerald-300">
                      {d.temp_max_c?.toFixed(0)}° / {d.temp_min_c?.toFixed(0)}°
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Rain: {d.precipitation_mm?.toFixed(1)} mm
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {tab === "queries" && (
        <section className="mt-4 grid gap-4 md:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4 text-xs text-slate-200/90">
            <h2 className="text-sm font-semibold text-slate-50">
              {t("dashboard.queriesTitle")}
            </h2>
            <form onSubmit={handleAsk} className="mt-3 space-y-2">
              <textarea
                rows={3}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-50 outline-none focus:border-emerald-400"
                placeholder={t("dashboard.askPlaceholder")}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
              <button
                type="submit"
                disabled={isSending}
                className="rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-semibold text-slate-950 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending
                  ? t("dashboard.sending")
                  : t("dashboard.sendQuestion")}
              </button>
            </form>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4 text-xs text-slate-200/90">
            <h3 className="text-sm font-semibold text-slate-50">
              {t("dashboard.myQueries")}
            </h3>
            <div className="mt-2 max-h-64 space-y-2 overflow-y-auto">
              {queries.length === 0 ? (
                <p className="text-[11px] text-slate-500">
                  {t("dashboard.noQueries")}
                </p>
              ) : (
                queries.map((q) => (
                  <div
                    key={q.id}
                    className="rounded-lg border border-slate-700 bg-slate-900/70 p-2"
                  >
                    <p className="text-[11px] text-slate-100">{q.question}</p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {q.status === "answered"
                        ? t("dashboard.statusAnswered")
                        : t("dashboard.statusOpen")}
                    </p>
                    {q.answer && (
                      <p className="mt-1 text-[11px] text-emerald-300">
                        {q.answer}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      )}

      {tab === "profile" && (
        <section className="mt-4 grid gap-4 md:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4 text-xs text-slate-200/90">
            <h2 className="text-sm font-semibold text-slate-50">
              {t("dashboard.profileTitle")}
            </h2>
            <ul className="mt-3 space-y-1">
              <li>
                <span className="text-slate-400">
                  {t("dashboard.profileName")}
                </span>{" "}
                <span className="font-semibold text-emerald-300">
                  {farmer.name}
                </span>
              </li>
              <li>
                <span className="text-slate-400">
                  {t("dashboard.profileCrop")}
                </span>{" "}
                <span className="font-semibold text-emerald-300">
                  {farmer.crop}
                </span>
              </li>
              <li>
                <span className="text-slate-400">
                  {t("dashboard.profileLocation")}
                </span>{" "}
                <span className="font-semibold text-emerald-300">
                  {farmer.location}
                </span>
              </li>
              <li>
                <span className="text-slate-400">
                  {t("dashboard.profileSowing")}
                </span>{" "}
                <span className="font-semibold text-emerald-300">
                  {farmer.sowingDate}
                </span>
              </li>
            </ul>
            <p className="mt-3 text-[11px] text-slate-500">
              {t("dashboard.profileNote")}
            </p>
          </div>
          <div className="space-y-3 text-xs text-slate-200/90">
            <div className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4">
              <h3 className="text-sm font-semibold text-slate-50">
                Contact & language
              </h3>
              <p className="mt-2 text-[11px] text-slate-400">
                This section will later store your phone number and preferred
                language for SMS / IVR. For now it shows what the system knows
                about you.
              </p>
              <ul className="mt-2 space-y-1 text-[11px]">
                <li>
                  Interface language:{" "}
                  <span className="font-semibold text-emerald-300">
                    {i18n.language.toUpperCase()}
                  </span>
                </li>
                <li>
                  Advisory channel:{" "}
                  <span className="font-semibold text-emerald-300">
                    {farmer.channel.toUpperCase()}
                  </span>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4">
              <h3 className="text-sm font-semibold text-slate-50">
                My season notes
              </h3>
              <p className="mt-2 text-[11px] text-slate-400">
                You can use this space to note important events (for example
                heavy rain, pest attack, fertiliser application). In the full
                version, these notes will help improve future advisories.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px] text-slate-300">
                <li>Keep fertiliser bills and soil test reports safely.</li>
                <li>Note dates of major irrigation or pesticide sprays.</li>
                <li>Record any crop problems so officers can support better.</li>
              </ul>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default DashboardPage;


