"use client";

import * as React from "react";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/context";
import { findShipment, type Shipment } from "@/lib/tracking";

export function TrackingSearch({ shipments }: { shipments: Shipment[] }) {
  const { locale, ui } = useI18n();
  const labels = ui.tracking;
  const [reference, setReference] = React.useState("");
  const [result, setResult] = React.useState<Shipment | null>(null);
  const [searched, setSearched] = React.useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearched(true);
    setResult(findShipment(reference, locale));
  }

  return (
    <div className="mx-auto mt-10 max-w-3xl">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          value={reference}
          onChange={(event) => setReference(event.target.value)}
          placeholder={labels.searchPlaceholder}
          aria-label={labels.searchLabel}
          autoComplete="off"
          required
          className="min-h-12 min-w-0 flex-1 rounded-md border border-brand-line bg-white px-4 py-3 font-mono text-sm uppercase text-brand-navy outline-none transition-colors placeholder:text-[#9aa9b9] focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/10"
        />
        <Button type="submit" variant="dark"><Search className="h-4 w-4" /> {labels.searchButton}</Button>
      </form>
      <p className="mt-3 font-mono text-[10px] leading-5 text-brand-steel">
        {labels.examplePrefix} {shipments.map((shipment) => shipment.reference).join(", ")}.
      </p>

      {searched && result && (
        <article className="mt-8 overflow-hidden rounded-xl border border-brand-line bg-white text-left" role="status">
          <div className="flex flex-col gap-3 border-b border-brand-line bg-brand-mist px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-wider text-brand-steel">{labels.shipmentLabel}</p>
              <h2 className="mt-1 text-xl font-extrabold tracking-tight">{result.reference}</h2>
            </div>
            <span className="w-fit rounded bg-brand-blue/10 px-3 py-1.5 font-mono text-[9px] font-semibold text-brand-blue">{result.status}</span>
          </div>
          <div className="grid gap-6 p-6 md:grid-cols-[1fr_1.1fr]">
            <div>
              <dl className="grid gap-4 text-xs">
                <div><dt className="text-brand-steel">{labels.modeLabel}</dt><dd className="mt-1 font-semibold uppercase">{result.mode}</dd></div>
                <div><dt className="text-brand-steel">{labels.routeLabel}</dt><dd className="mt-1 font-semibold">{result.origin} → {result.destination}</dd></div>
                <div><dt className="text-brand-steel">{labels.vesselLabel}</dt><dd className="mt-1 font-semibold">{result.vessel}</dd></div>
                <div><dt className="text-brand-steel">{labels.lastUpdateLabel}</dt><dd className="mt-1 font-semibold">{result.lastUpdate}</dd></div>
                <div><dt className="text-brand-steel">ETA</dt><dd className="mt-1 font-semibold">{result.eta}</dd></div>
              </dl>
              <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-[#dbe3f2]"><div className="h-full rounded-full bg-brand-blue" style={{ width: `${result.progress}%` }} /></div>
            </div>
            <div>
              <h3 className="font-mono text-[9px] uppercase tracking-wider text-brand-steel">{labels.milestoneLabel}</h3>
              <ol className="mt-4 grid gap-0">
                {result.events.map((event, index) => (
                  <li key={`${event.title}-${index}`} className="relative border-b border-brand-line pb-4 pl-6 last:border-b-0">
                    <span className="absolute left-0 top-1.5 h-2 w-2 rounded-full border border-brand-blue bg-brand-blue/15" />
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
          {labels.notFound}
        </div>
      )}
    </div>
  );
}
