import { describe, expect, it } from "vitest";

import { findShipment, normalizeReference } from "@/lib/tracking";

describe("tracking provider", () => {
  it("normalizes reference casing and whitespace", () => {
    expect(normalizeReference("  esg-0001 ")).toBe("ESG-0001");
  });

  it("finds a known shipment", () => {
    expect(findShipment("esg-0001")?.reference).toBe("ESG-0001");
  });

  it("returns the production-ready vessel name", () => {
    expect(findShipment("ESG-0001")?.vessel).toBe("MV Esensial Nusantara");
  });

  it("returns null for an unknown shipment", () => {
    expect(findShipment("ESG-9999")).toBeNull();
  });
});
