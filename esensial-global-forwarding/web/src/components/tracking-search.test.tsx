import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { TrackingSearch } from "@/components/tracking-search";
import { demoShipments } from "@/lib/tracking";

describe("TrackingSearch", () => {
  it("shows a demo shipment after searching", async () => {
    const user = userEvent.setup();
    render(<TrackingSearch shipments={demoShipments} />);

    await user.type(screen.getByRole("textbox", { name: "Nomor shipment demo" }), "demo-0001");
    await user.click(screen.getByRole("button", { name: /Lorem Lacak/i }));

    expect(screen.getByRole("status")).toHaveTextContent("DEMO-0001");
    expect(screen.getByRole("status")).toHaveTextContent("Vessel Lorem Ipsum");
  });

  it("shows an empty state for an unknown reference", async () => {
    const user = userEvent.setup();
    render(<TrackingSearch shipments={demoShipments} />);

    await user.type(screen.getByRole("textbox", { name: "Nomor shipment demo" }), "DEMO-9999");
    await user.click(screen.getByRole("button", { name: /Lorem Lacak/i }));

    expect(screen.getByRole("status")).toHaveTextContent("tidak ditemukan");
  });
});
