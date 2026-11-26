import { z } from "zod";

export const quoteSchema = z.object({
  origin: z.string().trim().min(2, "Field origin wajib diisi."),
  destination: z.string().trim().min(2, "Field destination wajib diisi."),
  mode: z.enum(["ocean", "air", "land", "multimodal"], {
    message: "Pilih mode transport.",
  }),
  weight: z.string().trim().min(2, "Field berat/volume wajib diisi."),
  cargo: z.string().trim().min(2, "Field jenis cargo wajib diisi."),
  name: z.string().trim().min(2, "Field nama wajib diisi."),
  contact: z.string().trim().min(5, "Field kontak wajib diisi."),
  notes: z.string().trim().max(1000, "Catatan maksimal 1000 karakter.").optional(),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;
