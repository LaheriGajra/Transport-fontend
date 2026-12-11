import { Button } from "@/components/ui/Button";
import { useAuth } from "@/components/providers/AuthProvider";
import { DEMO_EMAIL, DEMO_PASSWORD, validateRegistration } from "@/lib/auth";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, ImagePlus } from "lucide-react";
import Link from "@/components/ui/Link";
import { useNavigate } from "react-router-dom";
import { useState, type FormEvent, type ReactNode } from "react";

type Step = 1 | 2;

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-[13px] font-semibold text-slate-700">{label}</label>
        {hint && <span className="text-[11px] font-medium text-slate-400">{hint}</span>}
      </div>
      {children}
      {error && <p className="text-xs font-medium text-red-600" role="alert">{error}</p>}
    </div>
  );
}

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>(1);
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
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const inputClass =
    "h-12 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

  const clearFieldError = (field: string) => {
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const onLogoPick = (file?: File | null) => {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setError("Choose a PNG, JPG or WebP image.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError("Choose an image smaller than 2 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setLogoUrl(String(reader.result || ""));
      setError("");
    };
    reader.readAsDataURL(file);
  };

  const validateCompanyStep = () => {
    const errors: Record<string, string> = {};
    if (companyName.trim().length < 2) errors.companyName = "Enter your transport company name.";
    if (!/^[A-Za-z][A-Za-z .']{1,79}$/.test(adminName.trim())) errors.adminName = "Enter the owner or administrator's full name.";
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, "").slice(-10))) errors.phone = "Enter a valid 10-digit Indian mobile number.";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (mode === "register" && step === 1) {
      if (validateCompanyStep()) setStep(2);
      return;
    }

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
          setError(result.error ?? "We could not sign you in. Check your details and try again.");
          return;
        }
        navigate("/desk");
        return;
      }

      const errors = validateRegistration({ companyName, adminName, email, phone, password, confirmPassword });
      if (Object.keys(errors).length) {
        setFieldErrors(errors);
        return;
      }

      const result = register({ companyName, adminName, email, phone, password, logoUrl });
      if (!result.ok) {
        setError(result.error ?? "We could not create your workspace. Please try again.");
        return;
      }
      navigate("/desk");
    } finally {
      setLoading(false);
    }
  };

  const registerHeading = step === 1 ? "Tell us about your company" : "Create your login";

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`auth-form-card w-full rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,.08)] sm:p-7 ${mode === "register" ? "auth-form-card-register" : "max-w-[470px]"}`}
    >
      {mode === "register" ? (
        <>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">Set up your workspace</p>
              <h1 className="mt-2 font-display text-[1.7rem] font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
                {registerHeading}
              </h1>
              <p className="mt-2 max-w-md text-sm leading-5 text-slate-500">
                {step === 1 ? "Start with your business and the person who runs it." : "Add the email and password you will use to sign in."}
              </p>
            </div>
            <div className="hidden shrink-0 rounded-xl bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 sm:block">
              STEP {step} OF 2
            </div>
          </div>

          <div className="mt-5" aria-label={`Step ${step} of 2`}>
            <div className="flex items-center gap-2">
              <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? "bg-blue-600" : "bg-slate-200"}`} />
              <div className={`h-1.5 flex-1 rounded-full ${step === 2 ? "bg-blue-600" : "bg-slate-200"}`} />
            </div>
            <div className="mt-2 flex justify-between text-[11px] font-medium">
              <span className={step === 1 ? "text-blue-700" : "text-slate-400"}>Company details</span>
              <span className={step === 2 ? "text-blue-700" : "text-slate-400"}>Login details</span>
            </div>
          </div>
        </>
      ) : (
        <>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">Welcome back</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">Sign in to your desk</h1>
          <p className="mt-2 text-sm leading-5 text-slate-500">Use your company email and password to continue.</p>
          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50/70 px-3.5 py-3">
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-800">Exploring the demo?</p>
              <p className="mt-0.5 truncate text-[11px] text-slate-500">{DEMO_EMAIL} · {DEMO_PASSWORD}</p>
            </div>
            <button
              type="button"
              onClick={() => { setEmail(DEMO_EMAIL); setPassword(DEMO_PASSWORD); }}
              className="shrink-0 rounded-lg bg-white px-3 py-2 text-xs font-bold text-blue-700 shadow-sm ring-1 ring-blue-100 transition hover:bg-blue-100"
            >
              Use demo
            </button>
          </div>
        </>
      )}

      <form onSubmit={onSubmit} className="mt-5 space-y-4" noValidate>
        {mode === "register" && step === 1 && (
          <div className="space-y-3.5">
            <Field id="company-name" label="Company or transport name" error={fieldErrors.companyName}>
              <input
                id="company-name"
                autoFocus
                value={companyName}
                onChange={(event) => { setCompanyName(event.target.value); clearFieldError("companyName"); }}
                className={inputClass}
                placeholder="e.g. Shree Transport Co."
                autoComplete="organization"
                aria-invalid={Boolean(fieldErrors.companyName)}
              />
            </Field>
            <Field id="owner-name" label="Owner or administrator" error={fieldErrors.adminName}>
              <input
                id="owner-name"
                value={adminName}
                onChange={(event) => { setAdminName(event.target.value.replace(/[^A-Za-z .']/g, "")); clearFieldError("adminName"); }}
                className={inputClass}
                placeholder="Full name"
                autoComplete="name"
                aria-invalid={Boolean(fieldErrors.adminName)}
              />
            </Field>
            <Field id="mobile-number" label="Mobile number" hint="10 digits" error={fieldErrors.phone}>
              <div className="flex h-12 overflow-hidden rounded-xl border border-slate-200 bg-white focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
                <span className="flex items-center border-r border-slate-200 px-3 text-sm font-semibold text-slate-500">+91</span>
                <input
                  id="mobile-number"
                  value={phone}
                  onChange={(event) => { setPhone(event.target.value.replace(/\D/g, "").slice(0, 10)); clearFieldError("phone"); }}
                  className="min-w-0 flex-1 px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  placeholder="98765 43210"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  aria-invalid={Boolean(fieldErrors.phone)}
                />
                {phone.length === 10 && <span className="flex items-center pr-3 text-emerald-600"><Check size={17} /></span>}
              </div>
            </Field>
            <p className="rounded-lg bg-slate-50 px-3 py-2.5 text-xs leading-5 text-slate-500">
              Your company name will appear on lorry receipts and invoices. You can update these details later.
            </p>
          </div>
        )}

        {mode === "register" && step === 2 && (
          <div className="space-y-3.5">
            <Field id="register-email" label="Work email" error={fieldErrors.email}>
              <input
                id="register-email"
                autoFocus
                type="email"
                value={email}
                onChange={(event) => { setEmail(event.target.value); clearFieldError("email"); }}
                className={inputClass}
                placeholder="you@company.com"
                autoComplete="email"
                aria-invalid={Boolean(fieldErrors.email)}
              />
            </Field>
            <Field id="register-password" label="Password" hint="8+ characters, with letters and numbers" error={fieldErrors.password}>
              <div className="relative">
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => { setPassword(event.target.value); clearFieldError("password"); }}
                  className={`${inputClass} pr-12`}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  aria-invalid={Boolean(fieldErrors.password)}
                />
                <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-slate-400 hover:text-slate-700" aria-label={showPassword ? "Hide password" : "Show password"}>
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </Field>
            <Field id="confirm-password" label="Confirm password" error={fieldErrors.confirmPassword}>
              <div className="relative">
                <input
                  id="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(event) => { setConfirmPassword(event.target.value); clearFieldError("confirmPassword"); }}
                  className={`${inputClass} pr-12`}
                  placeholder="Enter it again"
                  autoComplete="new-password"
                  aria-invalid={Boolean(fieldErrors.confirmPassword)}
                />
                <button type="button" onClick={() => setShowConfirmPassword((value) => !value)} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-slate-400 hover:text-slate-700" aria-label={showConfirmPassword ? "Hide password" : "Show password"}>
                  {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </Field>

            <div className="flex items-center gap-3 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-3 py-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-lg border border-slate-200 bg-white text-slate-400">
                {logoUrl ? <img src={logoUrl} alt="Company logo preview" className="h-full w-full object-contain" /> : <ImagePlus size={18} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold text-slate-700">Company logo <span className="font-normal text-slate-400">· optional</span></span>
                <span className="mt-0.5 block text-[10px] text-slate-500">PNG, JPG or WebP · up to 2 MB</span>
              </span>
              <label className="shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700">
                {logoUrl ? "Change" : "Upload"}
                <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(event) => { onLogoPick(event.target.files?.[0]); event.currentTarget.value = ""; }} />
              </label>
            </div>
          </div>
        )}

        {mode === "login" && (
          <div className="space-y-4">
            <Field id="login-email" label="Work email">
              <input id="login-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} className={inputClass} placeholder="you@company.com" autoComplete="username" />
            </Field>
            <Field id="login-password" label="Password">
              <div className="relative">
                <input id="login-password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} className={`${inputClass} pr-12`} placeholder="Your password" autoComplete="current-password" />
                <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-slate-400 hover:text-slate-700" aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
              </div>
            </Field>
          </div>
        )}

        {error && <p className="rounded-xl border border-red-100 bg-red-50 px-3.5 py-3 text-sm font-medium text-red-700" role="alert">{error}</p>}

        <div className="flex gap-2 pt-1">
          {mode === "register" && step === 2 && (
            <Button type="button" variant="outline" className="shrink-0" onClick={() => { setError(""); setFieldErrors({}); setStep(1); }}>
              <ArrowLeft size={16} /> Back
            </Button>
          )}
          <Button type="submit" variant="accent" className="w-full" size="lg" disabled={loading}>
            {loading ? "Please wait..." : mode === "login" ? "Sign in to your desk" : step === 1 ? <>Continue <ArrowRight size={17} /></> : <>Create workspace <ArrowRight size={17} /></>}
          </Button>
        </div>
        {mode === "register" && step === 2 && <p className="text-center text-[11px] leading-4 text-slate-400">By creating a workspace, you agree to use accurate company details.</p>}
      </form>

      <p className="mt-5 border-t border-slate-100 pt-4 text-center text-sm text-slate-500">
        {mode === "login" ? (
          <>New to Transweb? <Link href="/register" className="font-semibold text-blue-700 hover:text-blue-800">Create a workspace</Link></>
        ) : (
          <>Already have a workspace? <Link href="/login" className="font-semibold text-blue-700 hover:text-blue-800">Sign in</Link></>
        )}
      </p>
    </motion.section>
  );
}
