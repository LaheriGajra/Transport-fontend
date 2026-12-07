import { Logo } from "@/components/marketing/Logo";
import Link from "next/link";

const cols = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/products", label: "TransWeb desk" },
      { href: "/plans", label: "Plans" },
      { href: "/enterprise", label: "Enterprise" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/services", label: "Services" },
      { href: "/faq", label: "FAQ" },
      { href: "/login", label: "Sign in" },
      { href: "/register", label: "Register" },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="border-t border-line/80 bg-[#0f1a2b] text-white">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo className="[&_.text-navy]:text-white [&_span.text-accent]:text-[#ff6b7a]" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
            Transport office software for India — bilty, billing and live tracking from one web desk.
          </p>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-white/40">
              {col.title}
            </div>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm font-medium text-white/75 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/45 sm:px-8">
        © {new Date().getFullYear()} One Vision Technology · TransWeb / TransportOS
      </div>
    </footer>
  );
}
