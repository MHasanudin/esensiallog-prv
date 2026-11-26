import type { Metadata } from "next";

import { TrackingSearch } from "@/components/tracking-search";
import { demoShipments } from "@/lib/tracking";

export const metadata: Metadata = {
  title: "Lorem Tracking — Development",
  description: "Lorem ipsum dolor sit amet. Halaman tracking demonstrasi.",
  robots: { index: false, follow: false, nocache: true },
};

export default function TrackingPage() {
  return (
    <main className="min-h-[75vh] bg-brand-mist py-20 sm:py-24">
      <section className="mx-auto w-[min(960px,calc(100%-2rem))] text-center">
        <p className="eyebrow justify-center">Lorem tracking / Demo</p>
        <h1 className="section-title">Lorem lacak<br />shipment demo.</h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-brand-steel">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Semua data pada halaman ini bersifat demonstrasi.
        </p>
        <TrackingSearch shipments={demoShipments} />
      </section>
    </main>
  );
}
