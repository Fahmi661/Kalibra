export type JenisIdentitas = "NIM" | "NIDN" | "NUPTK";

export const PANJANG = { NIM: 10, NIDN: 10, NUPTK: 16 } as const;

export type KodeFormat =
  | "KOSONG"
  | "BUKAN_ANGKA"
  | "PANJANG_TIDAK_SESUAI"
  | "ANGKA_SAMA_SEMUA"
  | "NIM_ANGKATAN_TIDAK_VALID"
  | "NIM_URUT_TIDAK_VALID"
  | "NIM_PRODI_TIDAK_DIKENAL";

export interface StrukturNim {
  kodeProdi: string;
  angkatan: number;
  urut: string;
}

export interface OpsiNim {
  tahunSekarang?: number;
  angkatanMin?: number;
  kodeProdiValid?: string[];
}

export type HasilValidasi =
  | { valid: true; jenis: JenisIdentitas; nomor: string; struktur?: StrukturNim }
  | { valid: false; jenis: JenisIdentitas; kode: KodeFormat; alasan: string };

function gagal(jenis: JenisIdentitas, kode: KodeFormat, alasan: string): HasilValidasi {
  return { valid: false, jenis, kode, alasan };
}

function cekDasar(
  input: string | null | undefined,
  panjang: number,
  jenis: JenisIdentitas
): { ok: true; nomor: string } | { ok: false; hasil: HasilValidasi } {
  const nomor = (input ?? "").trim();
  if (nomor === "") {
    return { ok: false, hasil: gagal(jenis, "KOSONG", `${jenis} wajib diisi.`) };
  }
  if (!/^[0-9]+$/.test(nomor)) {
    return { ok: false, hasil: gagal(jenis, "BUKAN_ANGKA", `${jenis} hanya boleh berisi angka.`) };
  }
  if (nomor.length !== panjang) {
    return {
      ok: false,
      hasil: gagal(jenis, "PANJANG_TIDAK_SESUAI", `${jenis} harus tepat ${panjang} digit.`),
    };
  }
  if (/^([0-9])\1+$/.test(nomor)) {
    return { ok: false, hasil: gagal(jenis, "ANGKA_SAMA_SEMUA", `${jenis} tidak valid.`) };
  }
  return { ok: true, nomor };
}

export function validasiNim(
  input: string | null | undefined,
  opsi: OpsiNim = {}
): HasilValidasi {
  const d = cekDasar(input, PANJANG.NIM, "NIM");
  if (!d.ok) return d.hasil;

  const nomor = d.nomor;
  const tahun = opsi.tahunSekarang ?? new Date().getFullYear();
  const angkatanMin = opsi.angkatanMin ?? 2010;

  const struktur: StrukturNim = {
    kodeProdi: nomor.slice(0, 5),
    angkatan: 2000 + Number(nomor.slice(5, 7)),
    urut: nomor.slice(7),
  };

  if (struktur.angkatan < angkatanMin || struktur.angkatan > tahun) {
    return gagal("NIM", "NIM_ANGKATAN_TIDAK_VALID", "Tahun angkatan pada NIM tidak valid.");
  }
  if (struktur.urut === "000") {
    return gagal("NIM", "NIM_URUT_TIDAK_VALID", "Nomor urut pada NIM tidak valid.");
  }
  if (
    opsi.kodeProdiValid &&
    opsi.kodeProdiValid.length > 0 &&
    !opsi.kodeProdiValid.includes(struktur.kodeProdi)
  ) {
    return gagal("NIM", "NIM_PRODI_TIDAK_DIKENAL", "Kode program studi pada NIM tidak dikenal di UNJ.");
  }
  return { valid: true, jenis: "NIM", nomor, struktur };
}

export function validasiNidn(input: string | null | undefined): HasilValidasi {
  const d = cekDasar(input, PANJANG.NIDN, "NIDN");
  if (!d.ok) return d.hasil;
  return { valid: true, jenis: "NIDN", nomor: d.nomor };
}

export function validasiNuptk(input: string | null | undefined): HasilValidasi {
  const d = cekDasar(input, PANJANG.NUPTK, "NUPTK");
  if (!d.ok) return d.hasil;
  return { valid: true, jenis: "NUPTK", nomor: d.nomor };
}

export function validasiSesuaiJenis(
  jenis: JenisIdentitas,
  input: string | null | undefined,
  opsi: OpsiNim = {}
): HasilValidasi {
  if (jenis === "NIM") return validasiNim(input, opsi);
  if (jenis === "NIDN") return validasiNidn(input);
  return validasiNuptk(input);
}

/** Cek ringan untuk popup login: hanya bentuk angka dan panjang (10 atau 16). */
export function bentukNomorValid(
  input: string | null | undefined
): { ok: true; nomor: string } | { ok: false; kode: KodeFormat; alasan: string } {
  const nomor = (input ?? "").trim();
  if (nomor === "") return { ok: false, kode: "KOSONG", alasan: "Nomor wajib diisi." };
  if (!/^[0-9]+$/.test(nomor)) {
    return { ok: false, kode: "BUKAN_ANGKA", alasan: "Nomor hanya boleh berisi angka." };
  }
  if (nomor.length !== 10 && nomor.length !== 16) {
    return {
      ok: false,
      kode: "PANJANG_TIDAK_SESUAI",
      alasan: "Nomor harus 10 digit (NIM/NIDN) atau 16 digit (NUPTK).",
    };
  }
  if (/^([0-9])\1+$/.test(nomor)) {
    return { ok: false, kode: "ANGKA_SAMA_SEMUA", alasan: "Nomor tidak valid." };
  }
  return { ok: true, nomor };
}

