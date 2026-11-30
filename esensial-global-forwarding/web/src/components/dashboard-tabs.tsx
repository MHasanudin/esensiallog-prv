"use client";

import * as React from "react";
import { ArrowUpRight, Plane, Ship, Truck } from "lucide-react";

import { LogoMark } from "@/components/brand/logo";
import { corridorLandPath } from "@/content/world-map-data";

interface MapPin {
  name: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  align?: "start" | "middle" | "end";
}

interface ModeConfig {
  label: string;
  name: string;
  productionName: string;
  route: string;
  vessel: string;
  productionVessel: string;
  routePath: string;
  altPath: string;
  activePoint: { x: number; y: number; badgeLeft: string; badgeTop: string };
  pins: [MapPin, MapPin, MapPin];
  events: [string, string][];
}

const modeData: Record<"ocean" | "air" | "land", ModeConfig> = {
  ocean: {
    label: "Esensial Ocean",
    name: "Kapal DEMO-0001",
    productionName: "MV Esensial Nusantara",
    route: "SURABAYA → SINGAPURA → ROTTERDAM",
    vessel: "DEMO-0001 · 24,6 kn",
    productionVessel: "ESG-0001 · 24,6 kn",
    routePath:
      "M469 313 L437 281 C395 276 372 270 351 266 C295 256 248 248 215 239 L175 170 C122 158 75 152 37 145 C28 112 45 86 73 72",
    altPath: "M469 313 C365 292 260 230 73 72",
    activePoint: { x: 282, y: 253, badgeLeft: "47%", badgeTop: "56%" },
    pins: [
      { name: "SURABAYA", x: 469, y: 313, labelX: 459, labelY: 326, align: "end" },
      { name: "SINGAPURA", x: 437, y: 281, labelX: 437, labelY: 265, align: "middle" },
      { name: "ROTTERDAM", x: 73, y: 72, labelX: 83, labelY: 66, align: "start" },
    ],
    events: [
      ["Berangkat dari pelabuhan asal", "18 Nov, 21.40"],
      ["Transit di Singapura", "22 Nov, 06.15"],
      ["Pre-clearance selesai", "23 Nov, 11.30"],
      ["ETA Rotterdam", "28 Nov, 14.20"],
    ],
  },
  air: {
    label: "Esensial Air",
    name: "Penerbangan DEMO-0002",
    productionName: "Penerbangan Esensial Air",
    route: "JAKARTA → DUBAI → AMSTERDAM",
    vessel: "DEMO-0002 · 910 km/j",
    productionVessel: "ESG-0002 · 910 km/j",
    routePath: "M448 309 Q362 222 259 189 Q168 108 74 70",
    altPath: "M448 309 Q260 150 74 70",
    activePoint: { x: 348, y: 235, badgeLeft: "53%", badgeTop: "52%" },
    pins: [
      { name: "JAKARTA", x: 448, y: 309, labelX: 438, labelY: 322, align: "end" },
      { name: "DUBAI", x: 259, y: 189, labelX: 259, labelY: 173, align: "middle" },
      { name: "AMSTERDAM", x: 74, y: 70, labelX: 84, labelY: 64, align: "start" },
    ],
    events: [
      ["Kargo diterima", "24 Nov, 08.10"],
      ["Clearance ekspor selesai", "24 Nov, 11.25"],
      ["Berangkat dari Jakarta", "24 Nov, 18.40"],
      ["ETA Amsterdam", "25 Nov, 06.15"],
    ],
  },
  land: {
    label: "Esensial Land",
    name: "Truk DEMO-0003",
    productionName: "Truk Esensial Land",
    route: "GUDANG A → HUB C → GUDANG B",
    vessel: "DEMO-0003 · 62 km/j",
    productionVessel: "ESG-0003 · 62 km/j",
    routePath: "M469 313 Q450 298 437 281 Q422 245 414 210",
    altPath: "M469 313 L437 281 L414 210",
    activePoint: { x: 425, y: 245, badgeLeft: "56%", badgeTop: "54%" },
    pins: [
      { name: "GUDANG A", x: 469, y: 313, labelX: 459, labelY: 326, align: "end" },
      { name: "HUB C", x: 437, y: 281, labelX: 425, labelY: 284, align: "end" },
      { name: "GUDANG B", x: 414, y: 210, labelX: 414, labelY: 195, align: "middle" },
    ],
    events: [
      ["Pickup selesai", "24 Nov, 07.30"],
      ["Tiba di hub", "24 Nov, 13.15"],
      ["Cross-dock selesai", "24 Nov, 14.05"],
      ["ETA Gudang B", "24 Nov, 21.30"],
    ],
  },
};

