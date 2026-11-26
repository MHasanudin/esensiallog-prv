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

export const demoShipments: Shipment[] = [
  {
    reference: "DEMO-0001",
    mode: "ocean",
    status: "Lorem on schedule",
    vessel: "Vessel Lorem Ipsum",
    origin: "Port A",
    destination: "Port B",
    progress: 68,
    eta: "Lorem 28 Nov, 14.20",
    lastUpdate: "Lorem 24 Nov, 10.42",
    events: [
      { title: "Lorem departed origin port", time: "Lorem 18 Nov, 21.40" },
      { title: "Lorem transit at Port C", time: "Lorem 22 Nov, 06.15" },
      { title: "Lorem customs pre-check complete", time: "Lorem 23 Nov, 11.30" },
      { title: "Lorem ETA Port B", time: "Lorem 28 Nov, 14.20" },
    ],
  },
  {
    reference: "DEMO-0002",
    mode: "air",
    status: "Lorem in transit",
    vessel: "Lorem Flight 0002",
    origin: "Port A",
    destination: "Port D",
    progress: 42,
    eta: "Lorem 25 Nov, 06.15",
    lastUpdate: "Lorem 24 Nov, 18.40",
    events: [
      { title: "Lorem cargo received", time: "Lorem 24 Nov, 08.10" },
      { title: "Lorem export clearance complete", time: "Lorem 24 Nov, 11.25" },
      { title: "Lorem departed origin", time: "Lorem 24 Nov, 18.40" },
      { title: "Lorem ETA destination", time: "Lorem 25 Nov, 06.15" },
    ],
  },
  {
    reference: "DEMO-0003",
    mode: "land",
    status: "Lorem delivered",
    vessel: "Lorem Truck 0003",
    origin: "Warehouse A",
    destination: "Warehouse B",
    progress: 100,
    eta: "Lorem 24 Nov, 21.30",
    lastUpdate: "Lorem 24 Nov, 21.30",
    events: [
      { title: "Lorem pickup completed", time: "Lorem 24 Nov, 07.30" },
      { title: "Lorem arrived at hub", time: "Lorem 24 Nov, 13.15" },
      { title: "Lorem cross-dock complete", time: "Lorem 24 Nov, 14.05" },
      { title: "Lorem delivered", time: "Lorem 24 Nov, 21.30" },
    ],
  },
];

export function normalizeReference(reference: string) {
  return reference.trim().toUpperCase();
}

export function findDemoShipment(reference: string) {
  const normalized = normalizeReference(reference);
  return demoShipments.find((shipment) => shipment.reference === normalized) ?? null;
}
