import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { FleetLiveMap } from "@/components/desk/FleetLiveMap";
import { formatInr, readBilties, type Bilty } from "@/lib/company";
import Link from "@/components/ui/Link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  FilePlus2,
  IndianRupee,
  MapPin,
  PackageCheck,
  Truck,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

function Metric({
  label,
  value,
  note,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  note: string;
  icon: typeof Truck;
  tone: "blue" | "teal" | "amber" | "slate";
}) {
  const tones = {
    blue: "bg-blue-50 text-blue-700 ring-blue-100",
    teal: "bg-teal-50 text-teal-700 ring-teal-100",
    amber: "bg-amber-50 text-amber-700 ring-amber-100",
    slate: "bg-slate-100 text-slate-700 ring-slate-200",
  };

  return (
    <article className="desk-metric rounded-2xl border border-line bg-panel p-4 shadow-soft sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-muted">{label}</p>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight text-navy">{value}</p>
        </div>
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ring-1 ${tones[tone]}`}>
          <Icon size={19} strokeWidth={2} />
        </span>
      </div>
      <p className="mt-3 text-xs font-medium text-muted">{note}</p>
    </article>
  );
}

function TripRow({ item }: { item: Bilty }) {
  const delivered = /deliver/i.test(item.status);
  const inTransit = /transit|live/i.test(item.status);
  const progress = delivered ? 100 : inTransit ? 62 : 12;

  return (
    <Link
      href={`/desk/tracking?bilty=${item.id}`}
      className="group block rounded-xl border border-line bg-panel p-4 transition hover:border-accent/35 hover:bg-panel-soft/70"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-dark">
            <Truck size={18} />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-navy">{item.truck || "Vehicle pending"}</span>
              <StatusPill value={item.status} />
            </div>
            <p className="mt-1 text-xs font-semibold text-muted">{item.lrNumber} <span className="px-1 text-line">/</span> {item.tripRef || "Trip not assigned"}</p>
          </div>
        </div>
        <ArrowUpRight size={16} className="text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
      </div>

      <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-ink">{item.origin || "Origin pending"}</p>
          <p className="mt-0.5 text-[11px] font-medium text-muted">Origin</p>
        </div>
        <div className="flex w-24 flex-col items-center gap-1.5">
          <span className="text-[10px] font-semibold text-muted">{progress}%</span>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full bg-accent" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <div className="min-w-0 text-right">
          <p className="truncate text-sm font-bold text-ink">{item.destination || "Destination pending"}</p>
          <p className="mt-0.5 text-[11px] font-medium text-muted">Destination</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5"><MapPin size={13} /> {item.driver || "Driver not assigned"}</span>
        <span className="font-semibold text-ink">{formatInr(item.freight)}</span>
      </div>
    </Link>
  );
}

export default function DeskDashboard() {
  const [bilties, setBilties] = useState<Bilty[]>(() => readBilties());

  useEffect(() => {
    const refresh = () => setBilties(readBilties());
    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  const activeTrips = useMemo(
    () => bilties.filter((item) => !/deliver|cancel/i.test(item.status)).slice(0, 4),
    [bilties],
  );
  const inTransit = bilties.filter((item) => /transit|live/i.test(item.status)).length;
  const delivered = bilties.filter((item) => /deliver/i.test(item.status)).length;
  const awaitingDispatch = bilties.filter((item) => /open|loading|pending/i.test(item.status)).length;
  const freightTotal = bilties.reduce((sum, item) => sum + (Number(item.freight) || 0), 0);

  return (
    <div className="mx-auto max-w-[1500px] space-y-6 pb-8">
      <section className="desk-welcome flex flex-col justify-between gap-5 rounded-2xl border border-line bg-panel p-5 shadow-soft sm:flex-row sm:items-center sm:p-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent-dark">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-teal-600" /></span>
            Operations overview
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">Your fleet, at a glance</h1>
          <p className="mt-1 text-sm text-muted">A simple view of what is moving and what needs your attention.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/desk/tracking">
            <Button variant="outline" size="md"><MapPin size={16} /> View fleet</Button>
          </Link>
          <Link href="/desk/bilty?new=1">
            <Button variant="accent" size="md"><FilePlus2 size={16} /> Create lorry receipt</Button>
          </Link>
        </div>
      </section>

      <section aria-label="Fleet and freight summary" className="desk-metrics grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Metric label="Active consignments" value={String(bilties.length)} note="Lorry receipts on your desk" icon={PackageCheck} tone="blue" />
        <Metric label="In transit" value={String(inTransit)} note="Vehicles currently on the road" icon={Truck} tone="teal" />
        <Metric label="Awaiting dispatch" value={String(awaitingDispatch)} note="Ready for the next movement" icon={Clock3} tone="amber" />
        <Metric label="Freight booked" value={formatInr(freightTotal)} note={`${delivered} delivered consignments`} icon={IndianRupee} tone="slate" />
      </section>

      <FleetLiveMap bilties={bilties} />

      <section className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(290px,0.7fr)]">
        <div className="rounded-2xl border border-line bg-panel p-5 shadow-soft sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.13em] text-muted">Dispatch board</div>
              <h2 className="mt-1 font-display text-xl font-bold text-navy">Trips in motion</h2>
            </div>
            <Link href="/desk/bilty" className="inline-flex items-center gap-1 text-sm font-bold text-accent-dark hover:underline">
              All consignments <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-4 grid gap-3 lg:grid-cols-2">
            {activeTrips.map((item) => <TripRow key={item.id} item={item} />)}
            {activeTrips.length === 0 && (
              <div className="rounded-xl border border-dashed border-line bg-panel-soft p-8 text-center lg:col-span-2">
                <Truck className="mx-auto text-muted" size={24} />
                <p className="mt-3 text-sm font-semibold text-ink">No active trips right now.</p>
                <p className="mt-1 text-xs text-muted">Create an LR to add a consignment to your dispatch board.</p>
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-line bg-panel p-5 shadow-soft sm:p-6">
            <div className="text-xs font-bold uppercase tracking-[0.13em] text-muted">Shortcuts</div>
            <h2 className="mt-1 font-display text-xl font-bold text-navy">Move work forward</h2>
            <div className="mt-4 divide-y divide-line">
              <Link href="/desk/bilty?new=1" className="flex items-center gap-3 py-3 first:pt-0">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-50 text-blue-700"><FilePlus2 size={17} /></span>
                <span className="min-w-0 flex-1"><span className="block text-sm font-bold text-ink">Book a consignment</span><span className="block text-xs text-muted">Create and print a new LR</span></span>
                <ArrowRight size={15} className="text-muted" />
              </Link>
              <Link href="/desk/tracking" className="flex items-center gap-3 py-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-50 text-teal-700"><MapPin size={17} /></span>
                <span className="min-w-0 flex-1"><span className="block text-sm font-bold text-ink">Check vehicle location</span><span className="block text-xs text-muted">Open the live fleet map</span></span>
                <ArrowRight size={15} className="text-muted" />
              </Link>
              <Link href="/desk/billing" className="flex items-center gap-3 py-3 last:pb-0">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-50 text-amber-700"><IndianRupee size={17} /></span>
                <span className="min-w-0 flex-1"><span className="block text-sm font-bold text-ink">Create a freight bill</span><span className="block text-xs text-muted">Bill unbilled consignments</span></span>
                <ArrowRight size={15} className="text-muted" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-600 to-blue-800 p-5 text-white shadow-soft sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-100">Today&apos;s focus</p>
                <h3 className="mt-2 text-lg font-bold">Keep every load moving.</h3>
              </div>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15"><Truck size={21} /></span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-blue-100">Stay ahead of dispatches, keep customers informed and close the delivery loop.</p>
            <Link href="/desk/tracking" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-blue-100">
              View all movements <ArrowRight size={15} />
            </Link>
          </div>
        </aside>
      </section>
    </div>
  );
}
