"use client";

import * as React from "react";
import { ArrowRight, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useI18n } from "@/i18n/context";
import { findShipment, type Shipment } from "@/lib/tracking";

export function TrackingDialog({ trigger }: { trigger: React.ReactElement }) {
  const { locale, ui, href } = useI18n();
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
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{labels.dialogTitle}</DialogTitle>
          <DialogDescription>{labels.dialogDescription}</DialogDescription>
        </DialogHeader>
        <div className="p-6">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              value={reference}
              onChange={(event) => setReference(event.target.value)}
              placeholder={labels.searchPlaceholder}
              aria-label={labels.searchLabel}
              autoComplete="off"
              required
              className="min-w-0 flex-1 rounded-md border border-brand-line bg-white px-3 py-3 font-mono text-sm uppercase text-brand-navy outline-none transition-colors placeholder:text-[#9aa9b9] focus:border-brand-navy"
            />
            <Button type="submit" variant="dark" size="sm">
              <Search className="h-4 w-4" />
              {labels.trackButton}
            </Button>
          </form>

          {searched && result && (
            <div className="mt-5 rounded-lg border border-brand-line bg-brand-mist p-4" role="status">
              <div className="flex items-center justify-between gap-3">
                <strong className="text-sm">{result.reference}</strong>
                <span className="rounded bg-brand-blue/10 px-2 py-1 font-mono text-[9px] font-semibold text-brand-blue">
                  {result.status}
                </span>
              </div>
              <p className="mt-3 text-xs leading-6 text-brand-steel">
                {result.origin} → {result.destination}
                <br />
                {result.vessel} · {result.lastUpdate}
              </p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#dbe3f2]">
                <div className="h-full rounded-full bg-brand-blue" style={{ width: `${result.progress}%` }} />
              </div>
            </div>
          )}

          {searched && !result && (
            <div className="mt-5 rounded-lg border border-[#efc2c2] bg-[#fff7f7] p-4 text-xs leading-6 text-[#9b3d3d]" role="status">
              {labels.notFound}
            </div>
          )}

          <Button asChild variant="outline" size="sm" className="mt-5 w-full">
            <a href={href("/tracking")}>
              {labels.openPage} <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
