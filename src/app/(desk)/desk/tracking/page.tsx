"use client";

import { ModulePage } from "@/components/desk/ModulePage";
import { useRecords } from "@/components/providers/RecordsProvider";
import { StatusPill } from "@/components/ui/StatusPill";
import { motion } from "framer-motion";
import { MapPin, Navigation, Radio } from "lucide-react";

export default function TrackingPage() {
  const { get } = useRecords();
  const vehicles = get("tracking");

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="relative min-h-[360px] overflow-hidden rounded-[28px] border border-line bg-panel shadow-soft">
          <div
            className="absolute inset-0 opacity-90"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 30%, rgba(47,111,237,0.18), transparent 40%), radial-gradient(circle at 70% 60%, rgba(215,38,61,0.12), transparent 35%), linear-gradient(135deg, #dfe8f4, #f4f7fb 45%, #e7eef8)",
            }}
          />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(rgba(27,42,65,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(27,42,65,0.08) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />
          {vehicles.map((v, i) => (
            <motion.div
              key={v.id}
              className="absolute"
              style={{
                left: `${18 + i * 28}%`,
                top: `${28 + (i % 2) * 26}%`,
              }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.2 + i, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="rounded-2xl border border-white/70 bg-white/90 px-3 py-2 shadow-lift backdrop-blur">
                <div className="flex items-center gap-2 text-sm font-bold text-navy">
                  <span className="relative grid h-7 w-7 place-items-center rounded-full bg-accent text-white">
                    <Navigation size={13} />
                    <span className="absolute inset-0 animate-ping rounded-full bg-accent/40" />
                  </span>
                  {v.cells[0]}
                </div>
                <div className="mt-1 text-xs text-muted">{v.cells[4]}</div>
              </div>
            </motion.div>
          ))}
          <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-line bg-panel/95 px-3 py-1.5 text-xs font-bold text-navy shadow-soft">
            <Radio size={13} className="text-good" /> Live SIM tracking
          </div>
          <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-line bg-panel/95 p-4 backdrop-blur">
            <div className="flex items-center gap-2 text-sm font-bold text-navy">
              <MapPin size={15} className="text-accent" />
              Demo map — pin positions illustrate live trucks
            </div>
          </div>
        </section>

        <section className="rounded-[28px] border border-line bg-panel p-5 shadow-soft">
          <h2 className="font-display text-xl font-bold text-navy">Active vehicles</h2>
          <p className="text-sm text-muted">Driver consent + last known location</p>
          <ul className="mt-4 space-y-3">
            {vehicles.map((v) => (
              <li
                key={v.id}
                className="rounded-2xl border border-line bg-panel-soft px-4 py-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-navy">{v.cells[0]}</div>
                    <div className="text-xs text-muted">
                      {v.cells[1]} · {v.cells[2]}
                    </div>
                  </div>
                  <StatusPill value={v.cells[5]} />
                </div>
                <div className="mt-2 text-sm font-medium text-ink">{v.cells[4]}</div>
                <div className="text-xs text-muted">Updated {v.cells[3]}</div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <ModulePage moduleKey="tracking" />
    </div>
  );
}
