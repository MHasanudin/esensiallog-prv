import { z } from "zod";

import { defaultLocale, type Locale } from "@/i18n/config";

export interface QuoteValidationMessages {
  origin: string;
  destination: string;
  mode: string;
  weight: string;
  cargo: string;
  name: string;
  contact: string;
  notes: string;
}

export const quoteValidationMessages: Record<Locale, QuoteValidationMessages> = {
  en: {
    origin: "Origin is required.",
    destination: "Destination is required.",
    mode: "Select a transport mode.",
    weight: "Weight / volume is required.",
    cargo: "Cargo type is required.",
    name: "Name is required.",
    contact: "Contact details are required.",
    notes: "Notes must be 1000 characters or fewer.",
  },
  id: {
    origin: "Field origin wajib diisi.",
    destination: "Field destination wajib diisi.",
    mode: "Pilih mode transport.",
    weight: "Field berat/volume wajib diisi.",
    cargo: "Field jenis cargo wajib diisi.",
    name: "Field nama wajib diisi.",
    contact: "Field kontak wajib diisi.",
    notes: "Catatan maksimal 1000 karakter.",
  },
};

export function createQuoteSchema(messages: QuoteValidationMessages) {
  return z.object({
    origin: z.string().trim().min(2, messages.origin),
    destination: z.string().trim().min(2, messages.destination),
    mode: z.enum(["ocean", "air", "land", "multimodal"], { message: messages.mode }),
    weight: z.string().trim().min(2, messages.weight),
    cargo: z.string().trim().min(2, messages.cargo),
    name: z.string().trim().min(2, messages.name),
    contact: z.string().trim().min(5, messages.contact),
    notes: z.string().trim().max(1000, messages.notes).optional(),
  });
}

export type QuoteFormValues = z.infer<ReturnType<typeof createQuoteSchema>>;

export const quoteSchema = createQuoteSchema(quoteValidationMessages[defaultLocale]);
