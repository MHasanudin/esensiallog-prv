import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  Globe2,
  ShieldCheck,
  Ship,
} from "lucide-react";

import {
  FlipbookViewer,
  type FlipbookViewerLabels,
} from "@/components/flipbook-viewer";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import {
  defaultLocale,
  isLocale,
  localeHref,
  type Locale,
} from "@/i18n/config";
import { localizedMetadata } from "@/i18n/metadata";

const flipbookBaseUrl = "https://heyzine.com/flip-book/8575ae7bea.html";
const defaultFlipbookPage = 8;

interface HighlightCard {
  index: string;
  tag: string;
  title: string;
  description: string;
}

interface ComproPageCopy {
  metaTitle: string;
  metaDescription: string;
  backHome: string;
  eyebrow: string;
  title1: string;
  title2: string;
  subtitle: string;
  stats: { value: string; label: string }[];
  viewer: FlipbookViewerLabels;
  highlightsEyebrow: string;
  highlights: HighlightCard[];
  ctaTag: string;
  ctaTitle: string;
  ctaBody: string;
  requestQuote: string;
}

const highlightIcons = [Ship, Boxes, ShieldCheck, Globe2];

const copy: Record<Locale, ComproPageCopy> = {
  en: {
    metaTitle: "Compro Digital — Company Profile",
    metaDescription:
      "Explore the interactive digital company profile of Esensial Global Forwarding: air, sea & domestic freight, project logistics, customs brokerage, and global network.",
    backHome: "Back to Home",
    eyebrow: "Compro Digital · 2026 Edition",
    title1: "Company Profile.",
    title2: "Digital Edition.",
    subtitle:
      "Explore Esensial Global Forwarding’s end-to-end multimodal capabilities, customs & contract logistics solutions, and cross-border project track record.",
    stats: [
      { value: "38", label: "Countries" },
      { value: "8", label: "Asian Branches" },
      { value: "24h", label: "All-in Quote" },
    ],
    viewer: {
      viewerTitle: "Esensial Global Forwarding — Company Profile",
      editionBadge: "Interactive",
      jumpLabel: "Quick page jump",
      coverTab: "Cover · p. 1",
      featuredTab: "Services & Projects · p. 8",
      spreadModeLabel: "Page layout mode",
      doublePageTab: "2 Pages",
      singlePageTab: "1 Page",
      reloadLabel: "Reset current spread",
      fullscreenEnter: "Fullscreen",
      fullscreenExit: "Exit Fullscreen",
      openNewTab: "Open Direct",
      embedTitle: "Esensial Global Forwarding company profile flip-book",
      loadingText: "Loading interactive flip-book…",
      tipText:
        "TIP: Click or drag page corners/edges, double-click to zoom, or use ← → arrow keys.",
      spreadPrefix: "VIEWING SPREAD · PAGE",
    },
    highlightsEyebrow: "Key highlights inside this profile",
    highlights: [
      {
        index: "01",
        tag: "Multimodal",
        title: "Air, Sea & Domestic",
        description:
          "Flexible FCL, LCL, breakbulk, charter air freight, and nationwide distribution across Indonesia.",
      },
      {
        index: "02",
        tag: "Heavy & OOG",
        title: "Project Logistics",
        description:
          "Specialized mobilization for steel plates, industrial pipes, heavy equipment, and out-of-gauge cargo.",
      },
      {
        index: "03",
        tag: "End-to-End",
        title: "Customs & Contract 3PL",
        description:
          "Internal PIB/PEB clearance, document pre-verification, PLB, and dedicated or shared warehousing.",
      },
      {
        index: "04",
        tag: "38 Countries",
        title: "Global Corridors",
        description:
          "Coordinated from our Tanjung Priok hub to Southeast Asia, East Asia, Middle East, Europe, and the US.",
      },
    ],
    ctaTag: "Start your route · Dedicated PIC",
    ctaTitle: "Need a tailored quote for your shipment or project?",
    ctaBody:
      "Share your route and cargo details — our team replies with a transparent all-in quote within 24 hours.",
    requestQuote: "Request a Quote",
  },
  id: {
    metaTitle: "Compro Digital — Profil Perusahaan",
    metaDescription:
      "Jelajahi company profile digital interaktif Esensial Global Forwarding: layanan kargo udara, laut & domestik, logistik proyek, PPJK/bea cukai, dan jaringan global.",
    backHome: "Kembali ke Beranda",
    eyebrow: "Compro Digital · Edisi 2026",
    title1: "Profil Perusahaan.",
    title2: "Edisi Digital.",
    subtitle:
      "Telusuri kapabilitas multimodal end-to-end Esensial Global Forwarding, solusi kepabeanan & kontrak logistik, serta rekam jejak proyek lintas negara.",
    stats: [
      { value: "38", label: "Negara Jaringan" },
      { value: "8", label: "Cabang Asia" },
      { value: "1×24j", label: "Quote All-In" },
    ],
    viewer: {
      viewerTitle: "Esensial Global Forwarding — Company Profile",
      editionBadge: "Interaktif",
      jumpLabel: "Pintasan halaman",
      coverTab: "Sampul · Hal. 1",
      featuredTab: "Layanan & Proyek · Hal. 8",
      spreadModeLabel: "Mode tampilan halaman",
      doublePageTab: "2 Halaman",
      singlePageTab: "1 Halaman",
      reloadLabel: "Muat ulang tampilan halaman",
      fullscreenEnter: "Layar Penuh",
      fullscreenExit: "Keluar Layar Penuh",
      openNewTab: "Buka Tab Baru",
      embedTitle: "Flip-book company profile Esensial Global Forwarding",
      loadingText: "Memuat flip-book interaktif…",
      tipText:
        "TIPS: Klik atau tarik sudut halaman, klik ganda untuk zoom, atau gunakan tombol panah ← →.",
      spreadPrefix: "MENAMPILKAN · HALAMAN",
    },
    highlightsEyebrow: "Ringkasan kapabilitas di dalam profil ini",
    highlights: [
      {
        index: "01",
        tag: "Multimodal",
        title: "Udara, Laut & Domestik",
        description:
          "Solusi FCL, LCL, breakbulk, kargo udara terjadwal/charter, serta distribusi darat-laut ke seluruh Indonesia.",
      },
      {
        index: "02",
        tag: "Heavy & OOG",
        title: "Logistik Proyek",
        description:
          "Mobilisasi khusus pelat baja, pipa industri, alat berat, dan kargo out-of-gauge lintas koridor internasional.",
      },
      {
        index: "03",
        tag: "End-to-End",
        title: "Bea Cukai & Kontrak 3PL",
        description:
          "Verifikasi dokumen internal, clearance PIB/PEB, fasilitas PLB, serta manajemen gudang dedicated maupun shared.",
      },
      {
        index: "04",
        tag: "38 Negara",
        title: "Jaringan Kargo Global",
        description:
          "Terhubung dari hub Tanjung Priok menuju Asia Tenggara, Asia Timur, Timur Tengah, Eropa, hingga Amerika.",
      },
    ],
    ctaTag: "Mulai rute Anda · Satu PIC khusus",
    ctaTitle: "Butuh penawaran all-in untuk pengiriman atau proyek Anda?",
    ctaBody:
      "Kirimkan rincian rute dan kargo Anda — tim kami membalas dengan rincian biaya transparan maksimal 1×24 jam kerja.",
    requestQuote: "Minta Quote",
  },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/comprodigital">): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : defaultLocale;
  const labels = copy[locale];

  return localizedMetadata({
    locale,
    path: "/comprodigital",
    title: labels.metaTitle,
    description: labels.metaDescription,
  });
}

