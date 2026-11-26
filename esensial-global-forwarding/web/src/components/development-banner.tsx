"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { FlaskConical, X } from "lucide-react";

type PreviewMode = "development" | "production";

const STORAGE_KEY = "esensial-preview-mode";
const MODE_EVENT = "esensial-preview-mode-change";

function subscribe(callback: () => void) {
  window.addEventListener(MODE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(MODE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): PreviewMode {
  return window.localStorage.getItem(STORAGE_KEY) === "production"
    ? "production"
    : "development";
}

function getServerSnapshot(): PreviewMode {
  return "development";
}

function setMode(next: PreviewMode) {
  window.localStorage.setItem(STORAGE_KEY, next);
  window.dispatchEvent(new Event(MODE_EVENT));
}

export function DevelopmentBanner() {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.preview = mode;
  }, [mode]);

  if (!visible && mode === "development") return null;

  return (
    <aside
      role="status"
      className="relative z-[150] border-b border-brand-amber/30 bg-[#2c1d0f] px-4 py-2.5 text-[#ffd18a]"
    >
      <style>{`
        [data-production] { display: none !important; }
        html[data-preview="production"] [data-demo] { display: none !important; }
        html[data-preview="production"] [data-production] { display: revert !important; }
      `}</style>
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4">
        <div className="flex items-start gap-2.5 text-[11px] leading-5 sm:items-center">
          <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" aria-hidden="true" />
          {mode === "development" ? (
            <p data-demo>
              <strong className="font-bold">Website dalam pengembangan.</strong>{" "}
              <span className="text-[#d6c4a7]">
                Seluruh konten, angka, kontak, dan data shipment adalah data demo dan placeholder, bukan untuk publikasi.
              </span>
            </p>
          ) : (
            <p data-production className="font-medium">
              Tampilan produksi aktif.
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              setMode(mode === "development" ? "production" : "development")
            }
            aria-label={
              mode === "development"
                ? "Aktifkan tampilan produksi"
                : "Kembali ke tampilan development"
            }
            className="inline-flex items-center gap-2 rounded border border-brand-amber/30 px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-[#ffd18a] transition-colors hover:bg-brand-amber/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
          >
            <span
              className={`grid h-2.5 w-5 place-items-center rounded-full transition-colors ${
                mode === "production" ? "bg-brand-amber" : "bg-white/20"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  mode === "production" ? "bg-brand-night" : "bg-white/70"
                }`}
              />
            </span>
            {mode === "development" ? "Development" : "Produksi"}
          </button>
          {mode === "development" && (
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="grid h-7 w-7 shrink-0 place-items-center rounded border border-brand-amber/30 text-[#ffd18a] transition-colors hover:bg-brand-amber/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
              aria-label="Tutup banner development"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
