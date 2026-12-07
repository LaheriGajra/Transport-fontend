"use client";

import { Button } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";
import { marketingPlans } from "@/lib/content";
import { Check } from "lucide-react";
import { useState } from "react";

export default function SettingsPage() {
  const { preference, setPreference } = useTheme();
  const [plan, setPlan] = useState("growth");

  return (
    <div className="space-y-6">
      <div>
        <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
          Office
        </div>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-navy">Settings</h1>
        <p className="mt-1 text-sm text-muted">
          Company profile, theme and month plan for this demo desk.
        </p>
      </div>

      <section className="rounded-[28px] border border-line bg-panel p-6 shadow-soft">
        <h2 className="font-display text-xl font-bold text-navy">Appearance</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {(["light", "dark", "system"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPreference(p)}
              className={`rounded-full border px-4 py-2 text-sm font-bold capitalize ${
                preference === p
                  ? "border-accent bg-accent-soft text-accent-dark"
                  : "border-line bg-panel-soft text-ink"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-[28px] border border-line bg-panel p-6 shadow-soft">
        <h2 className="font-display text-xl font-bold text-navy">Active plan</h2>
        <p className="mt-1 text-sm text-muted">Demo checkout — no real payment in this UI build.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {marketingPlans.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPlan(p.id)}
              className={`rounded-[24px] border p-5 text-left transition ${
                plan === p.id
                  ? "border-accent ring-2 ring-accent/20"
                  : "border-line hover:border-navy/20"
              }`}
            >
              <div className="text-sm font-bold text-muted">{p.label}</div>
              <div className="mt-1 font-display text-3xl font-extrabold text-navy">
                ₹{p.price.toLocaleString("en-IN")}
              </div>
              <ul className="mt-3 space-y-1.5">
                {p.features.slice(0, 3).map((f) => (
                  <li key={f} className="flex gap-2 text-xs text-ink">
                    <Check size={14} className="shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </button>
          ))}
        </div>
        <div className="mt-5">
          <Button variant="accent">Activate selected plan</Button>
        </div>
      </section>
    </div>
  );
}
