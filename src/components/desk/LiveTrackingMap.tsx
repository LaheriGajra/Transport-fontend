
import { StatusPill } from "@/components/ui/StatusPill";
import { cn } from "@/lib/cn";
import type { Bilty } from "@/lib/company";
import { biltiesToTrucks, type LiveTruck } from "@/lib/tracking";
import { useMounted } from "@/lib/use-mounted";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Crosshair,
  MapPin,
  Navigation,
  Radio,
  Route as RouteIcon,
  Truck,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

function pathToSvg(points: Array<{ x: number; y: number }>) {
  return points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
}

function TruckMarker({
  truck,
  progress,
  selected,
  onSelect,
}: {
  truck: LiveTruck;
  progress: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const idx = Math.min(
    truck.path.length - 1,
    Math.floor(progress * (truck.path.length - 1))
  );
  const next = Math.min(truck.path.length - 1, idx + 1);
  const localT = progress * (truck.path.length - 1) - idx;
  const x = truck.path[idx].x + (truck.path[next].x - truck.path[idx].x) * localT;
  const y = truck.path[idx].y + (truck.path[next].y - truck.path[idx].y) * localT;
  const angle =
    (Math.atan2(
      truck.path[next].y - truck.path[idx].y,
      truck.path[next].x - truck.path[idx].x
    ) *
      180) /
    Math.PI;

  return (
    <button
      type="button"
      onClick={onSelect}
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${x}%`, top: `${y}%` }}
      aria-label={truck.vehicle}
    >
      <span
        className={cn(
          "absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35",
          selected && "animate-pulse-ring"
        )}
        style={{ background: truck.color }}
      />
      <div
        className={cn(
          "relative grid h-11 w-11 place-items-center rounded-2xl border-2 bg-white shadow-lift",
          selected ? "border-accent" : "border-white"
        )}
        style={{ transform: `rotate(${angle}deg)` }}
      >
        <motion.span
          animate={truck.status === "Live" ? { scale: [1, 1.08, 1] } : undefined}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="grid place-items-center"
        >
          <Truck size={18} style={{ color: truck.color }} />
        </motion.span>
      </div>
      <div className="absolute left-1/2 top-[115%] w-max -translate-x-1/2 rounded-xl border border-white/80 bg-white/95 px-2.5 py-1 text-left shadow-soft backdrop-blur">
        <div className="text-[11px] font-extrabold text-navy">{truck.vehicle}</div>
        <div className="text-[10px] font-semibold text-muted">{truck.lrNumber}</div>
      </div>
    </button>
  );
}

export function LiveTrackingMap({
  bilties,
  initialBiltyId,
}: {
  bilties: Bilty[];
  initialBiltyId?: string;
}) {
  const mounted = useMounted();
  const reduce = useReducedMotion();
  const trucks = useMemo(() => biltiesToTrucks(bilties), [bilties]);

  const [showAll, setShowAll] = useState(!initialBiltyId);
  const [selectedBiltyId, setSelectedBiltyId] = useState<string>(initialBiltyId || "");
  const [progress, setProgress] = useState(0.35);
  const [clock, setClock] = useState("just now");

  useEffect(() => {
    if (initialBiltyId && trucks.some((t) => t.biltyId === initialBiltyId)) {
      setSelectedBiltyId(initialBiltyId);
      setShowAll(false);
    }
  }, [initialBiltyId, trucks]);

  useEffect(() => {
    if (!trucks.length) {
      setSelectedBiltyId("");
      return;
    }
    if (!showAll && (!selectedBiltyId || !trucks.some((t) => t.biltyId === selectedBiltyId))) {
      setSelectedBiltyId(trucks[0].biltyId);
    }
  }, [trucks, selectedBiltyId, showAll]);

  const visibleTrucks = useMemo(() => {
    if (showAll) return trucks;
    if (!selectedBiltyId) return trucks;
    return trucks.filter((t) => t.biltyId === selectedBiltyId);
  }, [trucks, selectedBiltyId, showAll]);

  const selected =
    trucks.find((t) => t.biltyId === selectedBiltyId) ??
    (showAll ? trucks[0] ?? null : visibleTrucks[0] ?? null);

  useEffect(() => {
    if (!mounted || reduce) return;
    const id = window.setInterval(() => {
      setProgress((p) => {
        const next = p + 0.004;
        return next >= 0.98 ? 0.08 : next;
      });
      setClock("just now");
    }, 120);
    return () => window.clearInterval(id);
  }, [mounted, reduce]);

  return (
    <div className="space-y-4">
      <section className="overflow-hidden rounded-[28px] border border-line bg-panel p-4 shadow-soft sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted">
            {showAll
              ? "All LR trucks live on the map."
              : "Select an LR truck, or open all trucks."}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-panel-soft px-3 py-1.5 text-xs font-bold text-muted">
              {visibleTrucks.length} truck{visibleTrucks.length === 1 ? "" : "s"} on map
            </span>
            {showAll ? (
              <button
                type="button"
                onClick={() => {
                  setShowAll(false);
                  if (!selectedBiltyId && trucks[0]) setSelectedBiltyId(trucks[0].biltyId);
                }}
                className="rounded-full border border-line bg-panel-soft px-4 py-2 text-sm font-bold text-navy hover:border-accent/30"
              >
                Pick bilty
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-white shadow-soft"
              >
                <Truck size={15} />
                All trucks
              </button>
            )}
          </div>
        </div>

        {!showAll && (
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {trucks.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-line px-4 py-6 text-sm text-muted">
                No bilty with truck / route yet. Create an LR first.
              </div>
            ) : (
              trucks.map((truck) => {
                const active = selectedBiltyId === truck.biltyId;
                return (
                  <button
                    key={truck.biltyId}
                    type="button"
                    onClick={() => setSelectedBiltyId(truck.biltyId)}
                    className={cn(
                      "min-w-[220px] shrink-0 rounded-2xl border px-4 py-3 text-left transition",
                      active
                        ? "border-accent bg-accent-soft/60 shadow-soft"
                        : "border-line bg-panel-soft hover:bg-panel"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-sm font-extrabold text-navy">{truck.lrNumber}</div>
                      <StatusPill value={truck.status} />
                    </div>
                    <div className="mt-1 text-xs font-semibold text-muted">{truck.route}</div>
                    <div className="mt-2 flex items-center gap-2 text-xs font-bold text-ink">
                      <Truck size={13} style={{ color: truck.color }} />
                      {truck.vehicle}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        )}

        {!showAll && selected && (
          <p className="mt-3 text-xs font-semibold text-muted">
            Tracking bilty <span className="text-navy">{selected.lrNumber}</span> · truck{" "}
            <span className="text-navy">{selected.vehicle}</span>
          </p>
        )}
      </section>

      <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <section className="relative min-h-[460px] overflow-hidden rounded-[28px] border border-line bg-panel shadow-soft">
          <div className="absolute inset-0 bg-[linear-gradient(160deg,#d9e6f4_0%,#eef3f9_45%,#dce7f3_100%)]" />
          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(18,32,51,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(18,32,51,0.08) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="absolute left-[8%] top-[18%] h-40 w-56 rounded-full bg-[#b7c9a8]/35 blur-2xl" />
          <div className="absolute bottom-[20%] right-[12%] h-48 w-64 rounded-full bg-[#9eb6d4]/30 blur-2xl" />

          {[
            { name: "Mumbai", x: 10, y: 62 },
            { name: "Pune", x: 84, y: 66 },
            { name: "Surat", x: 16, y: 30 },
            { name: "Vadodara", x: 80, y: 30 },
            { name: "Jaipur", x: 52, y: 16 },
            { name: "Delhi", x: 88, y: 14 },
          ].map((c) => (
            <div
              key={c.name}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-[11px] font-extrabold text-[#3b4f68]/80"
              style={{ left: `${c.x}%`, top: `${c.y}%` }}
            >
              <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-2 py-0.5 shadow-soft backdrop-blur">
                <MapPin size={10} className="text-accent" />
                {c.name}
              </span>
            </div>
          ))}

          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {visibleTrucks.map((truck) => (
              <g key={truck.id}>
                <path
                  d={pathToSvg(truck.path)}
                  fill="none"
                  stroke="rgba(18,32,51,0.12)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={pathToSvg(truck.path)}
                  fill="none"
                  stroke={truck.color}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="4 4"
                  opacity={0.95}
                  vectorEffect="non-scaling-stroke"
                >
                  {mounted && !reduce && truck.status === "Live" && (
                    <animate
                      attributeName="stroke-dashoffset"
                      from="24"
                      to="0"
                      dur="1.2s"
                      repeatCount="indefinite"
                    />
                  )}
                </path>
              </g>
            ))}
          </svg>

          {visibleTrucks.map((truck) => (
            <TruckMarker
              key={truck.id}
              truck={truck}
              progress={truck.status === "Live" ? progress : 0.92}
              selected={selected?.biltyId === truck.biltyId}
              onSelect={() => setSelectedBiltyId(truck.biltyId)}
            />
          ))}

          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/95 px-3 py-1.5 text-xs font-bold text-navy shadow-soft">
              <Radio size={13} className="text-good" />{" "}
              {showAll
                ? `All trucks · ${visibleTrucks.length} live`
                : selected
                  ? `Tracking ${selected.lrNumber}`
                  : "Select a bilty"}
            </span>
            {selected && (
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/95 px-3 py-1.5 text-xs font-bold text-muted shadow-soft">
                <Crosshair size={13} /> Updated {clock}
              </span>
            )}
          </div>

          <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-line bg-panel/95 p-4 shadow-soft backdrop-blur">
            {selected ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-sm font-extrabold text-navy">
                    <Navigation size={15} style={{ color: selected.color }} />
                    {selected.vehicle}
                    <StatusPill value={selected.status} />
                  </div>
                  <div className="mt-1 text-xs font-semibold text-muted">
                    {selected.lrNumber} · {selected.route} · {selected.location}
                  </div>
                  <div className="mt-1 text-xs text-muted">
                    {selected.consignor} → {selected.consignee}
                  </div>
                </div>
                <div className="flex gap-4 text-right">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wide text-muted">
                      Speed
                    </div>
                    <div className="text-sm font-extrabold text-navy">
                      {selected.speedKmh} km/h
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wide text-muted">
                      ETA
                    </div>
                    <div className="text-sm font-extrabold text-navy">{selected.eta}</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-sm font-semibold text-muted">
                {showAll
                  ? "No trucks on map yet."
                  : "Choose a bilty above to show its truck live on the map."}
              </div>
            )}
          </div>
        </section>

        <section className="rounded-[28px] border border-line bg-panel p-5 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-navy">
                {showAll ? "Fleet on map" : "Selected bilty"}
              </h2>
              <p className="text-sm text-muted">
                {showAll
                  ? "All LR trucks are visible live"
                  : "Only this LR truck is on the map"}
              </p>
            </div>
            <RouteIcon size={18} className="text-accent" />
          </div>

          {showAll && (
            <ul className="mt-4 max-h-[220px] space-y-2 overflow-y-auto desk-scroll">
              {trucks.map((truck) => (
                <li key={truck.biltyId}>
                  <button
                    type="button"
                    onClick={() => setSelectedBiltyId(truck.biltyId)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition",
                      selected?.biltyId === truck.biltyId
                        ? "border-accent/40 bg-accent-soft/50"
                        : "border-line bg-panel-soft hover:bg-panel"
                    )}
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-extrabold text-navy">
                        {truck.vehicle}
                      </div>
                      <div className="truncate text-xs text-muted">
                        {truck.lrNumber} · {truck.route}
                      </div>
                    </div>
                    <StatusPill value={truck.status} />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.biltyId}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="mt-4 space-y-3"
              >
                <div className="rounded-2xl border border-line bg-panel-soft px-4 py-3">
                  <div className="text-xs font-bold uppercase tracking-wide text-muted">
                    LR number
                  </div>
                  <div className="mt-1 text-lg font-extrabold text-navy">{selected.lrNumber}</div>
                </div>
                <div className="rounded-2xl border border-line bg-panel-soft px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="grid h-10 w-10 place-items-center rounded-xl bg-white shadow-soft"
                      style={{ color: selected.color }}
                    >
                      <Truck size={18} />
                    </span>
                    <div>
                      <div className="font-extrabold text-navy">{selected.vehicle}</div>
                      <div className="text-xs text-muted">
                        {selected.driver} · {selected.trip}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 text-sm font-semibold text-ink">{selected.route}</div>
                  <div className="mt-1 text-xs text-muted">{selected.location}</div>
                  {selected.status === "Live" && (
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: selected.color,
                          width: `${progress * 100}%`,
                        }}
                      />
                    </div>
                  )}
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#0f1a2b] p-4 text-white">
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">
                    Parties
                  </div>
                  <div className="mt-2 text-sm">
                    <div>
                      <span className="text-white/50">Consignor · </span>
                      {selected.consignor}
                    </div>
                    <div className="mt-1">
                      <span className="text-white/50">Consignee · </span>
                      {selected.consignee}
                    </div>
                  </div>
                </div>
                {showAll && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowAll(false);
                      setSelectedBiltyId(selected.biltyId);
                    }}
                    className="w-full rounded-full bg-accent px-4 py-2.5 text-sm font-bold text-white"
                  >
                    Focus only this bilty truck
                  </button>
                )}
              </motion.div>
            ) : (
              <div className="mt-6 rounded-2xl border border-dashed border-line px-4 py-10 text-center text-sm text-muted">
                No bilty selected
              </div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
