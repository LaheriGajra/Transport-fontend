"use client";

import { Logo } from "@/components/marketing/Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { href: "/#features", label: "Features" },
  { href: "/products", label: "Product" },
  { href: "/plans", label: "Plans" },
  { href: "/services", label: "Services" },
  { href: "/faq", label: "FAQ" },
];

export function MarketingHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none sticky top-0 z-50 px-3 pb-0 pt-4 sm:px-6">
      <motion.header
        initial={false}
        animate={{
          y: 0,
          boxShadow: scrolled
            ? "0 22px 50px rgba(7,17,31,0.16)"
            : "0 16px 40px rgba(7,17,31,0.1)",
        }}
        className={cn(
          "pointer-events-auto mx-auto flex w-full max-w-[1180px] items-center gap-4 rounded-full border border-white/80 px-3 py-2 pl-4 backdrop-blur-2xl transition-colors",
          scrolled ? "bg-white/94" : "bg-white/78"
        )}
      >
        <Logo />
        <nav className="ml-auto hidden items-center gap-0.5 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-[13px] font-bold text-[#4a5d76] transition hover:bg-[#f0f4f9] hover:text-[#122033]"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Sign in
            </Button>
          </Link>
          <Link href="/register">
            <Button variant="accent" size="sm">
              Start desk
            </Button>
          </Link>
        </div>
        <button
          type="button"
          className="ml-auto grid h-10 w-10 place-items-center rounded-full border border-line bg-panel md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="pointer-events-auto mx-auto mt-2 max-w-[1180px] rounded-[28px] border border-line bg-panel/95 p-4 shadow-lift backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-3 py-3 text-sm font-bold text-ink hover:bg-panel-soft"
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link href="/login" onClick={() => setOpen(false)}>
                  <Button variant="outline" className="w-full" size="sm">
                    Sign in
                  </Button>
                </Link>
                <Link href="/register" onClick={() => setOpen(false)}>
                  <Button variant="accent" className="w-full" size="sm">
                    Start desk
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
