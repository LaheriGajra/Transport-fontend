"use client";

import { Logo } from "@/components/marketing/Logo";
import { useAuth } from "@/components/providers/AuthProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { deskNav } from "@/lib/nav";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, Menu, Moon, Search, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

export function DeskShell({ children }: { children: ReactNode }) {
  const { user, ready, logout } = useAuth();
  const { resolved, toggle } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (ready && !user) router.replace("/login");
  }, [ready, user, router]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  if (!ready || !user) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#0f1a2b] text-sm font-semibold text-white/70">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
          Opening desk…
        </div>
      </div>
    );
  }

  const Nav = (
    <aside className="desk-rail flex h-full w-[292px] flex-col border-r border-line">
      <div className="flex items-center gap-2 border-b border-line px-4 py-4">
        <Logo href="/desk" />
      </div>
      <div className="px-4 pt-4">
        <div className="rounded-2xl border border-line bg-gradient-to-br from-accent-soft to-panel-soft p-3">
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
            Active plan
          </div>
          <div className="mt-1 text-sm font-extrabold text-navy">Growth · 3 Months</div>
        </div>
      </div>
      <nav className="desk-scroll flex-1 overflow-y-auto px-3 py-4">
        {deskNav.map((group) => (
          <div key={group.label} className="mb-5">
            <div className="px-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted">
              {group.label}
            </div>
            <ul className="mt-2 space-y-1">
              {group.items.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/desk" && pathname.startsWith(item.href));
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "group relative flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-bold transition",
                        active
                          ? "bg-[#122033] text-white shadow-soft"
                          : "text-ink hover:bg-panel-soft"
                      )}
                    >
                      {active && (
                        <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-accent" />
                      )}
                      <Icon
                        size={16}
                        strokeWidth={1.9}
                        className={active ? "text-accent" : "text-muted group-hover:text-navy"}
                      />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="border-t border-line p-4">
        <div className="rounded-2xl border border-line bg-panel-soft p-3">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#122033] text-sm font-bold text-white">
              {user.name
                .split(" ")
                .map((p) => p[0])
                .slice(0, 2)
                .join("")}
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-extrabold text-navy">{user.name}</div>
              <div className="truncate text-xs text-muted">{user.company}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="mt-3 text-xs font-bold text-accent hover:underline"
          >
            Sign out
          </button>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="flex min-h-screen bg-bg">
      <div className="hidden lg:block">{Nav}</div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b border-line/80 bg-panel/80 px-4 py-3 backdrop-blur-2xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-panel lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={18} />
            </button>
            <div className="relative hidden min-w-0 flex-1 md:block">
              <Search
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                placeholder="Search LRs, parties, trips, invoices…"
                className="h-11 w-full max-w-xl rounded-full border border-line bg-panel-soft pl-10 pr-4 text-sm font-medium outline-none ring-accent/20 transition focus:bg-panel focus:ring-4"
              />
            </div>
            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-panel"
                aria-label="Notifications"
              >
                <Bell size={16} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent" />
              </button>
              <button
                type="button"
                onClick={toggle}
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-panel"
                aria-label="Toggle theme"
              >
                {resolved === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <Link href="/desk/bilty" className="hidden sm:block">
                <Button variant="accent" size="sm">
                  New bilty
                </Button>
              </Link>
            </div>
          </div>
        </header>

        <main className="desk-scroll relative flex-1 overflow-y-auto">
          <div className="pointer-events-none absolute inset-0 bg-desk-glow" />
          <div className="relative p-4 sm:p-6 lg:p-8">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
            </motion.div>
          </div>
        </main>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              className="fixed inset-0 z-50 bg-[#0f1a2b]/45 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="fixed inset-y-0 left-0 z-50 lg:hidden"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              <div className="relative h-full">
                {Nav}
                <button
                  type="button"
                  className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-line bg-panel"
                  onClick={() => setOpen(false)}
                >
                  <X size={16} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
