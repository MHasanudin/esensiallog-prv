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
      className="relative z-[150] border-b border-[#2967ff]/30 bg-[#02072b] px-4 py-2.5 text-[#dbe8ff]"
    >
      <style>{`
        html:not([data-preview="production"]) [data-production] { display: none !important; }
        html[data-preview="production"] [data-demo] { display: none !important; }
      `}</style>
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4">
        <div className="flex items-start gap-2.5 text-[11px] leading-5 sm:items-center">
          <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-[#60a5fa] sm:mt-0" aria-hidden="true" />
          {mode === "development" ? (
            <p data-demo>
              <strong className="font-bold">Website dalam pengembangan.</strong>{" "}
              <span className="text-[#a3bce6]">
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
            className="inline-flex items-center gap-2 rounded border border-[#2967ff]/35 px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-[#dbe8ff] transition-colors hover:bg-[#2967ff]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
          >
            <span
              className={`grid h-2.5 w-5 place-items-center rounded-full transition-colors ${
                mode === "production" ? "bg-[#2967ff]" : "bg-white/20"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  mode === "production" ? "bg-white" : "bg-white/70"
                }`}
              />
            </span>
            {mode === "development" ? "Development" : "Produksi"}
          </button>
          {mode === "development" && (
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="grid h-7 w-7 shrink-0 place-items-center rounded border border-[#2967ff]/35 text-[#dbe8ff] transition-colors hover:bg-[#2967ff]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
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
