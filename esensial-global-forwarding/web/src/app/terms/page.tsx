import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { copy } from "@/content/site";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan — Esensial Global Forwarding",
  description: "Syarat dan ketentuan penggunaan situs Esensial Global Forwarding.",
  robots: { index: false, follow: false, nocache: true },
};

const sections = [
  {
    title: "1. Ketentuan Umum Penggunaan Situs",
    body: "Situs web Esensial Global Forwarding disediakan sebagai profil perusahaan publik, sarana permintaan penawaran (quote), serta informasi pelacakan milestone kiriman. Dengan mengakses situs ini, Anda menyetujui ketentuan penggunaan yang berlaku.",
  },
  {
    title: "2. Penawaran Harga (Quote All-In) & Perjanjian Layanan",
    body: "Informasi rute dan layanan di situs ini bersifat informatif. Rincian biaya resmi diterbitkan secara tertulis melalui dokumen Quote All-In setelah spesifikasi kargo, jadwal, dan incoterms (seperti FOB, CIF, atau DDP) diverifikasi bersama PIC kami. Masa berlaku tarif mengikuti ketentuan yang tertera pada masing-masing dokumen penawaran.",
  },
  {
    title: "3. Kepatuhan Dokumen & Kepabeanan",
    body: "Pengirim berkewajiban memberikan informasi komoditas, berat, dimensi, dan dokumen pendukung secara akurat. Tim Esensial Global Forwarding membantu proses pemeriksaan awal (pre-clearance) sebelum keberangkatan guna meminimalkan risiko keterlambatan maupun biaya tambahan di pelabuhan tujuan.",
  },
  {
    title: "4. Hak Kekayaan Intelektual",
    body: "Seluruh identitas merek, logo, teks, dan materi visual pada situs ini merupakan milik Esensial Global Forwarding serta mitra terkait, dan tidak diperkenankan digandakan untuk tujuan komersial tanpa izin tertulis.",
  },
  {
    title: "5. Domisili & Kontak Resmi",
    body: `Seluruh korespondensi operasional dan layanan pelanggan dipusatkan di Kantor Pusat Esensial Global Forwarding: ${copy.headOfficeAddress}.`,
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-[75vh] bg-brand-mist py-20 sm:py-24">
      <section className="mx-auto w-[min(860px,calc(100%-2rem))]">
        <p className="eyebrow">Legal · Ketentuan Layanan</p>
        <h1 className="section-title">Syarat &amp; Ketentuan.</h1>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-brand-steel">
          Terakhir diperbarui: November 2026
        </p>

        <div className="mt-8 grid gap-5 rounded-xl border border-brand-line bg-white p-7 sm:p-10">
          {sections.map((section) => (
            <article key={section.title} className="border-b border-brand-line pb-5 last:border-b-0 last:pb-0">
              <h2 className="text-base font-bold text-brand-navy">{section.title}</h2>
              <p className="mt-2 text-xs leading-7 text-brand-steel sm:text-[13px]">{section.body}</p>
            </article>
          ))}
        </div>

        <Button asChild variant="outline" className="mt-8">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" /> Kembali ke Beranda
          </Link>
        </Button>
      </section>
    </main>
  );
}
