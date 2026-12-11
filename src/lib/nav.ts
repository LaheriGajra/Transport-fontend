import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowUpRight,
  Bell,
  Building2,
  BusFront,
  ChartNoAxesCombined,
  Check,
  ClipboardList,
  CreditCard,
  FileText,
  Handshake,
  IdCard,
  Landmark,
  LayoutDashboard,
  MapPin,
  PackageSearch,
  Package,
  Settings,
  Search,
  Share2,
  ShieldCheck,
  Truck,
  Users,
  Wallet,
  Wrench,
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

/** Always-visible LR-first links */
export const primaryNav: NavItem[] = [
  { href: "/desk", label: "Home", icon: LayoutDashboard },
  { href: "/desk/bilty", label: "LR register", icon: FileText },
  { href: "/desk/tracking", label: "Track", icon: MapPin },
  { href: "/desk/billing", label: "Invoice", icon: CreditCard },
  { href: "/desk/parties", label: "Parties", icon: Users },
  { href: "/desk/letterhead", label: "Letterhead", icon: FileText },
];

/** Secondary modules under More (routes unchanged) */
export const moreNavGroups: NavGroup[] = [
  {
    label: "Documents",
    items: [
      { href: "/desk/loading", label: "Loading slips", icon: Package },
      { href: "/desk/quotations", label: "Quotations", icon: ClipboardList },
      { href: "/desk/hiring", label: "Hiring notes", icon: BusFront },
      { href: "/desk/memo", label: "Transit memo", icon: Share2 },
      { href: "/desk/pod", label: "Delivery & POD", icon: Check },
    ],
  },
  {
    label: "Movement",
    items: [
      { href: "/desk/bookings", label: "Bookings", icon: ClipboardList },
      { href: "/desk/trips", label: "Trips", icon: Truck },
      { href: "/desk/attendance", label: "Driver attendance", icon: Check },
      { href: "/desk/bids", label: "Rate bids", icon: Handshake },
      { href: "/desk/marketplace", label: "Truck & load board", icon: PackageSearch },
    ],
  },
  {
    label: "Network",
    items: [
      { href: "/desk/fleet", label: "Fleet & drivers", icon: Truck },
      { href: "/desk/maintenance", label: "Vehicle maintenance", icon: Wrench },
      { href: "/desk/directory", label: "Partner directory", icon: Search },
      { href: "/desk/visiting-card", label: "Visiting card", icon: IdCard },
    ],
  },
  {
    label: "Accounts",
    items: [
      { href: "/desk/payment-receipts", label: "Payment receipts", icon: Wallet },
      { href: "/desk/paid-advice", label: "Paid advice", icon: ArrowUpRight },
      { href: "/desk/credit-notes", label: "Credit / debit notes", icon: FileText },
      { href: "/desk/expenses", label: "Expenses", icon: Wallet },
      { href: "/desk/ledgers", label: "Ledgers", icon: Activity },
      { href: "/desk/bank-ledger", label: "Bank & cash book", icon: Landmark },
      { href: "/desk/outstanding", label: "Outstanding follow-ups", icon: Bell },
      { href: "/desk/settlements", label: "Trip settlements", icon: Wallet },
      { href: "/desk/reports", label: "Reports", icon: ChartNoAxesCombined },
    ],
  },
  {
    label: "Office",
    items: [
      { href: "/desk/branches", label: "Branches", icon: Building2 },
      { href: "/desk/users", label: "Users & roles", icon: ShieldCheck },
      { href: "/desk/settings", label: "Settings", icon: Settings },
    ],
  },
];

/** Legacy flat groups (compat for any consumers) */
export const deskNav: NavGroup[] = [
  { label: "DESK", items: primaryNav },
  ...moreNavGroups,
];

export function navItemActive(
  pathname: string,
  href: string,
  search?: string
) {
  const [path, query = ""] = href.split("?");
  if (path === "/desk") return pathname === "/desk";
  if (href.includes("new=1")) {
    return (
      (pathname === "/desk/bilty" || pathname.startsWith("/desk/bilty/")) &&
      (search || "").includes("new=1")
    );
  }
  if (path === "/desk/bilty") {
    const isBilty =
      pathname === "/desk/bilty" || pathname.startsWith("/desk/bilty/");
    return isBilty && !(search || "").includes("new=1");
  }
  void query;
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function isMorePathActive(pathname: string) {
  return moreNavGroups.some((g) =>
    g.items.some((item) => navItemActive(pathname, item.href))
  );
}
