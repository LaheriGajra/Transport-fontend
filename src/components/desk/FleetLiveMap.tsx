
import { StatusPill } from "@/components/ui/StatusPill";
import { cn } from "@/lib/cn";
import type { Bilty } from "@/lib/company";
import {
  biltiesToTrucks,
  demoFleetTrucks,
  type LiveTruck,
} from "@/lib/tracking";
import { useMounted } from "@/lib/use-mounted";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Navigation, Radio, Truck } from "lucide-react";
import Link from "@/components/ui/Link";
import { useEffect, useMemo, useState } from "react";
import { isDemoWorkspace } from "@/lib/workspace";
import { Button } from "@/components/ui/Button";

function pathToSvg(points: Array<{ x: number; y: number }>) {
  return points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
}

function pointOnPath(truck: LiveTruck, progress: number) {
  const last = truck.path.length - 1;
  const scaled = progress * last;
  const idx = Math.min(last, Math.floor(scaled));
  const next = Math.min(last, idx + 1);
  const localT = scaled - idx;
  const x = truck.path[idx].x + (truck.path[next].x - truck.path[idx].x) * localT;
  const y = truck.path[idx].y + (truck.path[next].y - truck.path[idx].y) * localT;
  const angle =
    (Math.atan2(
      truck.path[next].y - truck.path[idx].y,
      truck.path[next].x - truck.path[idx].x
    ) *
      180) /
    Math.PI;
  return { x, y, angle };
}

