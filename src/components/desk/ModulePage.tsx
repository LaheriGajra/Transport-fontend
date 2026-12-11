
import { useRecords } from "@/components/providers/RecordsProvider";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { cn } from "@/lib/cn";
import { moduleConfigs, type ModuleKey } from "@/lib/modules";
import { workspaceStorageKey } from "@/lib/workspace";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Pencil, Plus, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { RecordRow } from "@/lib/demo-data";

function settlementCells(values: Record<string, string>, id: string) {
  const amount = (label: string) => Number(values[label] || 0) || 0;
  const partyFreight = amount("Party freight amount (₹)");
  const partyReceived = amount("Received from party (₹)");
  const transporterFreight = amount("Transporter freight amount (₹)");
  const transporterPaid = amount("Paid to transporter (₹)");
  const driverPay = amount("Driver pay amount (₹)");
  const driverPaid = amount("Paid to driver (₹)");
  const expenses = amount("Trip expenses (₹)");
  const partyDue = Math.max(0, partyFreight - partyReceived);
  const transporterDue = Math.max(0, transporterFreight - transporterPaid);
  const driverDue = Math.max(0, driverPay - driverPaid);
  const commission = partyFreight - transporterFreight - driverPay - expenses;
  const cash = partyReceived - transporterPaid - driverPaid - expenses;
  const dueStatus = partyDue + transporterDue + driverDue > 0 ? "Partly settled" : "Settled";
  return [
    id,
    values["LR / trip reference"] || "â€”",
    values["Customer / party"] || "â€”",
    String(partyFreight), String(partyReceived), values["Party payment mode"] || "â€”", String(partyDue),
    values["Transporter name"] || "â€”",
    String(transporterFreight), String(transporterPaid), values["Transporter payment mode"] || "â€”", String(transporterDue),
    values["Driver name"] || "â€”",
    String(driverPay), String(driverPaid), values["Driver payment mode"] || "â€”", String(driverDue),
    String(expenses), String(commission), String(cash), values["Updated date"] || "â€”", values.Notes || "â€”", dueStatus,
  ];
}

function valuesForEdit(moduleKey: ModuleKey, row: RecordRow, fields: string[], hasId: boolean) {
  if (moduleKey === "settlements") {
    const positions: Record<string, number> = {
      "LR / trip reference": 1, "Customer / party": 2, "Party freight amount (₹)": 3,
      "Received from party (₹)": 4, "Party payment mode": 5, "Transporter name": 7,
      "Transporter freight amount (₹)": 8, "Paid to transporter (₹)": 9, "Transporter payment mode": 10,
      "Driver name": 12, "Driver pay amount (₹)": 13, "Paid to driver (₹)": 14,
      "Driver payment mode": 15, "Trip expenses (₹)": 17, "Updated date": 20, Notes: 21,
    };
    return Object.fromEntries(fields.map((field) => [field, row.cells[positions[field]] === "â€”" ? "" : row.cells[positions[field]] || ""]));
  }
  return Object.fromEntries(fields.map((field, index) => [field, row.cells[index + (hasId ? 1 : 0)] === "â€”" ? "" : row.cells[index + (hasId ? 1 : 0)] || ""]));
}

function optionsForField(field: string, moduleKey: ModuleKey) {
  const value = field.toLowerCase();
  if (value === "status") {
    if (moduleKey === "marketplace") return ["Available", "Matching", "Booked", "Closed"];
    if (moduleKey === "maintenance") return ["Scheduled", "In progress", "Completed", "Due soon"];
    if (moduleKey === "bids") return ["Draft", "Submitted", "Awaiting review", "Accepted", "Declined"];
    return ["Open", "Pending", "Confirmed", "Completed", "Paid", "Cancelled"];
  }
  if (value === "post type") return ["Truck available", "Load needed"];
  if (value === "role") return ["Admin", "Operations", "Dispatch", "Accounts", "Read only"];
  if (/payment mode/.test(value)) return ["Cash", "UPI", "NEFT / RTGS", "IMPS", "Cheque"];
  if (value === "payment terms") return ["Paid", "To Pay", "To be billed"];
  if (value === "party type") return ["Customer", "Supplier", "Transporter", "Broker", "Customer & supplier"];
  if (value === "access scope") return ["All workspace tools", "Operations & movement", "Accounts", "Read only"];
  if (value === "verification") return ["Pending", "Proof received", "Verified", "Issue reported"];
  if (value === "type" && moduleKey === "credit-notes") return ["Credit note", "Debit note"];
  return null;
}

