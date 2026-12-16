import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Osd } from "./Osd";

describe("Osd", () => {
  it("renders status role for center, paused, and corner variants", () => {
    const { rerender } = render(
      <Osd title="Pausa" variant="paused" hint="Pulsa Pausa para seguir" />,
    );

    expect(screen.getByRole("status")).toHaveTextContent("Pausa");
    expect(screen.getByText("Pulsa Pausa para seguir")).toBeInTheDocument();

    rerender(<Osd title="Sin sonido" variant="corner" />);
    expect(screen.getByRole("status")).toHaveTextContent("Sin sonido");
  });

  it("renders alert role and invokes action callback for error variant", () => {
    const onAction = vi.fn();
    render(
      <Osd
        variant="error"
        title="Archivo no válido"
        text="Este archivo no es un ROM de SNES. Elige un archivo .sfc o .smc."
        actionLabel="Elegir otro ROM"
        onAction={onAction}
      />,
    );

    expect(screen.getByRole("alert")).toHaveTextContent("Archivo no válido");
    fireEvent.click(screen.getByRole("button", { name: "Elegir otro ROM" }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it("renders secondary action button alongside primary action and invokes its callback", () => {
    const onAction = vi.fn();
    const onSecondaryAction = vi.fn();
    render(
      <Osd
        title="Sin señal"
        actionLabel="Elegir ROM"
        onAction={onAction}
        secondaryActionLabel="Cargar smw_peach.sfc"
        onSecondaryAction={onSecondaryAction}
      />,
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Cargar smw_peach.sfc" }),
    );
    expect(onSecondaryAction).toHaveBeenCalledTimes(1);
    expect(onAction).not.toHaveBeenCalled();
  });
});
