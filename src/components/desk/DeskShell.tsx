
import { Logo } from "@/components/marketing/Logo";
import { useAuth } from "@/components/providers/AuthProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import {
  readLetterhead,
  syncLetterheadFromUser,
  type Letterhead,
} from "@/lib/company";
import {
  isMorePathActive,
  moreNavGroups,
  navItemActive,
  primaryNav,
} from "@/lib/nav";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, LogOut, Menu, Moon, Settings, Sun, X } from "lucide-react";
import Link from "@/components/ui/Link";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

function CompanyMark({
  letterhead,
  size = "md",
}: {
  letterhead: Letterhead;
  size?: "sm" | "md" | "lg";
}) {
  const dim = size === "lg" ? "h-12 w-12" : size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const text = size === "lg" ? "text-base" : "text-xs";
  const initials = (letterhead.name || "CO")
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (letterhead.logoUrl) {
    return (
      <img
        src={letterhead.logoUrl}
        alt={letterhead.name}
        className={`${dim} shrink-0 rounded-xl border border-line bg-white object-contain`}
      />
    );
  }

  return (
    <div
      className={`grid ${dim} shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#214b3b] to-[#3d7053] ${text} font-extrabold text-white shadow-soft`}
    >
      {initials}
    </div>
  );
}

function NavLink({
  href,
  label,
  icon: Icon,
  pathname,
  search,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  pathname: string;
  search: string;
}) {
  const active = navItemActive(pathname, href, search);
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-bold transition",
        active ? "bg-blue-600 text-white shadow-md shadow-blue-600/15" : "text-muted hover:bg-panel-soft hover:text-navy"
      )}
    >
      {active && (
        <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-accent" />
      )}
      <Icon
        size={16}
        strokeWidth={1.9}
        className={active ? "text-white" : "text-muted group-hover:text-accent"}
      />
      {label}
    </Link>
  );
}

