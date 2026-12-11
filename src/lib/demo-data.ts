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
    row("LR-24081", ["LR-24081", "TR-1021", "Nova Traders", "Mehta Wholesale", "06 Mar", "â‚¹18,400", "In transit"], "In transit"),
    row("LR-24080", ["LR-24080", "TR-1018", "Singh Exports", "Ravi Stores", "05 Mar", "â‚¹12,250", "Delivered"], "Delivered"),
    row("LR-24079", ["LR-24079", "TR-1015", "Orbit Pharma", "City Chem", "05 Mar", "â‚¹9,800", "Open"], "Open"),
    row("LR-24078", ["LR-24078", "TR-1012", "Apex Steel", "Metal Hub", "04 Mar", "â‚¹26,100", "In transit"], "In transit"),
    row("LR-24077", ["LR-24077", "TR-1009", "Green Agro", "Fresh Mart", "03 Mar", "â‚¹7,450", "Delivered"], "Delivered"),
  ],
  loading: [
    row("LS-441", ["LS-441", "TR-1021", "MH12 AB 4421", "Bhiwandi Yard", "Plastic granules", "120 packages", "Gate in"], "Open"),
    row("LS-440", ["LS-440", "TR-1018", "GJ01 CD 1188", "Ahmedabad Gate", "Textile cartons", "80 packages", "Loaded"], "Delivered"),
    row("LS-439", ["LS-439", "TR-1015", "RJ14 EF 9022", "Jaipur Dock", "Pharmaceutical goods", "42 cartons", "Waiting"], "Pending"),
  ],
  quotations: [
    row("QT-118", ["QT-118", "Nova Traders", "Mumbai - Pune", "32 ft container", "Rs 14,500", "12 Mar 2026", "Sent"], "Pending"),
    row("QT-117", ["QT-117", "Orbit Pharma", "Surat - Indore", "14 ft closed body", "Rs 21,000", "10 Mar 2026", "Approved"], "Paid"),
    row("QT-116", ["QT-116", "Apex Steel", "Nagpur - Raipur", "32 ft trailer", "Rs 18,200", "09 Mar 2026", "Draft"], "Draft"),
  ],
  hiring: [
    row("HN-88", ["HN-88", "Shakti Transport", "MH12 AB 4421", "BOM-PNQ", "â‚¹22,000", "â‚¹8,000"], "Open"),
    row("HN-87", ["HN-87", "RoadKing Fleet", "GJ01 CD 1188", "STV-IDR", "â‚¹19,500", "â‚¹0"], "Paid"),
  ],
  memo: [
    row("MM-55", ["MM-55", "TR-1021", "Western Cargo", "LR-24081", "â‚¹4,200", "Issued"], "Open"),
    row("MM-54", ["MM-54", "TR-1015", "North Link", "LR-24079", "â‚¹3,100", "Closed"], "Delivered"),
  ],
  pod: [
        row("POD-31", ["POD-31", "TR-1018", "Ravi Stores", "Vadodara", "05 Mar 2026", "POD-31-photo.jpg", "Signed and received", "Verified"], "Delivered"),
        row("POD-30", ["POD-30", "TR-1009", "Fresh Mart", "Delhi", "03 Mar 2026", "", "Photo requested", "Pending"], "Pending"),
  ],
  bookings: [
    row("BK-210", ["BK-210", "Nova Traders", "Mumbai", "Pune", "08 Mar", "Confirmed"], "Open"),
    row("BK-209", ["BK-209", "Green Agro", "Nashik", "Surat", "07 Mar", "Quoted"], "Pending"),
  ],
  trips: [
        row("TR-1021", ["TR-1021", "Nova Traders", "Mumbai - Pune", "MH12 AB 4421", "Ramesh Patil", "Rs 18,400", "In transit"], "In transit"),
        row("TR-1018", ["TR-1018", "Singh Exports", "Surat - Vadodara", "GJ01 CD 1188", "Imran Sheikh", "Rs 12,250", "Delivered"], "Delivered"),
        row("TR-1015", ["TR-1015", "Orbit Pharma", "Jaipur - Delhi", "RJ14 EF 9022", "Suresh Yadav", "Rs 9,800", "Loading"], "Open"),
  ],
  tracking: [
    row("MH12 AB 4421", ["MH12 AB 4421", "Ramesh Patil", "TR-1021", "2 min ago", "Lonavala, MH", "Live"], "In transit"),
    row("GJ01 CD 1188", ["GJ01 CD 1188", "Imran Sheikh", "TR-1018", "Yesterday", "Vadodara, GJ", "Idle"], "Delivered"),
  ],
  attendance: [
    row("AT-1", ["06 Mar", "Ramesh Patil", "MH12 AB 4421", "Present", "â‚¹500", "Advance for diesel"], "Open"),
    row("AT-2", ["06 Mar", "Imran Sheikh", "GJ01 CD 1188", "Off", "â‚¹0", "Weekly off"], "Pending"),
    row("AT-3", ["05 Mar", "Suresh Yadav", "RJ14 EF 9022", "Present", "â‚¹0", "â€”"], "Open"),
  ],
  parties: [
        row("P-101", ["P-101", "Nova Traders", "Customer", "Mumbai", "27AAAAA0000A1Z5", "9820011223", "accounts@novatraders.in", "Rs 42,800", "Active"], "Open"),
        row("P-102", ["P-102", "Orbit Pharma", "Customer", "Surat", "24BBBBB0000B1Z2", "9876544321", "accounts@orbitpharma.in", "Rs 18,200", "Active"], "Open"),
        row("T-44", ["T-44", "Shakti Transport", "Transporter", "Pune", "27CCCCC0000C1Z8", "9988766554", "ops@shaktitransport.in", "Rs 8,000", "Active"], "Pending"),
  ],
  fleet: [
        row("VH-12", ["VH-12", "MH12 AB 4421", "14 ft", "Ramesh Patil", "9876543210", "7 t", "30 Sep 2027", "31 Mar 2027", "On trip"], "In transit"),
        row("VH-11", ["VH-11", "GJ01 CD 1188", "20 ft", "Imran Sheikh", "9988776655", "10 t", "15 Jan 2028", "30 Jun 2027", "Available"], "Open"),
        row("VH-10", ["VH-10", "RJ14 EF 9022", "32 ft", "Suresh Yadav", "9765433221", "16 t", "20 Jul 2027", "15 May 2027", "Loading"], "Pending"),
  ],
  "visiting-card": [
    row("VC-1", ["Asha Sharma", "Operations", "98765 43210", "ops@onevision.in", "Mumbai"]),
  ],
  directory: [
    row("PT-101", ["PT-101", "Western Cargo Network", "Transporter", "Mumbai", "Mumbai - Pune, Surat", "98200 11223", "Verified"], "Open"),
    row("PT-102", ["PT-102", "Shree Roadlines", "Broker", "Ahmedabad", "Ahmedabad - Jaipur", "98765 44321", "Verified"], "Open"),
    row("PT-103", ["PT-103", "Metro Fleet Care", "Workshop", "Pune", "Pune region", "97654 33221", "Active"], "Open"),
  ],
  bids: [
    row("BD-204", ["BD-204", "Nova Traders", "Mumbai - Pune", "32 ft container", "â‚¹18,600", "12 Dec 2026", "Includes tolls", "Awaiting review"], "Pending"),
    row("BD-203", ["BD-203", "Orbit Pharma", "Surat - Indore", "14 ft closed body", "â‚¹21,000", "13 Dec 2026", "Temperature-controlled", "Accepted"], "Paid"),
  ],
  marketplace: [
    row("POST-48", ["POST-48", "Truck available", "Mumbai", "Pune", "32 ft container", "Today, 4:00 PM", "â‚¹18,000", "98200 11223", "Available"], "Open"),
    row("POST-47", ["POST-47", "Load needed", "Nashik", "Surat", "Produce Â· 7 tons", "Tomorrow", "Open to offers", "98765 44321", "Matching"], "Pending"),
  ],
  maintenance: [
    row("SV-318", ["SV-318", "MH12 AB 4421", "Oil & filter service", "Metro Fleet Care", "08 Dec 2026", "08 Mar 2027", "â‚¹6,400", "Completed"], "Paid"),
    row("SV-317", ["SV-317", "GJ01 CD 1188", "Brake inspection", "Shree Auto Works", "04 Dec 2026", "12 Dec 2026", "â‚¹2,100", "Due soon"], "Pending"),
  ],
  billing: [
        row("INV-901", ["INV-901", "Nova Traders", "LR-24081", "06 Mar 2026", "10 Mar 2026", "Rs 18,400", "Rs 2,300", "To Pay", "Unpaid"], "Pending"),
        row("INV-900", ["INV-900", "Singh Exports", "LR-24080", "05 Mar 2026", "09 Mar 2026", "Rs 12,250", "Rs 1,531", "Paid", "Paid"], "Paid"),
  ],
  "payment-receipts": [
        row("PR-77", ["PR-77", "Singh Exports", "INV-900", "05 Mar 2026", "Rs 12,250", "NEFT", "Cleared"], "Paid"),
        row("PR-76", ["PR-76", "Green Agro", "LR-24077", "03 Mar 2026", "Rs 7,450", "UPI", "Cleared"], "Paid"),
  ],
  "paid-advice": [
        row("PA-22", ["PA-22", "Shakti Transport", "HN-88", "06 Mar 2026", "Rs 8,000", "IMPS", "Sent"], "Paid"),
  ],
  "credit-notes": [
        row("CN-09", ["CN-09", "Orbit Pharma", "Credit note", "04 Mar 2026", "Rs 1,200", "Rate adjustment", "Posted"], "Paid"),
  ],
  expenses: [
        row("EX-61", ["EX-61", "Diesel", "TR-1021", "Ramesh", "06 Mar 2026", "Rs 3,400", "UPI"], "Open"),
        row("EX-60", ["EX-60", "Toll", "TR-1018", "Imran", "05 Mar 2026", "Rs 860", "Cash"], "Paid"),
  ],
  ledgers: [
        row("L-1", ["06 Mar 2026", "Nova Traders", "INV-901", "Rs 18,400", "-", "Rs 42,800"]),
        row("L-2", ["05 Mar 2026", "Singh Exports", "PR-77", "-", "Rs 12,250", "Rs 0"]),
        row("L-3", ["06 Mar 2026", "Shakti Transport", "PA-22", "-", "Rs 8,000", "Rs 8,000"]),
  ],
  "bank-ledger": [
    row("BK-504", ["BK-504", "11 Dec 2026", "HDFC Current Â· 1024", "Freight received Â· Nova Traders", "NEFT-38214", "â‚¹18,400", "â€”", "â‚¹3,84,200", "Cleared"], "Paid"),
    row("BK-503", ["BK-503", "11 Dec 2026", "Cash office", "Trip advance Â· Ramesh Patil", "TR-1021", "â€”", "â‚¹4,000", "â‚¹3,65,800", "Cleared"], "Paid"),
  ],
  outstanding: [
    row("Nova Traders", ["Nova Traders", "INV-901", "10 Dec 2026", "â‚¹18,400", "10 Dec Â· Called", "Today", "Follow up"], "Pending"),
    row("Orbit Pharma", ["Orbit Pharma", "LR-24079", "12 Dec 2026", "â‚¹9,800", "09 Dec Â· Email", "12 Dec", "Due soon"], "Pending"),
  ],
  settlements: [
    row("SET-24081", ["SET-24081", "LR-24081 / TR-1021", "Nova Traders", "18400", "12000", "UPI", "6400", "Shakti Transport", "12000", "8000", "NEFT / RTGS", "4000", "Ramesh Patil", "1800", "1000", "UPI", "800", "500", "4100", "2500", "11 Dec 2026", "Part receipt and advances logged", "Partly settled"], "Pending"),
    row("SET-24080", ["SET-24080", "LR-24080 / TR-1018", "Singh Exports", "12250", "12250", "NEFT / RTGS", "0", "Shakti Transport", "8000", "8000", "UPI", "0", "Imran Sheikh", "1200", "1200", "Cash", "0", "350", "2700", "4700", "10 Dec 2026", "All balances settled", "Settled"], "Paid"),
  ],
  reports: [
    row("R-1", ["GST summary", "Taxable invoices by month", "Mar 2026", "Export"]),
    row("R-2", ["LR register", "All bilty for date range", "01â€“07 Mar", "Export"]),
    row("R-3", ["Outstanding", "Party balances over 15 days", "As of today", "View"]),
  ],
  branches: [
        row("BR-1", ["BR-1", "Mumbai HO", "BOM", "Mumbai", "Priya Nair", "02240001200", "Andheri East, Mumbai", "Active"], "Open"),
        row("BR-2", ["BR-2", "Pune Depot", "PNQ", "Pune", "Amit Desai", "02040001200", "Hadapsar, Pune", "Active"], "Open"),
  ],
  users: [
        row("U-1", ["Priya Nair", "priya@onevision.in", "Admin", "Mumbai HO", "All workspace tools", "Active"], "Open"),
        row("U-2", ["Amit Desai", "amit@onevision.in", "Operations", "Pune Depot", "Operations & movement", "Active"], "Open"),
        row("U-3", ["Neha Joshi", "neha@onevision.in", "Accounts", "Mumbai HO", "Accounts", "Invited"], "Pending"),
  ],
  letterhead: [
    row("LH-1", ["One Vision Logistics", "27AAAAA0000A1Z5", "Mumbai", "022 4000 1200", "Today"]),
  ],
  settings: [
    row("S-1", ["Active plan", "Growth Â· 3 Months"]),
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
  { label: "Unbilled freight", value: "â‚¹4.2L", delta: "19 invoices due", tone: "accent" as const },
  { label: "Live trucks", value: "14", delta: "SIM tracking on", tone: "good" as const },
];

export const attentionItems = [
  { title: "3 LRs waiting for POD photo", meta: "Delivery desk", tone: "orange" as const },
  { title: "Invoice INV-901 unpaid 4 days", meta: "Accounts", tone: "red" as const },
  { title: "MH12 AB 4421 crossed Lonavala", meta: "Tracking", tone: "blue" as const },
  { title: "2 loading slips at Bhiwandi gate", meta: "Yard", tone: "green" as const },
];
