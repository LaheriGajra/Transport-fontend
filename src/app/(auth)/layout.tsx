import { Logo } from "@/components/marketing/Logo";
import Link from "@/components/ui/Link";
import { ArrowRight, BadgeCheck, FileText, MapPin, PackageCheck, Truck } from "lucide-react";

function OperationsPreview() {
  return (
    <div className="auth-operations-card">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-400/15 text-emerald-200"><Truck size={18} /></span>
          <span><span className="block text-sm font-bold text-white">Today&apos;s operations</span><span className="block text-xs text-slate-400">One view from booking to delivery</span></span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> ACTIVE</span>
      </div>
      <div className="px-5 py-5">
        <div className="relative grid grid-cols-3 gap-2">
          <div className="absolute left-[16%] right-[16%] top-5 h-px bg-gradient-to-r from-blue-400/70 via-blue-300/50 to-emerald-300/60" />
          {[
            { icon: FileText, label: "Booked", value: "LR issued", done: true },
            { icon: Truck, label: "In transit", value: "Vehicle moving", done: true },
            { icon: PackageCheck, label: "Delivered", value: "POD pending", done: false },
          ].map(({ icon: Icon, label, value, done }) => (
            <div key={label} className="relative">
              <span className={`relative z-10 grid h-10 w-10 place-items-center rounded-xl border ${done ? "border-emerald-200/20 bg-emerald-600 text-white" : "border-white/10 bg-[#244238] text-slate-400"}`}><Icon size={17} /></span>
              <p className="mt-3 text-xs font-bold text-slate-200">{label}</p>
              <p className="mt-1 text-[10px] text-slate-400">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-400/10 text-emerald-300"><MapPin size={16} /></span>
          <span className="min-w-0 flex-1"><span className="block truncate text-xs font-bold text-white">Mumbai <span className="px-1 text-blue-300">→</span> Pune</span><span className="mt-0.5 block text-[10px] text-slate-400">MH12 AB 4421 · Trip TR-1021</span></span>
          <ArrowRight size={15} className="text-slate-500" />
        </div>
      </div>
    </div>
  );
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-layout min-h-screen bg-slate-50">
      <div className="auth-layout-grid grid min-h-screen lg:grid-cols-2">
        <section className="auth-story relative hidden flex-col justify-between overflow-hidden p-10 text-white lg:flex xl:p-14">
          <div className="auth-story-glow pointer-events-none absolute inset-0" />
          <div className="relative z-10">
            <Logo href="/" className="[&_.text-navy]:text-white" />
          </div>
          <div className="relative z-10 mx-auto w-full max-w-[600px] py-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Made for transport operations
            </div>
            <h1 className="mt-6 max-w-[570px] font-display text-4xl font-bold leading-[1.08] tracking-[-0.04em] xl:text-[3.5rem]">
              From first booking to final delivery.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">
              Keep your documents, dispatch team and freight records moving together in one clear workspace.
            </p>
            <div className="mt-9"><OperationsPreview /></div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
              <span className="inline-flex items-center gap-1.5"><BadgeCheck size={14} className="text-emerald-400" /> Lorry receipts</span>
              <span className="inline-flex items-center gap-1.5"><BadgeCheck size={14} className="text-emerald-400" /> Fleet movement</span>
              <span className="inline-flex items-center gap-1.5"><BadgeCheck size={14} className="text-emerald-400" /> Billing & delivery</span>
            </div>
          </div>
          <div className="relative z-10 flex items-center justify-between text-xs text-slate-500">
            <span>Transweb · India</span>
            <Link href="/" className="font-semibold text-slate-300 transition hover:text-white">Back to site</Link>
          </div>
        </section>

        <main className="auth-main min-h-screen px-5 py-5 sm:px-8 lg:px-8 xl:px-12">
          <header className="flex items-center justify-between lg:justify-end">
            <div className="lg:hidden"><Logo href="/" /></div>
            <Link href="/" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-900">Back to site</Link>
          </header>
          <div className="auth-form-stage flex min-h-[calc(100vh-72px)] items-center justify-center py-5 sm:py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
