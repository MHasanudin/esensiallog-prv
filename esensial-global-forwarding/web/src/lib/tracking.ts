export type ShipmentMode = "ocean" | "air" | "land";

export interface ShipmentEvent {
  title: string;
  time: string;
}

export interface Shipment {
  reference: string;
  mode: ShipmentMode;
  status: string;
  vessel: string;
  origin: string;
  destination: string;
  progress: number;
  eta: string;
  lastUpdate: string;
  events: ShipmentEvent[];
}

/**
 * Data shipment demo. Seluruh nilai di bawah adalah simulasi dan diberi label
 * DEMO di UI. Jangan dipakai sebagai data operasional sebelum ada provider nyata.
 */
export const demoShipments: Shipment[] = [
  {
    reference: "DEMO-0001",
    mode: "ocean",
    status: "Sesuai jadwal · demo",
    vessel: "Kapal DEMO-0001",
    origin: "Surabaya",
    destination: "Rotterdam",
    progress: 68,
    eta: "28 Nov, 14.20",
    lastUpdate: "24 Nov, 10.42",
    events: [
      { title: "Berangkat dari pelabuhan asal", time: "18 Nov, 21.40" },
      { title: "Transit di Singapura", time: "22 Nov, 06.15" },
      { title: "Pre-clearance selesai", time: "23 Nov, 11.30" },
      { title: "ETA Rotterdam", time: "28 Nov, 14.20" },
    ],
  },
  {
    reference: "DEMO-0002",
    mode: "air",
    status: "Dalam perjalanan · demo",
    vessel: "Penerbangan DEMO-0002",
    origin: "Jakarta",
    destination: "Amsterdam",
    progress: 42,
    eta: "25 Nov, 06.15",
    lastUpdate: "24 Nov, 18.40",
    events: [
      { title: "Kargo diterima", time: "24 Nov, 08.10" },
      { title: "Clearance ekspor selesai", time: "24 Nov, 11.25" },
      { title: "Berangkat dari Jakarta", time: "24 Nov, 18.40" },
      { title: "ETA Amsterdam", time: "25 Nov, 06.15" },
    ],
  },
  {
    reference: "DEMO-0003",
    mode: "land",
    status: "Terkirim · demo",
    vessel: "Truk DEMO-0003",
    origin: "Gudang A",
    destination: "Gudang B",
    progress: 100,
    eta: "24 Nov, 21.30",
    lastUpdate: "24 Nov, 21.30",
    events: [
      { title: "Pickup selesai", time: "24 Nov, 07.30" },
      { title: "Tiba di hub", time: "24 Nov, 13.15" },
      { title: "Cross-dock selesai", time: "24 Nov, 14.05" },
      { title: "Terkirim", time: "24 Nov, 21.30" },
    ],
  },
];

const productionAliases: Record<string, string> = {
  "ESG-0001": "DEMO-0001",
  "ESG-0002": "DEMO-0002",
  "ESG-0003": "DEMO-0003",
};

export function normalizeReference(reference: string) {
  return reference.trim().toUpperCase();
}

export function findDemoShipment(reference: string) {
  const normalized = normalizeReference(reference);
  const canonical = productionAliases[normalized] ?? normalized;
  return demoShipments.find((shipment) => shipment.reference === canonical) ?? null;
}
