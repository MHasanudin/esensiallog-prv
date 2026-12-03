"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { quoteSchema, type QuoteFormValues } from "@/lib/quote-schema";
import { copy } from "@/content/site";

const fieldClass =
  "min-h-[46px] w-full rounded-md border border-white/15 bg-white/[0.04] px-3 py-3 text-xs text-white outline-none transition-colors placeholder:text-[#7e95bd] focus:border-[#3b82f6] focus:bg-[#2967ff]/[0.08]";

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

  return `mailto:${copy.quoteEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function QuoteForm() {
  const [submitted, setSubmitted] = React.useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      origin: "",
      destination: "",
      weight: "",
      cargo: "",
      name: "",
      contact: "",
      notes: "",
    },
  });

  function onSubmit(values: QuoteFormValues) {
    // Buka aplikasi email default (Outlook, Apple Mail, Gmail handler, dll.)
    // via protokol mailto: tanpa navigasi halaman.
    const link = document.createElement("a");
    link.href = buildQuoteMailto(values);
    link.rel = "noopener";
    link.click();
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 rounded-xl border border-white/10 bg-[#01051e]/[0.72] p-6 sm:grid-cols-2 sm:p-8">
      <Field label="Asal" error={errors.origin?.message}>
        <input {...register("origin")} className={fieldClass} placeholder="Contoh: Surabaya" />
      </Field>
      <Field label="Tujuan" error={errors.destination?.message}>
        <input {...register("destination")} className={fieldClass} placeholder="Contoh: Rotterdam" />
      </Field>
      <Field label="Mode" error={errors.mode?.message}>
        <select {...register("mode")} className={fieldClass} defaultValue="">
          <option value="" className="bg-[#030829] text-white">Pilih mode</option>
          <option value="ocean" className="bg-[#030829] text-white">Laut (Ocean)</option>
          <option value="air" className="bg-[#030829] text-white">Udara (Air)</option>
          <option value="land" className="bg-[#030829] text-white">Darat (Land)</option>
          <option value="multimodal" className="bg-[#030829] text-white">Multimodal</option>
        </select>
      </Field>
      <Field label="Berat / volume" error={errors.weight?.message}>
        <input {...register("weight")} className={fieldClass} placeholder="Contoh: 850 kg / 2,4 CBM" />
      </Field>
      <Field label="Jenis cargo" error={errors.cargo?.message} full>
        <input {...register("cargo")} className={fieldClass} placeholder="Contoh: Green bean kopi, 10 palet / 1×20ft FCL" />
      </Field>
      <Field label="Nama" error={errors.name?.message}>
        <input {...register("name")} className={fieldClass} placeholder="Nama lengkap / PIC perusahaan" />
      </Field>
      <Field label="Email / WhatsApp" error={errors.contact?.message}>
        <input {...register("contact")} className={fieldClass} placeholder="nama@perusahaan.co.id / +62 812..." />
      </Field>
      <Field label="Catatan" error={errors.notes?.message} full>
        <textarea {...register("notes")} className={`${fieldClass} min-h-24 resize-y`} placeholder="Rencana tanggal kirim, incoterms (FOB/CIF), atau kebutuhan penanganan khusus..." />
      </Field>
      <div className="sm:col-span-2">
        <Button type="submit" className="w-full">Minta Quote Gratis <ArrowRight className="h-4 w-4" /></Button>
      </div>
      {submitted && (
        <div className="flex items-start gap-2.5 rounded-md border border-[#3b82f6]/35 bg-[#0746d3]/20 p-4 text-xs leading-6 text-[#dbe8ff] sm:col-span-2" role="status">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
          Aplikasi email Anda terbuka dengan rincian permintaan quote. Tinggal tekan kirim — tim kami akan membalas dengan rincian biaya all-in dalam 1×24 jam kerja.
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
