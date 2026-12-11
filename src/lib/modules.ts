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
  | "directory"
  | "bids"
  | "marketplace"
  | "maintenance"
  | "bank-ledger"
  | "outstanding"
  | "settlements"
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
  requiredFields?: string[];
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
    columns: ["Slip ID", "Trip", "Vehicle", "Loading point", "Material", "Quantity", "Status"],
    fields: ["Trip ID", "Vehicle number", "Loading point", "Material", "Quantity", "Status"],
    group: "documents",
  },
  quotations: {
    key: "quotations",
    title: "Quotations",
    subtitle: "Prepare freight quotes and track customer approval.",
    singular: "Quotation",
    columns: ["Quote ID", "Customer", "Route", "Vehicle type", "Freight", "Validity", "Status"],
    fields: ["Customer", "Route", "Vehicle type", "Freight amount", "Valid until", "Status"],
    requiredFields: ["Customer", "Route", "Freight amount", "Valid until"],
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
    fields: ["Trip ID", "Forwarding transporter", "LR number", "Amount", "Status"],
    group: "documents",
  },
  pod: {
    key: "pod",
    title: "Delivery & POD",
    subtitle: "Capture delivery confirmation and proof of delivery.",
    singular: "Delivery Record",
    columns: ["POD ID", "Trip", "Receiver", "Delivered at", "Delivery date", "Proof reference", "Remarks", "Verification"],
    fields: ["Trip ID", "Receiver name", "Delivery location", "Delivery date", "Proof reference", "Remarks", "Verification"],
    requiredFields: ["Trip ID", "Receiver name", "Delivery date", "Verification"],
    group: "documents",
  },
  bookings: {
    key: "bookings",
    title: "Bookings",
    subtitle: "Register transport requests and convert them into trips.",
    singular: "Booking",
    columns: ["Booking ID", "Customer", "Pickup city", "Delivery city", "Requested date", "Status"],
    fields: ["Customer", "Pickup city", "Delivery city", "Requested date", "Status"],
    requiredFields: ["Customer", "Pickup city", "Delivery city", "Requested date"],
    group: "movement",
  },
  trips: {
    key: "trips",
    title: "Trips",
    subtitle: "Plan, assign and monitor every consignment.",
    singular: "Trip",
    columns: ["Trip ID", "Customer", "Route", "Vehicle", "Driver", "Freight", "Status"],
    fields: ["Customer", "Route", "Vehicle number", "Driver name", "Freight amount", "Status"],
    requiredFields: ["Customer", "Route", "Vehicle number"],
    group: "movement",
  },
  tracking: {
    key: "tracking",
    title: "Live Tracking",
    subtitle: "Enter vehicle + driver mobile — follow location on the map.",
    singular: "Tracked Vehicle",
    columns: ["Vehicle", "Driver", "Trip", "Last update", "Location", "Status"],
    fields: ["Vehicle number", "Driver name", "Trip ID", "Last update", "Location", "Status"],
    group: "movement",
  },
  attendance: {
    key: "attendance",
    title: "Driver Attendance",
    subtitle: "Mark attendance, advances and settlements.",
    singular: "Attendance",
    columns: ["Date", "Driver", "Vehicle", "Status", "Advance", "Notes"],
    fields: ["Date", "Driver", "Vehicle", "Status", "Advance", "Notes"],
    requiredFields: ["Date", "Driver", "Status"],
    group: "movement",
  },
  parties: {
    key: "parties",
    title: "Parties",
    subtitle: "Consignors, consignees and transporter partners in one list.",
    singular: "Party",
    columns: ["ID", "Name", "Type", "City", "GSTIN", "Phone", "Email", "Opening balance", "Status"],
    fields: ["Business name", "Party type", "City", "GSTIN", "Mobile / contact", "Email", "Opening balance", "Status"],
    requiredFields: ["Business name", "Party type", "City", "Mobile / contact"],
    group: "network",
  },
  fleet: {
    key: "fleet",
    title: "Fleet & Drivers",
    subtitle: "Vehicles, drivers and availability in one place.",
    singular: "Vehicle",
    columns: ["Vehicle ID", "Vehicle", "Type", "Driver", "Driver phone", "Capacity", "Insurance expiry", "Permit expiry", "Status"],
    fields: ["Vehicle number", "Vehicle type", "Driver name", "Driver phone", "Capacity (tons)", "Insurance expiry date", "Permit expiry date", "Status"],
    requiredFields: ["Vehicle number", "Vehicle type"],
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
  directory: {
    key: "directory",
    title: "Partner directory",
    subtitle: "Keep transporter, broker and service partner details ready to find.",
    singular: "Partner",
    columns: ["Partner ID", "Business name", "Partner type", "City", "Routes", "Phone", "Status"],
    fields: ["Business name", "Partner type", "City", "Routes served", "Phone", "Status"],
    requiredFields: ["Business name", "Partner type", "City", "Phone"],
    group: "network",
  },
  bids: {
    key: "bids",
    title: "Rate bids",
    subtitle: "Compare transport offers and keep booking decisions in one place.",
    singular: "Rate bid",
    columns: ["Bid ID", "Customer / load", "Route", "Vehicle", "Bid amount", "Valid until", "Note", "Status"],
    fields: ["Customer / load", "Route", "Vehicle", "Bid amount", "Valid until", "Note", "Status"],
    requiredFields: ["Customer / load", "Route", "Bid amount", "Valid until"],
    group: "movement",
  },
  marketplace: {
    key: "marketplace",
    title: "Truck & load board",
    subtitle: "List available trucks or loads and keep matching opportunities visible.",
    singular: "Board post",
    columns: ["Post ID", "Post type", "From", "To", "Vehicle / material", "Available on", "Rate", "Contact", "Status"],
    fields: ["Post type", "Origin city", "Destination city", "Vehicle / material", "Available date", "Expected rate", "Contact number", "Status"],
    requiredFields: ["Post type", "Origin city", "Destination city", "Vehicle / material", "Available date", "Contact number"],
    group: "movement",
  },
  maintenance: {
    key: "maintenance",
    title: "Vehicle maintenance",
    subtitle: "Record service work and see which vehicles are due next.",
    singular: "Service record",
    columns: ["Record ID", "Vehicle", "Service / repair", "Workshop", "Service date", "Next due", "Cost", "Status"],
    fields: ["Vehicle number", "Service / repair", "Workshop", "Service date", "Next due date", "Cost", "Status"],
    requiredFields: ["Vehicle number", "Service / repair", "Service date"],
    group: "network",
  },
  billing: {
    key: "billing",
    title: "Invoice",
    subtitle: "Make invoice from unbilled LRs and keep party balances clear.",
    singular: "Invoice",
    columns: ["Invoice No.", "Customer", "LR numbers", "Invoice date", "Due date", "Subtotal", "Tax", "Payment terms", "Status"],
    fields: ["Customer", "LR numbers", "Invoice date", "Due date", "Subtotal", "Tax amount", "Payment terms", "Status"],
    requiredFields: ["Customer", "LR numbers", "Invoice date", "Due date", "Subtotal"],
    group: "accounts",
  },
  "payment-receipts": {
    key: "payment-receipts",
    title: "Payment receipts",
    subtitle: "Receipts when payment is received from parties.",
    singular: "Receipt",
    columns: ["Receipt ID", "Payer", "LR / invoice reference", "Date", "Amount", "Payment mode", "Status"],
    fields: ["Payer name", "LR / invoice reference", "Date", "Amount", "Payment mode", "Status"],
    requiredFields: ["Payer name", "Date", "Amount", "Payment mode"],
    group: "accounts",
  },
  "paid-advice": {
    key: "paid-advice",
    title: "Paid advice",
    subtitle: "Payouts recorded for truck suppliers.",
    singular: "Paid Advice",
    columns: ["Advice ID", "Supplier", "Hiring note / trip", "Date", "Amount", "Payment mode", "Status"],
    fields: ["Supplier", "Hiring note / trip", "Date", "Amount", "Payment mode", "Status"],
    requiredFields: ["Supplier", "Date", "Amount", "Payment mode"],
    group: "accounts",
  },
  "credit-notes": {
    key: "credit-notes",
    title: "Credit / debit notes",
    subtitle: "Adjustments against invoices and freight.",
    singular: "Note",
    columns: ["Note No.", "Party", "Type", "Date", "Amount", "Reason", "Status"],
    fields: ["Party", "Type", "Date", "Amount", "Reason", "Status"],
    requiredFields: ["Party", "Type", "Date", "Amount", "Reason"],
    group: "accounts",
  },
  expenses: {
    key: "expenses",
    title: "Expenses & vouchers",
    subtitle: "Cash vouchers for trip and office expenses.",
    singular: "Expense Voucher",
    columns: ["Voucher", "Category", "Trip", "Payee", "Date", "Amount", "Payment mode"],
    fields: ["Category", "Trip ID", "Payee", "Date", "Amount", "Payment mode"],
    requiredFields: ["Category", "Payee", "Date", "Amount", "Payment mode"],
    group: "accounts",
  },
  ledgers: {
    key: "ledgers",
    title: "Ledgers",
    subtitle: "Party balances, receivables and payables.",
    singular: "Ledger Entry",
    columns: ["Date", "Party", "Reference", "Debit", "Credit", "Balance"],
    fields: ["Date", "Party", "Reference", "Debit amount", "Credit amount", "Balance"],
    group: "accounts",
  },
  "bank-ledger": {
    key: "bank-ledger",
    title: "Bank & cash book",
    subtitle: "Review money in and out across your transport accounts.",
    singular: "Bank entry",
    columns: ["Entry ID", "Date", "Account", "Description", "Reference", "Money in", "Money out", "Balance", "Status"],
    fields: ["Date", "Account", "Description", "Reference", "Money in", "Money out", "Balance", "Status"],
    group: "accounts",
  },
  outstanding: {
    key: "outstanding",
    title: "Outstanding follow-ups",
    subtitle: "See what is due and record the next customer follow-up.",
    singular: "Follow-up",
    columns: ["Party", "Invoice / LR", "Due date", "Amount due", "Last follow-up date", "Next follow-up date", "Status"],
    fields: ["Party name", "Invoice / LR number", "Due date", "Amount due", "Last follow-up date", "Next follow-up date", "Status"],
    requiredFields: ["Party name", "Invoice / LR number", "Due date", "Amount due", "Next follow-up date"],
    group: "accounts",
  },
  settlements: {
    key: "settlements",
    title: "Trip settlements",
    subtitle: "Track party collections, transporter and driver payouts, balances and your estimated commission for each LR.",
    singular: "Trip settlement",
    columns: ["Settlement ID", "LR / trip", "Customer / party", "Party freight (₹)", "Received from party (₹)", "Receipt mode", "Party due (₹)", "Transporter", "Transporter freight (₹)", "Paid to transporter (₹)", "Payout mode", "Transporter due (₹)", "Driver", "Driver pay (₹)", "Paid to driver (₹)", "Payout mode", "Driver due (₹)", "Trip expenses (₹)", "Estimated commission (₹)", "Cash position (₹)", "Updated", "Notes", "Status"],
    fields: ["LR / trip reference", "Customer / party", "Party freight amount (₹)", "Received from party (₹)", "Party payment mode", "Transporter name", "Transporter freight amount (₹)", "Paid to transporter (₹)", "Transporter payment mode", "Driver name", "Driver pay amount (₹)", "Paid to driver (₹)", "Driver payment mode", "Trip expenses (₹)", "Updated date", "Notes"],
    requiredFields: ["LR / trip reference", "Customer / party", "Party freight amount (₹)", "Received from party (₹)", "Transporter name", "Transporter freight amount (₹)", "Paid to transporter (₹)", "Driver name", "Driver pay amount (₹)", "Paid to driver (₹)"],
    group: "accounts",
  },
  reports: {
    key: "reports",
    title: "Reports & Analytics",
    subtitle: "Operational and financial health at a glance.",
    singular: "Report",
    columns: ["Report", "Description", "Period", "Action"],
    fields: ["Report name", "Description", "Period", "Action"],
    group: "accounts",
  },
  branches: {
    key: "branches",
    title: "Branches",
    subtitle: "Operating locations under your company workspace.",
    singular: "Branch",
    columns: ["Branch ID", "Branch", "Code", "City", "Manager", "Phone", "Address", "Status"],
    fields: ["Branch name", "Branch code", "City", "Branch manager", "Phone", "Address", "Status"],
    requiredFields: ["Branch name", "Branch code", "City"],
    group: "office",
  },
  users: {
    key: "users",
    title: "Users & Roles",
    subtitle: "Sub-users with the right workflow access.",
    singular: "User",
    columns: ["Name", "Email", "Role", "Branch", "Access scope", "Status"],
    fields: ["Full name", "Email", "Role", "Branch", "Access scope", "Status"],
    requiredFields: ["Full name", "Email", "Role", "Branch", "Access scope"],
    group: "office",
  },
  letterhead: {
    key: "letterhead",
    title: "Letterhead",
    subtitle: "Company letterhead for every printed document.",
    singular: "Letterhead",
    columns: ["Name", "GSTIN", "City", "Phone", "Updated"],
    fields: ["Company name", "GSTIN", "City", "Phone", "Updated"],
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
