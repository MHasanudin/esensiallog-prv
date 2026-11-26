import type { Metadata } from "next";

import { TrackingSearch } from "@/components/tracking-search";
import { copy } from "@/content/site";
import { demoShipments } from "@/lib/tracking";

export const metadata: Metadata = {
  title: "Lacak Kiriman — Development",
  description: "Halaman tracking demonstrasi Esensial Global Forwarding. Data yang tampil adalah data demo.",
  robots: { index: false, follow: false, nocache: true },
};

export default function TrackingPage() {
  return (
    <main className="min-h-[75vh] bg-brand-mist py-20 sm:py-24">
      <section className="mx-auto w-[min(960px,calc(100%-2rem))] text-center">
        <p className="eyebrow justify-center">Lacak kiriman / Demo</p>
        <h1 className="section-title">Lacak Kiriman<br />Demo.</h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-brand-steel">
          {copy.trackingIntro}
        </p>
        <TrackingSearch shipments={demoShipments} />
      </section>
    </main>
  );
}
