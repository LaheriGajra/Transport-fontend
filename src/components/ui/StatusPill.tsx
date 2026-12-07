import { cn } from "@/lib/cn";

const map: Record<string, string> = {
  open: "bg-info/10 text-info",
  "in-transit": "bg-warn/15 text-warn",
  delivered: "bg-good/15 text-good",
  pending: "bg-accent-soft text-accent-dark",
  paid: "bg-good/15 text-good",
  draft: "bg-panel-soft text-muted border border-line",
  live: "bg-good/15 text-good",
  idle: "bg-panel-soft text-muted border border-line",
  confirmed: "bg-info/10 text-info",
  sent: "bg-info/10 text-info",
  approved: "bg-good/15 text-good",
  active: "bg-good/15 text-good",
  invited: "bg-warn/15 text-warn",
  cleared: "bg-good/15 text-good",
  posted: "bg-good/15 text-good",
  unpaid: "bg-accent-soft text-accent-dark",
  loading: "bg-warn/15 text-warn",
  available: "bg-good/15 text-good",
  "on-trip": "bg-info/10 text-info",
  "gate-in": "bg-info/10 text-info",
  loaded: "bg-good/15 text-good",
  waiting: "bg-warn/15 text-warn",
};

export function StatusPill({ value }: { value: string }) {
  const key = value.toLowerCase().replaceAll(" ", "-");
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold tracking-tight",
        map[key] ?? "bg-panel-soft text-muted border border-line"
      )}
    >
      {value}
    </span>
  );
}
