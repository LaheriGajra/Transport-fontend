
import { Logo } from "@/components/marketing/Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { Menu, X } from "lucide-react";
import Link from "@/components/ui/Link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { href: "/#features", label: "Features" },
  { href: "/products", label: "Product" },
  { href: "/plans", label: "Plans" },
  { href: "/services", label: "Services" },
  { href: "/faq", label: "FAQ" },
];

function MarketingNavLink({
  href,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return href.includes("#") ? (
    <a href={href} {...props} />
  ) : (
    <Link href={href} {...props} />
  );
}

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
          "pointer-events-auto relative z-[80] mx-auto flex w-full max-w-[1180px] items-center gap-4 rounded-2xl border border-slate-200 bg-white px-3 py-2.5 pl-4 text-slate-900 transition-colors",
          scrolled ? "shadow-[0_18px_45px_rgba(15,23,42,.14)]" : "shadow-[0_12px_35px_rgba(15,23,42,.10)]"
        )}
      >
        <Logo />
        <nav className="ml-auto hidden items-center gap-0.5 md:flex">
          {links.map((l) => (
            <MarketingNavLink
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-[13px] font-semibold text-muted transition hover:bg-accent-soft hover:text-accent-dark"
            >
              {l.label}
            </MarketingNavLink>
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
          className="ml-auto grid h-10 w-10 place-items-center rounded-xl border border-line bg-panel md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="marketing-mobile-menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="mobile-nav-backdrop pointer-events-auto fixed inset-0 z-[60] bg-slate-950/55"
            />
            <motion.div
              id="marketing-mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="mobile-nav-panel pointer-events-auto relative z-[70] mx-auto mt-2 max-w-[1180px] rounded-2xl border border-slate-200 bg-white p-3 text-slate-900 shadow-2xl md:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {links.map((l) => (
                  <MarketingNavLink
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center rounded-xl px-3.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-800"
                  >
                    {l.label}
                  </MarketingNavLink>
                ))}
                <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
                  <Link href="/login" onClick={() => setOpen(false)}>
                    <Button variant="outline" className="w-full rounded-xl" size="sm">
                      Sign in
                    </Button>
                  </Link>
                  <Link href="/register" onClick={() => setOpen(false)}>
                    <Button variant="accent" className="w-full rounded-xl" size="sm">
                      Start desk
                    </Button>
                  </Link>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
