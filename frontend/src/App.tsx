import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import type { Farmer } from "./types";

function App() {
  const { t, i18n } = useTranslation();
  const [farmer, setFarmer] = useState<Farmer | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("agrisense_farmer");
    if (stored) {
      try {
        setFarmer(JSON.parse(stored) as Farmer);
      } catch {
        // ignore parse error
      }
    }
  }, []);

  const handleLanguageChange = (lng: string) => {
    i18n.changeLanguage(lng).catch(() => undefined);
  };

  const handleFarmerRegistered = (f: Farmer) => {
    setFarmer(f);
    localStorage.setItem("agrisense_farmer", JSON.stringify(f));
  };

  const handleLogout = () => {
    setFarmer(null);
    localStorage.removeItem("agrisense_farmer");
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-emerald-950 text-slate-50">
        <header className="border-b border-white/5 bg-slate-950/80 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-slate-950 font-bold">
                Ag
              </span>
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-semibold tracking-tight">
                  AgriSense
                </span>
                <span className="text-[10px] font-medium text-emerald-300/90 uppercase tracking-[0.18em]">
                  Smart Crop Advisory
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              {farmer && (
                <span className="hidden text-slate-300 sm:inline">
                  {t("dashboard.headerHello")}{" "}
                  <span className="font-semibold text-emerald-300">
                    {farmer.name}
                  </span>
                </span>
              )}
              <div className="flex items-center gap-1 rounded-full border border-slate-600/70 bg-slate-900/80 px-2 py-1 text-[10px]">
                <span className="hidden text-slate-400 sm:inline">
                  {t("languageLabel")}:
                </span>
                <button
                  type="button"
                  onClick={() => handleLanguageChange("en")}
                  className={`rounded-full px-1.5 py-0.5 ${
                    i18n.language === "en"
                      ? "bg-emerald-500 text-slate-950 font-semibold"
                      : "text-slate-200 hover:text-emerald-200"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageChange("ta")}
                  className={`rounded-full px-1.5 py-0.5 ${
                    i18n.language === "ta"
                      ? "bg-emerald-500 text-slate-950 font-semibold"
                      : "text-slate-200 hover:text-emerald-200"
                  }`}
                >
                  தமிழ்
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageChange("hi")}
                  className={`rounded-full px-1.5 py-0.5 ${
                    i18n.language === "hi"
                      ? "bg-emerald-500 text-slate-950 font-semibold"
                      : "text-slate-200 hover:text-emerald-200"
                  }`}
                >
                  हिन्दी
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageChange("te")}
                  className={`rounded-full px-1.5 py-0.5 ${
                    i18n.language === "te"
                      ? "bg-emerald-500 text-slate-950 font-semibold"
                      : "text-slate-200 hover:text-emerald-200"
                  }`}
                >
                  తెలుగు
                </button>
              </div>
            </div>
          </div>
        </header>

        <main>
          <Routes>
            <Route
              path="/"
              element={
                farmer ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <AuthPage onFarmerRegistered={handleFarmerRegistered} />
                )
              }
            />
            <Route
              path="/dashboard"
              element={
                farmer ? (
                  <DashboardPage farmer={farmer} onLogout={handleLogout} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
