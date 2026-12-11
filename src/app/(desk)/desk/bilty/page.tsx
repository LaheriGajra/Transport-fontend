
import { LrPaper } from "@/components/desk/LrPaper";
import { useAuth } from "@/components/providers/AuthProvider";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { cn } from "@/lib/cn";
import {
  PAYMENT_TERMS,
  formatInr,
  readBilties,
  readLetterhead,
  syncLetterheadFromUser,
  writeBilties,
  type Bilty,
  type Letterhead,
  type LrCopy,
} from "@/lib/company";
import { workspaceStorageKey } from "@/lib/workspace";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Download,
  Eye,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Plus,
  Printer,
  Search,
  X,
} from "lucide-react";
import Link from "@/components/ui/Link";
import { useSearchParams } from "react-router-dom";
import { Suspense, useEffect, useMemo, useState } from "react";

const emptyForm = {
  issueDate: new Date().toISOString().slice(0, 10),
  tripRef: "",
  eway: "",
  consignor: "",
  consignee: "",
  consignorAddress: "",
  consignorGstin: "",
  consigneeAddress: "",
  consigneeGstin: "",
  billingParty: "",
  origin: "",
  destination: "",
  truck: "",
  transporter: "",
  driver: "",
  driverPhone: "",
  goodsDesc: "",
  packages: "",
  weight: "",
  freight: "",
  otherCharges: "0",
  declaredValue: "",
  advance: "0",
  paidBy: "To Pay",
  invoiceRef: "",
  remarks: "",
};

const STEPS = [
  { id: 1, label: "Parties & route", title: "Start with the shipment", hint: "Who is sending it, who is receiving it, and where is it going?" },
  { id: 2, label: "Vehicle & goods", title: "Add vehicle details", hint: "Connect the shipment to a truck, driver and goods description." },
  { id: 3, label: "Freight & review", title: "Review before you create", hint: "Add freight terms and check the key details on this receipt." },
] as const;

