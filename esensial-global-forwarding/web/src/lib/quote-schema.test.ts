import { describe, expect, it } from "vitest";

import { quoteSchema } from "@/lib/quote-schema";

const validQuote = {
  origin: "Port A",
  destination: "Port B",
  mode: "ocean" as const,
  weight: "850 kg",
  cargo: "Green bean kopi",
  name: "Rina Kusuma",
  contact: "nama@example.com",
  notes: "",
};

describe("quote schema", () => {
  it("accepts a complete quote", () => {
    expect(quoteSchema.safeParse(validQuote).success).toBe(true);
  });

  it("rejects an incomplete quote", () => {
    expect(quoteSchema.safeParse({ ...validQuote, origin: "" }).success).toBe(false);
  });

  it("rejects an unsupported transport mode", () => {
    expect(quoteSchema.safeParse({ ...validQuote, mode: "rail" }).success).toBe(false);
  });
});
