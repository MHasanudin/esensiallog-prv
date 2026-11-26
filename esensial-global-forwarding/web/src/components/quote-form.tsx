"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { quoteSchema, type QuoteFormValues } from "@/lib/quote-schema";

const fieldClass =
  "min-h-[46px] w-full rounded-md border border-white/15 bg-white/[0.035] px-3 py-3 text-xs text-white outline-none transition-colors placeholder:text-[#566c83] focus:border-brand-cyan focus:bg-brand-cyan/[0.04]";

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

  function onSubmit() {
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 rounded-xl border border-white/10 bg-[#040b12]/[0.64] p-6 sm:grid-cols-2 sm:p-8">
      <Field label="Lorem origin" error={errors.origin?.message}>
        <input {...register("origin")} className={fieldClass} placeholder="Lorem ipsum dolor sit amet" />
      </Field>
      <Field label="Lorem destination" error={errors.destination?.message}>
        <input {...register("destination")} className={fieldClass} placeholder="Lorem ipsum dolor sit amet" />
      </Field>
      <Field label="Lorem mode" error={errors.mode?.message}>
        <select {...register("mode")} className={fieldClass} defaultValue="">
          <option value="">Lorem pilih mode</option>
          <option value="ocean">Lorem Ocean</option>
          <option value="air">Lorem Air</option>
          <option value="land">Lorem Land</option>
          <option value="multimodal">Lorem Multimodal</option>
        </select>
      </Field>
      <Field label="Lorem berat / volume" error={errors.weight?.message}>
        <input {...register("weight")} className={fieldClass} placeholder="Lorem 850 kg / 2,4 CBM" />
      </Field>
      <Field label="Lorem jenis cargo" error={errors.cargo?.message} full>
        <input {...register("cargo")} className={fieldClass} placeholder="Lorem ipsum dolor sit amet" />
      </Field>
      <Field label="Lorem nama" error={errors.name?.message}>
        <input {...register("name")} className={fieldClass} placeholder="Lorem nama" />
      </Field>
      <Field label="Lorem email / WhatsApp" error={errors.contact?.message}>
        <input {...register("contact")} className={fieldClass} placeholder="nama@example.com" />
      </Field>
      <Field label="Lorem catatan" error={errors.notes?.message} full>
        <textarea {...register("notes")} className={`${fieldClass} min-h-24 resize-y`} placeholder="Lorem ipsum dolor sit amet..." />
      </Field>
      <p className="text-[10px] leading-5 text-[#62788f] sm:col-span-2">
        Development prototype: form ini belum mengirim atau menyimpan data. Validasi berjalan di client menggunakan Zod.
      </p>
      <div className="sm:col-span-2">
        <Button type="submit" className="w-full">Lorem Quote Gratis <ArrowRight className="h-4 w-4" /></Button>
      </div>
      {submitted && (
        <div className="flex items-start gap-2.5 rounded-md border border-brand-cyan/25 bg-brand-cyan/[0.08] p-4 text-xs leading-6 text-[#bdece5] sm:col-span-2" role="status">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
          Lorem simulasi berhasil. Referensi demo: DEMO-Q-0001. Pada produksi, data akan divalidasi ulang di server dan disimpan sebagai lead.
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
