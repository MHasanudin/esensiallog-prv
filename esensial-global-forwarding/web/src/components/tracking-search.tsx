"use client";

import * as React from "react";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { findDemoShipment, type Shipment } from "@/lib/tracking";

export function TrackingSearch({ shipments }: { shipments: Shipment[] }) {
  const [reference, setReference] = React.useState("");
  const [result, setResult] = React.useState<Shipment | null>(null);
  const [searched, setSearched] = React.useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearched(true);
    setResult(findDemoShipment(reference));
  }

  return (
    <div className="mx-auto mt-10 max-w-3xl">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          value={reference}
          onChange={(event) => setReference(event.target.value)}
          placeholder="DEMO-0001"
          aria-label="Nomor shipment demo"
          autoComplete="off"
          required
          className="min-h-12 min-w-0 flex-1 rounded-md border border-brand-line bg-white px-4 py-3 font-mono text-sm uppercase text-brand-navy outline-none transition-colors placeholder:text-[#9aa9b9] focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/10"
        />
        <Button type="submit" variant="dark"><Search className="h-4 w-4" /> Lorem Lacak</Button>
      </form>
      <p className="mt-3 font-mono text-[10px] leading-5 text-brand-steel">
        Nomor demo yang tersedia: {shipments.map((shipment) => shipment.reference).join(", ")}. Data tidak terhubung ke provider nyata.
      </p>

      {searched && result && (
        <article className="mt-8 overflow-hidden rounded-xl border border-brand-line bg-white" role="status">
          <div className="flex flex-col gap-3 border-b border-brand-line bg-brand-mist px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-wider text-brand-steel">Lorem shipment</p>
              <h2 className="mt-1 text-xl font-extrabold tracking-tight">{result.reference}</h2>
            </div>
            <span className="w-fit rounded bg-brand-cyan/10 px-3 py-1.5 font-mono text-[9px] text-[#167e72]">{result.status}</span>
          </div>
          <div className="grid gap-6 p-6 md:grid-cols-[1fr_1.1fr]">
            <div>
              <dl className="grid gap-4 text-xs">
                <div><dt className="text-brand-steel">Lorem mode</dt><dd className="mt-1 font-semibold uppercase">{result.mode}</dd></div>
                <div><dt className="text-brand-steel">Lorem rute</dt><dd className="mt-1 font-semibold">{result.origin} → {result.destination}</dd></div>
                <div><dt className="text-brand-steel">Lorem vessel</dt><dd className="mt-1 font-semibold">{result.vessel}</dd></div>
                <div><dt className="text-brand-steel">Lorem update</dt><dd className="mt-1 font-semibold">{result.lastUpdate}</dd></div>
                <div><dt className="text-brand-steel">Lorem ETA</dt><dd className="mt-1 font-semibold">{result.eta}</dd></div>
              </dl>
              <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-[#dbe3eb]"><div className="h-full rounded-full bg-brand-cyan" style={{ width: `${result.progress}%` }} /></div>
            </div>
            <div>
              <h3 className="font-mono text-[9px] uppercase tracking-wider text-brand-steel">Lorem milestone</h3>
              <ol className="mt-4 grid gap-0">
                {result.events.map((event, index) => (
                  <li key={`${event.title}-${index}`} className="relative border-b border-brand-line pb-4 pl-6 last:border-b-0">
                    <span className="absolute left-0 top-1.5 h-2 w-2 rounded-full border border-brand-cyan bg-brand-cyan/15" />
                    <strong className="block text-xs">{event.title}</strong>
                    <span className="mt-1 block font-mono text-[9px] text-brand-steel">{event.time}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </article>
      )}

      {searched && !result && (
        <div className="mt-8 rounded-xl border border-[#efc2c2] bg-[#fff7f7] p-6 text-sm leading-6 text-[#9b3d3d]" role="status">
          Lorem shipment tidak ditemukan. Gunakan salah satu nomor demo di atas.
        </div>
      )}
    </div>
  );
}
