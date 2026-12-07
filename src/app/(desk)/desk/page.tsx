"use client";

import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { attentionItems, dashboardStats, seedRecords } from "@/lib/demo-data";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CreditCard,
  FileText,
  MapPin,
  Package,
  Truck,
} from "lucide-react";
import Link from "next/link";

const toneStyles = {
  info: "from-info/20 via-panel to-panel",
  warn: "from-warn/20 via-panel to-panel",
  accent: "from-accent/20 via-panel to-panel",
  good: "from-good/20 via-panel to-panel",
};

const attentionIcon = {
  orange: FileText,
  red: CreditCard,
  blue: MapPin,
  green: Package,
};

export default function DeskDashboard() {
  const recent = seedRecords.bilty.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="kicker">Command center</div>
          <h1 className="display-title mt-2 text-3xl sm:text-4xl">
            Today&apos;s transport desk
          </h1>
          <p className="mt-2 text-sm text-muted">
            Live pulse across documents, movement and collections.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/desk/tracking">
            <Button variant="outline" size="sm">
              <MapPin size={15} /> Live map
            </Button>
          </Link>
          <Link href="/desk/bilty">
            <Button variant="accent" size="sm">
              <FileText size={15} /> New LR
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat, i) => (
          <motion.article
            key={stat.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className={`relative overflow-hidden rounded-[26px] border border-line bg-gradient-to-br ${toneStyles[stat.tone]} p-5 shadow-soft`}
          >
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/40 blur-2xl" />
            <div className="relative">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted">
                {stat.label}
              </div>
              <div className="mt-3 font-display text-4xl font-extrabold tracking-tight text-navy">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-semibold text-muted">{stat.delta}</div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-[28px] border border-line bg-panel p-5 shadow-soft sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-navy">Needs attention</h2>
              <p className="text-sm text-muted">Items that keep the yard moving</p>
            </div>
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[#122033] text-white">
              <Truck size={18} />
            </div>
          </div>
          <ul className="mt-5 space-y-3">
            {attentionItems.map((item, i) => {
              const Icon = attentionIcon[item.tone];
              return (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.05 }}
                  className="group flex items-start gap-3 rounded-2xl border border-line bg-panel-soft/80 px-4 py-3.5 transition hover:border-accent/30 hover:bg-panel"
                >
                  <span className="mt-0.5 grid h-10 w-10 place-items-center rounded-xl bg-panel text-accent shadow-soft">
                    <Icon size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-extrabold text-ink">{item.title}</div>
                    <div className="text-xs font-semibold text-muted">{item.meta}</div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="mt-1 text-muted opacity-0 transition group-hover:opacity-100"
                  />
                </motion.li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-[28px] border border-line bg-panel p-5 shadow-soft sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-navy">Recent LRs</h2>
              <p className="text-sm text-muted">Latest bilty on the desk</p>
            </div>
            <Link
              href="/desk/bilty"
              className="inline-flex items-center gap-1 text-sm font-bold text-accent hover:underline"
            >
              View all <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="mt-4 space-y-2.5">
            {recent.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.04 }}
                className="flex items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3 transition hover:bg-panel-soft"
              >
                <div>
                  <div className="text-sm font-extrabold text-navy">{r.cells[0]}</div>
                  <div className="text-xs text-muted">
                    {r.cells[2]} → {r.cells[3]}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-extrabold text-ink">{r.cells[5]}</div>
                  <div className="mt-1">
                    <StatusPill value={r.cells[6]} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      <section className="surface-noise relative overflow-hidden rounded-[30px] border border-white/10 bg-[#0f1a2b] p-6 text-white shadow-lift sm:p-7">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/30 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/45">
              Quick journey
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
              Bilty → dispatch → track → invoice
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/desk/bilty">
              <Button variant="accent" size="sm">
                Create LR
              </Button>
            </Link>
            <Link href="/desk/trips">
              <Button variant="quiet" size="sm">
                Open trips
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
