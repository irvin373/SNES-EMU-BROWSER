import { describe, expect, it } from "vitest";
import { validateRom } from "./romFile";

const KIB = 1024;
const MIB = 1024 * KIB;

function makeSyntheticFile(name: string, byteLength: number): File {
  return new File([new Uint8Array(byteLength)], name, {
    type: "application/octet-stream",
  });
}

describe("validateRom", () => {
  it("accepts a valid .sfc file within 256 KiB to 8 MiB aligned to 1024 bytes", () => {
    expect(validateRom(makeSyntheticFile("homebrew.sfc", 256 * KIB))).toEqual({
      ok: true,
    });
    expect(validateRom(makeSyntheticFile("large.sfc", 8 * MIB))).toEqual({
      ok: true,
    });
  });

  it("accepts a valid uppercase .SMC file with a 512-byte copier header", () => {
    expect(
      validateRom(makeSyntheticFile("DEMO.SMC", 512 * KIB + 512)),
    ).toEqual({
      ok: true,
    });
  });

  it("rejects files with a wrong extension", () => {
    expect(validateRom(makeSyntheticFile("readme.txt", 512 * KIB))).toEqual({
      ok: false,
    });
    expect(validateRom(makeSyntheticFile("archive.zip", 512 * KIB))).toEqual({
      ok: false,
    });
    expect(validateRom(makeSyntheticFile(".sfc", 512 * KIB))).toEqual({
      ok: false,
    });
  });

  it("rejects files smaller than 256 KiB or larger than 8 MiB", () => {
    expect(validateRom(makeSyntheticFile("tiny.sfc", 255 * KIB))).toEqual({
      ok: false,
    });
    expect(validateRom(makeSyntheticFile("huge.sfc", 8 * MIB + KIB))).toEqual({
      ok: false,
    });
  });

  it("rejects files whose size remainder modulo 1024 is neither 0 nor 512", () => {
    expect(
      validateRom(makeSyntheticFile("corrupt.sfc", 256 * KIB + 123)),
    ).toEqual({
      ok: false,
    });
    expect(
      validateRom(makeSyntheticFile("corrupt.smc", 512 * KIB + 256)),
    ).toEqual({
      ok: false,
    });
  });
});
