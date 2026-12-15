import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CrtFrame } from "./CrtFrame";

describe("CrtFrame", () => {
  it("renders the brand plate, screen content, panel buttons, and toggles LED state with isOn", () => {
    const { rerender } = render(
      <CrtFrame isOn={false} buttons={<button type="button">Pausa</button>}>
        <div>Screen content</div>
      </CrtFrame>,
    );

    expect(screen.getByText("snes-web")).toBeInTheDocument();
    expect(screen.getByText("Screen content")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pausa" })).toBeInTheDocument();
    expect(screen.getByTestId("crt-led")).toHaveAttribute("data-on", "false");

    rerender(
      <CrtFrame isOn={true} buttons={<button type="button">Pausa</button>}>
        <div>Running game</div>
      </CrtFrame>,
    );

    expect(screen.getByTestId("crt-led")).toHaveAttribute("data-on", "true");
    expect(screen.getByText("Running game")).toBeInTheDocument();
  });
});