function suggestionsForField(field: string, get: (key: string) => { cells: string[] }[]) {
  const value = field.toLowerCase();
  const suggestions: string[] = [];
  if (/customer|party|payer|supplier|transporter|consignor|consignee|workshop|partner|business/.test(value)) {
    for (const row of get("parties")) if (row.cells[1]) suggestions.push(row.cells[1]);
    for (const row of get("directory")) if (row.cells[1]) suggestions.push(row.cells[1]);
  }
  if (/vehicle|truck/.test(value)) for (const row of get("fleet")) if (row.cells[1]) suggestions.push(row.cells[1]);
  if (/driver/.test(value)) {
    for (const row of get("fleet")) if (row.cells[3]) suggestions.push(row.cells[3]);
    for (const row of get("attendance")) if (row.cells[1]) suggestions.push(row.cells[1]);
  }
  if (/branch/.test(value)) for (const row of get("branches")) if (row.cells[1]) suggestions.push(row.cells[1]);
  if (/trip/.test(value)) for (const row of get("trips")) if (row.cells[0]) suggestions.push(row.cells[0]);
  if (/lr|invoice/.test(value)) {
    for (const row of get("bilty")) if (row.cells[0]) suggestions.push(row.cells[0]);
    for (const row of get("billing")) if (row.cells[0]) suggestions.push(row.cells[0]);
  }
  if (/city|origin|destination|pickup|delivery location/.test(value)) {
    const knownCities = ["Mumbai", "Pune", "Surat", "Vadodara", "Ahmedabad", "Jaipur", "Delhi", "Bhiwandi", "Nagpur", "Indore", "Raipur"];
    suggestions.push(...knownCities);
    for (const row of get("parties")) if (row.cells[3]) suggestions.push(row.cells[3]);
    for (const row of get("directory")) if (row.cells[3]) suggestions.push(row.cells[3]);
  }
  return [...new Set(suggestions)].filter(Boolean).slice(0, 80);
}

