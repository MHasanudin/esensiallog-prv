"use client";

import { useState } from "react";
import { FlaskConical, X } from "lucide-react";

export function DevelopmentBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <aside
      role="status"
      className="relative z-[150] border-b border-brand-amber/30 bg-[#2c1d0f] px-4 py-2.5 text-[#ffd18a]"
    >
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4">
        <div className="flex items-start gap-2.5 text-[11px] leading-5 sm:items-center">
          <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" aria-hidden="true" />
          <p>
            <strong className="font-bold">Website dalam pengembangan.</strong>{" "}
            <span className="text-[#d6c4a7]">
              Seluruh konten, angka, kontak, dan data shipment adalah data demo dan placeholder, bukan untuk publikasi.
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="grid h-7 w-7 shrink-0 place-items-center rounded border border-brand-amber/30 text-[#ffd18a] transition-colors hover:bg-brand-amber/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
          aria-label="Tutup banner development"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
}
