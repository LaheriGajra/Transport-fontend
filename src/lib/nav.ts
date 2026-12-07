import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowUpRight,
  Building2,
  BusFront,
  ChartNoAxesCombined,
  Check,
  ClipboardList,
  CreditCard,
  FileText,
  IdCard,
  LayoutDashboard,
  MapPin,
  Package,
  Settings,
  Share2,
  ShieldCheck,
  Truck,
  Users,
  Wallet,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

export const deskNav: NavGroup[] = [
  {
    label: "DESK",
    items: [{ href: "/desk", label: "Command center", icon: LayoutDashboard }],
  },
  {
    label: "DOCUMENTS",
    items: [
      { href: "/desk/bilty", label: "Lorry Receipt / Bilty", icon: FileText },
      { href: "/desk/loading", label: "Loading slips", icon: Package },
      { href: "/desk/quotations", label: "Quotations", icon: ClipboardList },
      { href: "/desk/hiring", label: "Hiring notes", icon: BusFront },
      { href: "/desk/memo", label: "Transit memo", icon: Share2 },
      { href: "/desk/pod", label: "Delivery & POD", icon: Check },
    ],
  },
  {
    label: "MOVEMENT",
    items: [
      { href: "/desk/bookings", label: "Bookings", icon: ClipboardList },
      { href: "/desk/trips", label: "Trips", icon: Truck },
      { href: "/desk/tracking", label: "Live tracking", icon: MapPin },
      { href: "/desk/attendance", label: "Driver attendance", icon: Check },
    ],
  },
  {
    label: "NETWORK",
    items: [
      { href: "/desk/parties", label: "Parties & transporters", icon: Users },
      { href: "/desk/fleet", label: "Fleet & drivers", icon: Truck },
      { href: "/desk/visiting-card", label: "Visiting card", icon: IdCard },
    ],
  },
  {
    label: "ACCOUNTS",
    items: [
      { href: "/desk/billing", label: "Invoices", icon: CreditCard },
      { href: "/desk/payment-receipts", label: "Payment receipts", icon: Wallet },
      { href: "/desk/paid-advice", label: "Paid advice", icon: ArrowUpRight },
      { href: "/desk/credit-notes", label: "Credit / debit notes", icon: FileText },
      { href: "/desk/expenses", label: "Expenses", icon: Wallet },
      { href: "/desk/ledgers", label: "Ledgers", icon: Activity },
      { href: "/desk/reports", label: "Reports", icon: ChartNoAxesCombined },
    ],
  },
  {
    label: "OFFICE",
    items: [
      { href: "/desk/branches", label: "Branches", icon: Building2 },
      { href: "/desk/users", label: "Users & roles", icon: ShieldCheck },
      { href: "/desk/letterhead", label: "Letterhead", icon: FileText },
      { href: "/desk/settings", label: "Settings", icon: Settings },
    ],
  },
];
