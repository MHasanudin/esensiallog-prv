"use client";

import * as React from "react";
import { ArrowUpRight, Plane, Ship, Truck } from "lucide-react";

const modeData = {
  ocean: {
    label: "Lorem ocean freight",
    name: "Vessel Lorem Ipsum",
    route: "PORT A → PORT C → PORT B",
    vessel: "DEMO-0001 · 24.6 kn",
    events: [
      ["Lorem departed origin port", "Lorem 18 Nov, 21.40"],
      ["Lorem transit at Port C", "Lorem 22 Nov, 06.15"],
      ["Lorem customs pre-check complete", "Lorem 23 Nov, 11.30"],
      ["Lorem ETA Port B", "Lorem 28 Nov, 14.20"],
    ],
  },
  air: {
    label: "Lorem air freight",
    name: "Lorem Flight 0002",
    route: "PORT A → PORT E → PORT D",
    vessel: "DEMO-0002 · 910 km/h",
    events: [
      ["Lorem cargo received", "Lorem 24 Nov, 08.10"],
      ["Lorem export clearance complete", "Lorem 24 Nov, 11.25"],
      ["Lorem departed Port A", "Lorem 24 Nov, 18.40"],
      ["Lorem ETA Port D", "Lorem 25 Nov, 06.15"],
    ],
  },
  land: {
    label: "Lorem land freight",
    name: "Lorem Truck 0003",
    route: "WAREHOUSE A → HUB C → WAREHOUSE B",
    vessel: "DEMO-0003 · 62 km/h",
    events: [
      ["Lorem pickup completed", "Lorem 24 Nov, 07.30"],
      ["Lorem arrived at hub", "Lorem 24 Nov, 13.15"],
      ["Lorem cross-dock complete", "Lorem 24 Nov, 14.05"],
      ["Lorem ETA Warehouse B", "Lorem 24 Nov, 21.30"],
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
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#040b12]/[0.78] shadow-2xl">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-2.5 text-[11px] font-bold text-[#d8e3ec]">
          <span className="grid h-5 w-5 place-items-center rounded-sm bg-brand-amber font-extrabold text-brand-night">E</span>
          Lorem Control Tower
        </div>
        <span className="font-mono text-[8px] tracking-wider text-[#61778e]">DATA DEMO · REFRESH 60s</span>
      </div>
      <div className="flex gap-1 overflow-x-auto border-b border-white/10 px-3 py-2" role="tablist" aria-label="Lorem mode transport">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={mode === tab.id}
            onClick={() => setMode(tab.id)}
            className={`inline-flex items-center gap-1.5 rounded border px-3 py-2 text-[10px] font-semibold transition-colors ${
              mode === tab.id
                ? "border-brand-cyan/20 bg-brand-cyan/[0.08] text-brand-cyan"
                : "border-transparent text-[#72879d] hover:text-white"
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>
      <div className="grid min-h-[380px] md:grid-cols-[1.25fr_.75fr]">
        <div className="relative min-h-[330px] overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_50%_45%,rgba(25,72,86,.36),transparent_58%),#06111c] md:border-b-0 md:border-r">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 380" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <pattern id="dashboard-grid" width="38" height="38" patternUnits="userSpaceOnUse"><path d="M38 0H0v38" fill="none" stroke="#5d91a4" strokeOpacity=".09" /></pattern>
              <linearGradient id="dashboard-route"><stop stopColor="#43d7c5" stopOpacity=".25" /><stop offset=".5" stopColor="#43d7c5" /><stop offset="1" stopColor="#f5a524" stopOpacity=".55" /></linearGradient>
            </defs>
            <rect width="600" height="380" fill="url(#dashboard-grid)" />
            <g fill="#274254" opacity=".45">
              <path d="m45 85 55-35 72 16 18 43-36 37-48-6-28 37-35-18Z" />
              <path d="m205 72 55-28 70 22 8 50-42 31-55-9-44 36-30-27 22-40Z" />
              <path d="m342 105 57-33 94 22 34 55-39 64-72 17-32-38-55-18Z" />
              <path d="m330 250 49-15 33 34-15 61-54 26-38-43Z" />
              <path d="m506 280 40-17 37 28-14 42-51 4Z" />
            </g>
            <g fill="none" stroke="#5d91a4" strokeOpacity=".13"><circle cx="300" cy="190" r="90" /><circle cx="300" cy="190" r="160" /><circle cx="300" cy="190" r="235" /><path d="M0 190h600M300 0v380" /></g>
            <path className="route-dash" d="M95 145C190 70 340 95 432 175S512 228 535 260" fill="none" stroke="url(#dashboard-route)" strokeWidth="2" strokeDasharray="4 7" />
            <path d="M95 145C170 240 280 210 432 175" fill="none" stroke="#f5a524" strokeOpacity=".22" />
            <circle cx="95" cy="145" r="4" fill="#43d7c5" /><circle cx="432" cy="175" r="4" fill="#f5a524" /><circle cx="535" cy="260" r="4" fill="#43d7c5" />
            <circle cx="300" cy="150" r="18" fill="#43d7c5" fillOpacity=".07" stroke="#43d7c5" strokeOpacity=".2" />
          </svg>
          <span className="absolute left-[13%] top-[27%] rounded border border-white/10 bg-[#040b12]/[0.82] px-2 py-1 font-mono text-[7px] tracking-wider text-[#9aadc2]">PORT A</span>
          <span className="absolute left-[56%] top-[38%] rounded border border-white/10 bg-[#040b12]/[0.82] px-2 py-1 font-mono text-[7px] tracking-wider text-[#9aadc2]">PORT C</span>
          <span className="absolute bottom-[20%] right-[10%] rounded border border-white/10 bg-[#040b12]/[0.82] px-2 py-1 font-mono text-[7px] tracking-wider text-[#9aadc2]">PORT B</span>
          <span className="absolute left-[42%] top-[47%] inline-flex items-center gap-1.5 rounded border border-brand-cyan/25 bg-[#05141c]/[0.9] px-2 py-1.5 font-mono text-[7px] text-brand-cyan"><ArrowUpRight className="h-3 w-3" />{data.vessel}</span>
        </div>
        <div className="flex flex-col">
          <div className="border-b border-white/10 p-4">
            <small className="font-mono text-[7px] uppercase tracking-[0.12em] text-[#61788f]">{data.label}</small>
            <strong className="mt-2 block text-[13px] text-white">{data.name}</strong>
            <p className="mt-1.5 font-mono text-[8px] text-[#7e93aa]">{data.route}</p>
          </div>
          <div className="px-4 py-1">
            {data.events.map(([title, time]) => (
              <div key={title} className="relative border-b border-white/[0.08] py-3.5 pl-[18px] last:border-b-0">
                <span className="absolute left-0 top-[19px] h-1.5 w-1.5 rounded-full border border-brand-cyan bg-brand-cyan/10" />
                <strong className="block text-[10px] text-[#c8d5e1]">{title}</strong>
                <span className="mt-1 block font-mono text-[7px] text-[#61788f]">{time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
