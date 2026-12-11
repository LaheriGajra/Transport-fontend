
import { Button } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { marketingPlans } from "@/lib/content";
import { Check } from "lucide-react";
import { useState } from "react";
import { DemoCheckout } from "@/components/payment/DemoCheckout";

export default function PlansPage() {
  const [checkoutPlan, setCheckoutPlan] = useState<(typeof marketingPlans)[number] | null>(null);
  return (
    <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Plans</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-navy">
          Transparent desk pricing
        </h1>
        <p className="mt-4 text-muted">
          Choose a month window. New bilty carries a ₹1 platform fee at create time.
        </p>
      </Reveal>
      <Stagger className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {marketingPlans.map((plan) => (
          <StaggerItem key={plan.id}>
            <article
              className={`flex h-full flex-col rounded-[28px] border bg-panel p-6 shadow-soft ${
                plan.popular ? "border-accent ring-2 ring-accent/20" : "border-line"
              }`}
            >
              <div className="text-sm font-bold text-muted">{plan.label}</div>
              <div className="mt-2 font-display text-4xl font-extrabold text-navy">
                ₹{plan.price.toLocaleString("en-IN")}
              </div>
              <p className="mt-1 text-sm text-muted">{plan.note}</p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-ink">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button type="button" variant={plan.popular ? "accent" : "outline"} className="mt-6 w-full" onClick={() => setCheckoutPlan(plan)}>
                Try {plan.label} plan
              </Button>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
      {checkoutPlan && <DemoCheckout plan={checkoutPlan} onClose={() => setCheckoutPlan(null)} />}
    </div>
  );
}