function BiltyContent() {
  const { user } = useAuth();
  const [search] = useSearchParams();
  const [items, setItems] = useState<Bilty[]>([]);
  const [letterhead, setLetterhead] = useState<Letterhead | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [showMore, setShowMore] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState<keyof typeof emptyForm | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [viewing, setViewing] = useState<Bilty | null>(null);
  const [copy, setCopy] = useState<LrCopy>("Default");
  const [ewayHint, setEwayHint] = useState(
    "Optional — enter 12 digits and Fetch to demo-fill fields."
  );
  const parties = items.flatMap((item) => [item.consignor, item.consignee, item.billingParty || ""]);
  const vehicles = items.map((item) => item.truck);
  const drivers = items.map((item) => item.driver);
  const cities = items.flatMap((item) => [item.origin, item.destination]);
  const lrSuggestions: Partial<Record<keyof typeof emptyForm, string[]>> = {
    consignor: [...parties, "Nova Traders", "Singh Exports"],
    consignee: [...parties, "Mehta Wholesale", "Ravi Stores"],
    billingParty: parties,
    truck: [...vehicles, "MH 12 AB 4421", "GJ 01 CD 1188"],
    driver: [...drivers, "Ramesh Patil", "Imran Sheikh"],
    transporter: [letterhead?.name || user?.company || "", "Shakti Transport"],
    origin: [...cities, "Mumbai", "Pune", "Surat", "Vadodara", "Bhiwandi", "Delhi"],
    destination: [...cities, "Mumbai", "Pune", "Surat", "Vadodara", "Bhiwandi", "Delhi"],
  };

  useEffect(() => {
    if (!modalOpen) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCreate();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  useEffect(() => {
    setItems(readBilties());
    if (user) {
      setLetterhead(syncLetterheadFromUser(user));
      setForm((f) => ({
        ...f,
        transporter: f.transporter || user.company,
      }));
    } else {
      setLetterhead(readLetterhead());
    }
  }, [user]);

  useEffect(() => {
    if (search.get("new") === "1") {
      setStep(1);
      setShowMore(false);
      setModalOpen(true);
    }
  }, [search]);

  const persist = (next: Bilty[]) => {
    setItems(next);
    writeBilties(next);
  };

  const rows = useMemo(() => {
    const q = query.toLowerCase().trim();
    return items.filter((b) => {
      const matchQ =
        !q ||
        [
          b.lrNumber,
          b.consignor,
          b.consignee,
          b.truck,
          b.origin,
          b.destination,
          b.eway,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q);
      const matchS = statusFilter === "all" || b.status === statusFilter;
      return matchQ && matchS;
    });
  }, [items, query, statusFilter]);

  const statuses = useMemo(
    () => ["all", ...Array.from(new Set(items.map((b) => b.status)))],
    [items]
  );

  const openCreate = () => {
    setForm({
      ...emptyForm,
      transporter: letterhead?.name || user?.company || "",
      issueDate: new Date().toISOString().slice(0, 10),
    });
    setStep(1);
    setShowMore(false);
    setEwayHint("Optional — enter 12 digits and Fetch to demo-fill fields.");
    setModalOpen(true);
  };

  const closeCreate = () => {
    setModalOpen(false);
    setStep(1);
  };

  const fetchEway = () => {
    const ewb = form.eway.replace(/\D/g, "").slice(0, 12);
    if (ewb.length !== 12) {
      setEwayHint("Enter a valid 12-digit e-way bill number first.");
      return;
    }
    setForm((prev) => ({
      ...prev,
      eway: ewb,
      consignor: prev.consignor || "AXIA PLASTICS PVT LTD",
      consignee: prev.consignee || "MEHTA FLEX LLP",
      origin: prev.origin || "Bhiwandi",
      destination: prev.destination || "Daman",
      goodsDesc: prev.goodsDesc || "Plastic raw material · HS 3901",
      packages: prev.packages || "800",
      weight: prev.weight || "20000 KGS",
      truck: prev.truck || "MH-04-AB-2291",
      transporter: prev.transporter || letterhead?.name || "Hired fleet",
    }));
    setEwayHint(`Demo fill loaded for EWB ${ewb}. Edit before save.`);
  };

  const canNextStep1 = Boolean(
    form.consignor.trim() &&
    form.consignee.trim() &&
    form.origin.trim() &&
    form.destination.trim()
  );
  const canCreateLr = Boolean(canNextStep1 && form.issueDate && form.goodsDesc.trim() && form.packages.trim() && form.freight !== "");

  const onSave = () => {
    if (!form.consignor.trim() || !form.consignee.trim()) return;
    const configuredNext = Number(localStorage.getItem(workspaceStorageKey("transweb-lr-next")));
    const latestNumber = items.reduce(
      (highest, item) => Math.max(highest, Number(item.lrNumber.match(/\d+/)?.[0]) || 0),
      24080,
    );
    const n = Number.isInteger(configuredNext) && configuredNext > 0 ? configuredNext : latestNumber + 1;
    localStorage.setItem(workspaceStorageKey("transweb-lr-next"), String(n + 1));
    const bilty: Bilty = {
      id: `b-${Date.now()}`,
      lrNumber: `LR-${n}`,
      tripRef: form.tripRef.trim(),
      issueDate: form.issueDate,
      consignor: form.consignor.trim(),
      consignee: form.consignee.trim(),
      consignorAddress: form.consignorAddress.trim(),
      consignorGstin: form.consignorGstin.trim().toUpperCase(),
      consigneeAddress: form.consigneeAddress.trim(),
      consigneeGstin: form.consigneeGstin.trim().toUpperCase(),
      billingParty: form.billingParty.trim(),
      origin: form.origin.trim(),
      destination: form.destination.trim(),
      truck: form.truck.trim(),
      transporter: form.transporter.trim() || letterhead?.name || "",
      goodsDesc: form.goodsDesc.trim(),
      packages: form.packages.trim(),
      weight: form.weight.trim(),
      freight: Number(form.freight || 0),
      otherCharges: Number(form.otherCharges || 0),
      declaredValue: Number(form.declaredValue || 0),
      advance: Number(form.advance || 0),
      paidBy: form.paidBy,
      driver: form.driver.trim(),
      driverPhone: form.driverPhone.trim(),
      eway: form.eway.trim(),
      invoiceRef: form.invoiceRef.trim(),
      remarks: form.remarks.trim(),
      status: "Open",
    };
    persist([bilty, ...items]);
    closeCreate();
    setForm(emptyForm);
    setViewing(bilty);
  };

  const shareMessage = viewing
    ? `Lorry Receipt ${viewing.lrNumber}\n${viewing.consignor} to ${viewing.consignee}\n${viewing.origin} to ${viewing.destination}\nVehicle: ${viewing.truck || "To be assigned"}\nFreight: ${formatInr(viewing.freight)}\nPlease see the attached receipt PDF.`
    : "";
  const shareOnWhatsApp = () => {
    if (!viewing) return;
    window.open(`https://wa.me/?text=${encodeURIComponent(shareMessage)}`, "_blank", "noopener,noreferrer");
  };
  const emailShareHref = viewing
    ? `mailto:?subject=${encodeURIComponent(`Lorry Receipt ${viewing.lrNumber}`)}&body=${encodeURIComponent(shareMessage)}`
    : "mailto:";

  const onExportCsv = () => {
    const header = [
      "LR No",
      "Date",
      "Consignor",
      "Consignee",
      "From",
      "To",
      "Truck",
      "Freight",
      "Status",
    ];
    const lines = rows.map((b) =>
      [
        b.lrNumber,
        b.issueDate,
        b.consignor,
        b.consignee,
        b.origin,
        b.destination,
        b.truck,
        b.freight,
        b.status,
      ]
        .map((v) => `"${String(v).replaceAll('"', '""')}"`)
        .join(",")
    );
    const blob = new Blob([[header.join(","), ...lines].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bilties-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const field = (
    label: string,
    key: keyof typeof emptyForm,
    opts?: { full?: boolean; type?: string; placeholder?: string; required?: boolean; hint?: string }
  ) => {
    const suggestions = [...new Set(lrSuggestions[key] || [])].filter(Boolean);
    const matching = suggestions.filter((item) => !form[key] || item.toLowerCase().includes(String(form[key]).toLowerCase())).slice(0, 6);
    const expanded = activeSuggestion === key && suggestions.length > 0;
    return (
      <label className={`lr-field ${opts?.full ? "sm:col-span-2" : ""}`}>
        <span className="mb-1.5 flex items-center justify-between gap-2 text-xs font-semibold text-ink">
          <span>{label}{opts?.required && <i className="ml-1 not-italic text-accent-dark">*</i>}</span>
          {opts?.hint && <em className="not-italic text-muted">{opts.hint}</em>}
        </span>
        {key === "remarks" ? (
          <textarea value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} placeholder={opts?.placeholder} className="lr-control min-h-[96px] w-full rounded-xl border border-line bg-panel-soft px-3.5 py-3 text-sm font-medium outline-none ring-accent/25 focus:bg-panel focus:ring-4" />
        ) : key === "paidBy" ? (
          <select value={form.paidBy} onChange={(e) => setForm({ ...form, paidBy: e.target.value })} className="lr-control h-12 w-full rounded-xl border border-line bg-panel-soft px-3.5 text-sm font-medium outline-none ring-accent/25 focus:bg-panel focus:ring-4">
            {PAYMENT_TERMS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        ) : (
          <div className="relative">
            <input
              type={opts?.type || "text"}
              value={form[key]}
              onChange={(e) => {
                let v = e.target.value;
                if (key === "eway") v = v.replace(/\D/g, "").slice(0, 12);
                if (key === "driverPhone") v = v.replace(/\D/g, "").slice(0, 10);
                if (["freight", "advance", "otherCharges", "declaredValue"].includes(key)) v = v.replace(/[^0-9.]/g, "");
                if (key === "consignorGstin" || key === "consigneeGstin") v = v.toUpperCase().slice(0, 15);
                setForm({ ...form, [key]: v });
              }}
              required={opts?.required}
              placeholder={opts?.placeholder}
              autoComplete="off"
              role={suggestions.length ? "combobox" : undefined}
              aria-expanded={suggestions.length ? expanded : undefined}
              aria-controls={suggestions.length ? `lr-${key}-suggestions` : undefined}
              onFocus={() => suggestions.length && setActiveSuggestion(key)}
              onBlur={() => window.setTimeout(() => setActiveSuggestion((active) => active === key ? null : active), 120)}
              className={`lr-control h-12 w-full rounded-xl border border-line bg-panel-soft px-3.5 text-sm font-medium outline-none ring-accent/25 focus:bg-panel focus:ring-4 ${suggestions.length ? "pr-10" : ""}`}
            />
            {suggestions.length > 0 && <button type="button" tabIndex={-1} aria-label={`Show ${label.toLowerCase()} suggestions`} onMouseDown={(event) => event.preventDefault()} onClick={() => setActiveSuggestion((active) => active === key ? null : key)} className="absolute inset-y-0 right-2 grid w-8 place-items-center rounded-lg text-muted transition hover:bg-accent-soft hover:text-accent-dark"><ChevronDown size={16} /></button>}
            {expanded && <div id={`lr-${key}-suggestions`} role="listbox" className="lr-suggestion-menu absolute left-0 right-0 top-[calc(100%+6px)] z-30 overflow-hidden rounded-xl border border-line bg-panel p-1.5 shadow-lift">
              <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-muted">{matching.length ? "Saved suggestions" : "No saved match"}</div>
              {matching.map((item) => <button key={item} type="button" role="option" aria-selected={form[key] === item} onMouseDown={(event) => event.preventDefault()} onClick={() => { setForm((current) => ({ ...current, [key]: item })); setActiveSuggestion(null); }} className="block w-full rounded-lg px-2.5 py-2 text-left text-sm font-medium text-ink hover:bg-accent-soft">{item}</button>)}
              <div className="border-t border-line px-2.5 py-2 text-[11px] text-muted">Type to add a new value.</div>
            </div>}
          </div>
        )}
      </label>
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="kicker">Documents</div>
          <h1 className="display-title mt-2 text-3xl">All LRs</h1>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Create a lorry receipt in 3 steps, then print or track the truck.
          </p>
        </div>
        <Button variant="accent" onClick={openCreate}>
          <Plus size={17} /> New LR
        </Button>
      </div>

      {letterhead && (
        <div className="flex flex-wrap items-center gap-3 rounded-[22px] border border-line bg-panel px-4 py-3 shadow-soft">
          {letterhead.logoUrl ? (
                  <img
              src={letterhead.logoUrl}
              alt=""
              className="h-11 w-11 rounded-xl border border-line object-contain"
            />
          ) : (
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#122033] text-xs font-bold text-white">
              {letterhead.name.slice(0, 2).toUpperCase()}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="text-sm font-extrabold text-navy">
              {letterhead.name || user?.company || "Your company"}
            </div>
            <div className="truncate text-xs text-muted">
              Prints on every LR download · GSTIN {letterhead.gstin || "—"}
            </div>
          </div>
          <Link
            href="/desk/letterhead"
            className="text-xs font-bold text-accent hover:underline"
          >
            Edit letterhead
          </Link>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 rounded-[24px] border border-line bg-panel/80 p-3 shadow-soft">
        <div className="relative min-w-[220px] flex-1">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search LR, party, truck…"
            className="h-11 w-full rounded-full border border-line bg-panel-soft pl-10 pr-4 text-sm outline-none ring-accent/20 focus:bg-panel focus:ring-4"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-11 rounded-full border border-line bg-panel px-4 text-sm font-bold"
        >
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s === "all" ? "All statuses" : s}
            </option>
          ))}
        </select>
        <Button variant="outline" size="sm" onClick={onExportCsv}>
          <Download size={15} /> Export
        </Button>
        <span className="rounded-full bg-panel-soft px-3 py-2 text-sm font-bold text-muted">
          {rows.length} LR{rows.length === 1 ? "" : "s"}
        </span>
      </div>

      <section className="overflow-hidden rounded-[28px] border border-line bg-panel shadow-soft">
        <div className="desk-scroll overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-panel-soft text-[11px] font-extrabold uppercase tracking-[0.12em] text-muted">
              <tr>
                <th className="px-4 py-4">LR No.</th>
                <th className="px-4 py-4">Parties</th>
                <th className="px-4 py-4">Route</th>
                <th className="px-4 py-4">Truck</th>
                <th className="px-4 py-4">Date</th>
                <th className="px-4 py-4">Freight</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-16 text-center">
                    <p className="text-sm font-semibold text-muted">
                      No LRs yet. Create your first lorry receipt.
                    </p>
                    <Button
                      variant="accent"
                      size="sm"
                      className="mt-3"
                      onClick={openCreate}
                    >
                      <Plus size={15} /> New LR
                    </Button>
                  </td>
                </tr>
              ) : (
                rows.map((b) => (
                  <tr
                    key={b.id}
                    className="border-t border-line/80 hover:bg-panel-soft/70"
                  >
                    <td className="px-4 py-3.5 font-extrabold text-navy">
                      {b.lrNumber}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-bold">{b.consignor}</div>
                      <div className="text-xs text-muted">{b.consignee}</div>
                    </td>
                    <td className="px-4 py-3.5 font-semibold">
                      {b.origin || "—"} → {b.destination || "—"}
                    </td>
                    <td className="px-4 py-3.5 font-semibold">
                      {b.truck || "—"}
                    </td>
                    <td className="px-4 py-3.5">{b.issueDate}</td>
                    <td className="px-4 py-3.5 font-extrabold">
                      {formatInr(b.freight)}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusPill value={b.status} />
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-bold hover:bg-panel-soft"
                          onClick={() => setViewing(b)}
                        >
                          <Eye size={13} /> View
                        </button>
                        <Link
                          href={`/desk/tracking?bilty=${b.id}`}
                          className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-bold hover:bg-panel-soft"
                        >
                          <MapPin size={13} /> Track
                        </Link>
                        <button
                          type="button"
                          className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1.5 text-xs font-bold text-white"
                          onClick={() => {
                            setCopy("Default");
                            setViewing(b);
                            setTimeout(() => window.print(), 250);
                          }}
                        >
                          <Printer size={13} /> Download
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <AnimatePresence>
        {modalOpen && (
          <div className="lr-create-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
            <motion.button
              type="button"
              aria-label="Close lorry receipt form"
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCreate}
            />
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12, scale: 0.99 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="lr-dialog-title"
              className="lr-create-dialog relative z-10 flex w-full max-w-[900px] flex-col overflow-hidden rounded-[24px] border border-line bg-panel shadow-lift"
              style={{ maxHeight: "min(90vh, 800px)" }}
            >
              <div className="flex shrink-0 items-start justify-between border-b border-line px-5 py-4">
                <div>
                  <div className="lr-dialog-kicker">NEW CONSIGNMENT</div>
                  <h2 id="lr-dialog-title" className="mt-1 font-display text-2xl font-bold tracking-tight text-navy">
                    Create a lorry receipt
                  </h2>
                  <p className="text-sm text-muted">
                    Step {step} of 3 · {STEPS[step - 1].label}
                  </p>
                </div>
                <button
                  type="button"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-muted transition hover:bg-panel-soft hover:text-navy"
                  onClick={closeCreate}
                  aria-label="Close form"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="lr-stepbar shrink-0 border-b border-line px-5 py-4 sm:px-7">
                <div className="grid gap-2 sm:grid-cols-3">
                  {STEPS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      disabled={s.id > step}
                      onClick={() => { if (s.id <= step) setStep(s.id); }}
                      className={cn(
                        "lr-step-button",
                        step === s.id
                          ? "is-current"
                          : step > s.id
                            ? "is-complete"
                            : "is-upcoming"
                      )}
                    >
                      <span className="lr-step-number">{step > s.id ? "✓" : s.id}</span>
                      <span className="lr-step-copy"><b>{s.label}</b><small>{s.hint}</small></span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lr-form-area desk-scroll min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
                <div className="lr-form-intro">
                  <span>STEP 0{step}</span>
                  <h3>{STEPS[step - 1].title}</h3>
                  <p>{STEPS[step - 1].hint}</p>
                </div>
                {step === 1 && (
                  <div className="space-y-4">
                    <div className="lr-fields grid gap-4 sm:grid-cols-2">
                      {field("Consignor", "consignor", {
                        required: true,
                        placeholder: "Sender / party name",
                      })}
                      {field("Consignee", "consignee", {
                        required: true,
                        placeholder: "Receiver / party name",
                      })}
                      {field("From", "origin", { placeholder: "Loading city", required: true })}
                      {field("To", "destination", {
                        placeholder: "Delivery city",
                        required: true,
                      })}
                      {field("LR date", "issueDate", { type: "date", required: true })}
                    </div>
                    {!canNextStep1 && <p className="lr-help-note text-xs leading-5">To continue, add the consignor, consignee, origin and destination. Vehicle details come next.</p>}
                    <button
                      type="button"
                      onClick={() => setShowMore((v) => !v)}
                      className="text-xs font-bold text-accent hover:underline"
                    >
                      {showMore ? "Hide extra shipment details" : "Add addresses, tax & billing details"}
                    </button>
                    {showMore && (
                      <div className="lr-fields grid gap-4 sm:grid-cols-2">
                        {field("Trip ref", "tripRef", {
                          placeholder: "TR-1021",
                          hint: "Optional",
                        })}
                        {field("Transporter", "transporter", {
                          placeholder:
                            letterhead?.name || "Company / hired fleet",
                        })}
                        {field("Consignor address", "consignorAddress", { full: true, placeholder: "Street, area, city and PIN code" })}
                        {field("Consignor GSTIN", "consignorGstin", { placeholder: "15-character GSTIN", hint: "Optional" })}
                        {field("Consignee address", "consigneeAddress", { full: true, placeholder: "Street, area, city and PIN code" })}
                        {field("Consignee GSTIN", "consigneeGstin", { placeholder: "15-character GSTIN", hint: "Optional" })}
                        {field("Billing party", "billingParty", { placeholder: "Defaults to consignor or consignee", hint: "Optional" })}
                      </div>
                    )}
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div className="lr-fields grid gap-4 sm:grid-cols-2">
                      {field("Truck number", "truck", {
                        placeholder: "MH-04-AB-2291",
                      })}
                      {field("Driver name", "driver")}
                      {field("Driver mobile", "driverPhone", {
                        placeholder: "9876543210",
                        hint: "10 digits",
                      })}
                      {field("Packages", "packages", { placeholder: "e.g. 800 cartons", required: true })}
                      {field("Weight", "weight", {
                        placeholder: "20000 KGS",
                      })}
                      {field("Product / material", "goodsDesc", {
                        full: true,
                        placeholder: "Goods description",
                        required: true,
                      })}
                    </div>
                    <div>
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted">
                        E-way bill · optional
                      </span>
                      <div className="flex flex-wrap gap-2">
                        <input
                          value={form.eway}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              eway: e.target.value.replace(/\D/g, "").slice(0, 12),
                            })
                          }
                          placeholder="12-digit EWB"
                          className="h-11 min-w-[200px] flex-1 rounded-2xl border border-line bg-panel-soft px-3 text-sm font-semibold outline-none ring-accent/25 focus:ring-4"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={fetchEway}
                          disabled={form.eway.replace(/\D/g, "").length !== 12}
                        >
                          Fetch & fill
                        </Button>
                      </div>
                      <p className="mt-2 text-xs text-muted">{ewayHint}</p>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <div className="lr-fields grid gap-4 sm:grid-cols-2">
                      {field("Freight (₹)", "freight", { placeholder: "Enter freight amount (enter 0 for FOC)", required: true, type: "number" })}
                      {field("Other charges (₹)", "otherCharges", { placeholder: "0", hint: "Optional" })}
                      {field("Advance (₹)", "advance", { placeholder: "0" })}
                      {field("Declared goods value (₹)", "declaredValue", { placeholder: "Optional", hint: "Optional" })}
                      {field("Payment status", "paidBy")}
                      {field("Invoice ref", "invoiceRef", {
                        placeholder: "Optional",
                        hint: "Optional",
                      })}
                      {field("Remarks", "remarks", {
                        full: true,
                        placeholder: "Delivery notes, insurance…",
                      })}
                    </div>
                    <div className="lr-review-card rounded-2xl border border-line bg-panel-soft px-4 py-3 text-sm">
                      <div className="font-extrabold text-navy">Receipt summary</div>
                      <div className="mt-1 text-muted">
                        {form.consignor || "—"} → {form.consignee || "—"}
                      </div>
                      <div className="text-muted">
                        {form.origin || "—"} → {form.destination || "—"} ·{" "}
                        {form.truck || "No truck"}
                      </div>
                      <div className="mt-1 font-bold text-ink">
                        Freight {formatInr(Number(form.freight || 0))} · Total {formatInr(Number(form.freight || 0) + Number(form.otherCharges || 0))} · Balance {formatInr(Math.max(0, Number(form.freight || 0) + Number(form.otherCharges || 0) - Number(form.advance || 0)))}
                      </div>
                    </div>
                    {!canCreateLr && <p className="lr-help-note text-xs leading-5">Add the sender, receiver, route, goods, package count and freight to create this receipt.</p>}
                  </div>
                )}
              </div>

              <div className="lr-dialog-footer flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-line bg-panel px-5 py-4 sm:px-7">
                <Button
                  variant="outline"
                  onClick={() => {
                    if (step === 1) closeCreate();
                    else setStep((s) => s - 1);
                  }}
                >
                  <ChevronLeft size={16} />
                  {step === 1 ? "Cancel" : "Back"}
                </Button>
                {step < 3 ? (
                  <Button
                    variant="accent"
                    className="lr-next-button"
                    disabled={step === 1 && !canNextStep1}
                    onClick={() => setStep((s) => s + 1)}
                  >
                    {step === 1 ? "Continue to vehicle" : "Continue to freight"} <ChevronRight size={16} />
                  </Button>
                ) : (
                  <Button
                    variant="accent"
                    className="lr-next-button"
                    onClick={onSave}
                    disabled={!canCreateLr}
                  >
                    <FileText size={16} /> Create lorry receipt
                  </Button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {viewing && letterhead && (
          <div className="print-root fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-[#0f1a2b]/50 p-4 backdrop-blur-sm sm:p-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="w-full max-w-4xl rounded-[28px] border border-line bg-panel shadow-lift"
            >
              <div className="no-print flex flex-wrap items-start justify-between gap-3 border-b border-line px-5 py-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-navy">
                    Lorry Receipt · {viewing.lrNumber}
                  </h2>
                  <p className="text-sm text-muted">
                    Pick a copy, then Print / Save PDF.
                  </p>
                </div>
                <button
                  type="button"
                  className="grid h-9 w-9 place-items-center rounded-full border border-line"
                  onClick={() => setViewing(null)}
                >
                  <X size={16} />
                </button>
              </div>

              <div className="no-print flex flex-wrap gap-2 px-5 pt-4">
                {(
                  [
                    "Default",
                    "Transporter",
                    "Consignor",
                    "Consignee",
                    "Driver",
                  ] as LrCopy[]
                ).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCopy(c)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                      copy === c
                        ? "bg-accent text-white"
                        : "border border-line bg-panel-soft text-ink"
                    }`}
                  >
                    {c} copy
                  </button>
                ))}
              </div>

              <div className="p-5">
                <LrPaper bilty={viewing} letterhead={letterhead} copy={copy} />
              </div>

              <div className="no-print flex flex-wrap items-center justify-between gap-2 border-t border-line px-5 py-4">
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" onClick={shareOnWhatsApp}><MessageCircle size={15} /> WhatsApp</Button>
                  <a className="inline-flex h-10 items-center gap-2 rounded-xl border border-line px-3 text-sm font-semibold text-ink transition hover:bg-panel-soft" href={emailShareHref}><Mail size={15} /> Email</a>
                </div>
                <div className="flex flex-wrap justify-end gap-2">
                <Button variant="outline" onClick={() => setViewing(null)}>
                  Close
                </Button>
                <Button variant="accent" onClick={() => window.print()}>
                  <Printer size={16} /> Print / Save PDF
                </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function BiltyPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-sm font-semibold text-muted">Loading LRs…</div>
      }
    >
      <BiltyContent />
    </Suspense>
  );
}
