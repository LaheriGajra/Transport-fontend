"use client";

import { CityMarquee } from "@/components/marketing/CityMarquee";
import { HeroVisual } from "@/components/marketing/HeroVisual";
import { ScrollStory } from "@/components/marketing/ScrollStory";
import { Button } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import {
  faqItems,
  marketingPlans,
  marketingReviews,
  marketingStats,
  products,
} from "@/lib/content";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  FileText,
  MapPin,
  Receipt,
  Sparkles,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const pillars = [
  {
    icon: FileText,
    title: "Issue LR / bilty",
    text: "Print-ready multi-copy lorry receipts with parties, truck, goods and freight.",
    tone: "from-[#122033] to-[#243652]",
  },
  {
    icon: Receipt,
    title: "Invoice & settle",
    text: "Bill unbilled LRs, record receipts and keep party / supplier ledgers clear.",
    tone: "from-[#9b1c2e] to-[#e11d38]",
  },
  {
    icon: Truck,
    title: "Hire & dispatch",
    text: "Loading slips, hiring notes and transit memos for yard and booking teams.",
    tone: "from-[#0f4c81] to-[#2563eb]",
  },
  {
    icon: MapPin,
    title: "Track live",
    text: "Send a driver consent link and follow the consignment on the same workspace.",
    tone: "from-[#0b6b56] to-[#0f8f74]",
  },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const product = products[0];

  return (
    <>
      <section className="relative isolate min-h-[min(100svh,920px)] overflow-hidden">
        <HeroVisual />
        <div className="relative mx-auto flex min-h-[min(100svh,920px)] max-w-[1180px] flex-col justify-center px-5 pb-28 pt-8 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.4em" }}
              animate={{ opacity: 1, letterSpacing: "-0.045em" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl font-extrabold text-[#122033] sm:text-7xl md:text-[5.5rem]"
            >
              TRANS<span className="text-accent">WEB</span>
            </motion.p>
            <h1 className="mt-5 max-w-2xl text-balance font-display text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#122033] sm:text-5xl">
              Transport office software for India
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#4a5d76] sm:text-xl">
              Issue bilty, bill parties and track consignments from one web desk.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/register">
                <Button variant="accent" size="lg">
                  Start company desk
                  <ArrowUpRight size={18} />
                </Button>
              </Link>
              <Link href="/#story">
                <Button variant="quiet" size="lg">
                  Watch the journey
                </Button>
              </Link>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-10 flex items-center gap-3 text-sm font-bold text-[#5a6b82]"
            >
              <span className="relative inline-flex h-8 w-[2px] overflow-hidden rounded-full bg-accent/30">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-pulse bg-accent" />
              </span>
              Scroll · bilty → truck → track → invoice
            </motion.p>
          </motion.div>
        </div>
      </section>

      <CityMarquee />
      <ScrollStory />

      <section id="features" className="relative py-24 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_280px_at_50%_0%,rgba(225,29,56,0.06),transparent)]" />
        <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="kicker">What you run daily</p>
            <h2 className="display-title mt-3 text-4xl sm:text-5xl">Four jobs. One desk.</h2>
            <p className="mt-4 text-lg text-muted">
              Built like a real transporter office — dense where work happens, calm everywhere else.
            </p>
          </Reveal>
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <StaggerItem key={p.title}>
                <article className="group relative h-full overflow-hidden rounded-[28px] border border-line bg-panel p-1 shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <div className={`rounded-[24px] bg-gradient-to-br ${p.tone} p-5 text-white`}>
                    <div className="flex items-center justify-between">
                      <p.icon size={22} strokeWidth={1.7} />
                      <span className="text-xs font-bold text-white/55">0{i + 1}</span>
                    </div>
                    <h3 className="mt-8 font-display text-xl font-bold">{p.title}</h3>
                  </div>
                  <p className="px-5 py-5 text-sm leading-relaxed text-muted">{p.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="overflow-hidden py-24">
        <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <p className="kicker">Built for transporters</p>
            <h2 className="display-title mt-3 text-4xl sm:text-5xl">
              Looks like your office.
              <span className="block text-accent">Works on the road.</span>
            </h2>
            <p className="mt-5 text-lg text-muted">{product.summary}</p>
            <ul className="mt-8 space-y-3.5">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[15px] font-semibold text-ink">
                  <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-accent text-white shadow-glow">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <Link href="/products">
                <Button variant="primary">
                  Explore product <ArrowUpRight size={16} />
                </Button>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative">
              <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-accent/15 via-transparent to-info/15 blur-2xl" />
              <div className="relative overflow-hidden rounded-[32px] border border-white/40 bg-[#0f1a2b] p-3 shadow-lift">
                <div className="rounded-[26px] bg-gradient-to-br from-[#16233a] via-[#1b2d48] to-[#122033] p-6 text-white">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/45">
                        Command center
                      </div>
                      <div className="mt-1 font-display text-2xl font-bold">Today&apos;s desk</div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold shadow-glow">
                      <Sparkles size={12} /> Live
                    </span>
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {[
                      { k: "Open LRs", v: "128" },
                      { k: "In transit", v: "46" },
                      { k: "Unbilled", v: "₹4.2L" },
                      { k: "Live trucks", v: "14" },
                    ].map((s) => (
                      <div
                        key={s.k}
                        className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3"
                      >
                        <div className="text-[11px] font-bold uppercase tracking-wide text-white/40">
                          {s.k}
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold">{s.v}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                    <div className="mb-3 flex items-center justify-between text-xs font-bold text-white/55">
                      <span>MH12 AB 4421</span>
                      <span className="text-accent">Lonavala · live</span>
                    </div>
                    <div className="relative h-24 overflow-hidden rounded-xl bg-[#0b1422]">
                      <div
                        className="absolute inset-0 opacity-40"
                        style={{
                          backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
                          backgroundSize: "22px 22px",
                        }}
                      />
                      <motion.div
                        className="absolute left-[18%] top-[42%] h-3 w-3 rounded-full bg-accent"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <div className="absolute left-[18%] top-[42%] h-3 w-3 animate-pulse-ring rounded-full bg-accent/50" />
                      <div className="absolute bottom-2 left-2 rounded-lg bg-black/40 px-2 py-1 text-[10px] font-bold text-white/80 backdrop-blur">
                        Route BOM → PNQ
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto grid max-w-[1180px] grid-cols-2 gap-3 px-5 sm:grid-cols-4 sm:gap-4 sm:px-8">
          {marketingStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.04}>
              <div className="rounded-[26px] border border-line bg-panel/90 px-4 py-7 text-center shadow-soft backdrop-blur">
                <div className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                  {s.value}
                </div>
                <div className="mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="plans" className="py-24 sm:py-28">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="kicker">Plans</p>
            <h2 className="display-title mt-3 text-4xl sm:text-5xl">
              Pick the desk window that fits
            </h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {marketingPlans.map((plan) => (
              <StaggerItem key={plan.id}>
                <article
                  className={`relative flex h-full flex-col overflow-hidden rounded-[30px] border bg-panel p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift ${
                    plan.popular
                      ? "border-accent ring-2 ring-accent/15"
                      : "border-line"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute right-5 top-5 rounded-full bg-accent px-3 py-1 text-[11px] font-bold text-white shadow-glow">
                      Most chosen
                    </span>
                  )}
                  <div className="text-sm font-bold text-muted">{plan.label}</div>
                  <div className="mt-3 font-display text-4xl font-extrabold tracking-tight text-navy">
                    ₹{plan.price.toLocaleString("en-IN")}
                  </div>
                  <p className="mt-2 text-sm text-muted">{plan.note}</p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm font-medium text-ink">
                        <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/register" className="mt-7 block">
                    <Button
                      variant={plan.popular ? "accent" : "outline"}
                      className="w-full"
                    >
                      Choose {plan.label}
                    </Button>
                  </Link>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(18,32,51,0.03),transparent)]" />
        <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
          <Reveal>
            <p className="kicker">Trusted on the road</p>
            <h2 className="display-title mt-3 text-4xl">What transporters say</h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {marketingReviews.map((r) => (
              <StaggerItem key={r.name}>
                <figure className="flex h-full flex-col rounded-[28px] border border-line bg-panel p-6 shadow-soft">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`h-2 w-2 rounded-full ${
                            i < Math.round(parseFloat(r.rating))
                              ? "bg-accent"
                              : "bg-line"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-accent">{r.rating}</span>
                  </div>
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink">
                    “{r.text}”
                  </blockquote>
                  <figcaption className="mt-5 border-t border-line pt-4 text-sm font-extrabold text-navy">
                    {r.name}
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <Reveal className="text-center">
            <p className="kicker">FAQ</p>
            <h2 className="display-title mt-3 text-4xl">
              Questions before you open the desk
            </h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {faqItems.map((item, i) => {
              const open = openFaq === i;
              return (
                <Reveal key={item.q}>
                  <div className="overflow-hidden rounded-[22px] border border-line bg-panel shadow-soft">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-navy"
                      onClick={() => setOpenFaq(open ? null : i)}
                    >
                      {item.q}
                      <span
                        className={`grid h-8 w-8 place-items-center rounded-full border border-line transition ${
                          open ? "rotate-180 bg-accent-soft text-accent" : ""
                        }`}
                      >
                        <ChevronDown size={16} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm leading-relaxed text-muted">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-28">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <Reveal>
            <div className="surface-noise relative overflow-hidden rounded-[36px] border border-white/10 bg-[#0f1a2b] p-8 text-white shadow-lift sm:p-12">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
              <div className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-info/20 blur-3xl" />
              <div className="relative max-w-xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/45">
                  Ready when the yard is
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                  Open your company desk in minutes
                </h2>
                <p className="mt-4 text-white/70">
                  Demo login is ready — explore bilty, invoices, tracking and the full module map.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/register">
                    <Button variant="accent" size="lg">
                      Start free desk
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button variant="quiet" size="lg">
                      Sign in
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
