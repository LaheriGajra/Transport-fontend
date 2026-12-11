import { ModulePage } from "@/components/desk/ModulePage";
import { useRecords } from "@/components/providers/RecordsProvider";
import { formatInr } from "@/lib/company";
import { CircleDollarSign, HandCoins, Landmark, Wallet } from "lucide-react";
import { useMemo } from "react";

function numeric(value?: string) {
  return Number((value || "").replace(/[^\d.-]/g, "")) || 0;
}

export function SettlementDashboard() {
  const { get } = useRecords();
  const rows = get("settlements");
  const totals = useMemo(() => rows.reduce((sum, row) => ({
    received: sum.received + numeric(row.cells[4]),
    customerDue: sum.customerDue + numeric(row.cells[6]),
    payoutDue: sum.payoutDue + numeric(row.cells[11]) + numeric(row.cells[16]),
    commission: sum.commission + numeric(row.cells[18]),
    cash: sum.cash + numeric(row.cells[19]),
  }), { received: 0, customerDue: 0, payoutDue: 0, commission: 0, cash: 0 }), [rows]);

  const cards = [
    { label: "Received from parties", amount: totals.received, note: `${formatInr(totals.customerDue)} still due from customers`, Icon: HandCoins },
    { label: "Transporter + driver due", amount: totals.payoutDue, note: "Outstanding payouts across trips", Icon: Landmark },
    { label: "Estimated commission", amount: totals.commission, note: "Freight less agreed payouts and trip costs", Icon: CircleDollarSign },
    { label: "Cash after recorded payouts", amount: totals.cash, note: "Collections less paid amounts and expenses", Icon: Wallet },
  ];

  return (
    <div className="space-y-6">
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Settlement totals">
        {cards.map(({ label, amount, note, Icon }) => <article key={label} className="rounded-2xl border border-line bg-panel p-4 shadow-soft sm:p-5"><div className="flex items-start justify-between gap-3"><div><p className="text-sm font-semibold text-muted">{label}</p><p className="mt-2 font-display text-2xl font-bold tracking-tight text-navy">{formatInr(amount)}</p></div><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-dark"><Icon size={18} /></span></div><p className="mt-3 text-xs font-medium text-muted">{note}</p></article>)}
      </section>
      <div className="rounded-xl border border-accent/15 bg-accent-soft/50 px-4 py-3 text-xs leading-5 text-accent-dark"><b>How commission is estimated:</b> party freight − agreed transporter freight − agreed driver pay − trip expenses. Cash position is calculated separately from amounts actually received and paid.</div>
      <ModulePage moduleKey="settlements" />
    </div>
  );
}
