import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { lorem } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-[#03080e] pb-7 pt-16 text-[#9aadc2]">
      <div className="mx-auto w-[min(1240px,calc(100%-2rem))]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_.7fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-[320px] text-[11px] leading-6 text-[#657a91]">{lorem.medium}</p>
          </div>
          <div>
            <h2 className="mb-4 font-mono text-[9px] uppercase tracking-[0.12em] text-[#d9e3ec]">Lorem Layanan</h2>
            <ul className="grid gap-2.5 text-[11px] text-[#788da3]">
              <li><Link href="#layanan">Lorem Ocean</Link></li>
              <li><Link href="#layanan">Lorem Air</Link></li>
              <li><Link href="#layanan">Lorem Land</Link></li>
              <li><Link href="#layanan-tambahan">Lorem Customs</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-mono text-[9px] uppercase tracking-[0.12em] text-[#d9e3ec]">Lorem Perusahaan</h2>
            <ul className="grid gap-2.5 text-[11px] text-[#788da3]">
              <li><Link href="#control-tower">Lorem Control Tower</Link></li>
              <li><Link href="#jaringan">Lorem Jaringan</Link></li>
              <li><Link href="#cara-kerja">Lorem Cara Kerja</Link></li>
              <li><Link href="#faq">Lorem FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-mono text-[9px] uppercase tracking-[0.12em] text-[#d9e3ec]">Lorem Kontak</h2>
            <ul className="grid gap-2.5 text-[11px] leading-5 text-[#788da3]">
              <li><a href="tel:+620000000000">+62 00 0000 0000</a></li>
              <li><a href="mailto:nama@example.com">nama@example.com</a></li>
              <li>Lorem WhatsApp: +62 00 0000 0000</li>
              <li>Lorem jam operasional</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 font-mono text-[8px] tracking-wide text-[#4f6479] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Lorem Company. Development prototype.</span>
          <div className="flex gap-5"><span>Lorem Privasi</span><span>Lorem Syarat</span><span>Lorem Legal</span></div>
        </div>
      </div>
    </footer>
  );
}
