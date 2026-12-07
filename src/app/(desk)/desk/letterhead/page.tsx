"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { Button } from "@/components/ui/Button";
import {
  defaultLetterhead,
  readLetterhead,
  syncLetterheadFromUser,
  writeLetterhead,
  type Letterhead,
} from "@/lib/company";
import { ImagePlus, Save } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function LetterheadPage() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState<Letterhead>(defaultLetterhead());
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setForm(syncLetterheadFromUser(user));
    } else {
      setForm(readLetterhead());
    }
  }, [user]);

  const onLogo = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((f) => ({ ...f, logoUrl: String(reader.result || "") }));
    };
    reader.readAsDataURL(file);
  };

  const onSave = () => {
    writeLetterhead(form);
    updateProfile({
      name: form.contactName || user?.name || "",
      company: form.name || user?.company || "",
      email: form.email || user?.email || "",
      phone: form.phone || user?.phone || "",
      logoUrl: form.logoUrl,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="kicker">Office</div>
          <h1 className="display-title mt-2 text-3xl">Company letterhead</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Logo and registered company name appear on every downloaded bilty / LR.
          </p>
        </div>
        <Link href="/desk/bilty">
          <Button variant="outline" size="sm">
            Open bilty
          </Button>
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[28px] border border-line bg-panel p-6 shadow-soft">
          <h2 className="font-display text-xl font-bold text-navy">Brand on documents</h2>
          <label className="mt-5 flex cursor-pointer flex-col items-center justify-center gap-3 rounded-[24px] border border-dashed border-line bg-panel-soft px-4 py-8 text-center transition hover:border-accent/40">
            {form.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={form.logoUrl}
                alt="Company logo"
                className="h-24 w-24 rounded-2xl border border-line object-contain bg-white"
              />
            ) : (
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#122033] text-white">
                <ImagePlus size={22} />
              </span>
            )}
            <div>
              <div className="text-sm font-extrabold text-navy">Upload company logo</div>
              <div className="text-xs text-muted">PNG / JPG · shown on LR print</div>
            </div>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => onLogo(e.target.files?.[0] || null)}
            />
          </label>
          {form.logoUrl && (
            <button
              type="button"
              className="mt-3 text-xs font-bold text-accent hover:underline"
              onClick={() => setForm((f) => ({ ...f, logoUrl: null }))}
            >
              Remove logo
            </button>
          )}
        </section>

        <section className="rounded-[28px] border border-line bg-panel p-6 shadow-soft">
          <h2 className="font-display text-xl font-bold text-navy">Registered company details</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {(
              [
                ["name", "Registered company name", "One Vision Logistics"],
                ["contactName", "Full name (signatory)", "Priya Nair"],
                ["gstin", "GSTIN", "27AAAAA0000A1Z5"],
                ["phone", "Phone", "022 4000 1200"],
                ["email", "Email", "ops@onevision.in"],
                ["address", "Address", "Mumbai office address"],
                ["productName", "Product label", "TransWeb"],
              ] as const
            ).map(([key, label, ph]) => (
              <label key={key} className={key === "address" ? "sm:col-span-2" : ""}>
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted">
                  {label}
                </span>
                <input
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  placeholder={ph}
                  className="h-11 w-full rounded-2xl border border-line bg-panel-soft px-3 text-sm font-semibold outline-none ring-accent/25 focus:bg-panel focus:ring-4"
                />
              </label>
            ))}
            <label className="sm:col-span-2">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted">
                Declaration note
              </span>
              <textarea
                value={form.letterheadNote}
                onChange={(e) => setForm({ ...form, letterheadNote: e.target.value })}
                className="min-h-[90px] w-full rounded-2xl border border-line bg-panel-soft px-3 py-2.5 text-sm font-semibold outline-none ring-accent/25 focus:bg-panel focus:ring-4"
              />
            </label>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button variant="accent" onClick={onSave}>
              <Save size={16} /> Save letterhead
            </Button>
            {saved && (
              <span className="text-sm font-bold text-good">Saved — ready for bilty download</span>
            )}
          </div>
        </section>
      </div>

      <section className="rounded-[28px] border border-line bg-panel p-6 shadow-soft">
        <h2 className="font-display text-xl font-bold text-navy">Preview header</h2>
        <div className="mt-4 flex items-start gap-4 rounded-2xl border border-line bg-white p-4 text-[#172b3d]">
          {form.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={form.logoUrl} alt="" className="h-16 w-16 rounded-xl border object-contain" />
          ) : (
            <div className="grid h-16 w-16 place-items-center rounded-xl bg-[#122033] text-lg font-bold text-white">
              {form.name.slice(0, 2).toUpperCase()}
            </div>
          )}
          <div>
            <div className="font-display text-xl font-extrabold">{form.name}</div>
            <div className="text-sm font-semibold text-ink">
              Authorised by: {form.contactName || "—"}
            </div>
            <div className="text-sm text-muted">{form.address}</div>
            <div className="text-sm text-muted">
              Phone: {form.phone || "—"} · GSTIN: {form.gstin || "—"}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
