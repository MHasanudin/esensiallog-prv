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
import { findDemoShipment, type Shipment } from "@/lib/tracking";

const productionReferences: Record<string, string> = {
  "DEMO-0001": "ESG-0001",
  "DEMO-0002": "ESG-0002",
  "DEMO-0003": "ESG-0003",
};

const productionVessels: Record<string, string> = {
  "Kapal DEMO-0001": "MV Esensial Nusantara",
  "Penerbangan DEMO-0002": "Penerbangan Esensial Air",
  "Truk DEMO-0003": "Truk Esensial Land",
};

export function TrackingDialog({ trigger }: { trigger: React.ReactElement }) {
  const [reference, setReference] = React.useState("");
  const [result, setResult] = React.useState<Shipment | null>(null);
  const [searched, setSearched] = React.useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearched(true);
    setResult(findDemoShipment(reference));
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Lacak Kiriman</DialogTitle>
          <DialogDescription data-demo>
            Masukkan nomor kiriman demo untuk melihat status dan posisi terakhir. Coba DEMO-0001.
          </DialogDescription>
          <DialogDescription data-production>
            Masukkan nomor kiriman untuk melihat status dan posisi terakhir. Contoh: ESG-0001.
          </DialogDescription>
        </DialogHeader>
        <div className="p-6">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              value={reference}
              onChange={(event) => setReference(event.target.value)}
              placeholder="Nomor kiriman"
              aria-label="Nomor shipment demo"
              autoComplete="off"
              required
              className="min-w-0 flex-1 rounded-md border border-brand-line bg-white px-3 py-3 font-mono text-sm uppercase text-brand-navy outline-none transition-colors placeholder:text-[#9aa9b9] focus:border-brand-navy"
            />
            <Button type="submit" variant="dark" size="sm">
              <Search className="h-4 w-4" />
              Lacak
            </Button>
          </form>
          <p className="mt-3 font-mono text-[10px] leading-5 text-brand-steel" data-demo>
            Data demonstrasi · tidak terhubung ke provider tracking.
          </p>

          {searched && result && (
            <div className="mt-5 rounded-lg border border-brand-line bg-brand-mist p-4" role="status">
              <div className="flex items-center justify-between gap-3">
                <strong className="text-sm"><span data-demo>{result.reference}</span><span data-production>{productionReferences[result.reference] ?? result.reference}</span></strong>
                <span className="rounded bg-brand-blue/10 px-2 py-1 font-mono text-[9px] font-semibold text-brand-blue">
                  <span data-demo>{result.status}</span><span data-production>{result.status.replace(" · demo", "")}</span>
                </span>
              </div>
              <p className="mt-3 text-xs leading-6 text-brand-steel">
                {result.origin} → {result.destination}
                <br />
                <span data-demo>{result.vessel}</span><span data-production>{productionVessels[result.vessel] ?? result.vessel}</span> · {result.lastUpdate}
              </p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#dbe3f2]">
                <div className="h-full rounded-full bg-brand-blue" style={{ width: `${result.progress}%` }} />
              </div>
            </div>
          )}

          {searched && !result && (
            <div className="mt-5 rounded-lg border border-[#efc2c2] bg-[#fff7f7] p-4 text-xs leading-6 text-[#9b3d3d]" role="status">
              <span data-demo>Nomor referensi belum ketemu. Periksa kembali, atau coba DEMO-0001, DEMO-0002, atau DEMO-0003.</span>
              <span data-production>Nomor referensi belum ketemu. Periksa kembali penulisan kode, atau hubungi PIC Anda secara langsung.</span>
            </div>
          )}

          <Button asChild variant="outline" size="sm" className="mt-5 w-full">
            <a href="/tracking">
              Buka halaman tracking <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
