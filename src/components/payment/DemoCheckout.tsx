import { useAuth } from "@/components/providers/AuthProvider";
import { Button } from "@/components/ui/Button";
import { marketingPlans } from "@/lib/content";
import { workspaceStorageKey } from "@/lib/workspace";
import { Check, CreditCard, Landmark, ShieldCheck, Smartphone, X } from "lucide-react";
import { useState } from "react";

type Plan = (typeof marketingPlans)[number];
type Method = "upi" | "card" | "bank";
const methods: { id: Method; label: string; detail: string; Icon: typeof Smartphone }[] = [
  { id: "upi", label: "UPI", detail: "Simulated UPI approval", Icon: Smartphone },
  { id: "card", label: "Card", detail: "Test card flow", Icon: CreditCard },
  { id: "bank", label: "Net banking", detail: "Test bank flow", Icon: Landmark },
];

export function DemoCheckout({ plan, onClose, onSuccess }: { plan: Plan; onClose: () => void; onSuccess?: () => void }) {
  const { user } = useAuth();
  const [email, setEmail] = useState(user?.email || "");
  const [method, setMethod] = useState<Method>("upi");
  const [status, setStatus] = useState<"ready" | "processing" | "success">("ready");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");

  const pay = () => {
    const payerEmail = (user?.email || email).trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payerEmail)) {
      setError("Enter a valid email to attach the demo receipt to your account.");
      return;
    }
    setError("");
    setStatus("processing");
    window.setTimeout(() => {
      const transactionId = `DEMO-${Date.now().toString().slice(-8)}`;
      const record = {
        transactionId, email: payerEmail, planId: plan.id, planLabel: plan.label,
        amount: plan.price, method, status: "Demo payment approved", paidAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + plan.days * 86400000).toISOString(),
      };
      const historyKey = workspaceStorageKey("transportos-payment-history", payerEmail);
      let history: typeof record[] = [];
      try { history = JSON.parse(localStorage.getItem(historyKey) || "[]") as typeof record[]; } catch { history = []; }
      localStorage.setItem(historyKey, JSON.stringify([record, ...history]));
      localStorage.setItem(workspaceStorageKey("transportos-plan", payerEmail), JSON.stringify(record));
      setReference(transactionId);
      setStatus("success");
      onSuccess?.();
    }, 650);
  };

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-[#183b32]/35 p-4 backdrop-blur-[2px]" onMouseDown={(event) => { if (event.target === event.currentTarget && status !== "processing") onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="demo-checkout-title" className="w-full max-w-[760px] overflow-hidden rounded-[26px] border border-line bg-panel shadow-lift">
        <header className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-7">
          <div><div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.16em] text-accent"><ShieldCheck size={14} /> Demo checkout</div><h2 id="demo-checkout-title" className="mt-2 font-display text-2xl font-bold tracking-tight text-navy">Review your plan</h2><p className="mt-1 text-sm text-muted">This is a payment simulation. No real payment is taken.</p></div>
          <button type="button" aria-label="Close checkout" disabled={status === "processing"} onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted hover:bg-panel-soft disabled:opacity-50"><X size={16} /></button>
        </header>
        {status === "success" ? (
          <div className="px-6 py-10 text-center sm:px-12"><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent-soft text-accent-dark"><Check size={27} /></div><p className="mt-5 text-xs font-extrabold uppercase tracking-[.15em] text-accent">Demo payment approved</p><h3 className="mt-2 font-display text-2xl font-bold text-navy">{plan.label} plan is active</h3><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">A simulated receipt was saved for {user?.email || email}. No gateway was contacted and no money was charged.</p><div className="mx-auto mt-5 max-w-sm rounded-xl border border-line bg-panel-soft px-4 py-3 text-left text-sm"><div className="flex justify-between"><span className="text-muted">Reference</span><b className="text-ink">{reference}</b></div><div className="mt-2 flex justify-between"><span className="text-muted">Plan amount</span><b className="text-ink">₹{plan.price.toLocaleString("en-IN")}</b></div></div><Button variant="accent" className="mt-6 min-w-36" onClick={onClose}>Done</Button></div>
        ) : (
          <div className="grid md:grid-cols-[1.1fr_.9fr]">
            <div className="space-y-5 px-6 py-6 sm:px-7">
              <label className="block"><span className="mb-1.5 block text-xs font-bold text-ink">Receipt email</span><input type="email" autoComplete="email" value={user?.email || email} onChange={(event) => setEmail(event.target.value)} disabled={Boolean(user)} placeholder="you@company.com" className="h-11 w-full rounded-xl border border-line bg-panel-soft px-3.5 text-sm text-ink outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 disabled:opacity-75" /></label>
              <div><p className="mb-2 text-xs font-bold text-ink">Choose a demo payment method</p><div className="space-y-2">{methods.map(({ id, label, detail, Icon }) => <button key={id} type="button" onClick={() => setMethod(id)} className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition ${method === id ? "border-accent bg-accent-soft/60 ring-2 ring-accent/10" : "border-line bg-panel hover:bg-panel-soft"}`}><span className="grid h-9 w-9 place-items-center rounded-lg bg-panel-soft text-accent-dark"><Icon size={17} /></span><span className="flex-1"><b className="block text-sm text-ink">{label}</b><small className="text-xs text-muted">{detail}</small></span><span className={`grid h-4 w-4 place-items-center rounded-full border ${method === id ? "border-accent bg-accent text-white" : "border-line"}`}>{method === id && <Check size={11} />}</span></button>)}</div></div>
              {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">{error}</p>}
              <Button variant="accent" className="w-full" disabled={status === "processing"} onClick={pay}>{status === "processing" ? "Simulating approval…" : `Simulate payment · ₹${plan.price.toLocaleString("en-IN")}`}</Button>
              <p className="text-center text-[11px] leading-5 text-muted">Demo only: do not enter card numbers, UPI PINs, or banking credentials.</p>
            </div>
            <aside className="border-t border-line bg-panel-soft/70 px-6 py-6 md:border-l md:border-t-0 sm:px-7"><p className="text-xs font-bold uppercase tracking-[.14em] text-muted">Order summary</p><div className="mt-5 flex items-start justify-between gap-4"><div><b className="text-lg text-navy">{plan.label} plan</b><p className="mt-1 text-xs leading-5 text-muted">{plan.note}</p></div><span className="rounded-full bg-accent-soft px-2.5 py-1 text-[10px] font-bold text-accent-dark">{plan.days} days</span></div><div className="mt-5 space-y-2 border-t border-line pt-4 text-sm"><div className="flex justify-between text-muted"><span>Plan</span><span>₹{plan.price.toLocaleString("en-IN")}</span></div><div className="flex justify-between text-muted"><span>Demo gateway fee</span><span>₹0</span></div><div className="flex justify-between border-t border-line pt-3 font-extrabold text-navy"><span>Total</span><span>₹{plan.price.toLocaleString("en-IN")}</span></div></div><div className="mt-5 rounded-xl border border-accent/15 bg-panel px-3.5 py-3 text-xs leading-5 text-muted"><b className="text-accent-dark">Test mode</b><br />This only records a simulated approval in this browser. No real payment gateway is connected.</div></aside>
          </div>
        )}
      </section>
    </div>
  );
}
