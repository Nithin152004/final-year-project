import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { BACKEND_BASE_URL } from "../config";
import type { Farmer } from "../types";

type Props = {
  onFarmerRegistered: (farmer: Farmer) => void;
};

const initialState = {
  name: "",
  crop: "",
  location: "",
  sowingDate: "",
  channel: "app" as Farmer["channel"]
};

function AuthPage({ onFarmerRegistered }: Props) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      const res = await fetch(`${BACKEND_BASE_URL}/api/farmers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, language: i18n.language })
      });
      if (!res.ok) {
        throw new Error("Failed to register");
      }
      const farmer: Farmer = await res.json();
      onFarmerRegistered(farmer);
      navigate("/dashboard");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-6">
      <div className="w-full max-w-md rounded-2xl border border-emerald-500/30 bg-slate-950/80 p-5 shadow-[0_0_80px_-40px_rgba(16,185,129,0.9)]">
        <h1 className="text-center text-xl font-semibold text-slate-50">
          {t("auth.title")}
        </h1>
        <p className="mt-1 text-center text-xs text-slate-400">
          {t("auth.subtitle")}
        </p>
        <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-xs">
          <label className="space-y-1">
            <span className="text-[11px] text-slate-300">{t("auth.name")}</span>
            <input
              required
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-50 outline-none focus:border-emerald-400"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label className="space-y-1">
            <span className="text-[11px] text-slate-300">{t("auth.crop")}</span>
            <input
              required
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-50 outline-none focus:border-emerald-400"
              value={form.crop}
              onChange={(e) => setForm({ ...form, crop: e.target.value })}
            />
          </label>
          <label className="space-y-1">
            <span className="text-[11px] text-slate-300">
              {t("auth.location")}
            </span>
            <input
              required
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-50 outline-none focus:border-emerald-400"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </label>
          <label className="space-y-1">
            <span className="text-[11px] text-slate-300">
              {t("auth.sowingDate")}
            </span>
            <input
              required
              type="date"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-50 outline-none focus:border-emerald-400"
              value={form.sowingDate}
              onChange={(e) =>
                setForm({ ...form, sowingDate: e.target.value })
              }
            />
          </label>
          <div className="space-y-1">
            <span className="text-[11px] text-slate-300">
              {t("auth.channel")}
            </span>
            <div className="flex flex-wrap gap-2">
              {(["app", "sms", "ivr"] as Farmer["channel"][]).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setForm({ ...form, channel: ch })}
                  className={`rounded-full px-3 py-1 text-[11px] ${
                    form.channel === ch
                      ? "bg-emerald-500 text-slate-950 font-semibold"
                      : "border border-slate-600 bg-slate-900 text-slate-200 hover:border-emerald-400/80 hover:text-emerald-200"
                  }`}
                >
                  {ch === "app"
                    ? t("auth.channelApp")
                    : ch === "sms"
                    ? t("auth.channelSms")
                    : t("auth.channelIvr")}
                </button>
              ))}
            </div>
          </div>
          {error && (
            <p className="text-[11px] text-rose-400">
              {t("auth.error")} {error}
            </p>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-full rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? t("auth.buttonLoading") : t("auth.button")}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AuthPage;


