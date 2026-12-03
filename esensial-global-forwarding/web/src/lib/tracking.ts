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
    eta: "06 Dec, 14:20",
    lastUpdate: "30 Nov, 09:20",
    events: [
      { title: "Departed from origin port", time: "24 Nov, 21:40" },
      { title: "Transit in Singapore", time: "28 Nov, 06:15" },
      { title: "Pre-clearance completed", time: "29 Nov, 11:30" },
      { title: "ETA Rotterdam", time: "06 Dec, 14:20" },
    ],
  },
  {
    reference: "ESG-0002",
    mode: "air",
    status: "In transit",
    vessel: "Esensial Air Flight",
    origin: "Jakarta",
    destination: "Amsterdam",
    progress: 42,
    eta: "01 Dec, 06:15",
    lastUpdate: "30 Nov, 16:40",
    events: [
      { title: "Cargo received", time: "30 Nov, 08:10" },
      { title: "Export clearance completed", time: "30 Nov, 11:25" },
      { title: "Departed from Jakarta", time: "30 Nov, 16:40" },
      { title: "ETA Amsterdam", time: "01 Dec, 06:15" },
    ],
  },
  {
    reference: "ESG-0003",
    mode: "land",
    status: "Delivered",
    vessel: "Esensial Land Truck",
    origin: "Warehouse A",
    destination: "Warehouse B",
    progress: 100,
    eta: "30 Nov, 21:30",
    lastUpdate: "30 Nov, 21:30",
    events: [
      { title: "Pickup completed", time: "30 Nov, 07:30" },
      { title: "Arrived at hub", time: "30 Nov, 13:15" },
      { title: "Cross-dock completed", time: "30 Nov, 14:05" },
      { title: "Delivered", time: "30 Nov, 21:30" },
    ],
  },
];

const indonesianLabels: Record<
  string,
  {
    status: string;
    vessel?: string;
    origin?: string;
    destination?: string;
    events: string[];
  }
> = {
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
    vessel: "Penerbangan Esensial Air",
    events: [
      "Kargo diterima",
      "Clearance ekspor selesai",
      "Berangkat dari Jakarta",
      "ETA Amsterdam",
    ],
  },
  "ESG-0003": {
    status: "Terkirim",
    vessel: "Truk Esensial Land",
    origin: "Gudang A",
    destination: "Gudang B",
    events: ["Pickup selesai", "Tiba di hub", "Cross-dock selesai", "Terkirim"],
  },
};

/** Indonesian timestamps use "Des" and dot-separated times. */
function localizeTimestamp(value: string): string {
  return value.replace("Dec", "Des").replace(/(\d{2}):(\d{2})$/, "$1.$2");
}

function localizeShipment(shipment: Shipment, locale: Locale): Shipment {
  if (locale === defaultLocale) return shipment;

  const labels = indonesianLabels[shipment.reference];
  if (!labels) return shipment;

  return {
    ...shipment,
    status: labels.status,
    vessel: labels.vessel ?? shipment.vessel,
    origin: labels.origin ?? shipment.origin,
    destination: labels.destination ?? shipment.destination,
    eta: localizeTimestamp(shipment.eta),
    lastUpdate: localizeTimestamp(shipment.lastUpdate),
    events: shipment.events.map((event, index) => ({
      ...event,
      title: labels.events[index] ?? event.title,
      time: localizeTimestamp(event.time),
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
