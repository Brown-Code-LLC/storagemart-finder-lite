import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import FacilityCard from "../components/FacilityCard";
import type { Facility } from "../types";

const testFacility: Facility = {
  id: 1,
  name: "Test Facility",
  city: "Columbia",
  state: "MO",
  units: [
    { id: 1, facility_id: 1, size: "5x5", monthly_price: 59, available: true },
  ],
};

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: RequestInfo | URL) => {
      if (String(url).includes("/reserve")) {
        return { ok: true, status: 200, json: async () => ({}) };
      }
      return {
        ok: true,
        status: 200,
        json: async () => ({ data: [testFacility] }),
      };
    }) as unknown as typeof fetch,
  );
});

describe("FacilityCard", () => {
  it("marks a unit as Reserved after clicking Reserve", async () => {
    render(<FacilityCard city="" />);

    // Wait for the mocked fetch to resolve and the facility to render.
    await screen.findByText("Test Facility");

    const reserveButton = screen.getByRole("button", { name: /reserve 5x5/i });
    fireEvent.click(reserveButton);

    await screen.findByText("Reserved");
    expect(screen.queryByRole("button", { name: /reserve 5x5/i })).toBeNull();
  });
});
