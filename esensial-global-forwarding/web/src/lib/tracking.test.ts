import { describe, expect, it } from "vitest";

import { findDemoShipment, normalizeReference } from "@/lib/tracking";

describe("tracking demo provider", () => {
  it("normalizes reference casing and whitespace", () => {
    expect(normalizeReference("  demo-0001 ")).toBe("DEMO-0001");
  });

  it("finds a known demo shipment", () => {
    expect(findDemoShipment("demo-0001")?.reference).toBe("DEMO-0001");
  });

  it("finds a shipment by its production alias", () => {
    expect(findDemoShipment("esg-0001")?.reference).toBe("DEMO-0001");
  });

  it("returns null for an unknown shipment", () => {
    expect(findDemoShipment("DEMO-9999")).toBeNull();
  });
});
