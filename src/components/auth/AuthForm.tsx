"use client";

import { Button } from "@/components/ui/Button";
import { useAuth } from "@/components/providers/AuthProvider";
import { DEMO_EMAIL, DEMO_PASSWORD, validateRegistration } from "@/lib/auth";
import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const { login, register } = useAuth();
  const router = useRouter();
  const [companyName, setCompanyName] = useState("");
  const [adminName, setAdminName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState(mode === "login" ? DEMO_EMAIL : "");
  const [password, setPassword] = useState(mode === "login" ? DEMO_PASSWORD : "");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const onLogoPick = (file?: File | null) => {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setError("Use PNG, JPG or WebP for logo");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setLogoUrl(String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setFieldErrors({});
    setLoading(true);

    try {
      if (mode === "login") {
        if (!email.trim() || !password) {
          setError("Enter your work email and password.");
          return;
        }
        const result = login(email, password);
        if (!result.ok) {
          setError(result.error ?? "Authentication failed");
          return;
        }
        router.push("/desk");
        return;
      }

      const errors = validateRegistration({
        companyName,
        adminName,
        email,
        phone,
        password,
        confirmPassword,
      });
      if (Object.keys(errors).length) {
        setFieldErrors(errors);
        setError(Object.values(errors)[0] || "Please fix the highlighted fields.");
        return;
      }

      const result = register({
        companyName,
        adminName,
        email,
        phone,
        password,
        logoUrl,
      });
      if (!result.ok) {
        setError(result.error ?? "Registration failed");
        return;
      }
      router.push("/desk");
    } finally {
      setLoading(false);
    }
  };

  const fieldHead = (label: string, hint: string) => (
    <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wide">
      <span className="text-muted">{label}</span>
      <em className="not-italic text-accent">{hint}</em>
    </div>
  );

  const inputClass =
    "h-12 w-full rounded-2xl border border-line bg-panel-soft px-4 text-sm font-semibold outline-none ring-accent/25 transition focus:border-accent focus:bg-panel focus:ring-4";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-lg rounded-[32px] border border-white/80 bg-white/95 p-7 shadow-lift backdrop-blur-xl sm:p-9"
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-line bg-panel-soft px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-accent">
        {mode === "login" ? "Welcome back" : "Create company"}
      </div>
      <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-[2rem]">
        {mode === "login" ? "Sign in to TransWeb" : "Register your transport company"}
      </h1>
      <p className="mt-2 text-sm text-muted">
        {mode === "login"
          ? "Use the same email and password from company registration."
          : "One form creates the company and owner login. Company name & logo print on bilty."}
      </p>
      {mode === "login" && (
        <p className="mt-3 rounded-2xl border border-dashed border-line bg-panel-soft px-3 py-2.5 text-sm text-muted">
          Demo · <span className="font-bold text-ink">{DEMO_EMAIL}</span> /{" "}
          <span className="font-bold text-ink">{DEMO_PASSWORD}</span>
        </p>
      )}

      <form onSubmit={onSubmit} className="mt-7 space-y-4" noValidate>
        {mode === "register" ? (
          <>
            <div className="rounded-2xl border border-line bg-panel-soft/50 p-4">
              <h2 className="mb-3 text-sm font-extrabold text-navy">Company details</h2>
              <div className="space-y-3">
                <label className="block">
                  {fieldHead("Company name", "Required")}
                  <input
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className={inputClass}
                    placeholder="e.g. Shree Transport Co."
                    required
                  />
                  <small className="mt-1 block text-xs text-muted">
                    Shown on LR, invoice and letterhead.
                  </small>
                  {fieldErrors.companyName && (
                    <small className="mt-1 block text-xs font-semibold text-accent">
                      {fieldErrors.companyName}
                    </small>
                  )}
                </label>

                <label className="block">
                  {fieldHead("Admin full name", "Required")}
                  <input
                    value={adminName}
                    onChange={(e) =>
                      setAdminName(e.target.value.replace(/[^A-Za-z .']/g, ""))
                    }
                    className={inputClass}
                    placeholder="Owner / admin name"
                    required
                  />
                  {fieldErrors.adminName && (
                    <small className="mt-1 block text-xs font-semibold text-accent">
                      {fieldErrors.adminName}
                    </small>
                  )}
                </label>

                <label className="block">
                  {fieldHead("Mobile number", "10 digits")}
                  <input
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    className={inputClass}
                    placeholder="9876543210"
                    inputMode="numeric"
                    required
                  />
                  <small className="mt-1 block text-xs text-muted">
                    Used for login recovery and payment checkout.
                  </small>
                  {fieldErrors.phone && (
                    <small className="mt-1 block text-xs font-semibold text-accent">
                      {fieldErrors.phone}
                    </small>
                  )}
                </label>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-panel-soft/50 p-4">
              <h2 className="mb-3 text-sm font-extrabold text-navy">Login details</h2>
              <div className="space-y-3">
                <label className="block">
                  {fieldHead("Work email", "Required")}
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                    placeholder="admin@company.com"
                    autoComplete="email"
                    required
                  />
                  {fieldErrors.email && (
                    <small className="mt-1 block text-xs font-semibold text-accent">
                      {fieldErrors.email}
                    </small>
                  )}
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    {fieldHead("Password", "Min 8")}
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={inputClass}
                      placeholder="Letters + numbers"
                      autoComplete="new-password"
                      minLength={8}
                      required
                    />
                    {fieldErrors.password && (
                      <small className="mt-1 block text-xs font-semibold text-accent">
                        {fieldErrors.password}
                      </small>
                    )}
                  </label>
                  <label className="block">
                    {fieldHead("Confirm password", "Required")}
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={inputClass}
                      placeholder="Repeat password"
                      autoComplete="new-password"
                      minLength={8}
                      required
                    />
                    {fieldErrors.confirmPassword && (
                      <small className="mt-1 block text-xs font-semibold text-accent">
                        {fieldErrors.confirmPassword}
                      </small>
                    )}
                  </label>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-panel-soft/50 p-4">
              <h2 className="mb-3 text-sm font-extrabold text-navy">
                Branding <span className="font-semibold text-muted">(optional)</span>
              </h2>
              <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-dashed border-line bg-panel px-4 py-4">
                <div className="grid h-16 w-16 place-items-center overflow-hidden rounded-2xl border border-line bg-panel-soft">
                  {logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={logoUrl} alt="Company logo preview" className="h-full w-full object-contain" />
                  ) : (
                    <ImagePlus size={22} strokeWidth={1.75} className="text-muted" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-extrabold text-navy">
                    {logoUrl ? "Logo ready" : "Company logo"}
                  </div>
                  <div className="text-xs text-muted">
                    PNG, JPG or WebP · prints on LR & visiting card
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <label className="cursor-pointer rounded-full border border-line bg-panel-soft px-3 py-1.5 text-xs font-bold text-navy hover:border-accent/40">
                      {logoUrl ? "Change logo" : "Upload logo"}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={(e) => {
                          onLogoPick(e.target.files?.[0]);
                          e.currentTarget.value = "";
                        }}
                      />
                    </label>
                    {logoUrl && (
                      <button
                        type="button"
                        className="text-xs font-bold text-accent hover:underline"
                        onClick={() => setLogoUrl(null)}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <label className="block">
              {fieldHead("Work email", "Required")}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                placeholder="you@company.com"
                autoComplete="username"
                required
              />
            </label>
            <label className="block">
              {fieldHead("Password", "Required")}
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
                placeholder="Your password"
                autoComplete="current-password"
                required
              />
            </label>
          </>
        )}

        {error && (
          <p className="rounded-2xl bg-accent-soft px-3 py-2.5 text-sm font-semibold text-accent-dark">
            {error}
          </p>
        )}

        <Button variant="accent" className="w-full" size="lg" disabled={loading}>
          {loading
            ? "Please wait…"
            : mode === "login"
              ? "Sign in to workspace →"
              : "Create company account →"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        {mode === "login" ? (
          <>
            New transporter?{" "}
            <Link href="/register" className="font-bold text-accent hover:underline">
              Create company
            </Link>
          </>
        ) : (
          <>
            Already registered?{" "}
            <Link href="/login" className="font-bold text-accent hover:underline">
              Sign in
            </Link>
          </>
        )}
      </p>
    </motion.div>
  );
}