type Mode = keyof typeof modeData;

const tabs: { id: Mode; label: string; icon: React.ReactNode }[] = [
  { id: "ocean", label: "Ocean", icon: <Ship className="h-3.5 w-3.5" /> },
  { id: "air", label: "Air", icon: <Plane className="h-3.5 w-3.5" /> },
  { id: "land", label: "Land", icon: <Truck className="h-3.5 w-3.5" /> },
];

export function DashboardTabs() {
  const [mode, setMode] = React.useState<Mode>("ocean");
  const data = modeData[mode];

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#01051e]/[0.84] shadow-2xl">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-2.5 text-[11px] font-bold text-[#dce6f7]">
          <span className="inline-flex h-6 items-center rounded border border-[#2967ff]/35 bg-[#0746d3]/20 px-1.5">
            <LogoMark theme="dark" className="h-3 w-auto" />
          </span>
          Esensial Control Tower
        </div>
        <span className="font-mono text-[8px] tracking-wider text-[#6e84ab]" data-demo>DATA DEMO · REFRESH 60s</span>
        <span className="font-mono text-[8px] tracking-wider text-[#6e84ab]" data-production>REFRESH 60s</span>
      </div>
      <div className="flex gap-1 overflow-x-auto border-b border-white/10 px-3 py-2" role="tablist" aria-label="Mode transport">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={mode === tab.id}
            onClick={() => setMode(tab.id)}
            className={`inline-flex items-center gap-1.5 rounded border px-3 py-2 text-[10px] font-semibold transition-colors ${
              mode === tab.id
                ? "border-[#3b82f6]/35 bg-[#0746d3]/25 text-[#60a5fa]"
                : "border-transparent text-[#7c92b8] hover:text-white"
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>
      <div className="grid min-h-[380px] md:grid-cols-[1.25fr_.75fr]">
        <div className="relative min-h-[330px] overflow-hidden border-b border-white/10 bg-[#020724] bg-[radial-gradient(circle_at_52%_48%,rgba(7,70,211,.28),transparent_62%)] md:border-b-0 md:border-r">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 600 380"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <pattern id="dashboard-grid" width="38" height="38" patternUnits="userSpaceOnUse">
                <path d="M38 0H0v38" fill="none" stroke="#4b79c4" strokeOpacity=".09" />
              </pattern>
              <pattern id="corridor-dots" width="6" height="6" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.85" fill="#4f83d9" fillOpacity=".34" />
              </pattern>
              <linearGradient id="dashboard-route" x1="1" y1="1" x2="0" y2="0">
                <stop stopColor="#2967ff" stopOpacity=".95" />
                <stop offset=".5" stopColor="#38bdf8" />
                <stop offset="1" stopColor="#60a5fa" stopOpacity=".55" />
              </linearGradient>
            </defs>

            <rect width="600" height="380" fill="url(#dashboard-grid)" />

            {/* Radar rings centered on Indian Ocean corridor */}
            <g fill="none" stroke="#4b79c4" strokeOpacity=".12">
              <circle cx="285" cy="210" r="85" />
              <circle cx="285" cy="210" r="155" />
              <circle cx="285" cy="210" r="230" />
              <path d="M0 210h600M285 0v380" />
            </g>

            {/* Accurate Natural Earth Eurasia & Indo-Pacific land silhouettes */}
            <path d={corridorLandPath} fill="#0a1842" fillOpacity=".82" />
            <path
              d={corridorLandPath}
              fill="url(#corridor-dots)"
              stroke="#2d57a3"
              strokeOpacity=".5"
              strokeWidth="0.75"
              strokeLinejoin="round"
            />

            {/* Region watermarks */}
            <g fill="#5b75a3" fontFamily="var(--font-mono)" fontSize="7" letterSpacing="1.4" opacity=".78">
              <text x="108" y="95">EROPA</text>
              <text x="208" y="195">TIMUR TENGAH</text>
              <text x="262" y="295">SAMUDRA HINDIA</text>
              <text x="458" y="346">INDONESIA</text>
            </g>

            {/* Secondary & primary route curves */}
            <path d={data.altPath} fill="none" stroke="#3b82f6" strokeOpacity=".22" strokeWidth="1" />
            <path
              className="route-dash"
              d={data.routePath}
              fill="none"
              stroke="url(#dashboard-route)"
              strokeWidth="2.1"
              strokeDasharray="4 7"
            />

            {/* Active shipment position pulse */}
            <circle
              cx={data.activePoint.x}
              cy={data.activePoint.y}
              r="16"
              fill="#38bdf8"
              fillOpacity=".11"
              stroke="#38bdf8"
              strokeOpacity=".4"
            />
            <circle cx={data.activePoint.x} cy={data.activePoint.y} r="3.5" fill="#38bdf8" />

            {/* Route endpoint & transit pins with SVG labels */}
            {data.pins.map((pin, index) => {
              const isOrigin = index === 0;
              const isTransit = index === 1;
              const dotColor = isOrigin ? "#3b82f6" : isTransit ? "#60a5fa" : "#38bdf8";
              const pillWidth = pin.name.length * 5.2 + 12;
              const pillX =
                pin.align === "end"
                  ? pin.labelX - pillWidth
                  : pin.align === "middle"
                    ? pin.labelX - pillWidth / 2
                    : pin.labelX;
              return (
                <g key={pin.name}>
                  {isOrigin && (
                    <circle cx={pin.x} cy={pin.y} r="9" fill="none" stroke="#3b82f6" strokeOpacity=".45" />
                  )}
                  <circle cx={pin.x} cy={pin.y} r="3.8" fill={dotColor} />
                  <rect
                    x={pillX}
                    y={pin.labelY - 9}
                    width={pillWidth}
                    height="13"
                    rx="2.5"
                    fill="#01051e"
                    fillOpacity=".88"
                    stroke="#ffffff"
                    strokeOpacity=".15"
                    strokeWidth="0.7"
                  />
                  <text
                    x={pin.align === "end" ? pin.labelX - 6 : pin.align === "middle" ? pin.labelX : pin.labelX + 6}
                    y={pin.labelY}
                    textAnchor={pin.align ?? "start"}
                    fill="#c5d4ed"
                    fontFamily="var(--font-mono)"
                    fontSize="7"
                    letterSpacing="0.8"
                  >
                    {pin.name}
                  </text>
                </g>
              );
            })}
          </svg>

          <span
            style={{ left: data.activePoint.badgeLeft, top: data.activePoint.badgeTop }}
            className="absolute inline-flex -translate-x-1/2 items-center gap-1.5 rounded border border-brand-cyan/30 bg-[#030d30]/[0.92] px-2 py-1.5 font-mono text-[7px] text-brand-cyan shadow-lg"
            data-demo
          >
            <ArrowUpRight className="h-3 w-3" />
            {data.vessel}
          </span>
          <span
            style={{ left: data.activePoint.badgeLeft, top: data.activePoint.badgeTop }}
            className="absolute inline-flex -translate-x-1/2 items-center gap-1.5 rounded border border-brand-cyan/30 bg-[#030d30]/[0.92] px-2 py-1.5 font-mono text-[7px] text-brand-cyan shadow-lg"
            data-production
          >
            <ArrowUpRight className="h-3 w-3" />
            {data.productionVessel}
          </span>
        </div>
        <div className="flex flex-col">
          <div className="border-b border-white/10 p-4">
            <small className="block font-mono text-[7px] uppercase tracking-[0.12em] text-[#7086ad]">{data.label}</small>
            <strong className="mt-2 block text-[13px] text-white">
              <span data-demo>{data.name}</span>
              <span data-production>{data.productionName}</span>
            </strong>
            <p className="mt-1.5 font-mono text-[8px] text-[#8ba1c7]">{data.route}</p>
          </div>
          <div className="px-4 py-1">
            {data.events.map(([title, time]) => (
              <div key={title} className="relative border-b border-white/[0.08] py-3.5 pl-[18px] last:border-b-0">
                <span className="absolute left-0 top-[19px] h-1.5 w-1.5 rounded-full border border-brand-cyan bg-brand-cyan/10" />
                <strong className="block text-[10px] text-[#d2def2]">{title}</strong>
                <span className="mt-1 block font-mono text-[7px] text-[#7086ad]">{time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
