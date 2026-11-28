import type { OpsiNim } from "./validasi-identitas";

export function bacaOpsiNimDariEnv(): OpsiNim {
  const min = Number(process.env.UNJ_ANGKATAN_MIN);
  const prodi = (process.env.UNJ_KODE_PRODI ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => /^[0-9]{5}$/.test(s));
  return {
    angkatanMin: Number.isFinite(min) && min > 0 ? min : undefined,
    kodeProdiValid: prodi.length > 0 ? prodi : undefined,
  };
}

