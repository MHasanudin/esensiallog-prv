import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { copy } from "@/content/site";

export const metadata: Metadata = {
  title: "Kebijakan Privasi — Esensial Global Forwarding",
  description: "Kebijakan privasi layanan situs web Esensial Global Forwarding.",
  robots: { index: false, follow: false, nocache: true },
};

const sections = [
  {
    title: "1. Ruang Lingkup",
    body: "Kebijakan Privasi ini menjelaskan cara Esensial Global Forwarding mengumpulkan, menggunakan, dan melindungi informasi yang Anda berikan saat mengakses situs profil perusahaan, mengirim permintaan penawaran (quote), atau menggunakan fitur pelacakan kiriman.",
  },
  {
    title: "2. Informasi yang Kami Kumpulkan",
    body: "Saat Anda mengirimkan formulir permintaan quote atau konsultasi rute, kami hanya memproses informasi yang relevan untuk perhitungan logistik: nama/PIC, perusahaan, kontak (email atau nomor telepon/WhatsApp), rute asal dan tujuan, moda transportasi, serta spesifikasi kargo. Situs ini juga menggunakan penyimpanan lokal peramban (localStorage) semata-mata untuk mengingat preferensi tampilan Anda.",
  },
  {
    title: "3. Penggunaan Informasi",
    body: "Informasi yang Anda kirimkan digunakan khusus untuk menyusun rincian biaya all-in, melakukan pre-clearance kebutuhan dokumen ekspor-impor, menugaskan satu PIC yang bertanggung jawab atas kiriman Anda, serta memberikan pembaruan status pengiriman.",
  },
  {
    title: "4. Perlindungan & Kerahasiaan Data",
    body: "Kami tidak menjual, menyewakan, atau membagikan data kontak maupun spesifikasi kargo Anda kepada pihak ketiga untuk tujuan pemasaran. Data rute dan dokumen hanya dibagikan secara terbatas kepada mitra pelayaran, maskapai, armada darat, atau otoritas kepabeanan sejauh diperlukan untuk mengeksekusi pengiriman Anda.",
  },
  {
    title: "5. Kantor Pusat & Kontak Privasi",
    body: `Apabila Anda memiliki pertanyaan atau permintaan terkait pembaruan maupun penghapusan data penawaran Anda, silakan hubungi tim kami di Kantor Pusat: ${copy.headOfficeAddress}.`,
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-[75vh] bg-brand-mist py-20 sm:py-24">
      <section className="mx-auto w-[min(860px,calc(100%-2rem))]">
        <p className="eyebrow">Legal · Privasi Data</p>
        <h1 className="section-title">Kebijakan Privasi.</h1>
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
