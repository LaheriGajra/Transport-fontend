import { Logo } from "@/components/marketing/Logo";
import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0f1a2b]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-info/20 blur-3xl" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative mx-auto grid min-h-screen max-w-[1180px] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="hidden flex-col justify-between p-10 text-white lg:flex">
          <Logo className="[&_.text-navy]:text-white" />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
              TransWeb desk
            </p>
            <h1 className="mt-4 max-w-md font-display text-5xl font-extrabold leading-[1.05] tracking-tight">
              One login for bilty, billing and the road.
            </h1>
            <p className="mt-5 max-w-sm text-white/65">
              Built for transporters who need the office to move as fast as the truck.
            </p>
            <ul className="mt-8 space-y-2.5 text-sm text-white/70">
              <li>Web Lorry Receipts with multi-copy print</li>
              <li>Invoice from LRs, receipts and ledgers</li>
              <li>Fleet, parties and SIM tracking</li>
            </ul>
          </div>
          <p className="text-sm text-white/40">One Vision Technology · India</p>
        </div>

        <div className="flex flex-col px-5 py-6 sm:px-8 lg:bg-gradient-to-br lg:from-[#e9eef5] lg:to-[#f7f9fc] lg:px-12">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <Logo className="[&_.text-navy]:text-white" />
            <Link href="/" className="text-sm font-bold text-white/70 hover:text-white">
              Back
            </Link>
          </div>
          <div className="hidden items-center justify-end lg:flex">
            <Link href="/" className="text-sm font-bold text-muted hover:text-navy">
              Back to site
            </Link>
          </div>
          <div className="flex flex-1 items-center justify-center py-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
