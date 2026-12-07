"use client";

import { Reveal } from "@/components/ui/Reveal";
import { faqItems } from "@/lib/content";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-[820px] px-5 py-16 sm:px-8 sm:py-20">
      <Reveal className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">FAQ</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-navy">
          Answers before you start
        </h1>
      </Reveal>
      <div className="mt-10 space-y-3">
        {faqItems.map((item, i) => {
          const isOpen = open === i;
          return (
            <div
              key={item.q}
              className="overflow-hidden rounded-2xl border border-line bg-panel shadow-soft"
            >
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-navy"
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {item.q}
                <ChevronDown
                  size={18}
                  className={`shrink-0 transition ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                  >
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
