import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { TrackingSearch } from "@/components/tracking-search";
import { sampleShipments } from "@/lib/tracking";

describe("TrackingSearch", () => {
  it("shows a shipment after searching", async () => {
    const user = userEvent.setup();
    render(<TrackingSearch shipments={sampleShipments} />);

    await user.type(screen.getByRole("textbox", { name: "Nomor kiriman" }), "esg-0001");
    await user.click(screen.getByRole("button", { name: /Lacak Kiriman/i }));

    expect(screen.getByRole("status")).toHaveTextContent("ESG-0001");
    expect(screen.getByRole("status")).toHaveTextContent("MV Esensial Nusantara");
  });

  it("shows an empty state for an unknown reference", async () => {
    const user = userEvent.setup();
    render(<TrackingSearch shipments={sampleShipments} />);

    await user.type(screen.getByRole("textbox", { name: "Nomor kiriman" }), "ESG-9999");
    await user.click(screen.getByRole("button", { name: /Lacak Kiriman/i }));

    expect(screen.getByRole("status")).toHaveTextContent("belum ketemu");
  });
});
