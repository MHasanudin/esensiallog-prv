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

/** Data shipment contoh untuk keperluan tampilan control tower dan tracking. */
export const sampleShipments: Shipment[] = [
  {
    reference: "ESG-0001",
    mode: "ocean",
    status: "Sesuai jadwal",
    vessel: "MV Esensial Nusantara",
    origin: "Surabaya",
    destination: "Rotterdam",
    progress: 68,
    eta: "06 Des, 14.20",
    lastUpdate: "30 Nov, 09.20",
    events: [
      { title: "Berangkat dari pelabuhan asal", time: "24 Nov, 21.40" },
      { title: "Transit di Singapura", time: "28 Nov, 06.15" },
      { title: "Pre-clearance selesai", time: "29 Nov, 11.30" },
      { title: "ETA Rotterdam", time: "06 Des, 14.20" },
    ],
  },
  {
    reference: "ESG-0002",
    mode: "air",
    status: "Dalam perjalanan",
    vessel: "Penerbangan Esensial Air",
    origin: "Jakarta",
    destination: "Amsterdam",
    progress: 42,
    eta: "01 Des, 06.15",
    lastUpdate: "30 Nov, 16.40",
    events: [
      { title: "Kargo diterima", time: "30 Nov, 08.10" },
      { title: "Clearance ekspor selesai", time: "30 Nov, 11.25" },
      { title: "Berangkat dari Jakarta", time: "30 Nov, 16.40" },
      { title: "ETA Amsterdam", time: "01 Des, 06.15" },
    ],
  },
  {
    reference: "ESG-0003",
    mode: "land",
    status: "Terkirim",
    vessel: "Truk Esensial Land",
    origin: "Gudang A",
    destination: "Gudang B",
    progress: 100,
    eta: "30 Nov, 21.30",
    lastUpdate: "30 Nov, 21.30",
    events: [
      { title: "Pickup selesai", time: "30 Nov, 07.30" },
      { title: "Tiba di hub", time: "30 Nov, 13.15" },
      { title: "Cross-dock selesai", time: "30 Nov, 14.05" },
      { title: "Terkirim", time: "30 Nov, 21.30" },
    ],
  },
];

export function normalizeReference(reference: string) {
  return reference.trim().toUpperCase();
}

export function findShipment(reference: string) {
  const normalized = normalizeReference(reference);
  return sampleShipments.find((shipment) => shipment.reference === normalized) ?? null;
}