function FleetMarker({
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
  const { x, y, angle } = pointOnPath(
    truck,
    truck.status === "Live" ? progress : 0.92
  );

  return (
    <button
      type="button"
      onClick={onSelect}
      className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${x}%`, top: `${y}%` }}
      aria-label={truck.vehicle}
    >
      {truck.status === "Live" && (
        <motion.span
          className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: truck.color }}
          animate={{ scale: [1, 1.55, 1], opacity: [0.35, 0.08, 0.35] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <motion.div
        className={cn(
          "relative grid h-10 w-10 place-items-center rounded-2xl border-2 bg-white shadow-lift",
          selected ? "border-accent" : "border-white"
        )}
        style={{ transform: `rotate(${angle}deg)` }}
        animate={
          truck.status === "Live"
            ? { y: [0, -1.5, 0] }
            : undefined
        }
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Truck size={16} style={{ color: truck.color }} />
      </motion.div>
      <div className="absolute left-1/2 top-[112%] w-max -translate-x-1/2 rounded-xl border border-white/80 bg-white/95 px-2 py-1 text-left shadow-soft backdrop-blur">
        <div className="text-[10px] font-extrabold text-navy">{truck.vehicle}</div>
        <div className="text-[9px] font-semibold text-muted">{truck.lrNumber}</div>
      </div>
    </button>
  );
}

export function FleetLiveMap({ bilties }: { bilties: Bilty[] }) {
  const mounted = useMounted();
  const reduce = useReducedMotion();
  const actualTrucks = useMemo(() => biltiesToTrucks(bilties), [bilties]);
  const usingDemo = actualTrucks.length === 0 && isDemoWorkspace();
  const trucks = useMemo(() => actualTrucks.length ? actualTrucks : usingDemo ? demoFleetTrucks() : [], [actualTrucks, usingDemo]);
  const [selectedId, setSelectedId] = useState(trucks[0]?.id || "");
  const [progress, setProgress] = useState(0.28);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!trucks.length) return;
    if (!trucks.some((t) => t.id === selectedId)) {
      setSelectedId(trucks[0].id);
    }
  }, [trucks, selectedId]);

  useEffect(() => {
    if (!mounted || reduce) return;
    const id = window.setInterval(() => {
      setProgress((p) => {
        const next = p + 0.0038;
        return next >= 0.97 ? 0.08 : next;
      });
      setTick((t) => t + 1);
    }, 110);
    return () => window.clearInterval(id);
  }, [mounted, reduce]);

  const selected = trucks.find((t) => t.id === selectedId) ?? trucks[0] ?? null;
  const liveCount = trucks.filter((t) => t.status === "Live").length;

  if (trucks.length === 0) {
    return (
      <section className="overflow-hidden rounded-[28px] border border-line bg-panel shadow-soft">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
          <div><div className="kicker">Fleet pulse</div><h2 className="mt-1 font-display text-xl font-bold text-navy sm:text-2xl">Live truck locations</h2><p className="mt-1 text-sm text-muted">Your own shipment locations appear here once a vehicle is assigned to an LR.</p></div>
          <span className="rounded-full border border-line bg-panel-soft px-3 py-1.5 text-xs font-bold text-muted">No active vehicles</span>
        </div>
        <div className="grid min-h-[270px] place-items-center bg-[radial-gradient(ellipse_at_center,#edf4ec_0%,#f8f7f1_65%,#fffefa_100%)] p-6 text-center">
          <div className="max-w-sm"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-panel text-accent-dark shadow-soft"><Truck size={21} /></span><h3 className="mt-4 font-display text-lg font-bold text-navy">Your tracking board is ready</h3><p className="mt-1 text-sm leading-6 text-muted">Create a lorry receipt and add a truck to see your own movements here.</p><Link href="/desk/bilty?new=1" className="mt-4 inline-flex"><Button variant="accent"><Truck size={15} /> Create an LR</Button></Link></div>
        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-[28px] border border-line bg-panel shadow-soft">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
        <div>
          <div className="kicker">Fleet pulse</div>
          <h2 className="mt-1 font-display text-xl font-bold text-navy sm:text-2xl">
            Live truck locations
          </h2>
          <p className="mt-1 text-sm text-muted">
            {usingDemo
              ? "Demo fleet moving across routes — create bilty to track your trucks."
              : "All bilty trucks updating live on the desk map."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel-soft px-3 py-1.5 text-xs font-bold text-navy">
            <Radio size={13} className="text-good" />
            {liveCount} live · {trucks.length} total
          </span>
          <Link
            href="/desk/tracking"
            className="rounded-full bg-accent px-4 py-2 text-sm font-bold text-white shadow-soft"
          >
            Open tracking
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.35fr_0.65fr]">
        <div className="relative min-h-[380px] overflow-hidden border-b border-line lg:border-b-0 lg:border-r">
          <div className="absolute inset-0 bg-[linear-gradient(160deg,#d5e4f3_0%,#eef3f9_42%,#d9e6f2_100%)]" />
          <div
            className="absolute inset-0 opacity-[0.32]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(18,32,51,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(18,32,51,0.08) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />
          <motion.div
            className="absolute left-[12%] top-[22%] h-36 w-48 rounded-full bg-[#b7c9a8]/40 blur-2xl"
            animate={reduce ? undefined : { opacity: [0.35, 0.55, 0.35], scale: [1, 1.08, 1] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-[18%] right-[10%] h-40 w-56 rounded-full bg-[#9eb6d4]/35 blur-2xl"
            animate={reduce ? undefined : { opacity: [0.3, 0.5, 0.3], scale: [1.05, 1, 1.05] }}
            transition={{ duration: 6, repeat: Infinity }}
          />

          {[
            { name: "Mumbai", x: 10, y: 62 },
            { name: "Pune", x: 84, y: 66 },
            { name: "Surat", x: 16, y: 30 },
            { name: "Vadodara", x: 80, y: 30 },
            { name: "Jaipur", x: 52, y: 16 },
            { name: "Delhi", x: 88, y: 14 },
            { name: "Nagpur", x: 70, y: 48 },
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
            {trucks.map((truck) => (
              <g key={truck.id}>
                <path
                  d={pathToSvg(truck.path)}
                  fill="none"
                  stroke="rgba(18,32,51,0.1)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={pathToSvg(truck.path)}
                  fill="none"
                  stroke={truck.color}
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="5 4"
                  opacity={selected?.id === truck.id ? 1 : 0.72}
                  vectorEffect="non-scaling-stroke"
                >
                  {mounted && !reduce && truck.status === "Live" && (
                    <animate
                      attributeName="stroke-dashoffset"
                      from="28"
                      to="0"
                      dur={`${1.1 + (tick % 5) * 0.01}s`}
                      repeatCount="indefinite"
                    />
                  )}
                </path>
              </g>
            ))}
          </svg>

          {trucks.map((truck) => (
            <FleetMarker
              key={truck.id}
              truck={truck}
              progress={
                truck.status === "Live"
                  ? (progress + trucks.indexOf(truck) * 0.12) % 0.97
                  : 0.92
              }
              selected={selected?.id === truck.id}
              onSelect={() => setSelectedId(truck.id)}
            />
          ))}

          {selected && (
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-line bg-panel/95 p-3.5 shadow-soft backdrop-blur">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-sm font-extrabold text-navy">
                    <Navigation size={14} style={{ color: selected.color }} />
                    {selected.vehicle}
                    <StatusPill value={selected.status} />
                  </div>
                  <div className="mt-1 text-xs font-semibold text-muted">
                    {selected.lrNumber} · {selected.route} · {selected.location}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-bold uppercase tracking-wide text-muted">
                    Speed / ETA
                  </div>
                  <div className="text-sm font-extrabold text-navy">
                    {selected.speedKmh} km/h · {selected.eta}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex max-h-[420px] flex-col p-4 sm:p-5">
          <div className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-muted">
            All trucks
          </div>
          <ul className="desk-scroll min-h-0 flex-1 space-y-2 overflow-y-auto pr-1">
            {trucks.map((truck, i) => {
              const active = selected?.id === truck.id;
              return (
                <motion.li
                  key={truck.id}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(truck.id)}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-2xl border px-3.5 py-3 text-left transition",
                      active
                        ? "border-accent/40 bg-accent-soft/50 shadow-soft"
                        : "border-line bg-panel-soft hover:bg-panel"
                    )}
                  >
                    <span
                      className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white shadow-soft"
                      style={{ color: truck.color }}
                    >
                      <Truck size={15} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="truncate text-sm font-extrabold text-navy">
                          {truck.vehicle}
                        </div>
                        <StatusPill value={truck.status} />
                      </div>
                      <div className="mt-0.5 truncate text-xs font-semibold text-muted">
                        {truck.lrNumber} · {truck.route}
                      </div>
                      <div className="mt-1 truncate text-[11px] text-muted">
                        {truck.driver} · {truck.location}
                      </div>
                      {truck.status === "Live" && (
                        <div className="mt-2 h-1 overflow-hidden rounded-full bg-line">
                          <motion.div
                            className="h-full rounded-full"
                            style={{
                              background: truck.color,
                              width: `${(((progress + i * 0.12) % 0.97) * 100).toFixed(1)}%`,
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
