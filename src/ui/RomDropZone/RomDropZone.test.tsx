import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RomDropZone } from "./RomDropZone";

describe("RomDropZone", () => {
  it("renders idle 'Sin señal' copy and calls onFile when a file is chosen via input", () => {
    const onFile = vi.fn();
    const { container } = render(<RomDropZone onFile={onFile} />);

    expect(screen.getByText("Sin señal")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Elegir ROM" }),
    ).toBeInTheDocument();

    const input = container.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    expect(input).not.toBeNull();
    expect(input.accept).toBe(".sfc,.smc");

    const file = new File([new Uint8Array(256 * 1024)], "game.sfc");
    fireEvent.change(input, { target: { files: [file] } });

    expect(onFile).toHaveBeenCalledTimes(1);
    expect(onFile).toHaveBeenCalledWith(file);
  });

  it("shows drag-over feedback and calls onFile when a file is dropped", () => {
    const onFile = vi.fn();
    render(<RomDropZone onFile={onFile} />);

    const dropzone = screen.getByTestId("rom-dropzone");
    fireEvent.dragEnter(dropzone);
    expect(screen.getByText("Suelta para jugar")).toBeInTheDocument();

    const file = new File([new Uint8Array(256 * 1024)], "dropped.smc");
    fireEvent.drop(dropzone, {
      dataTransfer: { files: [file] },
    });

    expect(onFile).toHaveBeenCalledTimes(1);
    expect(onFile).toHaveBeenCalledWith(file);
    expect(screen.getByText("Sin señal")).toBeInTheDocument();
  });
});
