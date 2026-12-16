import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import HomePage from "./page";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("HomePage", () => {
  it("renders Sin señal landing screen with disabled panel buttons and Controles legend when supported", () => {
    vi.stubGlobal("WebAssembly", { instantiate: () => Promise.resolve() });
    vi.stubGlobal("AudioContext", class MockAudioContext {});

    render(<HomePage />);

    expect(screen.getByText("Sin señal")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Elegir ROM" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Cargar smw_peach.sfc" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pausa" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Reiniciar" })).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Pantalla completa" }),
    ).toBeDisabled();
    expect(screen.getByRole("button", { name: "Sonido" })).toBeDisabled();
    expect(
      screen.getByRole("complementary", { name: "Controles" }),
    ).toBeInTheDocument();
  });

  it("shows Archivo no válido when an invalid file is chosen and returns to Sin señal on Elegir otro ROM", () => {
    vi.stubGlobal("WebAssembly", { instantiate: () => Promise.resolve() });
    vi.stubGlobal("AudioContext", class MockAudioContext {});

    const { container } = render(<HomePage />);
    const input = container.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;

    fireEvent.change(input, {
      target: { files: [new File(["not a rom"], "bad.txt")] },
    });

    expect(screen.getByRole("alert")).toHaveTextContent("Archivo no válido");

    fireEvent.click(screen.getByRole("button", { name: "Elegir otro ROM" }));
    expect(screen.getByText("Sin señal")).toBeInTheDocument();
  });

  it("shows Navegador no compatible when WebAssembly or Web Audio is missing", () => {
    vi.stubGlobal("WebAssembly", undefined);
    vi.stubGlobal("AudioContext", undefined);

    render(<HomePage />);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Navegador no compatible",
    );
    expect(
      screen.queryByRole("button", { name: "Elegir ROM" }),
    ).not.toBeInTheDocument();
  });
});
