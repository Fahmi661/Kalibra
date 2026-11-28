export type KodeNama =
  | "KOSONG"
  | "TERLALU_PENDEK"
  | "TERLALU_PANJANG"
  | "KARAKTER_TIDAK_VALID"
  | "MINIMAL_DUA_KATA"
  | "TERLALU_BANYAK_KATA"
  | "KATA_TERLALU_PENDEK"
  | "SINGKATAN_ATAU_GELAR"
  | "KATA_TIDAK_WAJAR"
  | "NAMA_TIDAK_WAJAR";

export type HasilNama =
  | { valid: true; nama: string }
  | { valid: false; kode: KodeNama; alasan: string };

const SINGKATAN_GELAR = new Set([
  "m", "muh", "moh", "mhd", "md", "mohd", "muhd", "moch", "mch", "abd",
  "dr", "ir", "drs", "dra", "prof",
]);

const PLACEHOLDER = new Set([
  "test", "tes", "admin", "anonim", "anonymous", "nama", "user", "asdf",
  "qwerty", "unknown", "lengkap", "abc", "xxx", "aaa",
]);

const POLA_NAMA = /^\p{L}[\p{L}'’-]*(?: \p{L}[\p{L}'’-]*)*$/u;
const ADA_VOKAL = /[aeiouyáàâäéèêëíìîïóòôöúùûü]/i;

function gagal(kode: KodeNama, alasan: string): HasilNama {
  return { valid: false, kode, alasan };
}

function kapitalisasi(s: string): string {
  return s.toLowerCase().replace(/(^|[\s'’-])(\p{L})/gu, (_m, a: string, b: string) => a + b.toUpperCase());
}

export function validasiNamaLengkap(
  input: string | null | undefined,
  opsi: { minKata?: number } = {}
): HasilNama {
  const minKata = opsi.minKata ?? 2;
  const dasar = (input ?? "").replace(/\s+/g, " ").trim();

  if (dasar === "") return gagal("KOSONG", "Nama lengkap wajib diisi.");
  if (dasar.length > 100) return gagal("TERLALU_PANJANG", "Nama terlalu panjang (maksimal 100 karakter).");

  if (!POLA_NAMA.test(dasar)) {
    return gagal(
      "KARAKTER_TIDAK_VALID",
      "Nama hanya boleh berisi huruf. Jangan memakai angka, titik, koma, singkatan, atau gelar."
    );
  }

  const kata = dasar.split(" ");
  if (kata.length < minKata) {
    return gagal("MINIMAL_DUA_KATA", `Tulis nama lengkap minimal ${minKata} kata, bukan nama singkat.`);
  }
  if (dasar.length < 6) return gagal("TERLALU_PENDEK", "Nama terlalu pendek. Tulis nama lengkap sesuai identitas.");
  if (kata.length > 8) return gagal("TERLALU_BANYAK_KATA", "Nama terlalu panjang (maksimal 8 kata).");

  for (const k of kata) {
    const huruf = k.replace(/['’-]/g, "");
    const kecil = huruf.toLowerCase();

    if (huruf.length < 2) {
      return gagal("KATA_TERLALU_PENDEK", "Setiap kata pada nama harus ditulis lengkap, tidak boleh satu huruf.");
    }
    if (SINGKATAN_GELAR.has(kecil)) {
      return gagal("SINGKATAN_ATAU_GELAR", "Jangan memakai singkatan atau gelar. Tulis nama lengkap sesuai identitas.");
    }
    if (PLACEHOLDER.has(kecil)) {
      return gagal("NAMA_TIDAK_WAJAR", "Nama tidak valid. Tulis nama lengkap sesuai identitas.");
    }
    if (!ADA_VOKAL.test(huruf)) {
      return gagal("KATA_TIDAK_WAJAR", "Ada kata yang tampak seperti singkatan. Tulis nama lengkap tanpa disingkat.");
    }
    if (/(.)\1\1/u.test(kecil)) {
      return gagal("KATA_TIDAK_WAJAR", "Nama mengandung huruf berulang yang tidak wajar.");
    }
  }

  const semuaBesar = dasar === dasar.toUpperCase();
  const semuaKecil = dasar === dasar.toLowerCase();
  return { valid: true, nama: semuaBesar || semuaKecil ? kapitalisasi(dasar) : dasar };
}
