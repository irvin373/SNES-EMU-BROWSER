import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ControlsLegend } from "./ControlsLegend";

describe("ControlsLegend", () => {
  it("renders the Controles aside with all fixed keyboard mappings and gamepad note", () => {
    render(<ControlsLegend />);

    const aside = screen.getByRole("complementary", { name: "Controles" });
    expect(aside).toBeInTheDocument();
    expect(screen.getByText("Cruceta")).toBeInTheDocument();
    expect(screen.getByText("L y R")).toBeInTheDocument();
    expect(screen.getByText("Shift derecho")).toBeInTheDocument();
    expect(
      screen.getByText("También funciona con un mando USB o Bluetooth."),
    ).toBeInTheDocument();
  });
});
