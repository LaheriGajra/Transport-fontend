import { DEMO_EMAIL, readSession } from "@/lib/auth";
import { isDemoWorkspace, workspaceStorageKey } from "@/lib/workspace";

export type Letterhead = {
  name: string;
  contactName: string;
  email: string;
  phone: string;
  gstin: string;
  address: string;
  productName: string;
  letterheadNote: string;
  logoUrl: string | null;
};

export type Bilty = {
  id: string;
  lrNumber: string;
  tripRef: string;
  issueDate: string;
  consignor: string;
  consignee: string;
  consignorAddress?: string;
  consignorGstin?: string;
  consigneeAddress?: string;
  consigneeGstin?: string;
  billingParty?: string;
  origin: string;
  destination: string;
  truck: string;
  transporter: string;
  goodsDesc: string;
  packages: string;
  weight: string;
  freight: number;
  otherCharges?: number;
  declaredValue?: number;
  advance: number;
  paidBy: string;
  driver: string;
  driverPhone: string;
  eway: string;
  invoiceRef: string;
  remarks: string;
  status: string;
};

export type LrCopy = "Default" | "Transporter" | "Consignor" | "Consignee" | "Driver";

const LH_KEY = "transportos-letterhead";
const BILTY_KEY = "transportos-bilties";

export const defaultLetterhead = (): Letterhead => {
  const session = readSession();
  if (!session) {
    return { name: "", contactName: "", email: "", phone: "", gstin: "", address: "", productName: "TransWeb", letterheadNote: "", logoUrl: null };
  }
  if (session.email.trim().toLowerCase() !== DEMO_EMAIL) {
    return {
      name: session.company,
      contactName: session.name,
      email: session.email,
      phone: session.phone || "",
      gstin: "",
      address: "",
      productName: "TransWeb",
      letterheadNote: "",
      logoUrl: session.logoUrl ?? null,
    };
  }
  return {
    name: "One Vision Logistics",
    contactName: "Priya Nair",
    email: "ops@onevision.in",
    phone: "022 4000 1200",
    gstin: "27AAAAA0000A1Z5",
    address: "12, Transport Hub, Andheri East, Mumbai 400069",
    productName: "TransWeb",
    letterheadNote: "Subject to company terms of carriage. Goods accepted as per declarations.",
    logoUrl: null,
  };
};

/** Pull registered company + full name from logged-in user into letterhead. */
export function syncLetterheadFromUser(user: {
  name: string;
  email: string;
  company: string;
  phone?: string;
  logoUrl?: string | null;
}) {
  const current = readLetterhead();
  const next: Letterhead = {
    ...current,
    name: user.company?.trim() || current.name,
    contactName: user.name?.trim() || current.contactName,
    email: user.email?.trim() || current.email,
    phone: user.phone?.trim() || current.phone,
    logoUrl:
      user.logoUrl !== undefined && user.logoUrl !== null
        ? user.logoUrl
        : current.logoUrl,
  };
  writeLetterhead(next);
  return next;
}

export const seedBilties = (): Bilty[] => [
  {
    id: "b1",
    lrNumber: "LR-24081",
    tripRef: "TR-1021",
    issueDate: "2026-03-06",
    consignor: "Nova Traders",
    consignee: "Mehta Wholesale",
    origin: "Mumbai",
    destination: "Pune",
    truck: "MH12 AB 4421",
    transporter: "One Vision Logistics",
    goodsDesc: "Plastic granules · Inv 8821",
    packages: "120",
    weight: "8500 KGS",
    freight: 18400,
    advance: 5000,
    paidBy: "To Pay",
    driver: "Ramesh Patil",
    driverPhone: "9876543210",
    eway: "351234567890",
    invoiceRef: "INV-8821",
    remarks: "Handle with care",
    status: "In transit",
  },
  {
    id: "b2",
    lrNumber: "LR-24080",
    tripRef: "TR-1018",
    issueDate: "2026-03-05",
    consignor: "Singh Exports",
    consignee: "Ravi Stores",
    origin: "Surat",
    destination: "Vadodara",
    truck: "GJ01 CD 1188",
    transporter: "Shakti Transport",
    goodsDesc: "Textile cartons",
    packages: "80",
    weight: "4200 KGS",
    freight: 12250,
    advance: 12250,
    paidBy: "Paid",
    driver: "Imran Sheikh",
    driverPhone: "9988776655",
    eway: "241198765432",
    invoiceRef: "INV-7702",
    remarks: "",
    status: "Delivered",
  },
];

export function readLetterhead(): Letterhead {
  if (typeof window === "undefined") return defaultLetterhead();
  try {
    const raw = localStorage.getItem(workspaceStorageKey(LH_KEY));
    if (!raw) return defaultLetterhead();
    return { ...defaultLetterhead(), ...JSON.parse(raw) };
  } catch {
    return defaultLetterhead();
  }
}

export function writeLetterhead(data: Letterhead) {
  localStorage.setItem(workspaceStorageKey(LH_KEY), JSON.stringify(data));
}

export function readBilties(): Bilty[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(workspaceStorageKey(BILTY_KEY));
    if (!raw) return isDemoWorkspace() ? seedBilties() : [];
    return JSON.parse(raw) as Bilty[];
  } catch {
    return isDemoWorkspace() ? seedBilties() : [];
  }
}

export function writeBilties(items: Bilty[]) {
  localStorage.setItem(workspaceStorageKey(BILTY_KEY), JSON.stringify(items));
}

export function formatInr(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(n) || 0);
}

export const PAYMENT_TERMS = [
  "To Pay",
  "Paid",
  "To Be Billed",
  "To Be Paid",
  "FOC",
];

