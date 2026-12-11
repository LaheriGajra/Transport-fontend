
import { Button } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";
import { marketingPlans } from "@/lib/content";
import { Check } from "lucide-react";
import { useState } from "react";
import { readBilties } from "@/lib/company";
import { DemoCheckout } from "@/components/payment/DemoCheckout";
import { workspaceStorageKey } from "@/lib/workspace";

function nextLrSequence() {
  const saved = Number(localStorage.getItem(workspaceStorageKey("transweb-lr-next")));
  if (Number.isInteger(saved) && saved > 0) return String(saved);
  const latest = readBilties().reduce((max, lr) => Math.max(max, Number(lr.lrNumber.match(/\d+/)?.[0]) || 0), 24080);
  return String(latest + 1);
}

export default function SettingsPage() {
  const { preference, setPreference } = useTheme();
  const [plan, setPlan] = useState("starter");
  const [activePlan, setActivePlan] = useState(() => {
    const saved = localStorage.getItem(workspaceStorageKey("transportos-plan"));
    try { return saved ? (JSON.parse(saved) as { planId?: string }).planId || "" : ""; } catch { return ""; }
  });
  const [checkoutPlan, setCheckoutPlan] = useState<(typeof marketingPlans)[number] | null>(null);
  const [planNotice, setPlanNotice] = useState("");
  const [lrSequence, setLrSequence] = useState(nextLrSequence);
  const [invoiceSequence, setInvoiceSequence] = useState(() => localStorage.getItem(workspaceStorageKey("transweb-invoice-next")) || "902");
  const [sequenceNotice, setSequenceNotice] = useState("");

  const saveSequences = () => {
    if (!/^\d{1,12}$/.test(lrSequence) || !/^\d{1,12}$/.test(invoiceSequence) || Number(lrSequence) < 1 || Number(invoiceSequence) < 1) {
      setSequenceNotice("Enter a whole number greater than zero for each sequence.");
      return;
    }
    localStorage.setItem(workspaceStorageKey("transweb-lr-next"), String(Number(lrSequence)));
    localStorage.setItem(workspaceStorageKey("transweb-invoice-next"), String(Number(invoiceSequence)));
    setSequenceNotice("Document sequences saved for this browser workspace.");
  };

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
        <h2 className="font-display text-xl font-bold text-navy">Document numbers</h2>
        <p className="mt-1 text-sm text-muted">Choose the next number used when a new LR or invoice is created.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-ink">Next LR number</span>
            <div className="flex h-11 overflow-hidden rounded-xl border border-line bg-panel-soft focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/10">
              <span className="grid place-items-center border-r border-line px-3 text-xs font-bold text-muted">LR-</span>
              <input type="number" min="1" value={lrSequence} onChange={(event) => setLrSequence(event.target.value)} className="min-w-0 flex-1 bg-transparent px-3 text-sm font-semibold text-ink outline-none" />
            </div>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-ink">Next invoice number</span>
            <div className="flex h-11 overflow-hidden rounded-xl border border-line bg-panel-soft focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/10">
              <span className="grid place-items-center border-r border-line px-3 text-xs font-bold text-muted">INV-</span>
              <input type="number" min="1" value={invoiceSequence} onChange={(event) => setInvoiceSequence(event.target.value)} className="min-w-0 flex-1 bg-transparent px-3 text-sm font-semibold text-ink outline-none" />
            </div>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button variant="accent" onClick={saveSequences}>Save numbering</Button>
          {sequenceNotice && <span role="status" className="text-xs font-semibold text-good">{sequenceNotice}</span>}
        </div>
      </section>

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
          <p className="mt-1 text-sm text-muted">Activate a plan through the demo checkout. It records a simulated payment and never charges money.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {marketingPlans.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => { setPlan(p.id); setPlanNotice(""); }}
              className={`rounded-[24px] border p-5 text-left transition ${
                plan === p.id
                  ? "border-accent ring-2 ring-accent/20"
                  : "border-line hover:border-navy/20"
              }`}
            >
              <div className="flex items-center justify-between gap-2"><span className="text-sm font-bold text-muted">{p.label}</span>{activePlan === p.id && <span className="rounded-full bg-good/10 px-2 py-1 text-[10px] font-bold text-good">Current plan</span>}</div>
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
          <Button variant="accent" disabled={!plan || plan === activePlan} onClick={() => { setCheckoutPlan(marketingPlans.find((item) => item.id === plan) || null); setPlanNotice(""); }}>
            {plan === activePlan ? "Current plan active" : "Continue to demo checkout"}
          </Button>
          {planNotice && <span role="status" className="ml-3 text-sm font-semibold text-good">{planNotice}</span>}
        </div>
      </section>
      {checkoutPlan && <DemoCheckout plan={checkoutPlan} onClose={() => setCheckoutPlan(null)} onSuccess={() => { setActivePlan(checkoutPlan.id); setPlan(checkoutPlan.id); setPlanNotice("Demo plan activated. No real payment was taken."); }} />}
    </div>
  );
}
