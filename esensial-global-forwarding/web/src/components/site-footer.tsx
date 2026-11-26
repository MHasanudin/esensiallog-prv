import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { copy } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-[#03080e] pb-7 pt-16 text-[#9aadc2]">
      <div className="mx-auto w-[min(1240px,calc(100%-2rem))]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_.7fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-[320px] text-[11px] leading-6 text-[#657a91]">{copy.footerAbout}</p>
          </div>
          <div>
            <h2 className="mb-4 font-mono text-[9px] uppercase tracking-[0.12em] text-[#d9e3ec]">Layanan</h2>
            <ul className="grid gap-2.5 text-[11px] text-[#788da3]">
              <li><Link href="/#layanan" className="transition-colors hover:text-white">Esensial Ocean</Link></li>
              <li><Link href="/#layanan" className="transition-colors hover:text-white">Esensial Air</Link></li>
              <li><Link href="/#layanan" className="transition-colors hover:text-white">Esensial Land</Link></li>
              <li><Link href="/#layanan-tambahan" className="transition-colors hover:text-white">Bea Cukai &amp; PPJK</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-mono text-[9px] uppercase tracking-[0.12em] text-[#d9e3ec]">Perusahaan</h2>
            <ul className="grid gap-2.5 text-[11px] text-[#788da3]">
              <li><Link href="/#control-tower" className="transition-colors hover:text-white">Control Tower</Link></li>
              <li><Link href="/#jaringan" className="transition-colors hover:text-white">Jaringan</Link></li>
              <li><Link href="/#cara-kerja" className="transition-colors hover:text-white">Cara Kerja</Link></li>
              <li><Link href="/#faq" className="transition-colors hover:text-white">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-mono text-[9px] uppercase tracking-[0.12em] text-[#d9e3ec]">Kontak</h2>
            <ul className="grid gap-2.5 text-[11px] leading-5 text-[#788da3]" data-demo>
              <li><a href="tel:+620000000000">+62 00 0000 0000</a></li>
              <li><a href="mailto:nama@example.com">nama@example.com</a></li>
              <li>WhatsApp (demo): +62 00 0000 0000</li>
              <li>Jam operasional (demo)</li>
            </ul>
            <ul className="grid gap-2.5 text-[11px] leading-5 text-[#788da3]" data-production>
              <li>Operasional: Jakarta · Surabaya</li>
              <li>Senin–Jumat, 08.00–17.00 WIB</li>
              <li>Quote all-in &lt; 1×24 jam kerja</li>
              <li><Link href="/#quote" className="text-[#c5d1df] transition-colors hover:text-white">Minta Quote &amp; Konsultasi →</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 font-mono text-[8px] tracking-wide text-[#4f6479] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Esensial Global Forwarding<span data-demo>. Development prototype.</span></span>
          <div className="flex gap-5">
            <Link href="/#faq" className="transition-colors hover:text-[#9aadc2]">Privasi</Link>
            <Link href="/#faq" className="transition-colors hover:text-[#9aadc2]">Syarat</Link>
            <Link href="/#quote" className="transition-colors hover:text-[#9aadc2]">Kontak</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
