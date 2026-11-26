import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Check,
  FileText,
  Globe2,
  Plane,
  Radar,
  Route,
  ShieldCheck,
  Ship,
  Thermometer,
  Truck,
  Warehouse,
} from "lucide-react";

import { DashboardTabs } from "@/components/dashboard-tabs";
import { QuoteForm } from "@/components/quote-form";
import { Reveal } from "@/components/reveal";
import { ShipScene } from "@/components/ship-scene";
import { TrackingDialog } from "@/components/tracking-dialog";
import { Button } from "@/components/ui/button";
import {
  additionalServices,
  copy,
  faqs,
  processSteps,
  services,
} from "@/content/site";

const serviceIcons = [Ship, Plane, Truck];
const additionalIcons = [FileText, ShieldCheck, Warehouse, Boxes];

export default function HomePage() {
  return (
    <main>
      <section className="hero-surface relative overflow-hidden text-white" id="beranda">
        <div className="relative mx-auto w-[min(1240px,calc(100%-2rem))]">
          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 font-mono text-[8px] uppercase tracking-[0.12em] text-[#7f93aa] sm:text-[9px]" data-demo>
            <span>Prototype v2.0 · Data demonstrasi</span>
          </div>

          <div className="grid items-center gap-4 pb-8 pt-10 lg:min-h-[640px] lg:grid-cols-[.9fr_1.1fr] lg:gap-6 lg:pb-10 lg:pt-8">
            <Reveal immediate className="relative z-10 pb-0 lg:pb-12">
              <p className="eyebrow">{copy.heroEyebrow}</p>
              <h1 className="text-[clamp(36px,4.2vw,60px)] font-extrabold leading-[1.06] tracking-[-0.03em]">
                <span className="sm:whitespace-nowrap">Sampai ke Mana Pun,</span>
                <br />
                <span className="text-brand-amber">Tetap Esensial.</span>
              </h1>
              <p className="mt-6 max-w-[540px] text-[15px] leading-7 text-[#aebed0] sm:text-base sm:leading-8">{copy.heroSubtitle}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild><Link href="#quote">Minta Quote Gratis <ArrowRight className="h-4 w-4" /></Link></Button>
                <TrackingDialog trigger={<Button variant="ghost"><Radar className="h-4 w-4" /> Lacak Kiriman</Button>} />
              </div>
              <ul className="mt-8 grid gap-3 text-[13px] text-[#d3dce6]">
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-brand-cyan" /> Quote all-in, tanpa biaya kejutan</li>
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-brand-cyan" /> Tracking per milestone, update proaktif</li>
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-brand-cyan" /> Satu PIC dari pickup sampai POD · respons &lt; 15 menit</li>
              </ul>
            </Reveal>

            <Reveal immediate delay={0.08}><ShipScene /></Reveal>
          </div>

          <div className="relative z-10 grid gap-2 border-t border-white/10 py-5 sm:grid-cols-[auto_1fr_auto_1fr_auto] sm:items-center sm:gap-5">
            {[
              ["Asal", "Surabaya"],
              ["Transit", "Singapura"],
              ["Tujuan", "Rotterdam"],
            ].map(([label, value], index) => (
              <div className="contents" key={label}>
                <div className="flex items-center gap-3 py-1.5 sm:py-0">
                  <i className="h-2 w-2 rounded-full border border-brand-cyan bg-brand-cyan/10" />
                  <div>
                    <span className="block font-mono text-[7px] uppercase tracking-[0.12em] text-[#70859c]">{label}</span>
                    <strong className="mt-1 block text-[11px] text-[#dbe5ee]">{value}<span data-demo> · demo</span></strong>
                  </div>
                </div>
                {index < 2 && <span className="route-line hidden w-full sm:block" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#040b12] text-white" aria-label="Statistik jaringan demo">
        <div className="mx-auto grid w-[min(1240px,calc(100%-2rem))] grid-cols-2 md:grid-cols-[1.25fr_repeat(4,1fr)]">
          <div className="col-span-2 flex items-center gap-3 border-b border-white/10 py-3.5 font-mono text-[8px] uppercase tracking-[0.12em] text-[#7f93aa] md:col-span-1 md:border-b-0"><i className="status-dot" /><span data-demo>Esensial network / Data demo — belum diverifikasi</span><span data-production>Esensial network</span></div>
          {[
            ["1.200+", "shipment lintas benua"],
            ["38", "negara tujuan"],
            ["99,2%", "on-time clearance"],
            ["11 mnt", "respons rata-rata"],
          ].map(([value, label]) => (
            <div key={label} className="border-b border-white/10 px-3 py-4 odd:border-l-0 even:border-l md:border-b-0 md:border-l md:px-5 md:py-5">
              <strong className="block font-mono text-xl font-medium tracking-tight text-white sm:text-2xl">{value}</strong>
              <span className="mt-1.5 block font-mono text-[7px] uppercase tracking-wider text-[#70859c] sm:text-[8px]">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24" id="layanan">
        <div className="mx-auto w-[min(1240px,calc(100%-2rem))]">
          <Reveal className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div><p className="eyebrow">Layanan utama</p><h2 className="section-title">Tiga Jalur.<br />Satu Standar.</h2></div>
            <p className="max-w-[430px] text-sm leading-7 text-brand-steel">{copy.serviceIntro}</p>
          </Reveal>
          <Reveal className="grid overflow-hidden rounded-xl border border-brand-line md:grid-cols-3">
            {services.map((service, index) => {
              const Icon = serviceIcons[index];
              return (
                <article key={service.title} className="relative min-h-[370px] bg-white p-7 transition-colors hover:bg-[#fbfcfe] md:p-8 [&:not(:first-child)]:border-t [&:not(:first-child)]:border-brand-line md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-t-0">
                  <span className="absolute right-7 top-8 font-mono text-[10px] text-[#b7c2ce]">{service.index}</span>
                  <span className="grid h-[52px] w-[52px] place-items-center rounded-lg border border-brand-line bg-brand-mist text-brand-navy"><Icon className="h-6 w-6" /></span>
                  <h3 className="mb-2 mt-11 text-[23px] tracking-tight">{service.title}</h3>
                  <p className="min-h-[72px] text-[13px] leading-6 text-brand-steel">{service.description}</p>
                  <ul className="mb-7 mt-6 grid gap-2.5 text-xs text-[#35495e]">
                    {service.items.map((item) => <li key={item} className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-brand-cyan" />{item}</li>)}
                  </ul>
                  <Link href="#quote" className="inline-flex items-center gap-2 text-[13px] font-bold text-brand-navy">{service.cta} <ArrowRight className="h-4 w-4" /></Link>
                </article>
              );
            })}
          </Reveal>
        </div>
      </section>

      <section className="control-surface relative overflow-hidden py-20 text-white sm:py-24" id="control-tower">
        <div className="relative mx-auto grid w-[min(1240px,calc(100%-2rem))] items-center gap-12 lg:grid-cols-[.78fr_1.22fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-[#8fa3ba]">Visibilitas kiriman</p>
            <h2 className="section-title">Satu Layar.<br />Semua Posisi.</h2>
            <p className="mt-5 text-sm leading-7 text-[#9aadc2]">{copy.controlIntro}</p>
            <div className="mt-8 grid gap-5">
              {[
                [Radar, "Status Pasti · Pelacakan per milestone", "Booked, departed, arrived, cleared, hingga delivered — seluruh tahapan terpantau jelas di satu layar."],
                [Thermometer, "Harga Pasti · Early warning & transparansi", "Potensi perubahan jadwal atau biaya dikabari lebih awal beserta opsi penanganannya, tanpa kejutan di invoice akhir."],
                [Route, "Orang Pasti · Satu PIC per shipment", "Nomor kontak langsung, bukan sekadar nomor kantor. Satu penanggung jawab dari pickup hingga dokumen POD tuntas."],
              ].map(([Icon, title, description]) => {
                const ItemIcon = Icon as typeof Radar;
                return <div key={String(title)} className="flex gap-3.5"><ItemIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan" /><div><strong className="text-[13px] text-[#edf3f8]">{String(title)}</strong><p className="mt-1.5 text-xs leading-6 text-[#8499af]">{String(description)}</p></div></div>;
              })}
            </div>
          </Reveal>
          <Reveal delay={0.08}><DashboardTabs /></Reveal>
        </div>
      </section>

      <section className="bg-brand-mist py-20 sm:py-24" id="cara-kerja">
        <div className="mx-auto w-[min(1240px,calc(100%-2rem))]">
          <Reveal className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div><p className="eyebrow">Cara kerja</p><h2 className="section-title">Empat Langkah.<br />Tanpa Drama.</h2></div>
            <p className="max-w-[360px] text-sm leading-7 text-brand-steel">{copy.processIntro}</p>
          </Reveal>
          <Reveal className="grid md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <article key={step.number} className="relative pb-8 pr-6 md:pb-0 md:pr-8 lg:pl-8 [&:not(:last-child)]:border-b [&:not(:last-child)]:border-[#d7dfe8] lg:[&:not(:last-child)]:border-b-0 lg:[&:not(:first-child)]:border-l">
                <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full border border-[#ccd7e3] bg-white font-mono text-[10px] font-semibold text-brand-navy">{step.number}</span>
                {index < processSteps.length - 1 && <span className="absolute left-10 right-0 top-5 hidden h-px bg-[#d7dfe8] lg:block" />}
                <h3 className="mt-6 text-lg tracking-tight md:mt-0 md:pl-0 lg:mt-6">{step.title}</h3>
                <p className="mt-2 text-xs leading-6 text-brand-steel">{step.description}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="network-surface relative overflow-hidden py-20 text-white sm:py-24" id="jaringan">
        <div className="relative mx-auto grid w-[min(1240px,calc(100%-2rem))] items-center gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-[#8fa3ba]">Jaringan global</p>
            <h2 className="section-title">Dari Indonesia.<br />Ke Seluruh Dunia.</h2>
            <p className="mt-5 text-sm leading-7 text-[#93a7bd]">{copy.networkIntro}</p>
            <span className="demo-label mt-6" data-demo>Data demo · belum diverifikasi</span>
            <div><Button variant="ghost" asChild className="mt-6"><Link href="#quote">Konsultasi Rute &amp; Moda <ArrowRight className="h-4 w-4" /></Link></Button></div>
          </Reveal>
          <Reveal delay={0.08} className="relative min-h-[380px] overflow-hidden rounded-xl border border-white/10 bg-brand-navy/40">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 700 430" preserveAspectRatio="none" aria-hidden="true">
              <defs><pattern id="network-grid" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M44 0H0v44" fill="none" stroke="#5d91a4" strokeOpacity=".08" /></pattern><radialGradient id="network-glow"><stop stopColor="#43d7c5" stopOpacity=".35" /><stop offset="1" stopColor="#43d7c5" stopOpacity="0" /></radialGradient></defs>
              <rect width="700" height="430" fill="url(#network-grid)" />
              <g fill="#274254" opacity=".35"><path d="m48 118 65-45 100 4 38 49-31 53-53 15-28 54-55 1-38-54 20-35Z" /><path d="m195 256 51-29 45 37-16 77-49 39-31-49Z" /><path d="m307 102 69-45 113 10 44 49-28 65-74 19-52 53-70-26-20-61Z" /><path d="m340 218 80-28 73 48-23 105-77 42-66-72Z" /><path d="m558 305 53-27 62 31-13 54-72 10Z" /><path d="m620 179 23-13 18 25-18 22Z" /></g>
              <g className="route-dash" fill="none" stroke="#43d7c5" strokeOpacity=".28" strokeWidth="1.2" strokeDasharray="4 7"><path d="M420 205C335 115 195 92 125 132" /><path d="M420 205C458 90 520 88 568 133" /><path d="M420 205C505 190 556 220 603 284" /><path d="M420 205C380 290 363 333 365 372" /><path d="M420 205C285 210 210 250 166 312" /></g>
              <circle cx="420" cy="205" r="44" fill="url(#network-glow)" /><circle cx="420" cy="205" r="5" fill="#f5a524" /><circle cx="420" cy="205" r="13" fill="none" stroke="#f5a524" strokeOpacity=".35" />
              <g fill="#43d7c5"><circle cx="125" cy="132" r="3" /><circle cx="568" cy="133" r="3" /><circle cx="603" cy="284" r="3" /><circle cx="365" cy="372" r="3" /><circle cx="166" cy="312" r="3" /><circle cx="477" cy="118" r="3" /></g>
              <g fill="#7f93aa" fontFamily="var(--font-mono)" fontSize="8" letterSpacing="1"><text x="92" y="116">ASIA</text><text x="546" y="117">EROPA</text><text x="344" y="390">AMERIKA</text></g>
            </svg>
            <div className="absolute bottom-4 left-4 right-4 flex justify-between gap-4 font-mono text-[7px] uppercase tracking-wider text-[#5f748b]"><span>Indonesia origin hub · Jakarta &amp; Surabaya<span data-demo> · demo</span></span><span>38 negara tujuan<span data-demo> · demo</span></span></div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24" id="layanan-tambahan">
        <div className="mx-auto w-[min(1240px,calc(100%-2rem))]">
          <Reveal className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div><p className="eyebrow">Layanan tambahan</p><h2 className="section-title">Detail Kecil.<br />Dampak Besar.</h2></div>
            <p className="max-w-[400px] text-sm leading-7 text-brand-steel">{copy.additionalIntro}</p>
          </Reveal>
          <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {additionalServices.map((service, index) => {
              const Icon = additionalIcons[index];
              return <article key={service.title} className="border-t-2 border-brand-navy pt-7"><Icon className="h-7 w-7 text-brand-navy" /><h3 className="mb-2.5 mt-8 text-base">{service.title}</h3><p className="text-xs leading-6 text-brand-steel">{service.description}</p></article>;
            })}
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-mist py-20 sm:py-24" id="bukti">
        <div className="mx-auto grid w-[min(1240px,calc(100%-2rem))] gap-7 lg:grid-cols-[1.08fr_.92fr]">
          <Reveal className="relative flex min-h-[370px] flex-col justify-between overflow-hidden rounded-xl bg-brand-navy p-8 text-white sm:p-11">
            <span aria-hidden="true" className="absolute -right-4 -top-24 font-serif text-[360px] leading-none text-white/[0.04]">“</span>
            <blockquote className="relative max-w-[620px] text-[clamp(24px,3vw,38px)] font-semibold leading-[1.35] tracking-tight">“Barang sampai di Rotterdam sesuai jadwal, invoice sama dengan quote, dan kami tahu posisinya tanpa harus bertanya.”</blockquote>
            <div className="relative mt-9 flex items-center gap-3.5" data-demo><span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/[0.06] font-mono text-[11px] text-brand-amber">ND</span><div><strong className="block text-xs">Nama Demo</strong><span className="mt-1 block text-[10px] text-[#a7b8ca]">Jabatan Demo · Perusahaan Demo · Testimoni demo</span></div></div>
            <div className="relative mt-9 flex items-center gap-3.5" data-production><span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/[0.06] font-mono text-[11px] text-brand-amber">RK</span><div><strong className="block text-xs">Rina Kusuma</strong><span className="mt-1 block text-[10px] text-[#a7b8ca]">Pemilik · Eksportir Kopi &amp; Kerajinan, Jawa Timur</span></div></div>
          </Reveal>
          <Reveal delay={0.08} className="rounded-xl border border-brand-line bg-white p-7 sm:p-9">
            <span className="demo-label" data-demo>Studi kasus demo · belum diverifikasi</span>
            <span className="demo-label" data-production>Studi kasus</span>
            <h3 className="mt-6 text-2xl leading-tight tracking-tight">20ft Reefer<br />Surabaya → Jebel Ali</h3>
            <p className="mb-7 mt-4 text-[13px] leading-7 text-brand-steel">Kargo reefer dikirim dengan pre-clearance dokumen sebelum berangkat. Status dipantau per milestone dan tidak ada biaya demurrage.</p>
            <div className="grid grid-cols-3 gap-3 border-t border-brand-line pt-6"><div><strong className="block font-mono text-2xl font-medium">18</strong><span className="mt-1.5 block font-mono text-[7px] uppercase text-brand-steel">hari<span data-demo> · demo</span></span></div><div><strong className="block font-mono text-2xl font-medium">0</strong><span className="mt-1.5 block font-mono text-[7px] uppercase text-brand-steel">demurrage<span data-demo> · demo</span></span></div><div><strong className="block font-mono text-2xl font-medium">1</strong><span className="mt-1.5 block font-mono text-[7px] uppercase text-brand-steel">PIC<span data-demo> · demo</span></span></div></div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-brand-line bg-white py-8" aria-label="Standar operasional dan kepatuhan">
        <div className="mx-auto flex w-[min(1240px,calc(100%-2rem))] flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <p className="max-w-[200px] font-mono text-[8px] uppercase leading-5 tracking-wider text-brand-steel" data-demo>Standar &amp; kepatuhan<br />Belum diverifikasi · placeholder</p>
          <p className="max-w-[200px] font-mono text-[8px] uppercase leading-5 tracking-wider text-brand-steel" data-production>Standar operasional<br />&amp; perlindungan kargo</p>
          <div className="flex flex-wrap gap-2.5" data-demo>{["Sertifikasi Demo 01", "Sertifikasi Demo 02", "Sertifikasi Demo 03", "Sertifikasi Demo 04", "Sertifikasi Demo 05"].map((item) => <span key={item} className="rounded border border-brand-line px-3.5 py-2.5 font-mono text-[9px] font-medium text-[#53677c]">{item}</span>)}</div>
          <div className="flex flex-wrap gap-2.5" data-production>{["Pre-Clearance Dokumen", "Asuransi Kargo All-Risk", "Quote All-In & SLA Tertulis", "Penanganan Kepabeanan / PPJK", "Tracking Milestone 24/7"].map((item) => <span key={item} className="rounded border border-brand-line px-3.5 py-2.5 font-mono text-[9px] font-medium text-[#53677c]">{item}</span>)}</div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24" id="faq">
        <div className="mx-auto grid w-[min(1240px,calc(100%-2rem))] gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
          <Reveal><p className="eyebrow">FAQ</p><h2 className="section-title">Sebelum<br />Mulai Kirim.</h2><p className="mt-5 text-sm leading-7 text-brand-steel">{copy.faqIntro}</p><Link href="/tracking" className="mt-6 inline-flex items-center gap-2 text-[13px] font-bold text-brand-navy">Halaman tracking <ArrowRight className="h-4 w-4" /></Link></Reveal>
          <Reveal delay={0.08} className="border-t border-brand-line">
            {faqs.map((faq, index) => <details key={faq.question} className="group border-b border-brand-line" open={index === 0}><summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[15px] font-semibold"><span>{faq.question}</span><span className="grid h-6 w-6 place-items-center text-xl font-normal text-brand-steel transition-transform group-open:rotate-45">+</span></summary><p className="-mt-1 max-w-[700px] pb-6 text-[13px] leading-7 text-brand-steel">{faq.answer}</p></details>)}
          </Reveal>
        </div>
      </section>

      <section className="quote-surface relative overflow-hidden py-20 text-white sm:py-24" id="quote">
        <div className="relative mx-auto grid w-[min(1240px,calc(100%-2rem))] items-start gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <Reveal><p className="eyebrow text-[#8fa3ba]">Mulai rute</p><h2 className="section-title">Siap Kirim?<br />Quote dalam 1×24 Jam.</h2><p className="mt-5 text-sm leading-7 text-[#93a7bd]">{copy.quoteIntro}</p><div className="mt-8 grid gap-3.5 text-xs text-[#c6d3e0]" data-demo><a href="tel:+620000000000" className="flex items-center gap-2.5"><Globe2 className="h-4 w-4 text-brand-cyan" />+62 00 0000 0000 · nomor demo</a><a href="mailto:nama@example.com" className="flex items-center gap-2.5"><FileText className="h-4 w-4 text-brand-cyan" />nama@example.com · email demo</a></div><div className="mt-8 grid gap-3.5 text-xs text-[#c6d3e0]" data-production><div className="flex items-center gap-2.5"><Globe2 className="h-4 w-4 text-brand-cyan" />Balasan quote all-in maksimal 1×24 jam kerja</div><div className="flex items-center gap-2.5"><FileText className="h-4 w-4 text-brand-cyan" />Konsultasi incoterms &amp; pre-clearance dokumen gratis</div></div></Reveal>
          <Reveal delay={0.08}><QuoteForm /></Reveal>
        </div>
      </section>
    </main>
  );
}
