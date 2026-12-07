"use client";

import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { marketingFeatures } from "@/lib/content";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function FeaturesPage() {
  return (
    <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20">
      <Reveal className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Features</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-navy">
          Everything the transport office needs
        </h1>
        <p className="mt-4 text-muted">
          Documents, billing, network and movement — mapped from the real TransWeb desk.
        </p>
      </Reveal>
      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {marketingFeatures.map((f) => (
          <StaggerItem key={f.title}>
            <article className="h-full rounded-[24px] border border-line bg-panel p-6 shadow-soft">
              <h2 className="font-display text-xl font-bold text-navy">{f.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.blurb}</p>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
      <div className="mt-12">
        <Link href="/register">
          <Button variant="accent">Start company desk</Button>
        </Link>
      </div>
    </div>
  );
}
