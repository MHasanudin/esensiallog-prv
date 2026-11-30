import { defaultLocale, type Locale } from "@/i18n/config";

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

/** Sample shipment data used by the control tower and tracking page. */
export const sampleShipments: Shipment[] = [
  {
    reference: "ESG-0001",
    mode: "ocean",
    status: "On schedule",
    vessel: "MV Esensial Nusantara",
    origin: "Surabaya",
    destination: "Rotterdam",
    progress: 68,
    eta: "06 Des, 14.20",
    lastUpdate: "30 Nov, 09.20",
    events: [
      { title: "Departed from origin port", time: "24 Nov, 21.40" },
      { title: "Transit in Singapore", time: "28 Nov, 06.15" },
      { title: "Pre-clearance completed", time: "29 Nov, 11.30" },
      { title: "ETA Rotterdam", time: "06 Des, 14.20" },
    ],
  },
  {
    reference: "ESG-0002",
    mode: "air",
    status: "In transit",
    vessel: "Penerbangan Esensial Air",
    origin: "Jakarta",
    destination: "Amsterdam",
    progress: 42,
    eta: "01 Des, 06.15",
    lastUpdate: "30 Nov, 16.40",
    events: [
      { title: "Cargo received", time: "30 Nov, 08.10" },
      { title: "Export clearance completed", time: "30 Nov, 11.25" },
      { title: "Departed from Jakarta", time: "30 Nov, 16.40" },
      { title: "ETA Amsterdam", time: "01 Des, 06.15" },
    ],
  },
  {
    reference: "ESG-0003",
    mode: "land",
    status: "Delivered",
    vessel: "Truk Esensial Land",
    origin: "Gudang A",
    destination: "Gudang B",
    progress: 100,
    eta: "30 Nov, 21.30",
    lastUpdate: "30 Nov, 21.30",
    events: [
      { title: "Pickup completed", time: "30 Nov, 07.30" },
      { title: "Arrived at hub", time: "30 Nov, 13.15" },
      { title: "Cross-dock completed", time: "30 Nov, 14.05" },
      { title: "Delivered", time: "30 Nov, 21.30" },
    ],
  },
];

const indonesianLabels: Record<string, { status: string; events: string[] }> = {
  "ESG-0001": {
    status: "Sesuai jadwal",
    events: [
      "Berangkat dari pelabuhan asal",
      "Transit di Singapura",
      "Pre-clearance selesai",
      "ETA Rotterdam",
    ],
  },
  "ESG-0002": {
    status: "Dalam perjalanan",
    events: [
      "Kargo diterima",
      "Clearance ekspor selesai",
      "Berangkat dari Jakarta",
      "ETA Amsterdam",
    ],
  },
  "ESG-0003": {
    status: "Terkirim",
    events: ["Pickup selesai", "Tiba di hub", "Cross-dock selesai", "Terkirim"],
  },
};

function localizeShipment(shipment: Shipment, locale: Locale): Shipment {
  if (locale === defaultLocale) return shipment;

  const labels = indonesianLabels[shipment.reference];
  if (!labels) return shipment;

  return {
    ...shipment,
    status: labels.status,
    events: shipment.events.map((event, index) => ({
      ...event,
      title: labels.events[index] ?? event.title,
    })),
  };
}

export function getSampleShipments(locale: Locale = defaultLocale): Shipment[] {
  return sampleShipments.map((shipment) => localizeShipment(shipment, locale));
}

export function normalizeReference(reference: string) {
  return reference.trim().toUpperCase();
}

export function findShipment(reference: string, locale: Locale = defaultLocale) {
  const normalized = normalizeReference(reference);
  const shipment = sampleShipments.find((item) => item.reference === normalized);
  return shipment ? localizeShipment(shipment, locale) : null;
}
