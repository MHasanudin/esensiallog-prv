"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/context";
import { createQuoteSchema, type QuoteFormValues } from "@/lib/quote-schema";

const fieldClass =
  "min-h-[46px] w-full rounded-md border border-white/15 bg-white/[0.04] px-3 py-3 text-xs text-white outline-none transition-colors placeholder:text-[#7e95bd] focus:border-[#3b82f6] focus:bg-[#2967ff]/[0.08]";

// Email tujuan form quote, di-encode base64 agar tidak mudah di-harvest
// oleh crawler/spambot yang memindai source HTML/JS mencari pola email.
// Decode: atob(QUOTE_EMAIL_B64)
const QUOTE_EMAIL_B64 = "YWRtaW5AZXNlbnNpYWxsb2cuY29t";

// Bot umumnya mengisi form instan (< 3 detik). Human butuh waktu mengetik.
const MIN_FILL_TIME_MS = 3_000;

function decodeQuoteEmail(): string {
  if (typeof window === "undefined") return "";
  return atob(QUOTE_EMAIL_B64);
}

const modeLabels: Record<string, string> = {
  ocean: "Laut (Ocean)",
  air: "Udara (Air)",
  land: "Darat (Land)",
  multimodal: "Multimodal",
};

function buildQuoteMailto(values: QuoteFormValues): string {
  const subject = `Permintaan Quote: ${values.origin} → ${values.destination}`;
  const body = [
    "Permintaan quote all-in — Esensial Global Forwarding",
    "",
    `Asal: ${values.origin}`,
    `Tujuan: ${values.destination}`,
    `Mode: ${modeLabels[values.mode] ?? values.mode}`,
    `Berat / volume: ${values.weight}`,
    `Jenis cargo: ${values.cargo}`,
    "",
    `Nama: ${values.name}`,
    `Email / WhatsApp: ${values.contact}`,
    values.notes ? `\nCatatan:\n${values.notes}` : "",
    "",
    "--",
    "Dikirim dari form quote di esensiallog.com",
  ]
    .filter((line) => line !== "")
    .join("\n");

  return `mailto:${decodeQuoteEmail()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Fungsi level modul — bebas dari aturan purity render React Compiler
// karena hanya dipanggil dari alur event (submit), bukan saat render.
function openQuoteMailto(values: QuoteFormValues): void {
  // Buka aplikasi email default (Outlook, Apple Mail, Gmail handler, dll.)
  // via protokol mailto: tanpa navigasi halaman.
  const link = document.createElement("a");
  link.href = buildQuoteMailto(values);
  link.rel = "noopener";
  link.click();
}

function isLikelyBot(honeypotValue: string, firstInputAt: number | null): boolean {
  // Sinyal 1: honeypot terisi — human tidak pernah melihat field ini.
  if (honeypotValue) return true;
  // Sinyal 2: tidak ada event input sama sekali (nilai di-set via script)
  // atau submit datang < 3 detik sejak ketikan pertama — pola khas bot.
  if (firstInputAt === null) return true;
  return Date.now() - firstInputAt < MIN_FILL_TIME_MS;
}

export function QuoteForm() {
  const { ui } = useI18n();
  const [submitted, setSubmitted] = React.useState(false);
  const schema = React.useMemo(() => createQuoteSchema(ui.quote.validation), [ui]);
  // Honeypot: field tersembunyi yang diisi bot tapi diabaikan human (CSS hidden).
  const [honeypotValue, setHoneypotValue] = React.useState("");
  // Time-gate: waktu ketikan pertama user. Bot mengisi form instan via script
  // tanpa event input nyata, atau submit < 3 detik setelah mulai mengetik.
  const [firstInputAt, setFirstInputAt] = React.useState<number | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      origin: "",
      destination: "",
      mode: undefined,
      weight: "",
      cargo: "",
      name: "",
      contact: "",
      notes: "",
    },
  });

  function onSubmit(values: QuoteFormValues) {
    // Anti-bot: honeypot terisi atau submit terlalu cepat → pura-pura sukses
    // tanpa membuka email client (bot tidak tahu bedanya).
    if (isLikelyBot(honeypotValue, firstInputAt)) {
      setSubmitted(true);
      return;
    }
    openQuoteMailto(values);
    setSubmitted(true);
  }

  const labels = ui.quote;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onInput={() => {
        // Time-gate: catat waktu interaksi input pertama (event-driven,
        // aman dari aturan purity karena berjalan di event handler).
        setFirstInputAt((prev) => prev ?? Date.now());
      }}
      noValidate
      className="grid gap-4 rounded-xl border border-white/10 bg-[#01051e]/[0.72] p-6 sm:grid-cols-2 sm:p-8"
    >
      <Field label={labels.origin} error={errors.origin?.message}>
        <input {...register("origin")} className={fieldClass} placeholder={labels.placeholders.origin} />
      </Field>
      <Field label={labels.destination} error={errors.destination?.message}>
        <input {...register("destination")} className={fieldClass} placeholder={labels.placeholders.destination} />
      </Field>
      <Field label={labels.mode} error={errors.mode?.message}>
        <select {...register("mode")} className={fieldClass} defaultValue="">
          <option value="" className="bg-[#030829] text-white">{labels.selectMode}</option>
          <option value="ocean" className="bg-[#030829] text-white">{labels.ocean}</option>
          <option value="air" className="bg-[#030829] text-white">{labels.air}</option>
          <option value="land" className="bg-[#030829] text-white">{labels.land}</option>
          <option value="multimodal" className="bg-[#030829] text-white">{labels.multimodal}</option>
        </select>
      </Field>
      <Field label={labels.weight} error={errors.weight?.message}>
        <input {...register("weight")} className={fieldClass} placeholder={labels.placeholders.weight} />
      </Field>
      <Field label={labels.cargo} error={errors.cargo?.message} full>
        <input {...register("cargo")} className={fieldClass} placeholder={labels.placeholders.cargo} />
      </Field>
      <Field label={labels.name} error={errors.name?.message}>
        <input {...register("name")} className={fieldClass} placeholder={labels.placeholders.name} />
      </Field>
      <Field label={labels.contact} error={errors.contact?.message}>
        <input {...register("contact")} className={fieldClass} placeholder={labels.placeholders.contact} />
      </Field>
      <Field label={labels.notes} error={errors.notes?.message} full>
        <textarea {...register("notes")} className={`${fieldClass} min-h-24 resize-y`} placeholder={labels.placeholders.notes} />
      </Field>
      {/* Honeypot anti-spam: tersembunyi dari user, terlihat & menggoda untuk bot. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input
            type="text"
            name="website"
            value={honeypotValue}
            onChange={(event) => setHoneypotValue(event.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" className="w-full">{labels.submit} <ArrowRight className="h-4 w-4" /></Button>
      </div>
      {submitted && (
        <div className="flex items-start gap-2.5 rounded-md border border-[#3b82f6]/35 bg-[#0746d3]/20 p-4 text-xs leading-6 text-[#dbe8ff] sm:col-span-2" role="status">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
          {labels.success}
        </div>
      )}
    </form>
  );
}

function Field({
  label,
  error,
  full = false,
  children,
}: {
  label: string;
  error?: string;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className={`grid gap-2 ${full ? "sm:col-span-2" : ""}`}>
      <span className="font-mono text-[8px] font-medium uppercase tracking-[0.08em] text-[#91a5ba]">{label}</span>
      {children}
      {error && <span className="text-[10px] text-[#ffb4b4]">{error}</span>}
    </label>
  );
}