export default async function ComproDigitalPage({
  params,
}: PageProps<"/[lang]/comprodigital">) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : defaultLocale;
  const labels = copy[locale];

  return (
    <main className="bg-brand-mist">
      {/* Dark Navy Brand Hero Header */}
      <section className="hero-surface relative overflow-hidden pb-20 pt-8 text-white sm:pb-24 sm:pt-10">
        <div className="relative z-10 mx-auto w-[min(1240px,calc(100%-2rem))]">
          <Link
            href={localeHref(locale, "/")}
            className="mb-6 inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9db4db] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-brand-cyan" />
            {labels.backHome}
          </Link>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal immediate>
              <p className="eyebrow">{labels.eyebrow}</p>
              <h1 className="text-[clamp(32px,3.8vw,50px)] font-extrabold leading-[1.08] tracking-[-0.03em]">
                {labels.title1}{" "}
                <span className="text-[#4f8bff]">{labels.title2}</span>
              </h1>
              <p className="mt-3.5 max-w-[620px] text-sm leading-7 text-[#b4c5e4] sm:text-[15px]">
                {labels.subtitle}
              </p>
            </Reveal>

            <Reveal
              immediate
              delay={0.06}
              className="hud-card grid grid-cols-3 divide-x divide-white/10 py-3.5 sm:min-w-[360px]"
            >
              {labels.stats.map((stat) => (
                <div key={stat.label} className="px-4 text-center sm:px-5">
                  <strong className="block font-mono text-lg font-semibold tracking-tight text-white sm:text-xl">
                    {stat.value}
                  </strong>
                  <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.12em] text-[#869ec6]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Overlapping Interactive Flipbook Stage + Capability Summary */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto w-[min(1240px,calc(100%-2rem))]">
          <div className="relative z-10 -mt-12 sm:-mt-14">
            <FlipbookViewer
              baseUrl={flipbookBaseUrl}
              defaultPage={defaultFlipbookPage}
              labels={labels.viewer}
            />
          </div>

          {/* Profile Highlights */}
          <Reveal className="mt-14">
            <p className="eyebrow">{labels.highlightsEyebrow}</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {labels.highlights.map((item, idx) => {
                const Icon = highlightIcons[idx];
                return (
                  <article
                    key={item.index}
                    className="relative flex flex-col rounded-xl border border-brand-line bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/30 hover:shadow-[0_14px_34px_rgba(0,2,29,0.06)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid h-9 w-9 place-items-center rounded-lg border border-brand-blue/15 bg-brand-blue/[0.07] text-brand-blue">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-steel">
                        {item.index} · {item.tag}
                      </span>
                    </div>
                    <h2 className="mt-4 text-[15px] font-bold tracking-tight text-brand-navy">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-6 text-brand-steel">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </Reveal>

          {/* Bottom Conversion CTA */}
          <Reveal
            delay={0.06}
            className="mt-8 flex flex-col justify-between gap-6 rounded-xl border border-brand-line bg-white p-6 shadow-[0_12px_32px_rgba(0,2,29,0.04)] sm:p-8 lg:flex-row lg:items-center"
          >
            <div className="border-l-2 border-brand-blue pl-4 sm:pl-5">
              <span className="block font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-brand-blue">
                {labels.ctaTag}
              </span>
              <h2 className="mt-1.5 text-lg font-extrabold tracking-tight text-brand-navy sm:text-xl">
                {labels.ctaTitle}
              </h2>
              <p className="mt-1 max-w-[600px] text-xs leading-6 text-brand-steel sm:text-[13px]">
                {labels.ctaBody}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild variant="outline">
                <Link href={localeHref(locale, "/")}>
                  <ArrowLeft className="h-4 w-4" /> {labels.backHome}
                </Link>
              </Button>
              <Button asChild>
                <Link href={localeHref(locale, "/#quote")}>
                  {labels.requestQuote} <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
