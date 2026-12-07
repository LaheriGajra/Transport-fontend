"use client";

import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

const services = [
  {
    title: "Transport documentation desk",
    text: "LR / Bilty, loading slips, memos, hiring notes and POD from one browser workspace.",
  },
  {
    title: "Billing & ledgers",
    text: "Invoices from unbilled LRs, payment receipts, paid advice and party balances.",
  },
  {
    title: "Live consignment tracking",
    text: "Driver consent links and map view so the office follows every truck.",
  },
  {
    title: "Website design & hosting",
    text: "Modern transporter websites with hosting — showcase your fleet online.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20">
      <Reveal className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Services</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-navy">
          How TransWeb helps your office
        </h1>
      </Reveal>
      <Stagger className="mt-10 grid gap-4 md:grid-cols-2">
        {services.map((s) => (
          <StaggerItem key={s.title}>
            <article className="h-full rounded-[28px] border border-line bg-panel p-7 shadow-soft">
              <h2 className="font-display text-2xl font-bold text-navy">{s.title}</h2>
              <p className="mt-3 text-muted">{s.text}</p>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
      <div className="mt-10">
        <Link href="/enterprise">
          <Button variant="primary">Talk enterprise</Button>
        </Link>
      </div>
    </div>
  );
}