export function ModulePage({ moduleKey }: { moduleKey: ModuleKey }) {
  const config = moduleConfigs[moduleKey];
  const { get, add, update } = useRecords();
  const rows = get(moduleKey);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<RecordRow | null>(null);
  const [formError, setFormError] = useState("");
  const startCreate = () => { setEditing(null); setValues({}); setFormError(""); setOpen(true); };
  const startEdit = (row: RecordRow) => { setEditing(row); setValues(valuesForEdit(moduleKey, row, config.fields, /\b(id|no\.?|number|voucher|reference)\b/i.test(config.columns[0]))); setFormError(""); setOpen(true); };

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return rows;
    return rows.filter((r) => r.cells.join(" ").toLowerCase().includes(q));
  }, [rows, query]);

  if (!config) {
    return <div className="text-muted">Unknown module</div>;
  }

  const onCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const requiredFields = config.requiredFields ?? [config.fields[0]];
    const missing = requiredFields.filter((field) => !values[field]?.trim());
    const invalidPhone = config.fields.find((field) => /phone|mobile/i.test(field) && values[field]?.trim() && !/^\d{10}$/.test(values[field].replace(/\D/g, "")));
    if (missing.length) {
      setFormError(`Complete the required fields: ${missing.join(", ")}.`);
      return;
    }
    if (invalidPhone) {
      setFormError(`${invalidPhone} must contain 10 digits.`);
      return;
    }
    setFormError("");
    const fields = config.fields.map((field) => values[field] || "—");
    const firstColumnIsId = /\b(id|no\.?|number|voucher|reference)\b/i.test(config.columns[0]);
    let cells = editing
      ? (firstColumnIsId ? [editing.cells[0], ...fields] : fields)
      : (firstColumnIsId ? [`New ${config.singular}`, ...fields] : fields);
    if (moduleKey === "settlements") {
      cells = settlementCells(values, editing?.cells[0] || `SET-${Date.now()}`);
    } else if (moduleKey === "billing" && !editing) {
      const configured = Number(localStorage.getItem(workspaceStorageKey("transweb-invoice-next")));
      const latest = rows.reduce((max, row) => Math.max(max, Number(row.cells[0]?.match(/\d+/)?.[0]) || 0), 901);
      const invoiceNumber = Number.isInteger(configured) && configured > 0 ? configured : latest + 1;
      cells = [`INV-${invoiceNumber}`, ...fields];
      localStorage.setItem(workspaceStorageKey("transweb-invoice-next"), String(invoiceNumber + 1));
    }
    if (editing) update(moduleKey, editing.id, cells, cells[cells.length - 1]);
    else add(moduleKey, cells, moduleKey === "settlements" ? cells[cells.length - 1] : "Open");
    setEditing(null);
    setValues({});
    setOpen(false);
  };

  const exportCsv = () => {
    const escape = (value: string) => `"${value.replaceAll('"', '""')}"`;
    const lines = [
      config.columns.map(escape).join(","),
      ...filtered.map((row) => config.columns.map((_, index) => escape(row.cells[index] ?? "")).join(",")),
    ];
    const file = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${moduleKey}-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="kicker">{config.group}</div>
          <h1 className="display-title mt-2 text-3xl">{config.title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">{config.subtitle}</p>
        </div>
        <Button variant="accent" onClick={startCreate}>
          <Plus size={17} /> New {config.singular}
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-panel p-3 shadow-soft">
        <div className="relative min-w-[220px] flex-1">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${config.title.toLowerCase()}Ã¢â‚¬Â¦`}
            className="h-11 w-full rounded-xl border border-line bg-panel-soft pl-10 pr-4 text-sm outline-none ring-accent/20 focus:bg-panel focus:ring-4"
          />
        </div>
        <Button variant="outline" size="sm" onClick={exportCsv} disabled={filtered.length === 0}>
          <Download size={15} /> Export
        </Button>
        <span className="rounded-full bg-panel-soft px-3 py-2 text-sm font-bold text-muted">
          {filtered.length} record{filtered.length === 1 ? "" : "s"}
        </span>
      </div>

      <section className="overflow-hidden rounded-[28px] border border-line bg-panel shadow-soft">
        <div className="desk-scroll overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-gradient-to-r from-panel-soft to-panel text-[11px] font-extrabold uppercase tracking-[0.12em] text-muted">
              <tr>
                {config.columns.map((c) => (
                  <th key={c} className="whitespace-nowrap px-4 py-4">
                    {c}
                  </th>
                ))}
                <th className="whitespace-nowrap px-4 py-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={config.columns.length + 1}
                    className="px-4 py-20 text-center text-muted"
                  >
                    <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-panel-soft text-accent">
                      <Plus size={18} />
                    </div>
                    No records yet. Create your first {config.singular.toLowerCase()}.
                  </td>
                </tr>
              ) : (
                filtered.map((row, idx) => (
                  <motion.tr
                    key={row.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(idx * 0.03, 0.3) }}
                    className="border-t border-line/80 transition hover:bg-panel-soft/80"
                  >
                    {row.cells.map((cell, i) => (
                      <td
                        key={`${row.id}-${i}`}
                        className="whitespace-nowrap px-4 py-3.5 font-semibold"
                      >
                        {i === 0 ? (
                          <span className="font-extrabold text-navy">{cell}</span>
                        ) : i === row.cells.length - 1 && /status|verification/i.test(config.columns[i] ?? "") ? (
                          <StatusPill value={cell} />
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                    <td className="px-4 py-3.5"><button type="button" onClick={() => startEdit(row)} className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs font-bold text-accent-dark transition hover:bg-accent-soft"><Pencil size={13} /> Edit</button></td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            className="create-dialog-backdrop fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}
          >
            <motion.section
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.985 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="create-record-title"
              className="create-dialog flex max-h-[min(720px,calc(100dvh-32px))] w-full max-w-[540px] flex-col overflow-hidden rounded-[22px] border border-line bg-panel shadow-lift"
            >
              <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-7">
                <div>
                  <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.15em] text-accent-dark">
                    <span className="grid h-6 w-6 place-items-center rounded-lg bg-accent-soft"><Plus size={14} /></span>
                    Add to {config.title}
                  </div>
                  <h2 id="create-record-title" className="mt-3 font-display text-2xl font-bold tracking-tight text-navy">
                    {editing ? `Edit ${config.singular.toLowerCase()}` : `New ${config.singular}`}
                  </h2>
                  <p className="mt-1.5 max-w-md text-sm leading-5 text-muted">
                    {editing
                      ? moduleKey === "settlements" ? "Update cumulative amounts received or paid so the remaining balances and commission recalculate." : "Update the amounts and details for this record."
                      : moduleKey === "settlements" ? "Enter agreed totals and amounts already received or paid. Edit this same LR after each part payment. Use 0 if nothing has been received or paid yet."
                      : `Add the details your team needs to find this ${config.singular.toLowerCase()} later.`}
                  </p>
                </div>
                <button
                  type="button"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-panel text-muted transition hover:bg-panel-soft hover:text-navy"
                  onClick={() => setOpen(false)}
                  aria-label="Close form"
                >
                  <X size={16} />
                </button>
              </div>
              <form onSubmit={onCreate} className="flex min-h-0 flex-1 flex-col">
                <div className="desk-scroll grid flex-1 content-start gap-x-4 gap-y-4 overflow-y-auto px-5 py-5 sm:grid-cols-2 sm:px-7 sm:py-6">
                  {config.fields.map((field, index) => {
                    const lower = field.toLowerCase();
                    const type = /date|valid until/.test(lower) ? "date" : /amount|rate|cost|balance|subtotal|tax|quantity|packages|capacity|weight|advance|debit|credit|received|paid to|expenses/.test(lower) ? "number" : /email/.test(lower) ? "email" : /mobile|phone/.test(lower) ? "tel" : "text";
                    const required = (config.requiredFields ?? [config.fields[0]]).includes(field);
                    const suggestions = suggestionsForField(field, get);
                    const listId = `suggestions-${moduleKey}-${field.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                    const placeholder = moduleKey === "settlements" && type === "number" ? "Enter amount (0 if none yet)"
                      : /business name|company|customer|party|supplier|transporter|consignor|consignee/.test(lower)
                      ? "e.g. Mehta Logistics"
                      : /city/.test(lower) ? "e.g. Pune"
                      : /gstin/.test(lower) ? "Enter GSTIN (optional)"
                      : /mobile|phone/.test(lower) ? "10-digit mobile number"
                      : /vehicle/.test(lower) ? "e.g. MH 12 AB 4421"
                      : /amount|freight|advance|debit|credit/.test(lower) ? "Enter amount"
                      : `Enter ${field.toLowerCase()}`;
                    return (
                      <label key={field} className={cn("create-dialog-field block", config.fields.length % 2 === 1 && index === config.fields.length - 1 && "sm:col-span-2")}>
                        <span className="mb-1.5 block text-xs font-semibold text-ink">
                          {field}{required && <span className="ml-1 text-accent-dark">*</span>}
                        </span>
                        {optionsForField(field, moduleKey) ? (
                          <select
                            autoFocus={index === 0}
                            value={values[field] ?? ""}
                            onChange={(e) => { setFormError(""); setValues((v) => ({ ...v, [field]: e.target.value })); }}
                            className="h-11 w-full rounded-xl border border-line bg-panel-soft px-3.5 text-sm text-ink outline-none transition hover:border-accent/35 focus:border-accent focus:bg-panel focus:ring-4 focus:ring-accent/10"
                            required={required}
                          >
                            <option value="" disabled>Choose {field.toLowerCase()}</option>
                            {optionsForField(field, moduleKey)?.map((option) => <option key={option} value={option}>{option}</option>)}
                          </select>
                        ) : (
                          <input
                            autoFocus={index === 0}
                            type={type}
                            list={suggestions.length ? listId : undefined}
                            inputMode={type === "number" || type === "tel" ? "numeric" : undefined}
                            placeholder={placeholder}
                            value={values[field] ?? ""}
                            onChange={(e) => { setFormError(""); setValues((v) => ({ ...v, [field]: e.target.value })); }}
                            className="h-11 w-full rounded-xl border border-line bg-panel-soft px-3.5 text-sm text-ink outline-none transition placeholder:text-muted/70 hover:border-accent/35 focus:border-accent focus:bg-panel focus:ring-4 focus:ring-accent/10"
                            required={required}
                          />
                        )}
                        {suggestions.length > 0 && <datalist id={listId}>{suggestions.map((suggestion) => <option key={suggestion} value={suggestion} />)}</datalist>}
                      </label>
                    );
                  })}
                  {formError && <p className="sm:col-span-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs font-semibold text-red-700" role="alert">{formError}</p>}
                </div>
                <div className="flex flex-col-reverse gap-2 border-t border-line bg-panel-soft/50 px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)} className="sm:min-w-28">Cancel</Button>
                  <Button type="submit" variant="accent" className="sm:min-w-36" size="md">{editing ? "Save changes" : `Save ${config.singular}`}</Button>
                </div>
              </form>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
