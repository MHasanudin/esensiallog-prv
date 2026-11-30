"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { TrackingDialog } from "@/components/tracking-dialog";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/context";

interface NavItem {
  label: string;
  href: string;
}

export function SiteHeader({ navigation }: { navigation: NavItem[] }) {
  const { ui, href } = useI18n();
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
      className={`sticky top-0 z-[100] h-[72px] border-b border-brand-line bg-white/95 text-brand-navy backdrop-blur-xl transition-shadow ${
        scrolled ? "shadow-[0_10px_32px_rgba(0,2,29,0.08)]" : ""
      }`}
    >
      <div className="mx-auto flex h-full w-[min(1240px,calc(100%-2rem))] items-center justify-between gap-6">
        <Logo theme="light" />

        <nav className="hidden items-center gap-7 lg:flex" aria-label={ui.header.primaryNav}>
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={href(item.href)}
              className="text-[13px] font-semibold text-[#33415c] transition-colors hover:text-brand-blue"
            >
              {item.label}
            </Link>
          ))}
          <TrackingDialog
            trigger={
              <button className="text-[13px] font-semibold text-[#33415c] transition-colors hover:text-brand-blue">
                {ui.header.trackShort}
              </button>
            }
          />
          <LocaleSwitcher />
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href={href("/#quote")}>{ui.header.getQuote}</Link>
          </Button>
          <div className="lg:hidden">
            <LocaleSwitcher />
          </div>
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? ui.header.closeMenu : ui.header.openMenu}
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
          className="fixed left-0 right-0 top-[72px] border-b border-brand-line bg-white/[0.98] px-4 py-4 shadow-2xl lg:hidden"
          aria-label={ui.header.mobileNav}
        >
          <div className="mx-auto grid max-w-[1240px] gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={href(item.href)}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-medium text-[#33415c] transition-colors hover:bg-brand-mist hover:text-brand-blue"
              >
                {item.label}
              </Link>
            ))}
            <TrackingDialog
              trigger={
                <button
                  className="rounded-md px-3 py-3 text-left text-sm font-medium text-[#33415c] transition-colors hover:bg-brand-mist hover:text-brand-blue"
                  onClick={() => setMenuOpen(false)}
                >
                  {ui.header.trackLong}
                </button>
              }
            />
            <Button asChild className="mt-2" onClick={() => setMenuOpen(false)}>
              <Link href={href("/#quote")}>{ui.header.getQuote}</Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
