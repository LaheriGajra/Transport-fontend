export type ModuleKey =
  | "bilty"
  | "loading"
  | "quotations"
  | "hiring"
  | "memo"
  | "pod"
  | "bookings"
  | "trips"
  | "tracking"
  | "attendance"
  | "parties"
  | "fleet"
  | "visiting-card"
  | "billing"
  | "payment-receipts"
  | "paid-advice"
  | "credit-notes"
  | "expenses"
  | "ledgers"
  | "reports"
  | "branches"
  | "users"
  | "letterhead"
  | "settings";

export type ModuleConfig = {
  key: ModuleKey;
  title: string;
  subtitle: string;
  singular: string;
  columns: string[];
  fields: string[];
  group: "documents" | "movement" | "network" | "accounts" | "office";
};

export const moduleConfigs: Record<string, ModuleConfig> = {
  bilty: {
    key: "bilty",
    title: "LR / Bilty",
    subtitle: "Create lorry receipts and maintain consignment documents.",
    singular: "LR / Bilty",
    columns: ["LR No.", "Trip", "Consignor", "Consignee", "Date", "Freight", "Status"],
    fields: ["Trip ID", "Consignor", "Consignee", "Goods description", "Packages", "Freight amount"],
    group: "documents",
  },
  loading: {
    key: "loading",
    title: "Loading Slips",
    subtitle: "Gate entry before generating Bilty / Lorry Receipt.",
    singular: "Loading Slip",
    columns: ["Slip ID", "Trip", "Vehicle", "Loading point", "Status"],
    fields: ["Trip ID", "Vehicle number", "Loading point", "Material", "Quantity"],
    group: "documents",
  },
  quotations: {
    key: "quotations",
    title: "Quotations",
    subtitle: "Prepare freight quotes and track customer approval.",
    singular: "Quotation",
    columns: ["Quote ID", "Customer", "Route", "Freight", "Validity", "Status"],
    fields: ["Customer", "Route", "Freight amount", "Valid until"],
    group: "documents",
  },
  hiring: {
    key: "hiring",
    title: "Truck Hiring Notes",
    subtitle: "Track freight commitment with truck suppliers.",
    singular: "Hiring Note",
    columns: ["Hiring ID", "Transporter", "Vehicle", "Route", "Freight", "Balance"],
    fields: ["Transporter", "Vehicle number", "Route", "Freight amount", "Advance amount"],
    group: "documents",
  },
  memo: {
    key: "memo",
    title: "Memo / Transit Pass",
    subtitle: "Forward consignments without revealing full freight.",
    singular: "Memo",
    columns: ["Memo No.", "Trip", "Forwarder", "LR No.", "Amount", "Status"],
    fields: ["Trip ID", "Forwarding transporter", "LR number", "Amount", "Terms"],
    group: "documents",
  },
  pod: {
    key: "pod",
    title: "Delivery & POD",
    subtitle: "Capture delivery confirmation and proof of delivery.",
    singular: "Delivery Record",
    columns: ["POD ID", "Trip", "Receiver", "Delivery date", "Verification"],
    fields: ["Trip ID", "Receiver name", "Delivery date", "Remarks"],
    group: "documents",
  },
  bookings: {
    key: "bookings",
    title: "Bookings",
    subtitle: "Register transport requests and convert them into trips.",
    singular: "Booking",
    columns: ["Booking ID", "Customer", "From / To", "Requested date", "Status"],
    fields: ["Customer", "Pickup city", "Delivery city", "Booking date"],
    group: "movement",
  },
  trips: {
    key: "trips",
    title: "Trips",
    subtitle: "Plan, assign and monitor every consignment.",
    singular: "Trip",
    columns: ["Trip ID", "Customer", "Route", "Vehicle", "Status", "Freight"],
    fields: ["Customer", "Pickup city", "Delivery city", "Vehicle number", "Freight amount"],
    group: "movement",
  },
  tracking: {
    key: "tracking",
    title: "Live Tracking",
    subtitle: "Enter vehicle + driver mobile — follow location on the map.",
    singular: "Tracked Vehicle",
    columns: ["Vehicle", "Driver", "Trip", "Last update", "Location", "Status"],
    fields: ["Vehicle number", "Driver name", "Driver mobile", "Trip ID"],
    group: "movement",
  },
  attendance: {
    key: "attendance",
    title: "Driver Attendance",
    subtitle: "Mark attendance, advances and settlements.",
    singular: "Attendance",
    columns: ["Date", "Driver", "Vehicle", "Status", "Advance", "Notes"],
    fields: ["Driver", "Vehicle", "Status", "Advance", "Notes"],
    group: "movement",
  },
  parties: {
    key: "parties",
    title: "Parties & transporters",
    subtitle: "Manage importer customers and transporter partners.",
    singular: "Party",
    columns: ["ID", "Name", "City", "GSTIN", "Contact", "Balance"],
    fields: ["Business name", "City", "GSTIN", "Mobile / contact"],
    group: "network",
  },
  fleet: {
    key: "fleet",
    title: "Fleet & Drivers",
    subtitle: "Vehicles, drivers and availability in one place.",
    singular: "Vehicle",
    columns: ["Vehicle ID", "Vehicle", "Type", "Driver", "Capacity", "Status"],
    fields: ["Vehicle number", "Vehicle type", "Driver name", "Capacity (tons)"],
    group: "network",
  },
  "visiting-card": {
    key: "visiting-card",
    title: "Visiting card",
    subtitle: "Personalised card to share with parties and brokers.",
    singular: "Card",
    columns: ["Name", "Role", "Phone", "Email", "City"],
    fields: ["Full name", "Role", "Phone", "Email", "City"],
    group: "network",
  },
  billing: {
    key: "billing",
    title: "Invoices",
    subtitle: "Tax / digital invoices from unbilled LRs.",
    singular: "Invoice",
    columns: ["Invoice No.", "Customer", "Trip", "Invoice date", "Total", "Status"],
    fields: ["Customer", "Trip ID", "Invoice date", "Freight amount", "Tax amount"],
    group: "accounts",
  },
  "payment-receipts": {
    key: "payment-receipts",
    title: "Payment receipts",
    subtitle: "Receipts when payment is received from parties.",
    singular: "Receipt",
    columns: ["Receipt ID", "Party", "Date", "Amount", "Mode", "Status"],
    fields: ["Party name", "Amount", "Payment mode", "Date"],
    group: "accounts",
  },
  "paid-advice": {
    key: "paid-advice",
    title: "Paid advice",
    subtitle: "Payouts recorded for truck suppliers.",
    singular: "Paid Advice",
    columns: ["Advice ID", "Supplier", "Date", "Amount", "Mode", "Status"],
    fields: ["Supplier", "Amount", "Payment mode", "Date"],
    group: "accounts",
  },
  "credit-notes": {
    key: "credit-notes",
    title: "Credit / debit notes",
    subtitle: "Adjustments against invoices and freight.",
    singular: "Note",
    columns: ["Note No.", "Party", "Type", "Date", "Amount", "Status"],
    fields: ["Party", "Type", "Amount", "Date", "Reason"],
    group: "accounts",
  },
  expenses: {
    key: "expenses",
    title: "Expenses & vouchers",
    subtitle: "Cash vouchers for trip and office expenses.",
    singular: "Expense Voucher",
    columns: ["Voucher", "Category", "Trip", "Payee", "Date", "Amount"],
    fields: ["Category", "Trip ID", "Payee", "Date", "Amount", "Payment mode"],
    group: "accounts",
  },
  ledgers: {
    key: "ledgers",
    title: "Ledgers",
    subtitle: "Party balances, receivables and payables.",
    singular: "Ledger Entry",
    columns: ["Date", "Party", "Reference", "Debit", "Credit", "Balance"],
    fields: ["Party", "Reference", "Debit amount", "Credit amount", "Date"],
    group: "accounts",
  },
  reports: {
    key: "reports",
    title: "Reports & Analytics",
    subtitle: "Operational and financial health at a glance.",
    singular: "Report",
    columns: ["Report", "Description", "Period", "Action"],
    fields: ["Report name", "Period"],
    group: "accounts",
  },
  branches: {
    key: "branches",
    title: "Branches",
    subtitle: "Operating locations under your company workspace.",
    singular: "Branch",
    columns: ["Branch ID", "Branch", "Code", "City", "Manager", "Status"],
    fields: ["Branch name", "Branch code", "City", "Branch manager"],
    group: "office",
  },
  users: {
    key: "users",
    title: "Users & Roles",
    subtitle: "Sub-users with the right workflow access.",
    singular: "User",
    columns: ["Name", "Email", "Role", "Branch", "Status"],
    fields: ["Full name", "Email", "Role", "Branch", "Temp password"],
    group: "office",
  },
  letterhead: {
    key: "letterhead",
    title: "Letterhead",
    subtitle: "Company letterhead for every printed document.",
    singular: "Letterhead",
    columns: ["Name", "GSTIN", "City", "Phone", "Updated"],
    fields: ["Company name", "GSTIN", "Address", "Phone", "Email"],
    group: "office",
  },
  settings: {
    key: "settings",
    title: "Settings",
    subtitle: "Plans, company profile and desk preferences.",
    singular: "Setting",
    columns: ["Key", "Value"],
    fields: ["Company name", "Plan"],
    group: "office",
  },
};
