/**
 * Validasi Email Resmi Civitas Akademika Universitas Negeri Jakarta (UNJ)
 * 
 * Aturan Tegas:
 * 1. Mahasiswa (NIM):
 *    - Domain WAJIB: @mhs.unj.ac.id
 *    - Pola: Bagian username (sebelum @mhs.unj.ac.id) WAJIB memuat NIM yang didaftarkan.
 *      Contoh: ahmad_1519625001@mhs.unj.ac.id atau 1519625001@mhs.unj.ac.id
 * 2. Dosen & Staf (NIDN / NUPTK):
 *    - Domain WAJIB: @unj.ac.id atau subdomain kampus (*.unj.ac.id)
 */

export type KodeValidasiEmailUnj =
  | 'KOSONG'
  | 'FORMAT_TIDAK_VALID'
  | 'NIM_BELUM_DIISI'
  | 'BUKAN_DOMAIN_MHS'
  | 'EMAIL_NIM_MISMATCH'
  | 'BUKAN_DOMAIN_UNJ';

export interface HasilValidasiEmailUnj {
  valid: boolean;
  kode?: KodeValidasiEmailUnj;
  alasan?: string;
  emailNormal?: string;
}

export function validasiEmailCivitasUnj({
  email,
  jenis,
  nomorIdentitas,
  allowPersonalEmail = false
}: {
  email: string | null | undefined;
  jenis: 'NIM' | 'NIDN' | 'NUPTK';
  nomorIdentitas: string | null | undefined;
  allowPersonalEmail?: boolean;
}): HasilValidasiEmailUnj {
  const cleanEmail = (email ?? '').trim().toLowerCase();
  const cleanNomor = (nomorIdentitas ?? '').trim();

  if (!cleanEmail) {
    return {
      valid: false,
      kode: 'KOSONG',
      alasan: 'Alamat email wajib diisi.'
    };
  }

  // Format dasar email (username@domain.ext)
  const emailRegex = /^[a-z0-9._%+-]+@([a-z0-9.-]+\.[a-z]{2,})$/i;
  const match = cleanEmail.match(emailRegex);
  if (!match) {
    return {
      valid: false,
      kode: 'FORMAT_TIDAK_VALID',
      alasan: 'Format email tidak valid (contoh: nama@gmail.com).'
    };
  }

  // Jika diizinkan email bebas/pribadi (misal Gmail, Yahoo, iCloud, dsb.)
  if (allowPersonalEmail) {
    return {
      valid: true,
      emailNormal: cleanEmail
    };
  }

  const [localPart, domain] = cleanEmail.split('@');

  // ─── VALIDASI KHUSUS MAHASISWA (NIM) ───
  if (jenis === 'NIM') {
    if (domain !== 'mhs.unj.ac.id') {
      return {
        valid: false,
        kode: 'BUKAN_DOMAIN_MHS',
        alasan: 'Mahasiswa wajib menggunakan email resmi @mhs.unj.ac.id (contoh: nama_NIM@mhs.unj.ac.id).'
      };
    }

    if (!cleanNomor) {
      return {
        valid: false,
        kode: 'NIM_BELUM_DIISI',
        alasan: 'Silakan isi NIM terlebih dahulu agar sistem dapat mencocokkan email Anda.'
      };
    }

    // Periksa apakah NIM yang diinput terdapat dalam local-part email
    if (!localPart.includes(cleanNomor)) {
      return {
        valid: false,
        kode: 'EMAIL_NIM_MISMATCH',
        alasan: `NIM pada email tidak sesuai dengan NIM yang Anda daftarkan (${cleanNomor}). Contoh format: nama_${cleanNomor}@mhs.unj.ac.id`
      };
    }

    return {
      valid: true,
      emailNormal: cleanEmail
    };
  }

  // ─── VALIDASI DOSEN & STAF (NIDN / NUPTK) ───
  const isDomainUnj = domain === 'unj.ac.id' || domain.endsWith('.unj.ac.id');
  if (!isDomainUnj) {
    return {
      valid: false,
      kode: 'BUKAN_DOMAIN_UNJ',
      alasan: 'Dosen dan staf wajib menggunakan email resmi kampus UNJ (@unj.ac.id).'
    };
  }

  return {
    valid: true,
    emailNormal: cleanEmail
  };
}

/**
 * Membantu membuat saran format email mahasiswa sesuai aturan UNJ:
 * namaDepan_NIM@mhs.unj.ac.id
 */
export function buatSaranEmailMahasiswa(nama: string, nim: string): string {
  const cleanNim = nim.trim().replace(/[^0-9]/g, '');
  const namaDepan = nama
    .trim()
    .split(/\s+/)[0]
    ?.toLowerCase()
    .replace(/[^a-z0-9]/g, '');

  if (namaDepan && cleanNim) {
    return `${namaDepan}_${cleanNim}@mhs.unj.ac.id`;
  }
  if (cleanNim) {
    return `${cleanNim}@mhs.unj.ac.id`;
  }
  return '';
}

