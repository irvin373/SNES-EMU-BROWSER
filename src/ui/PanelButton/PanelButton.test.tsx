import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { PanelButton } from "./PanelButton";

function StatefulToggleButton() {
  const [pressed, setPressed] = useState(false);
  return (
    <PanelButton
      label="Pausa"
      pressed={pressed}
      onClick={() => setPressed((prev) => !prev)}
    />
  );
}

describe("PanelButton", () => {
  it("toggles aria-pressed when used as a toggle button and keeps its fixed label", () => {
    render(<StatefulToggleButton />);

    const button = screen.getByRole("button", { name: "Pausa" });
    expect(button).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(button).toHaveTextContent("Pausa");
  });

  it("omits aria-pressed for action buttons and respects disabled state", () => {
    const onClick = vi.fn();
    render(<PanelButton label="Reiniciar" onClick={onClick} disabled />);

    const button = screen.getByRole("button", { name: "Reiniciar" });
    expect(button).not.toHaveAttribute("aria-pressed");
    expect(button).toBeDisabled();

    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});
