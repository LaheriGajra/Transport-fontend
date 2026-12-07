"use client";

import { useRecords } from "@/components/providers/RecordsProvider";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { cn } from "@/lib/cn";
import { moduleConfigs, type ModuleKey } from "@/lib/modules";
import { sheetVariants } from "@/lib/motion";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Plus, Search, X } from "lucide-react";
import { useMemo, useState } from "react";

export function ModulePage({ moduleKey }: { moduleKey: ModuleKey }) {
  const config = moduleConfigs[moduleKey];
  const { get, add } = useRecords();
  const rows = get(moduleKey);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});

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
    const cells = config.fields.map(
      (f, i) => values[f] || (i === 0 ? `New ${config.singular}` : "—")
    );
    add(moduleKey, cells, "Open");
    setValues({});
    setOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="kicker">{config.group}</div>
          <h1 className="display-title mt-2 text-3xl">{config.title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">{config.subtitle}</p>
        </div>
        <Button variant="accent" onClick={() => setOpen(true)}>
          <Plus size={17} /> New {config.singular}
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-[24px] border border-line bg-panel/80 p-3 shadow-soft backdrop-blur">
        <div className="relative min-w-[220px] flex-1">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${config.title.toLowerCase()}…`}
            className="h-11 w-full rounded-full border border-line bg-panel-soft pl-10 pr-4 text-sm outline-none ring-accent/20 focus:bg-panel focus:ring-4"
          />
        </div>
        <Button variant="outline" size="sm">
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
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={config.columns.length}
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
                        ) : i === row.cells.length - 1 && row.status ? (
                          <StatusPill value={cell} />
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close"
              className="fixed inset-0 z-50 bg-[#0f1a2b]/45 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              variants={sheetVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className={cn(
                "fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-line bg-panel shadow-lift"
              )}
            >
              <div className="flex items-center justify-between border-b border-line bg-panel-soft/60 px-5 py-4">
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-muted">
                    Create
                  </div>
                  <h2 className="font-display text-xl font-bold text-navy">
                    New {config.singular}
                  </h2>
                </div>
                <button
                  type="button"
                  className="grid h-9 w-9 place-items-center rounded-full border border-line bg-panel"
                  onClick={() => setOpen(false)}
                >
                  <X size={16} />
                </button>
              </div>
              <form
                onSubmit={onCreate}
                className="desk-scroll flex-1 space-y-4 overflow-y-auto p-5"
              >
                {config.fields.map((field) => (
                  <label key={field} className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted">
                      {field}
                    </span>
                    <input
                      value={values[field] ?? ""}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, [field]: e.target.value }))
                      }
                      className="h-11 w-full rounded-2xl border border-line bg-panel-soft px-3 text-sm font-semibold outline-none ring-accent/25 focus:bg-panel focus:ring-4"
                      required={field === config.fields[0]}
                    />
                  </label>
                ))}
                <Button type="submit" variant="accent" className="w-full" size="lg">
                  Save {config.singular}
                </Button>
              </form>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
