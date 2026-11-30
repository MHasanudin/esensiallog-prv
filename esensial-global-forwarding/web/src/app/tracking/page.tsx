import type { Metadata } from "next";

import { TrackingSearch } from "@/components/tracking-search";
import { copy } from "@/content/site";
import { sampleShipments } from "@/lib/tracking";

export const metadata: Metadata = {
  title: "Lacak Kiriman — Esensial Global Forwarding",
  description:
    "Pantau posisi kiriman, riwayat milestone, dan estimasi waktu tiba bersama Esensial Global Forwarding.",
};

export default function TrackingPage() {
  return (
    <main className="min-h-[75vh] bg-brand-mist py-20 sm:py-24">
      <section className="mx-auto w-[min(960px,calc(100%-2rem))] text-center">
        <p className="eyebrow justify-center">Lacak kiriman</p>
        <h1 className="section-title">Lacak Kiriman.</h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-brand-steel">
          {copy.trackingIntro}
        </p>
        <TrackingSearch shipments={sampleShipments} />
      </section>
    </main>
  );
}
