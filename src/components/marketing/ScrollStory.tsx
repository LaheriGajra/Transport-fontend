"use client";

import { storySteps } from "@/lib/content";
import { cn } from "@/lib/cn";
import { FileText, MapPin, Receipt, Truck } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const icons = [FileText, Truck, MapPin, Receipt];
const tones = [
  "from-[#122033] to-[#2a4060]",
  "from-[#9b1c2e] to-[#e11d38]",
  "from-[#0f4c81] to-[#2563eb]",
  "from-[#0b6b56] to-[#0f8f74]",
];

export function ScrollStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const lineScale = useTransform(scrollYProgress, [0.1, 0.85], [0.08, 1]);

  return (
    <section id="story" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_360px_at_50%_0%,rgba(18,32,51,0.05),transparent)]" />
      <div ref={ref} className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="kicker">The daily journey</p>
          <h2 className="display-title mt-3 text-4xl sm:text-5xl">
            Bilty → truck → track → invoice
          </h2>
          <p className="mt-4 text-lg text-muted">
            One continuous desk flow — not four different apps fighting for attention.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-line md:left-1/2 md:block" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-6 top-0 hidden h-full w-px origin-top bg-accent md:left-1/2 md:block"
          />

          <div className="space-y-10 md:space-y-14">
            {storySteps.map((step, i) => {
              const Icon = icons[i];
              const right = i % 2 === 1;
              return (
                <motion.article
                  key={step.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "relative grid items-center gap-5 md:grid-cols-2",
                    right && "md:[&>*:first-child]:order-2"
                  )}
                >
                  <div className={cn("md:pr-12", right && "md:pl-12 md:pr-0 md:text-right")}>
                    <div
                      className={cn(
                        "mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1.5 text-xs font-extrabold text-navy shadow-soft",
                        right && "md:ml-auto"
                      )}
                    >
                      <Icon size={14} className="text-accent" />
                      Step {i + 1}
                    </div>
                    <h3 className="font-display text-3xl font-bold tracking-tight text-navy">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{step.text}</p>
                  </div>
                  <div className="rounded-[30px] border border-line bg-panel p-2 shadow-lift">
                    <div
                      className={`rounded-[24px] bg-gradient-to-br ${tones[i]} p-6 text-white`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="h-2.5 w-20 rounded-full bg-white/80" />
                        <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold">
                          {step.title}
                        </span>
                      </div>
                      <div className="mt-6 space-y-2.5">
                        <div className="h-2.5 rounded-full bg-white/25" />
                        <div className="h-2.5 w-4/5 rounded-full bg-white/18" />
                        <div className="h-2.5 w-3/5 rounded-full bg-white/12" />
                      </div>
                      <div className="mt-8 grid grid-cols-2 gap-2">
                        <div className="rounded-xl bg-white/10 px-3 py-2 text-[11px] font-bold">
                          Ready
                        </div>
                        <div className="rounded-xl bg-white/10 px-3 py-2 text-[11px] font-bold">
                          Share
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute left-6 top-10 hidden h-3.5 w-3.5 -translate-x-1/2 rounded-full border-[3px] border-accent bg-panel shadow-glow md:left-1/2 md:block" />
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
