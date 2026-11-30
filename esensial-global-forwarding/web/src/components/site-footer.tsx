import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { copy } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-[#000112] pb-7 pt-16 text-[#9aadd0]">
      <div className="mx-auto w-[min(1240px,calc(100%-2rem))]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_.7fr_1fr]">
          <div>
            <Logo theme="dark" />
            <p className="mt-5 max-w-[320px] text-[11px] leading-6 text-[#6f83a8]">{copy.footerAbout}</p>
          </div>
          <div>
            <h2 className="mb-4 font-mono text-[9px] uppercase tracking-[0.12em] text-[#dce5f7]">Layanan</h2>
            <ul className="grid gap-2.5 text-[11px] text-[#7f93b8]">
              <li><Link href="/#layanan" className="transition-colors hover:text-white">Esensial Ocean</Link></li>
              <li><Link href="/#layanan" className="transition-colors hover:text-white">Esensial Air</Link></li>
              <li><Link href="/#layanan" className="transition-colors hover:text-white">Esensial Land</Link></li>
              <li><Link href="/#layanan-tambahan" className="transition-colors hover:text-white">Bea Cukai &amp; PPJK</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-mono text-[9px] uppercase tracking-[0.12em] text-[#dce5f7]">Perusahaan</h2>
            <ul className="grid gap-2.5 text-[11px] text-[#7f93b8]">
              <li><Link href="/#tentang" className="transition-colors hover:text-white">Tentang Esensial</Link></li>
              <li><Link href="/#control-tower" className="transition-colors hover:text-white">Control Tower</Link></li>
              <li><Link href="/#jaringan" className="transition-colors hover:text-white">Jaringan Global</Link></li>
              <li><Link href="/#bukti" className="transition-colors hover:text-white">Pengalaman Proyek</Link></li>
              <li><Link href="/#cara-kerja" className="transition-colors hover:text-white">Cara Kerja</Link></li>
              <li><Link href="/#faq" className="transition-colors hover:text-white">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-mono text-[9px] uppercase tracking-[0.12em] text-[#dce5f7]">Kantor Pusat</h2>
            <address className="not-italic text-[11px] leading-5 text-[#7f93b8]">
              <p>Perkantoran Ruko Enggano Megah,</p>
              <p>Jl. Enggano No. 11A, Tanjung Priok,</p>
              <p>Jakarta Utara, DKI Jakarta 14310</p>
              <p className="mt-1.5 text-[#64789c]">{copy.headOfficeHours}</p>
            </address>
            <ul className="mt-3 grid gap-2 text-[11px] leading-5 text-[#7f93b8]" data-demo>
              <li><a href="tel:+620000000000">+62 00 0000 0000 (demo)</a></li>
              <li><a href="mailto:nama@example.com">nama@example.com (demo)</a></li>
            </ul>
            <div className="mt-3 flex flex-wrap gap-3 text-[11px] leading-5 text-[#7f93b8]">
              <a
                href={copy.headOfficeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c8d6ef] transition-colors hover:text-white"
              >
                Google Maps →
              </a>
              <Link href="/#quote" className="text-[#4f8bff] transition-colors hover:text-white" data-production>
                Minta Quote →
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 font-mono text-[8px] tracking-wide text-[#566b8f] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Esensial Global Forwarding<span data-demo>. Development prototype.</span></span>
          <div className="flex gap-5">
            <Link href="/privacy" className="transition-colors hover:text-[#9aadd0]">Kebijakan Privasi</Link>
            <Link href="/terms" className="transition-colors hover:text-[#9aadd0]">Syarat &amp; Ketentuan</Link>
            <Link href="/#quote" className="transition-colors hover:text-[#9aadd0]">Kontak</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
