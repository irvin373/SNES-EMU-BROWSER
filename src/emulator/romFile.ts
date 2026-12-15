const MIN_ROM_BYTES = 256 * 1024;
const MAX_ROM_BYTES = 8 * 1024 * 1024;
const COPIER_HEADER_BYTES = 512;
const ROM_EXTENSION_PATTERN = /^.+\.(?:sfc|smc)$/i;

export type RomValidationResult = { ok: true } | { ok: false };

export function validateRom(file: File): RomValidationResult {
  if (!ROM_EXTENSION_PATTERN.test(file.name)) {
    return { ok: false };
  }

  if (file.size < MIN_ROM_BYTES || file.size > MAX_ROM_BYTES) {
    return { ok: false };
  }

  const remainder = file.size % 1024;
  if (remainder !== 0 && remainder !== COPIER_HEADER_BYTES) {
    return { ok: false };
  }

  return { ok: true };
}
