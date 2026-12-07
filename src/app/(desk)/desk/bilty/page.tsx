"use client";

import { LrPaper } from "@/components/desk/LrPaper";
import { useAuth } from "@/components/providers/AuthProvider";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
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
import { AnimatePresence, motion } from "framer-motion";
import {
  Download,
  Eye,
  FileText,
  Plus,
  Printer,
  Search,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const emptyForm = {
  issueDate: new Date().toISOString().slice(0, 10),
  tripRef: "",
  eway: "",
  consignor: "",
  consignee: "",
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
  advance: "0",
  paidBy: "To Pay",
  invoiceRef: "",
  remarks: "",
};

export default function BiltyPage() {
  const { user } = useAuth();
  const [items, setItems] = useState<Bilty[]>([]);
  const [letterhead, setLetterhead] = useState<Letterhead | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [viewing, setViewing] = useState<Bilty | null>(null);
  const [copy, setCopy] = useState<LrCopy>("Default");
  const [ewayHint, setEwayHint] = useState(
    "Enter 12 digits, then Fetch — demo auto-fill for parties, route and goods."
  );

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
    setEwayHint(`Mock fill loaded for EWB ${ewb}. Edit any field before save.`);
  };

  const onSave = () => {
    if (!form.consignor.trim() || !form.consignee.trim()) return;
    const n = items.length + 1;
    const bilty: Bilty = {
      id: `b-${Date.now()}`,
      lrNumber: `LR-${24080 + n}`,
      tripRef: form.tripRef.trim(),
      issueDate: form.issueDate,
      consignor: form.consignor.trim(),
      consignee: form.consignee.trim(),
      origin: form.origin.trim(),
      destination: form.destination.trim(),
      truck: form.truck.trim(),
      transporter: form.transporter.trim() || letterhead?.name || "",
      goodsDesc: form.goodsDesc.trim(),
      packages: form.packages.trim(),
      weight: form.weight.trim(),
      freight: Number(form.freight || 0),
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
    setModalOpen(false);
    setForm(emptyForm);
    setViewing(bilty);
  };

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
    opts?: {
      full?: boolean;
      type?: string;
      placeholder?: string;
      required?: boolean;
      hint?: string;
    }
  ) => (
    <label className={opts?.full ? "sm:col-span-2" : ""}>
      <span className="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wide text-muted">
        <span>{label}</span>
        {opts?.required && <em className="not-italic text-accent">Required</em>}
        {opts?.hint && <em className="not-italic text-muted">{opts.hint}</em>}
      </span>
      {key === "remarks" ? (
        <textarea
          value={form[key]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          placeholder={opts?.placeholder}
          className="min-h-[88px] w-full rounded-2xl border border-line bg-panel-soft px-3 py-2.5 text-sm font-semibold outline-none ring-accent/25 focus:bg-panel focus:ring-4"
        />
      ) : key === "paidBy" ? (
        <select
          value={form.paidBy}
          onChange={(e) => setForm({ ...form, paidBy: e.target.value })}
          className="h-11 w-full rounded-2xl border border-line bg-panel-soft px-3 text-sm font-semibold outline-none ring-accent/25 focus:bg-panel focus:ring-4"
        >
          {PAYMENT_TERMS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={opts?.type || "text"}
          value={form[key]}
          onChange={(e) => {
            let v = e.target.value;
            if (key === "eway") v = v.replace(/\D/g, "").slice(0, 12);
            if (key === "driverPhone") v = v.replace(/\D/g, "").slice(0, 10);
            if (key === "freight" || key === "advance")
              v = v.replace(/[^0-9.]/g, "");
            setForm({ ...form, [key]: v });
          }}
          placeholder={opts?.placeholder}
          className="h-11 w-full rounded-2xl border border-line bg-panel-soft px-3 text-sm font-semibold outline-none ring-accent/25 focus:bg-panel focus:ring-4"
        />
      )}
    </label>
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="kicker">Documents</div>
          <h1 className="display-title mt-2 text-3xl">LR / Bilty</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Full lorry receipt with parties, route, goods, freight, e-way and
            print-ready company letterhead.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/desk/letterhead">
            <Button variant="outline" size="sm">
              Company letterhead
            </Button>
          </Link>
          <Button variant="accent" onClick={() => setModalOpen(true)}>
            <Plus size={17} /> New bilty
          </Button>
        </div>
      </div>

      {letterhead && (
        <div className="flex flex-wrap items-center gap-3 rounded-[22px] border border-line bg-panel px-4 py-3 shadow-soft">
          {letterhead.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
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
              Full name:{" "}
              <span className="font-bold text-ink">
                {letterhead.contactName || user?.name || "—"}
              </span>
              {" · "}
              Printed on every downloaded LR · GSTIN {letterhead.gstin || "—"}
            </div>
          </div>
          <Link href="/desk/letterhead" className="text-xs font-bold text-accent hover:underline">
            Edit logo & name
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
            placeholder="Search LR, consignor, truck, e-way…"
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
          <Download size={15} /> Export CSV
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
              {rows.map((b) => (
                <tr key={b.id} className="border-t border-line/80 hover:bg-panel-soft/70">
                  <td className="px-4 py-3.5 font-extrabold text-navy">{b.lrNumber}</td>
                  <td className="px-4 py-3.5">
                    <div className="font-bold">{b.consignor}</div>
                    <div className="text-xs text-muted">{b.consignee}</div>
                  </td>
                  <td className="px-4 py-3.5 font-semibold">
                    {b.origin || "—"} → {b.destination || "—"}
                  </td>
                  <td className="px-4 py-3.5 font-semibold">{b.truck || "—"}</td>
                  <td className="px-4 py-3.5">{b.issueDate}</td>
                  <td className="px-4 py-3.5 font-extrabold">{formatInr(b.freight)}</td>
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
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
            <motion.button
              type="button"
              aria-label="Close"
              className="absolute inset-0 bg-[#0f1a2b]/45 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border border-line bg-panel shadow-lift"
              style={{ maxHeight: "min(90vh, 880px)" }}
            >
              <div className="flex shrink-0 items-start justify-between border-b border-line px-5 py-4">
                <div>
                  <div className="kicker">Lorry receipt</div>
                  <h2 className="font-display text-2xl font-bold text-navy">
                    Create Bilty / LR
                  </h2>
                  <p className="text-sm text-muted">
                    Parties, route, goods, freight · company logo prints on download
                  </p>
                </div>
                <button
                  type="button"
                  className="grid h-9 w-9 place-items-center rounded-full border border-line"
                  onClick={() => setModalOpen(false)}
                >
                  <X size={16} />
                </button>
              </div>

              <div className="desk-scroll min-h-0 flex-1 space-y-5 overflow-y-auto p-5 pb-6">
                <section className="rounded-2xl border border-line bg-panel-soft/60 p-4">
                  <div className="mb-3 font-extrabold text-navy">1. LR header</div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {field("LR date", "issueDate", { type: "date" })}
                    {field("Trip ref", "tripRef", {
                      placeholder: "TR-1021",
                      hint: "Optional",
                    })}
                    <div className="sm:col-span-2">
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted">
                        E-way bill · 12 digits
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
                          placeholder="Enter 12-digit EWB"
                          className="h-11 min-w-[200px] flex-1 rounded-2xl border border-line bg-panel px-3 text-sm font-semibold outline-none ring-accent/25 focus:ring-4"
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
                </section>

                <section className="rounded-2xl border border-line bg-panel-soft/60 p-4">
                  <div className="mb-3 font-extrabold text-navy">2. Parties</div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {field("Consignor", "consignor", {
                      required: true,
                      placeholder: "AXIA PLASTICS",
                    })}
                    {field("Consignee", "consignee", {
                      required: true,
                      placeholder: "MEHTA FLEX LLP",
                    })}
                  </div>
                </section>

                <section className="rounded-2xl border border-line bg-panel-soft/60 p-4">
                  <div className="mb-3 font-extrabold text-navy">3. Movement</div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {field("From", "origin", { placeholder: "Bhiwandi" })}
                    {field("To", "destination", { placeholder: "Daman" })}
                    {field("Truck number", "truck", { placeholder: "MH-04-AB-2291" })}
                    {field("Transporter", "transporter", {
                      placeholder: letterhead?.name || "Company / hired fleet",
                    })}
                    {field("Driver name", "driver")}
                    {field("Driver mobile", "driverPhone", {
                      placeholder: "9876543210",
                      hint: "10 digits",
                    })}
                  </div>
                </section>

                <section className="rounded-2xl border border-line bg-panel-soft/60 p-4">
                  <div className="mb-3 font-extrabold text-navy">4. Goods & freight</div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {field("Product / material", "goodsDesc", {
                      full: true,
                      placeholder: "Goods description / invoice ref",
                    })}
                    {field("Packages / articles", "packages", { placeholder: "800" })}
                    {field("Weight", "weight", { placeholder: "20000 KGS" })}
                    {field("Freight (₹)", "freight", { placeholder: "0" })}
                    {field("Advance (₹)", "advance", { placeholder: "0" })}
                    {field("Payment status", "paidBy")}
                    {field("Invoice ref", "invoiceRef", { placeholder: "INV-8821" })}
                    {field("Other remarks", "remarks", {
                      full: true,
                      placeholder: "Delivery type, insurance, special instructions",
                    })}
                  </div>
                </section>
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-line bg-panel px-5 py-4 shadow-[0_-8px_24px_rgba(16,28,46,0.06)]">
                <div className="text-sm text-muted">
                  <b className="text-navy">₹1</b> platform fee note · freight on party ledger
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    variant="accent"
                    onClick={onSave}
                    disabled={!form.consignor.trim() || !form.consignee.trim()}
                  >
                    <FileText size={16} /> Save bilty
                  </Button>
                </div>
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
                    Choose copy type, then Print / Save PDF — shows your company logo & name.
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

              <div className="no-print flex flex-wrap justify-end gap-2 border-t border-line px-5 py-4">
                <Button variant="outline" onClick={() => setViewing(null)}>
                  Close
                </Button>
                <Button variant="accent" onClick={() => window.print()}>
                  <Printer size={16} /> Print / Save PDF
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
