"use client";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { products } from "@/lib/content";
import { Check } from "lucide-react";
import Link from "next/link";

export default function ProductsPage() {
  const product = products[0];
  return (
    <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20">
      <Reveal className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Product</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-navy">
          {product.name}
        </h1>
        <p className="mt-2 text-lg text-muted">{product.tagline}</p>
        <p className="mt-4 text-muted">{product.summary}</p>
        <p className="mt-2 text-sm font-semibold text-navy">{product.audience}</p>
      </Reveal>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <div className="rounded-[28px] border border-line bg-panel p-6 shadow-soft">
            <h2 className="font-display text-2xl font-bold text-navy">Highlights</h2>
            <ul className="mt-5 space-y-3">
              {product.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm font-medium text-ink">
                  <Check className="mt-0.5 shrink-0 text-accent" size={16} />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/login">
                <Button variant="accent">Open transporter login</Button>
              </Link>
              <Link href="/plans">
                <Button variant="outline">View plans</Button>
              </Link>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="rounded-[28px] border border-line bg-panel-soft p-6">
            <h2 className="font-display text-xl font-bold text-navy">Modules included</h2>
            <ul className="mt-4 space-y-2">
              {product.modules.map((m) => (
                <li
                  key={m}
                  className="rounded-xl border border-line bg-panel px-4 py-3 text-sm font-semibold text-ink"
                >
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
