import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  Clock,
  Compass,
  FileText,
  Globe2,
  MapPin,
  Plane,
  Radar,
  Route,
  ShieldCheck,
  Ship,
  Target,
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
  customerLogos,
  faqs,
  fleetCapabilities,
  internationalProjects,
  networkStats,
  processSteps,
  services,
} from "@/content/site";
import { globalLandPath } from "@/content/world-map-data";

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
              <p className="eyebrow text-[#9db4db]">{copy.heroEyebrow}</p>
              <h1 className="text-[clamp(36px,4.2vw,60px)] font-extrabold leading-[1.06] tracking-[-0.03em]">
                <span className="sm:whitespace-nowrap">Sampai ke Mana Pun,</span>
                <br />
                <span className="text-[#4f8bff]">Tetap Esensial.</span>
              </h1>
              <p className="mt-6 max-w-[540px] text-[15px] leading-7 text-[#b4c5e4] sm:text-base sm:leading-8">{copy.heroSubtitle}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild><Link href="#quote">Minta Quote Gratis <ArrowRight className="h-4 w-4" /></Link></Button>
                <TrackingDialog trigger={<Button variant="ghost"><Radar className="h-4 w-4" /> Lacak Kiriman</Button>} />
              </div>
              <ul className="mt-8 grid gap-3 text-[13px] text-[#d8e3f5]">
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
                    <span className="block font-mono text-[7px] uppercase tracking-[0.12em] text-[#7b91b8]">{label}</span>
                    <strong className="mt-1 block text-[11px] text-[#dce6f7]">{value}<span data-demo> · demo</span></strong>
                  </div>
                </div>
                {index < 2 && <span className="route-line hidden w-full sm:block" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#000112] text-white" aria-label="Statistik jaringan">
        <div className="mx-auto grid w-[min(1240px,calc(100%-2rem))] grid-cols-2 md:grid-cols-[1.25fr_repeat(4,1fr)]">
          <div className="col-span-2 flex items-center gap-3 border-b border-white/10 py-3.5 font-mono text-[8px] uppercase tracking-[0.12em] text-[#879ec4] md:col-span-1 md:border-b-0"><i className="status-dot" /><span data-demo>Esensial network / Data demo — belum diverifikasi</span><span data-production>Esensial network</span></div>
          {networkStats.map((stat) => (
            <div key={stat.label} className="border-b border-white/10 px-3 py-4 odd:border-l-0 even:border-l md:border-b-0 md:border-l md:px-5 md:py-5">
              <strong className="block font-mono text-xl font-medium tracking-tight text-white sm:text-2xl">{stat.value}</strong>
              <span className="mt-1.5 block font-mono text-[7px] uppercase tracking-wider text-[#788eb5] sm:text-[8px]">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="scroll-mt-16 bg-brand-mist py-20 sm:py-24" id="tentang">
        <div className="mx-auto grid w-[min(1240px,calc(100%-2rem))] items-stretch gap-12 lg:grid-cols-[1.02fr_.98fr] lg:gap-14">
          <Reveal className="flex flex-col justify-between">
            <div>
              <p className="eyebrow">{copy.aboutEyebrow}</p>
              <h2 className="section-title">
                {copy.aboutTitle1}
                <br />
                {copy.aboutTitle2}
              </h2>
              <p className="mt-5 text-sm leading-7 text-brand-steel">{copy.aboutP1}</p>
              <p className="mt-4 text-sm leading-7 text-brand-steel">{copy.aboutP2}</p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <article className="flex flex-col rounded-xl border border-brand-line bg-white p-5">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-md bg-brand-blue/10 text-brand-blue">
                    <Compass className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-steel">
                    Visi
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold tracking-tight text-brand-navy">{copy.visionTitle}</h3>
                <p className="mt-1.5 text-xs leading-6 text-brand-steel">{copy.visionDesc}</p>
              </article>

              <article className="flex flex-col rounded-xl border border-brand-line bg-white p-5">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-md bg-brand-blue/10 text-brand-blue">
                    <Target className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-steel">
                    Misi
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold tracking-tight text-brand-navy">{copy.missionTitle}</h3>
                <p className="mt-1.5 text-xs leading-6 text-brand-steel">{copy.missionDesc}</p>
              </article>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col justify-between gap-4">
            <div className="relative min-h-[300px] flex-1 overflow-hidden rounded-xl border border-brand-line bg-brand-navy sm:min-h-[360px]">
              <Image
                src="/images/projects/flat-track-my.jpeg"
                alt="Operasional logistik proyek dan kargo Esensial Global Forwarding"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#00021d]/92 via-[#00021d]/28 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4 text-white">
                <div>
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#60a5fa]">
                    Operasional Lapangan · Multimodal
                  </span>
                  <strong className="mt-1 block text-base font-bold">
                    Dari Darat ke Laut, dari Kapal hingga Proyek
                  </strong>
                </div>
                <span className="rounded border border-white/15 bg-[#00021d]/85 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-wider text-[#d5e2f7]">
                  Tanjung Priok · Global Hub
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                ["Harga Pasti", "Quote all-in tertulis di depan"],
                ["Status Pasti", "Update per milestone 24/7"],
                ["Orang Pasti", "Satu PIC dari pickup ke POD"],
              ].map(([title, desc]) => (
                <div key={title} className="rounded-xl border border-brand-line bg-white p-4">
                  <strong className="block text-xs font-bold text-brand-navy">{title}</strong>
                  <span className="mt-1 block text-[11px] leading-5 text-brand-steel">{desc}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="scroll-mt-16 bg-white py-20 sm:py-24" id="layanan">
        <div className="mx-auto w-[min(1240px,calc(100%-2rem))]">
          <Reveal className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div><p className="eyebrow">Layanan utama</p><h2 className="section-title">Tiga Jalur.<br />Satu Standar.</h2></div>
            <p className="max-w-[430px] text-sm leading-7 text-brand-steel">{copy.serviceIntro}</p>
          </Reveal>
          <Reveal className="grid overflow-hidden rounded-xl border border-brand-line md:grid-cols-3">
            {services.map((service, index) => {
              const Icon = serviceIcons[index];
              return (
                <article key={service.title} className="relative flex min-h-[370px] flex-col bg-white p-7 transition-colors hover:bg-[#f8faff] md:p-8 [&:not(:first-child)]:border-t [&:not(:first-child)]:border-brand-line md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-t-0">
                  <span className="absolute right-7 top-8 font-mono text-[10px] text-[#aebbd1]">{service.index}</span>
                  <span className="grid h-[52px] w-[52px] place-items-center rounded-lg border border-brand-blue/15 bg-brand-blue/[0.07] text-brand-blue"><Icon className="h-6 w-6" /></span>
                  <h3 className="mb-2 mt-11 text-[23px] tracking-tight">{service.title}</h3>
                  <p className="min-h-[72px] text-[13px] leading-6 text-brand-steel">{service.description}</p>
                  <ul className="mb-7 mt-6 grid gap-2.5 text-xs text-[#2d3d59]">
                    {service.items.map((item) => <li key={item} className="flex items-center gap-2"><Check className="h-3.5 w-3.5 shrink-0 text-brand-blue" />{item}</li>)}
                  </ul>
                  <Link href="#quote" className="mt-auto inline-flex items-center gap-2 pt-2 text-[13px] font-bold text-brand-blue transition-colors hover:text-brand-navy">{service.cta} <ArrowRight className="h-4 w-4" /></Link>
                </article>
              );
            })}
          </Reveal>
        </div>
      </section>

      <section className="control-surface relative scroll-mt-16 overflow-hidden py-20 text-white sm:py-24" id="control-tower">
        <div className="relative mx-auto grid w-[min(1240px,calc(100%-2rem))] items-center gap-12 lg:grid-cols-[.78fr_1.22fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-[#96add4]">Visibilitas kiriman</p>
            <h2 className="section-title">Satu Layar.<br />Semua Posisi.</h2>
            <p className="mt-5 text-sm leading-7 text-[#a4b8dc]">{copy.controlIntro}</p>
            <div className="mt-8 grid gap-5">
              {[
                [Radar, "Status Pasti · Pelacakan per milestone", "Booked, departed, arrived, cleared, hingga delivered — seluruh tahapan terpantau jelas di satu layar."],
                [Thermometer, "Harga Pasti · Early warning & transparansi", "Potensi perubahan jadwal atau biaya dikabari lebih awal beserta opsi penanganannya, tanpa kejutan di invoice akhir."],
                [Route, "Orang Pasti · Satu PIC per shipment", "Nomor kontak langsung, bukan sekadar nomor kantor. Satu penanggung jawab dari pickup hingga dokumen POD tuntas."],
              ].map(([Icon, title, description]) => {
                const ItemIcon = Icon as typeof Radar;
                return <div key={String(title)} className="flex gap-3.5"><ItemIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan" /><div><strong className="text-[13px] text-[#edf3fc]">{String(title)}</strong><p className="mt-1.5 text-xs leading-6 text-[#8da3c9]">{String(description)}</p></div></div>;
              })}
            </div>
          </Reveal>
          <Reveal delay={0.08}><DashboardTabs /></Reveal>
        </div>
      </section>

      <section className="scroll-mt-16 bg-white py-20 sm:py-24" id="layanan-tambahan">
        <div className="mx-auto w-[min(1240px,calc(100%-2rem))]">
          <Reveal className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div><p className="eyebrow">Layanan &amp; kapabilitas armada</p><h2 className="section-title">Detail Kecil.<br />Dampak Besar.</h2></div>
            <p className="max-w-[420px] text-sm leading-7 text-brand-steel">{copy.additionalIntro}</p>
          </Reveal>
          <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {additionalServices.map((service, index) => {
              const Icon = additionalIcons[index];
              return <article key={service.title} className="border-t-2 border-brand-blue pt-7"><Icon className="h-7 w-7 text-brand-blue" /><h3 className="mb-2.5 mt-8 text-base">{service.title}</h3><p className="text-xs leading-6 text-brand-steel">{service.description}</p></article>;
            })}
          </Reveal>
          <Reveal delay={0.08} className="mt-12 grid gap-4 rounded-xl border border-brand-line bg-brand-mist p-6 md:grid-cols-3 sm:p-7">
            {fleetCapabilities.map((item) => (
              <article key={item.title} className="rounded-lg border border-brand-line bg-white p-5">
                <span className="block font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-brand-blue">{item.tag}</span>
                <h3 className="mt-2.5 text-[15px] font-bold tracking-tight text-brand-navy">{item.title}</h3>
                <p className="mt-2 text-xs leading-6 text-brand-steel">{item.description}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="network-surface relative scroll-mt-16 overflow-hidden py-20 text-white sm:py-24" id="jaringan">
        <div className="relative mx-auto grid w-[min(1240px,calc(100%-2rem))] items-center gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-[#96add4]">Jaringan global</p>
            <h2 className="section-title">Dari Indonesia.<br />Ke Seluruh Dunia.</h2>
            <p className="mt-5 text-sm leading-7 text-[#a0b5d9]">{copy.networkIntro}</p>
            <span className="demo-label mt-6" data-demo>Data demo · belum diverifikasi</span>
            <div><Button variant="ghost" asChild className="mt-6"><Link href="#quote">Konsultasi Rute &amp; Moda <ArrowRight className="h-4 w-4" /></Link></Button></div>
          </Reveal>
          <Reveal delay={0.08} className="relative min-h-[380px] overflow-hidden rounded-xl border border-white/10 bg-[#01051e]/92">
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 700 430"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <pattern id="network-grid" width="44" height="44" patternUnits="userSpaceOnUse">
                  <path d="M44 0H0v44" fill="none" stroke="#4b79c4" strokeOpacity=".08" />
                </pattern>
                <pattern id="world-dots" width="6" height="6" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="0.85" fill="#4f83d9" fillOpacity=".36" />
                </pattern>
                <radialGradient id="network-glow">
                  <stop stopColor="#2967ff" stopOpacity=".48" />
                  <stop offset="1" stopColor="#2967ff" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="700" height="430" fill="url(#network-grid)" />

              {/* Accurate Natural Earth world continents + dot-matrix fill */}
              <path d={globalLandPath} fill="#0a1842" fillOpacity=".84" />
              <path
                d={globalLandPath}
                fill="url(#world-dots)"
                stroke="#2d57a3"
                strokeOpacity=".48"
                strokeWidth="0.7"
                strokeLinejoin="round"
              />

              {/* Global shipping & air corridors from Indonesia Origin Hub (558, 264) */}
              <g
                className="route-dash"
                fill="none"
                stroke="#38bdf8"
                strokeOpacity=".48"
                strokeWidth="1.35"
                strokeDasharray="4 7"
              >
                {/* Indonesia -> Singapura -> Suez -> Rotterdam (Eropa) */}
                <path d="M558 264 C500 248 422 204 349 115" />
                {/* Indonesia -> Jebel Ali / Dubai (Timur Tengah) */}
                <path d="M558 264 C516 244 480 218 450 189" />
                {/* Indonesia -> Shanghai & Tokyo (Asia Timur) */}
                <path d="M558 264 C562 224 570 198 582 173" />
                <path d="M558 264 C586 226 605 196 618 162" />
                {/* Indonesia -> Los Angeles & New York (Amerika Utara) */}
                <path d="M558 264 C410 86 235 88 105 166" />
                <path d="M558 264 C430 64 285 68 193 148" />
                {/* Indonesia -> Sydney (Australia) */}
                <path d="M558 264 C592 286 618 306 641 330" />
              </g>

              {/* Origin Hub: Indonesia (Jakarta & Surabaya) */}
              <circle cx="558" cy="264" r="46" fill="url(#network-glow)" />
              <circle cx="558" cy="264" r="14" fill="none" stroke="#3b82f6" strokeOpacity=".55" />
              <circle cx="558" cy="264" r="5" fill="#60a5fa" />

              {/* Destination corridor nodes */}
              <g fill="#38bdf8">
                {/* Eropa: Rotterdam */}
                <circle cx="349" cy="115" r="3.4" />
                <circle cx="349" cy="115" r="8" fill="none" stroke="#38bdf8" strokeOpacity=".28" />
                {/* Timur Tengah: Jebel Ali / Dubai */}
                <circle cx="450" cy="189" r="3.2" />
                {/* Asia Tenggara: Singapura */}
                <circle cx="546" cy="245" r="2.8" />
                {/* Asia Timur: Shanghai & Tokyo */}
                <circle cx="582" cy="173" r="3.2" />
                <circle cx="618" cy="162" r="3.2" />
                {/* Amerika Utara: Los Angeles & New York */}
                <circle cx="105" cy="166" r="3.4" />
                <circle cx="193" cy="148" r="3" />
                {/* Australia: Sydney */}
                <circle cx="641" cy="330" r="3" />
              </g>

              {/* Geographically accurate corridor labels */}
              <g fontFamily="var(--font-mono)" letterSpacing="1">
                <text x="105" y="132" fill="#a8bee3" fontSize="8" fontWeight="600">AMERIKA UTARA</text>
                <text x="105" y="143" fill="#6d86b0" fontSize="6.8">LAX · NYC</text>

                <text x="315" y="96" fill="#a8bee3" fontSize="8" fontWeight="600">EROPA</text>
                <text x="315" y="106" fill="#6d86b0" fontSize="6.8">RTM · HAM · AMS</text>

                <text x="412" y="177" fill="#a8bee3" fontSize="7.5" fontWeight="600">TIMUR TENGAH</text>
                <text x="412" y="186" fill="#6d86b0" fontSize="6.5">JEA · DXB</text>

                <text x="572" y="142" fill="#a8bee3" fontSize="8" fontWeight="600">ASIA TIMUR</text>
                <text x="572" y="152" fill="#6d86b0" fontSize="6.8">SIN · PVG · TYO</text>

                <text x="482" y="286" fill="#60a5fa" fontSize="7.8" fontWeight="700">TANJUNG PRIOK HUB</text>
                <text x="482" y="296" fill="#89a5d6" fontSize="6.5">JAKARTA · INDONESIA</text>

                <text x="590" y="348" fill="#869ec7" fontSize="7.5">AUSTRALIA</text>
              </g>
            </svg>
            <div className="absolute bottom-4 left-4 right-4 flex justify-between gap-4 font-mono text-[7px] uppercase tracking-wider text-[#7e95bd]"><span>Kantor pusat · Tanjung Priok, Jakarta Utara<span data-demo> · demo</span></span><span>38 negara &amp; 8 cabang Asia<span data-demo> · demo</span></span></div>
          </Reveal>
        </div>
      </section>

      <section className="scroll-mt-16 bg-brand-mist py-20 sm:py-24" id="bukti">
        <div className="mx-auto grid w-[min(1240px,calc(100%-2rem))] gap-7 lg:grid-cols-[1.02fr_.98fr]">
          <Reveal className="relative flex min-h-[370px] flex-col justify-between overflow-hidden rounded-xl bg-[radial-gradient(circle_at_88%_12%,rgba(7,70,211,0.38),transparent_55%),#00021d] p-8 text-white sm:p-11">
            <span aria-hidden="true" className="absolute -right-4 -top-24 font-serif text-[360px] leading-none text-white/[0.04]">“</span>
            <blockquote className="relative max-w-[620px] text-[clamp(24px,3vw,38px)] font-semibold leading-[1.35] tracking-tight">“Barang sampai di Rotterdam sesuai jadwal, invoice sama dengan quote, dan kami tahu posisinya tanpa harus bertanya.”</blockquote>
            <div className="relative mt-9 flex items-center gap-3.5" data-demo><span className="grid h-11 w-11 place-items-center rounded-full border border-[#2967ff]/40 bg-[#0746d3]/25 font-mono text-[11px] text-[#93c5fd]">ND</span><div><strong className="block text-xs">Nama Demo</strong><span className="mt-1 block text-[10px] text-[#a7bce0]">Jabatan Demo · Perusahaan Demo · Testimoni demo</span></div></div>
            <div className="relative mt-9 flex items-center gap-3.5" data-production><span className="grid h-11 w-11 place-items-center rounded-full border border-[#2967ff]/40 bg-[#0746d3]/25 font-mono text-[11px] text-[#93c5fd]">RK</span><div><strong className="block text-xs">Rina Kusuma</strong><span className="mt-1 block text-[10px] text-[#a7bce0]">Pemilik · Eksportir Kopi &amp; Kerajinan, Jawa Timur</span></div></div>
          </Reveal>
          <Reveal delay={0.08} className="rounded-xl border border-brand-line bg-white p-7 sm:p-9">
            <span className="demo-label" data-demo>Pengalaman proyek · data demo</span>
            <span className="demo-label" data-production>Pengalaman proyek internasional</span>
            <h3 className="mt-5 text-2xl leading-tight tracking-tight">Rekam Jejak Mobilisasi<br />Lintas Negara &amp; Benua</h3>
            <ul className="mb-6 mt-5 grid gap-3">
              {internationalProjects.map((project) => (
                <li
                  key={`${project.route}-${project.title}`}
                  className="grid grid-cols-[68px_1fr] items-center gap-3.5 rounded-lg border border-brand-line bg-brand-mist/60 p-2.5 sm:grid-cols-[80px_1fr]"
                >
                  <div className="relative h-14 w-[68px] overflow-hidden rounded-md border border-brand-line bg-brand-navy sm:h-16 sm:w-20">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-brand-navy">
                        {project.route}
                      </span>
                      <span className="font-mono text-[8px] uppercase tracking-wider text-brand-steel">
                        {project.scope}
                      </span>
                    </div>
                    <strong className="mt-1 block truncate text-xs text-brand-navy">{project.title}</strong>
                    <span className="mt-0.5 block truncate text-[11px] text-brand-steel">{project.client}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-3 gap-3 border-t border-brand-line pt-5"><div><strong className="block font-mono text-lg font-medium sm:text-xl">USA · MY</strong><span className="mt-1 block font-mono text-[7px] uppercase text-brand-steel">Koridor proyek<span data-demo> · demo</span></span></div><div><strong className="block font-mono text-lg font-medium sm:text-xl">LCT &amp; Heavy</strong><span className="mt-1 block font-mono text-[7px] uppercase text-brand-steel">Darat ke laut<span data-demo> · demo</span></span></div><div><strong className="block font-mono text-lg font-medium sm:text-xl">1 PIC</strong><span className="mt-1 block font-mono text-[7px] uppercase text-brand-steel">End-to-end<span data-demo> · demo</span></span></div></div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-brand-line bg-white py-12" aria-label="Dipercaya oleh pelanggan lintas industri">
        <div className="mx-auto w-[min(1240px,calc(100%-2rem))]">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-brand-steel">
                Pelanggan &amp; Mitra Industri
              </p>
              <h2 className="mt-1 text-xl font-extrabold tracking-tight text-brand-navy sm:text-2xl">
                Dipercaya Pelanggan Lintas Industri.
              </h2>
            </div>
            <p className="max-w-md text-xs leading-6 text-brand-steel">
              Bermitra dengan perusahaan FMCG, farmasi, ritel, hingga konstruksi dan industri berat dalam menjaga kelancaran distribusi setiap hari.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {customerLogos.map((logo) => (
              <div
                key={logo.name}
                title={logo.name}
                className="flex h-16 items-center justify-center rounded-lg border border-brand-line bg-brand-mist/40 px-4 py-3 transition-colors hover:border-brand-navy/30 hover:bg-white"
              >
                <div className="relative h-9 w-full">
                  <Image
                    src={logo.src}
                    alt={`Logo ${logo.name}`}
                    fill
                    sizes="120px"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="scroll-mt-16 bg-brand-mist py-20 sm:py-24" id="cara-kerja">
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

      <section className="scroll-mt-16 bg-white py-20 sm:py-24" id="faq">
        <div className="mx-auto grid w-[min(1240px,calc(100%-2rem))] gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
          <Reveal><p className="eyebrow">FAQ</p><h2 className="section-title">Sebelum<br />Mulai Kirim.</h2><p className="mt-5 text-sm leading-7 text-brand-steel">{copy.faqIntro}</p><Link href="/tracking" className="mt-6 inline-flex items-center gap-2 text-[13px] font-bold text-brand-navy">Halaman tracking <ArrowRight className="h-4 w-4" /></Link></Reveal>
          <Reveal delay={0.08} className="border-t border-brand-line">
            {faqs.map((faq, index) => <details key={faq.question} className="group border-b border-brand-line" open={index === 0}><summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[15px] font-semibold"><span>{faq.question}</span><span className="grid h-6 w-6 place-items-center text-xl font-normal text-brand-steel transition-transform group-open:rotate-45">+</span></summary><p className="-mt-1 max-w-[700px] pb-6 text-[13px] leading-7 text-brand-steel">{faq.answer}</p></details>)}
          </Reveal>
        </div>
      </section>

      <section className="quote-surface relative scroll-mt-16 overflow-hidden py-20 text-white sm:py-24" id="quote">
        <div className="relative mx-auto grid w-[min(1240px,calc(100%-2rem))] items-stretch gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
          <Reveal className="flex flex-col justify-between">
            <div>
              <p className="eyebrow text-[#96add4]">Mulai rute</p>
              <h2 className="section-title">
                Siap Kirim?
                <br />
                <span className="sm:whitespace-nowrap">Quote dalam 1×24 Jam.</span>
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#a0b5d9]">{copy.quoteIntro}</p>
              <div className="mt-7 grid gap-3 text-xs text-[#c8d7f0]" data-demo>
                <a href="tel:+620000000000" className="flex items-center gap-2.5"><Globe2 className="h-4 w-4 text-brand-cyan" />+62 00 0000 0000 · nomor demo</a>
                <a href="mailto:nama@example.com" className="flex items-center gap-2.5"><FileText className="h-4 w-4 text-brand-cyan" />nama@example.com · email demo</a>
              </div>
              <div className="mt-7 grid gap-3 text-xs text-[#c8d7f0]" data-production>
                <div className="flex items-center gap-2.5"><Globe2 className="h-4 w-4 shrink-0 text-brand-cyan" />Balasan quote all-in maksimal 1×24 jam kerja</div>
                <div className="flex items-center gap-2.5"><FileText className="h-4 w-4 shrink-0 text-brand-cyan" />Konsultasi incoterms &amp; pre-clearance dokumen gratis</div>
              </div>
            </div>

            <div className="mt-7 rounded-xl border border-white/10 bg-[#01051e]/75 p-5 text-xs leading-6 text-[#a2b7db]">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#60a5fa]">
                  <MapPin className="h-3.5 w-3.5" /> Kantor Pusat Operasional
                </span>
                <span className="rounded bg-[#0746d3]/25 px-2 py-0.5 font-mono text-[8px] uppercase tracking-wider text-[#93c5fd]">
                  Tanjung Priok
                </span>
              </div>
              <p className="mt-2.5 text-[13px] font-medium leading-6 text-white">{copy.headOfficeAddress}</p>
              <div className="mt-3 grid gap-1.5 border-t border-white/10 pt-3 text-[11px] text-[#96add4]">
                <span className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 shrink-0 text-brand-cyan" />{copy.headOfficeHours}</span>
                <span className="flex items-center gap-2"><Ship className="h-3.5 w-3.5 shrink-0 text-brand-cyan" />{copy.headOfficeAccess}</span>
              </div>
              <a
                href={copy.headOfficeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#60a5fa] transition-colors hover:text-white"
              >
                Buka di Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.08}><QuoteForm /></Reveal>
        </div>
      </section>
    </main>
  );
}
