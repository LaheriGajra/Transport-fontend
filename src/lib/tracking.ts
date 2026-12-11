import type { Bilty } from "@/lib/company";

export type LiveTruck = {
  id: string;
  biltyId: string;
  lrNumber: string;
  vehicle: string;
  driver: string;
  trip: string;
  location: string;
  status: string;
  updated: string;
  route: string;
  speedKmh: number;
  eta: string;
  path: Array<{ x: number; y: number }>;
  color: string;
  consignor: string;
  consignee: string;
};

const CITY_POINTS: Record<string, { x: number; y: number }> = {
  mumbai: { x: 12, y: 62 },
  bhiwandi: { x: 16, y: 56 },
  lonavala: { x: 46, y: 54 },
  pune: { x: 82, y: 64 },
  surat: { x: 18, y: 30 },
  bharuch: { x: 48, y: 28 },
  vadodara: { x: 78, y: 30 },
  ahmedabad: { x: 40, y: 20 },
  jaipur: { x: 55, y: 18 },
  delhi: { x: 86, y: 14 },
  nagpur: { x: 70, y: 48 },
  raipur: { x: 88, y: 52 },
  daman: { x: 28, y: 42 },
  indore: { x: 62, y: 38 },
};

const COLORS = ["#d36745", "#28745c", "#7b6b85", "#bd8640", "#5d8090"];

function cityPoint(name: string, fallbackIndex: number) {
  const key = name.trim().toLowerCase();
  if (CITY_POINTS[key]) return CITY_POINTS[key];
  // deterministic fallback so unknown cities still get a path
  const x = 14 + ((fallbackIndex * 23) % 70);
  const y = 20 + ((fallbackIndex * 17) % 55);
  return { x, y };
}

function buildPath(origin: string, destination: string, index: number) {
  const start = cityPoint(origin || "Mumbai", index);
  const end = cityPoint(destination || "Pune", index + 3);
  const mid1 = {
    x: start.x + (end.x - start.x) * 0.33,
    y: start.y + (end.y - start.y) * 0.28 - 6,
  };
  const mid2 = {
    x: start.x + (end.x - start.x) * 0.66,
    y: start.y + (end.y - start.y) * 0.62 + 5,
  };
  return [start, mid1, mid2, end];
}

function midLocation(origin: string, destination: string) {
  if (!origin && !destination) return "En route";
  if (origin && destination) return `Between ${origin} & ${destination}`;
  return origin || destination;
}

export function biltyToTruck(bilty: Bilty, index: number): LiveTruck {
  const inTransit =
    /transit|open|live|loading/i.test(bilty.status) ||
    bilty.status.toLowerCase() === "open";
  const delivered = /deliver/i.test(bilty.status);

  return {
    id: `trk-${bilty.id}`,
    biltyId: bilty.id,
    lrNumber: bilty.lrNumber,
    vehicle: bilty.truck || `TRUCK-${index + 1}`,
    driver: bilty.driver || "Driver",
    trip: bilty.tripRef || "—",
    location: delivered
      ? bilty.destination || "Delivered"
      : midLocation(bilty.origin, bilty.destination),
    status: delivered ? "Idle" : inTransit ? "Live" : "Idle",
    updated: "just now",
    route: `${bilty.origin || "—"} → ${bilty.destination || "—"}`,
    speedKmh: delivered ? 0 : 48 + ((index * 7) % 28),
    eta: delivered ? "Arrived" : `${1 + (index % 4)}h ${10 + index * 5}m`,
    path: buildPath(bilty.origin, bilty.destination, index),
    color: COLORS[index % COLORS.length],
    consignor: bilty.consignor,
    consignee: bilty.consignee,
  };
}

export function biltiesToTrucks(bilties: Bilty[]): LiveTruck[] {
  return bilties
    .filter((b) => b.truck?.trim() || b.origin || b.destination)
    .map((b, i) => biltyToTruck(b, i));
}

/** Demo fleet when no bilty trucks exist yet — keeps command center map alive. */
export function demoFleetTrucks(): LiveTruck[] {
  const rows: Array<{
    vehicle: string;
    driver: string;
    trip: string;
    origin: string;
    destination: string;
    status: string;
    lr: string;
    consignor: string;
    consignee: string;
  }> = [
    {
      vehicle: "MH12 AB 4421",
      driver: "Ramesh Patil",
      trip: "TR-1021",
      origin: "Mumbai",
      destination: "Pune",
      status: "In transit",
      lr: "LR-24081",
      consignor: "Nova Traders",
      consignee: "Mehta Wholesale",
    },
    {
      vehicle: "GJ01 CD 1188",
      driver: "Imran Sheikh",
      trip: "TR-1018",
      origin: "Surat",
      destination: "Vadodara",
      status: "Delivered",
      lr: "LR-24080",
      consignor: "Singh Exports",
      consignee: "Ravi Stores",
    },
    {
      vehicle: "RJ14 EF 9022",
      driver: "Suresh Yadav",
      trip: "TR-1015",
      origin: "Jaipur",
      destination: "Delhi",
      status: "In transit",
      lr: "LR-24079",
      consignor: "Orbit Pharma",
      consignee: "City Chem",
    },
    {
      vehicle: "MH14 KL 2201",
      driver: "Amit More",
      trip: "TR-1024",
      origin: "Nagpur",
      destination: "Raipur",
      status: "In transit",
      lr: "LR-24078",
      consignor: "Apex Steel",
      consignee: "Metal Hub",
    },
    {
      vehicle: "GJ05 MN 7788",
      driver: "Farhan Qureshi",
      trip: "TR-1026",
      origin: "Ahmedabad",
      destination: "Indore",
      status: "Open",
      lr: "LR-24077",
      consignor: "Green Agro",
      consignee: "Fresh Mart",
    },
  ];

  return rows.map((row, index) =>
    biltyToTruck(
      {
        id: `demo-${index}`,
        lrNumber: row.lr,
        issueDate: "",
        tripRef: row.trip,
        consignor: row.consignor,
        consignee: row.consignee,
        origin: row.origin,
        destination: row.destination,
        truck: row.vehicle,
        transporter: "",
        driver: row.driver,
        driverPhone: "",
        goodsDesc: "",
        packages: "",
        weight: "",
        eway: "",
        invoiceRef: "",
        freight: 0,
        advance: 0,
        paidBy: "Consignor",
        remarks: "",
        status: row.status,
      },
      index
    )
  );
}

export function resolveFleetTrucks(bilties: Bilty[]): LiveTruck[] {
  const fromBilty = biltiesToTrucks(bilties);
  return fromBilty.length ? fromBilty : demoFleetTrucks();
}
