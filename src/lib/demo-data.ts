export type RecordRow = {
  id: string;
  cells: string[];
  status?: string;
};

const statuses = ["Open", "In transit", "Delivered", "Pending", "Paid", "Draft"];

function row(id: string, cells: string[], status?: string): RecordRow {
  return { id, cells, status };
}

export const seedRecords: Record<string, RecordRow[]> = {
  bilty: [
    row("LR-24081", ["LR-24081", "TR-1021", "Nova Traders", "Mehta Wholesale", "06 Mar", "₹18,400", "In transit"], "In transit"),
    row("LR-24080", ["LR-24080", "TR-1018", "Singh Exports", "Ravi Stores", "05 Mar", "₹12,250", "Delivered"], "Delivered"),
    row("LR-24079", ["LR-24079", "TR-1015", "Orbit Pharma", "City Chem", "05 Mar", "₹9,800", "Open"], "Open"),
    row("LR-24078", ["LR-24078", "TR-1012", "Apex Steel", "Metal Hub", "04 Mar", "₹26,100", "In transit"], "In transit"),
    row("LR-24077", ["LR-24077", "TR-1009", "Green Agro", "Fresh Mart", "03 Mar", "₹7,450", "Delivered"], "Delivered"),
  ],
  loading: [
    row("LS-441", ["LS-441", "TR-1021", "MH12 AB 4421", "Bhiwandi Yard", "Gate in"], "Open"),
    row("LS-440", ["LS-440", "TR-1018", "GJ01 CD 1188", "Ahmedabad Gate", "Loaded"], "Delivered"),
    row("LS-439", ["LS-439", "TR-1015", "RJ14 EF 9022", "Jaipur Dock", "Waiting"], "Pending"),
  ],
  quotations: [
    row("QT-118", ["QT-118", "Nova Traders", "Mumbai → Pune", "₹14,500", "12 Mar", "Sent"], "Pending"),
    row("QT-117", ["QT-117", "Orbit Pharma", "Surat → Indore", "₹21,000", "10 Mar", "Approved"], "Paid"),
    row("QT-116", ["QT-116", "Apex Steel", "Nagpur → Raipur", "₹18,200", "09 Mar", "Draft"], "Draft"),
  ],
  hiring: [
    row("HN-88", ["HN-88", "Shakti Transport", "MH12 AB 4421", "BOM-PNQ", "₹22,000", "₹8,000"], "Open"),
    row("HN-87", ["HN-87", "RoadKing Fleet", "GJ01 CD 1188", "STV-IDR", "₹19,500", "₹0"], "Paid"),
  ],
  memo: [
    row("MM-55", ["MM-55", "TR-1021", "Western Cargo", "LR-24081", "₹4,200", "Issued"], "Open"),
    row("MM-54", ["MM-54", "TR-1015", "North Link", "LR-24079", "₹3,100", "Closed"], "Delivered"),
  ],
  pod: [
    row("POD-31", ["POD-31", "TR-1018", "Ravi Stores", "05 Mar", "Verified"], "Delivered"),
    row("POD-30", ["POD-30", "TR-1009", "Fresh Mart", "03 Mar", "Pending photo"], "Pending"),
  ],
  bookings: [
    row("BK-210", ["BK-210", "Nova Traders", "Mumbai / Pune", "08 Mar", "Confirmed"], "Open"),
    row("BK-209", ["BK-209", "Green Agro", "Nashik / Surat", "07 Mar", "Quoted"], "Pending"),
  ],
  trips: [
    row("TR-1021", ["TR-1021", "Nova Traders", "Mumbai → Pune", "MH12 AB 4421", "In transit", "₹18,400"], "In transit"),
    row("TR-1018", ["TR-1018", "Singh Exports", "Surat → Vadodara", "GJ01 CD 1188", "Delivered", "₹12,250"], "Delivered"),
    row("TR-1015", ["TR-1015", "Orbit Pharma", "Jaipur → Delhi", "RJ14 EF 9022", "Loading", "₹9,800"], "Open"),
  ],
  tracking: [
    row("MH12 AB 4421", ["MH12 AB 4421", "Ramesh Patil", "TR-1021", "2 min ago", "Lonavala, MH", "Live"], "In transit"),
    row("GJ01 CD 1188", ["GJ01 CD 1188", "Imran Sheikh", "TR-1018", "Yesterday", "Vadodara, GJ", "Idle"], "Delivered"),
  ],
  attendance: [
    row("AT-1", ["06 Mar", "Ramesh Patil", "MH12 AB 4421", "Present", "₹500", "Advance for diesel"], "Open"),
    row("AT-2", ["06 Mar", "Imran Sheikh", "GJ01 CD 1188", "Off", "₹0", "Weekly off"], "Pending"),
    row("AT-3", ["05 Mar", "Suresh Yadav", "RJ14 EF 9022", "Present", "₹0", "—"], "Open"),
  ],
  parties: [
    row("P-101", ["P-101", "Nova Traders", "Mumbai", "27AAAAA0000A1Z5", "98200 11223", "₹42,800"], "Open"),
    row("P-102", ["P-102", "Orbit Pharma", "Surat", "24BBBBB0000B1Z2", "98765 44321", "₹18,200"], "Open"),
    row("T-44", ["T-44", "Shakti Transport", "Pune", "27CCCCC0000C1Z8", "99887 66554", "₹8,000"], "Pending"),
  ],
  fleet: [
    row("VH-12", ["VH-12", "MH12 AB 4421", "14 ft", "Ramesh Patil", "7 t", "On trip"], "In transit"),
    row("VH-11", ["VH-11", "GJ01 CD 1188", "20 ft", "Imran Sheikh", "10 t", "Available"], "Open"),
    row("VH-10", ["VH-10", "RJ14 EF 9022", "32 ft", "Suresh Yadav", "16 t", "Loading"], "Pending"),
  ],
  "visiting-card": [
    row("VC-1", ["Asha Sharma", "Operations", "98765 43210", "ops@onevision.in", "Mumbai"]),
  ],
  billing: [
    row("INV-901", ["INV-901", "Nova Traders", "TR-1021", "06 Mar", "₹18,400", "Unpaid"], "Pending"),
    row("INV-900", ["INV-900", "Singh Exports", "TR-1018", "05 Mar", "₹12,250", "Paid"], "Paid"),
  ],
  "payment-receipts": [
    row("PR-77", ["PR-77", "Singh Exports", "05 Mar", "₹12,250", "NEFT", "Cleared"], "Paid"),
    row("PR-76", ["PR-76", "Green Agro", "03 Mar", "₹7,450", "UPI", "Cleared"], "Paid"),
  ],
  "paid-advice": [
    row("PA-22", ["PA-22", "Shakti Transport", "06 Mar", "₹8,000", "IMPS", "Sent"], "Paid"),
  ],
  "credit-notes": [
    row("CN-09", ["CN-09", "Orbit Pharma", "Credit", "04 Mar", "₹1,200", "Posted"], "Paid"),
  ],
  expenses: [
    row("EX-61", ["EX-61", "Diesel", "TR-1021", "Ramesh", "06 Mar", "₹3,400"], "Open"),
    row("EX-60", ["EX-60", "Toll", "TR-1018", "Imran", "05 Mar", "₹860"], "Paid"),
  ],
  ledgers: [
    row("L-1", ["06 Mar", "Nova Traders", "INV-901", "₹18,400", "—", "₹42,800"]),
    row("L-2", ["05 Mar", "Singh Exports", "PR-77", "—", "₹12,250", "₹0"]),
    row("L-3", ["06 Mar", "Shakti Transport", "PA-22", "—", "₹8,000", "₹8,000"]),
  ],
  reports: [
    row("R-1", ["GST summary", "Taxable invoices by month", "Mar 2026", "Export"]),
    row("R-2", ["LR register", "All bilty for date range", "01–07 Mar", "Export"]),
    row("R-3", ["Outstanding", "Party balances over 15 days", "As of today", "View"]),
  ],
  branches: [
    row("BR-1", ["BR-1", "Mumbai HO", "BOM", "Mumbai", "Priya Nair", "Active"], "Open"),
    row("BR-2", ["BR-2", "Pune Depot", "PNQ", "Pune", "Amit Desai", "Active"], "Open"),
  ],
  users: [
    row("U-1", ["Priya Nair", "priya@onevision.in", "Admin", "Mumbai HO", "Active"], "Open"),
    row("U-2", ["Amit Desai", "amit@onevision.in", "Operations", "Pune Depot", "Active"], "Open"),
    row("U-3", ["Neha Joshi", "neha@onevision.in", "Accounts", "Mumbai HO", "Invited"], "Pending"),
  ],
  letterhead: [
    row("LH-1", ["One Vision Logistics", "27AAAAA0000A1Z5", "Mumbai", "022 4000 1200", "Today"]),
  ],
  settings: [
    row("S-1", ["Active plan", "Growth · 3 Months"]),
    row("S-2", ["Company", "One Vision Logistics Pvt Ltd"]),
    row("S-3", ["Theme", "Light office"]),
  ],
};

export function randomStatus() {
  return statuses[Math.floor(Math.random() * statuses.length)];
}

export const dashboardStats = [
  { label: "Open LRs", value: "128", delta: "+12 today", tone: "info" as const },
  { label: "In transit", value: "46", delta: "8 arriving today", tone: "warn" as const },
  { label: "Unbilled freight", value: "₹4.2L", delta: "19 invoices due", tone: "accent" as const },
  { label: "Live trucks", value: "14", delta: "SIM tracking on", tone: "good" as const },
];

export const attentionItems = [
  { title: "3 LRs waiting for POD photo", meta: "Delivery desk", tone: "orange" as const },
  { title: "Invoice INV-901 unpaid 4 days", meta: "Accounts", tone: "red" as const },
  { title: "MH12 AB 4421 crossed Lonavala", meta: "Tracking", tone: "blue" as const },
  { title: "2 loading slips at Bhiwandi gate", meta: "Yard", tone: "green" as const },
];