function DeskNav({
  letterhead,
  companyName,
  contactName,
  pathname,
  search,
  onSignOut,
  navRef,
}: {
  letterhead: Letterhead;
  companyName: string;
  contactName: string;
  pathname: string;
  search: string;
  onSignOut: () => void;
  navRef?: React.RefObject<HTMLElement | null>;
}) {
  const moreActive = isMorePathActive(pathname);
  const [moreOpen, setMoreOpen] = useState(moreActive);

  useEffect(() => {
    if (moreActive) setMoreOpen(true);
  }, [moreActive]);

  return (
    <aside className="desk-rail flex h-full w-[272px] flex-col border-r border-line">
      <div className="shrink-0 border-b border-line px-5 py-4">
        <Logo href="/desk" />
        <p className="mt-1.5 pl-0.5 text-[10px] font-semibold tracking-wide text-muted">
          TRANSPORT OPERATIONS
        </p>
      </div>

      <div className="shrink-0 px-4 pt-4">
        <Link
          href="/desk/letterhead"
          className="flex items-center gap-3 rounded-xl border border-line bg-panel-soft p-3 transition hover:border-accent/30 hover:bg-accent-soft/40"
        >
          <CompanyMark letterhead={letterhead} size="sm" />
          <div className="min-w-0 flex-1">
            <div className="text-[9px] font-bold uppercase tracking-[0.13em] text-muted">
              Active workspace
            </div>
            <div className="mt-0.5 truncate text-xs font-bold text-navy">{companyName}</div>
          </div>
          <ChevronDown size={14} className="rotate-[-90deg] text-muted" />
        </Link>
      </div>

      <nav
        ref={navRef}
        className="desk-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-5"
      >
        <div className="px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
          WORKSPACE
        </div>
        <ul className="mt-2 space-y-1">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <NavLink {...item} pathname={pathname} search={search} />
            </li>
          ))}
        </ul>

        <div className="mt-5">
          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            className={cn(
              "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-[13px] font-extrabold transition",
              moreActive || moreOpen
                ? "bg-panel-soft text-navy"
                : "text-muted hover:bg-panel-soft hover:text-navy"
            )}
          >
            All tools
            <ChevronDown
              size={16}
              className={cn("transition", moreOpen && "rotate-180")}
            />
          </button>

          <AnimatePresence initial={false}>
            {moreOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                {moreNavGroups.map((group) => (
                  <div key={group.label} className="mt-3">
                    <div className="px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                      {group.label}
                    </div>
                    <ul className="mt-1.5 space-y-1">
                      {group.items.map((item) => (
                        <li key={item.href}>
                          <NavLink {...item} pathname={pathname} search={search} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      <div className="shrink-0 border-t border-line p-3">
        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">{contactName.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase()}</span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-bold text-navy">{contactName}</div>
            <div className="truncate text-[10px] text-muted">Workspace administrator</div>
          </div>
          <button
            type="button"
            onClick={onSignOut}
            className="grid h-9 w-9 place-items-center rounded-lg text-muted transition hover:bg-panel-soft hover:text-navy"
            aria-label="Sign out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}

export function DeskShell({ children }: { children: ReactNode }) {
  const { user, ready, logout } = useAuth();
  const { resolved, toggle } = useTheme();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const search = searchParams.toString();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [letterhead, setLetterhead] = useState<Letterhead>(readLetterhead());
  const navRef = useRef<HTMLElement>(null);
  const navScrollTop = useRef(0);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (ready && !user) navigate("/login", { replace: true });
  }, [ready, user, navigate]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!user) return;
    setLetterhead(syncLetterheadFromUser(user));
  }, [user, pathname]);

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const onScroll = () => {
      navScrollTop.current = el.scrollTop;
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [ready, user]);

  useLayoutEffect(() => {
    if (navRef.current) {
      navRef.current.scrollTop = navScrollTop.current;
    }
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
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

  const companyName = letterhead.name || user.company || "Your company";
  const contactName = letterhead.contactName || user.name;

  const signOut = () => {
    logout();
    navigate("/");
  };

  const navProps = {
    letterhead,
    companyName,
    contactName,
    pathname,
    search,
    onSignOut: signOut,
  };

  return (
    <div className="flex h-dvh overflow-hidden bg-bg">
      <div className="hidden h-full shrink-0 lg:block">
        <DeskNav {...navProps} navRef={navRef} />
      </div>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="z-40 shrink-0 border-b border-line bg-panel px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-panel text-ink lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={18} />
            </button>

            <div className="flex min-w-0 items-center gap-2 lg:hidden">
              <Logo href="/desk" markOnly />
              <div className="min-w-0">
                <div className="truncate text-[11px] font-extrabold tracking-tight text-navy">
                  TRANS<span className="text-accent">WEB</span>
                </div>
                <div className="truncate text-[11px] font-bold text-muted">{companyName}</div>
              </div>
            </div>

            <div className="ml-2 hidden min-w-0 md:block">
              <div className="truncate text-xs font-bold text-navy">{companyName}</div>
              <div className="text-[10px] font-medium text-muted">Transport operations</div>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <Link href="/desk/settings" className="hidden h-10 items-center gap-2 rounded-xl px-3 text-xs font-semibold text-muted transition hover:bg-panel-soft hover:text-navy md:inline-flex">
                <Settings size={15} /> Settings
              </Link>
              <button
                type="button"
                onClick={toggle}
                className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-panel text-muted transition hover:bg-panel-soft"
                aria-label="Toggle theme"
              >
                {resolved === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <Link href="/desk/bilty?new=1" className="hidden sm:block">
                <Button variant="accent" size="sm">
                  <span className="hidden md:inline">New consignment</span><span className="md:hidden">New LR</span>
                </Button>
              </Link>
            </div>
          </div>
        </header>

        <main ref={mainRef} className="desk-scroll relative min-h-0 flex-1 overflow-y-auto">
          <div className="pointer-events-none absolute inset-0 bg-desk-glow" />
          <div className="relative p-4 sm:p-6 xl:p-8">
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
                <DeskNav {...navProps} />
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
