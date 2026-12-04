import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { TrackingSearch } from "@/components/tracking-search";
import type { Locale } from "@/i18n/config";
import { I18nProvider } from "@/i18n/context";
import { getSampleShipments } from "@/lib/tracking";

function renderSearch(locale: Locale = "en") {
  render(
    <I18nProvider locale={locale}>
      <TrackingSearch shipments={getSampleShipments(locale)} />
    </I18nProvider>,
  );
}

describe("TrackingSearch", () => {
  it("shows a shipment after searching in English", async () => {
    const user = userEvent.setup();
    renderSearch();

    await user.type(screen.getByRole("textbox", { name: "Shipment number" }), "esg-0001");
    await user.click(screen.getByRole("button", { name: /Track Shipment/i }));

    expect(screen.getByRole("status")).toHaveTextContent("ESG-0001");
    expect(screen.getByRole("status")).toHaveTextContent("MV Esensial Nusantara");
    expect(screen.getByRole("status")).toHaveTextContent("On schedule");
  });

  it("shows a localized empty state in Indonesian", async () => {
    const user = userEvent.setup();
    renderSearch("id");

    await user.type(screen.getByRole("textbox", { name: "Nomor kiriman" }), "ESG-9999");
    await user.click(screen.getByRole("button", { name: /Lacak Kiriman/i }));

    expect(screen.getByRole("status")).toHaveTextContent("belum ketemu");
  });
});
