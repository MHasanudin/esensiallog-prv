"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { TrackingDialog } from "@/components/tracking-dialog";
import { Button } from "@/components/ui/button";
import { navigation } from "@/content/site";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-[100] h-[72px] border-b border-white/10 bg-brand-darknavy/90 text-white backdrop-blur-xl transition-shadow ${
        scrolled ? "shadow-[0_12px_40px_rgba(0,0,0,0.18)]" : ""
      }`}
    >
      <div className="mx-auto flex h-full w-[min(1240px,calc(100%-2rem))] items-center justify-between gap-6">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi utama">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-[#c5d1df] transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <TrackingDialog
            trigger={
              <button className="text-[13px] font-medium text-[#c5d1df] transition-colors hover:text-white">
                Lacak
              </button>
            }
          />
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+620000000000"
            className="hidden flex-col items-end leading-tight xl:flex"
            aria-label="Nomor telepon demo"
            data-demo
          >
            <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#7f93aa]">
              Hotline (demo)
            </span>
            <span className="mt-1 font-mono text-[11px] font-semibold text-white">+62 00 0000 0000</span>
          </a>
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href="/#quote">Minta Quote</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="fixed left-0 right-0 top-[72px] border-b border-white/10 bg-[#040b12]/[0.98] px-4 py-4 shadow-2xl lg:hidden"
          aria-label="Navigasi mobile"
        >
          <div className="mx-auto grid max-w-[1240px] gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-3 text-sm text-[#c5d1df] transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <TrackingDialog
              trigger={
                <button
                  className="rounded-md px-3 py-3 text-left text-sm text-[#c5d1df] transition-colors hover:bg-white/5 hover:text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  Lacak Kiriman
                </button>
              }
            />
            <Button asChild className="mt-2" onClick={() => setMenuOpen(false)}>
              <Link href="/#quote">Minta Quote</Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
