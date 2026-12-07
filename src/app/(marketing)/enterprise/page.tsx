"use client";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { marketingCerts } from "@/lib/content";
import Link from "next/link";

export default function EnterprisePage() {
  return (
    <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20">
      <Reveal className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Enterprise</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-navy">
          Multi-branch transport groups
        </h1>
        <p className="mt-4 text-lg text-muted">
          Branches, sub-users, role-based access and long-term plans for fleet offices that need
          governance without slowing the yard.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/register">
            <Button variant="accent" size="lg">
              Start with Growth plan
            </Button>
          </Link>
          <Link href="/plans">
            <Button variant="outline" size="lg">
              Compare plans
            </Button>
          </Link>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {marketingCerts.map((c) => (
          <Reveal key={c.title}>
            <div className="rounded-[24px] border border-line bg-panel p-5 shadow-soft">
              <div className="font-display text-lg font-bold text-navy">{c.title}</div>
              <div className="mt-1 text-sm text-muted">{c.sub}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
