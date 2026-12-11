import { useMemo } from "react";
import { ArrowDownToLine, BarChart3, Boxes, FileText, ReceiptText, Truck, Wallet } from "lucide-react";
import { useRecords } from "@/components/providers/RecordsProvider";
import { readBilties } from "@/lib/company";

type ExportRow = { headers: string[]; rows: string[][] };

function downloadCsv(name: string, report: ExportRow) {
  const quote = (value: string) => `"${value.replaceAll('"', '""')}"`;
  const contents = [report.headers, ...report.rows].map((row) => row.map(quote).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([contents], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  URL.revokeObjectURL(url);
}

function amount(value?: string) {
  return Number((value ?? "").replace(/[^0-9.]/g, "")) || 0;
}

export function ReportsDashboard() {
  const { get } = useRecords();
  const bilties = useMemo(() => readBilties(), []);
  const invoices = get("billing");
  const outstanding = get("outstanding");
  const expenses = get("expenses");
  const fleet = get("fleet");
  const settlements = get("settlements");

  const invoiceTotal = invoices.reduce((sum, row) => sum + amount(row.cells[5]), 0);
  const expenseTotal = expenses.reduce((sum, row) => sum + amount(row.cells[5]), 0);
  const openDue = outstanding.reduce((sum, row) => sum + amount(row.cells[3]), 0);
  const net = invoiceTotal - expenseTotal;

  const reports = [
    {
      icon: FileText,
      group: "MOVEMENT",
      title: "Lorry receipt register",
      description: "LR numbers, parties, route, vehicle, freight and current status.",
      count: `${bilties.length} receipts`,
      exportName: "lorry-receipt-register.csv",
      report: {
        headers: ["LR number", "Date", "Consignor", "Consignee", "From", "To", "Vehicle", "Freight", "Payment terms", "Status"],
        rows: bilties.map((lr) => [lr.lrNumber, lr.issueDate, lr.consignor, lr.consignee, lr.origin, lr.destination, lr.truck, String(lr.freight), lr.paidBy, lr.status]),
      },
    },
    {
      icon: ReceiptText,
      group: "FINANCE",
      title: "Invoices & tax register",
      description: "Invoice totals, tax amounts and payment status in one sheet.",
      count: `${invoices.length} invoices`,
      exportName: "invoice-tax-register.csv",
      report: { headers: ["Invoice", "Customer", "LR numbers", "Invoice date", "Due date", "Subtotal", "Tax", "Payment terms", "Status"], rows: invoices.map((r) => r.cells) },
    },
    {
      icon: Wallet,
      group: "COLLECTIONS",
      title: "Outstanding follow-ups",
      description: "Due amounts with invoice references and the next follow-up date.",
      count: `${outstanding.length} follow-ups`,
      exportName: "outstanding-follow-ups.csv",
      report: { headers: ["Party", "Invoice / LR", "Due date", "Amount due", "Last follow-up date", "Next follow-up date", "Status"], rows: outstanding.map((r) => r.cells) },
    },
    {
      icon: BarChart3,
      group: "PERFORMANCE",
      title: "Income & expense summary",
      description: "A quick view of recorded invoice income and trip expenses.",
      count: `Net ${new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(net)}`,
      exportName: "income-expense-summary.csv",
      report: { headers: ["Category", "Recorded amount"], rows: [["Invoice income", String(invoiceTotal)], ["Trip & office expenses", String(expenseTotal)], ["Net before other costs", String(net)]] },
    },
    {
      icon: Boxes,
      group: "OPERATIONS",
      title: "Trip expenses",
      description: "Expense vouchers, trip references, payees and amounts.",
      count: `${expenses.length} entries`,
      exportName: "trip-expenses.csv",
      report: { headers: ["Voucher", "Category", "Trip", "Payee", "Date", "Amount"], rows: expenses.map((r) => r.cells) },
    },
    {
      icon: Truck,
      group: "FLEET",
      title: "Fleet register",
      description: "Vehicles, type, assigned driver, capacity and availability.",
      count: `${fleet.length} vehicles`,
      exportName: "fleet-register.csv",
      report: { headers: ["Vehicle ID", "Vehicle", "Type", "Driver", "Capacity", "Status"], rows: fleet.map((r) => r.cells) },
    },
    {
      icon: Wallet,
      group: "SETTLEMENTS",
      title: "Trip payments & commission",
      description: "Party collections, transporter and driver balances, estimated commission and cash position per LR.",
      count: `${settlements.length} trip settlements`,
      exportName: "trip-settlements-commission.csv",
      report: { headers: ["Settlement ID", "LR / trip", "Customer / party", "Party freight", "Received from party", "Receipt mode", "Party due", "Transporter", "Transporter freight", "Paid to transporter", "Payout mode", "Transporter due", "Driver", "Driver pay", "Paid to driver", "Payout mode", "Driver due", "Trip expenses", "Estimated commission", "Cash position", "Updated", "Notes", "Status"], rows: settlements.map((r) => r.cells) },
    },
  ];

  return (
    <div className="reports-page space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="kicker">WORKSPACE INSIGHTS</div>
          <h1 className="display-title mt-2 text-3xl">Reports & exports</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">Useful summaries from the records in this desk. Download a CSV to review or share with your accounts team.</p>
        </div>
        <span className="rounded-full border border-line bg-panel px-3 py-2 text-xs font-semibold text-muted">Updated from this workspace</span>
      </header>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Workspace summary">
        <article className="report-summary"><span>LRs on file</span><b>{bilties.length}</b><small>Transport receipts</small></article>
        <article className="report-summary"><span>Invoice value</span><b>{new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(invoiceTotal)}</b><small>From recorded invoices</small></article>
        <article className="report-summary"><span>Open follow-ups</span><b>{outstanding.length}</b><small>Collection records</small></article>
        <article className="report-summary"><span>Amount due</span><b>{new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(openDue)}</b><small>Across tracked parties</small></article>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-label="Available reports">
        {reports.map(({ icon: Icon, group, title, description, count, exportName, report }) => (
          <article key={title} className="report-card">
            <div className="flex items-start justify-between gap-3">
              <span className="report-icon"><Icon size={18} /></span>
              <span className="report-group">{group}</span>
            </div>
            <h2>{title}</h2>
            <p>{description}</p>
            <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
              <span className="report-count">{count}</span>
              <button type="button" onClick={() => downloadCsv(exportName, report)} className="report-download"><ArrowDownToLine size={15} /> Download CSV</button>
            </div>
          </article>
        ))}
      </section>
      <p className="text-xs text-muted">Exports include the records currently saved in this browser workspace.</p>
    </div>
  );
}
