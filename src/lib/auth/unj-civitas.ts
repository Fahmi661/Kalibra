/**
 * unj-civitas.ts
 * Utilitas pemetaan struktural civitas akademika Universitas Negeri Jakarta (UNJ).
 * Memetakan kode prodi, fakultas, dan prefix peran ke deskripsi struktural resmi.
 *
 * Anti-slop: Tidak ada generator nama acak, tabel nama hardcode, atau nama tiruan.
 * Nama pengguna hanya berasal dari database resmi hasil pendaftaran pengguna.
 */

export interface CivitasDetail {
  nama?: string;
  prodi?: string;
  fakultas?: string;
  angkatan?: string;
  status: string;
  hint: string;
}

export const KNOWN_CIVITAS: Record<string, {
  nama: string;
  prodi: string;
  fakultas: string;
  angkatan?: string;
  status: string;
}> = {};

// Pemetaan 5-digit Kode Program Studi UNJ
export const UNJ_PRODI_MAP: Record<string, { prodi: string; fakultas: string }> = {
  // Fakultas Teknik (15)
  '15196': { prodi: 'Sistem Dan Teknologi Informasi', fakultas: 'FT UNJ' },
  '15126': { prodi: 'Pendidikan Teknik Informatika & Komputer', fakultas: 'FT UNJ' },
  '15016': { prodi: 'Pendidikan Teknik Elektro', fakultas: 'FT UNJ' },
  '15026': { prodi: 'Pendidikan Teknik Mesin', fakultas: 'FT UNJ' },
  '15036': { prodi: 'Pendidikan Teknik Bangunan', fakultas: 'FT UNJ' },
  '15136': { prodi: 'Teknik Mesin', fakultas: 'FT UNJ' },
  '15146': { prodi: 'Teknik Elektro', fakultas: 'FT UNJ' },
  '15156': { prodi: 'Teknik Sipil', fakultas: 'FT UNJ' },
  '15046': { prodi: 'Pendidikan Kesejahteraan Keluarga', fakultas: 'FT UNJ' },
  '15056': { prodi: 'Pendidikan Tata Boga', fakultas: 'FT UNJ' },
  '15066': { prodi: 'Pendidikan Tata Busana', fakultas: 'FT UNJ' },
  '15076': { prodi: 'Pendidikan Tata Rias', fakultas: 'FT UNJ' },

  // Fakultas MIPA (13)
  '13136': { prodi: 'Ilmu Komputer', fakultas: 'FMIPA UNJ' },
  '13146': { prodi: 'Statistika', fakultas: 'FMIPA UNJ' },
  '13016': { prodi: 'Pendidikan Matematika', fakultas: 'FMIPA UNJ' },
  '13026': { prodi: 'Matematika', fakultas: 'FMIPA UNJ' },
  '13036': { prodi: 'Pendidikan Fisika', fakultas: 'FMIPA UNJ' },
  '13046': { prodi: 'Fisika', fakultas: 'FMIPA UNJ' },
  '13056': { prodi: 'Pendidikan Kimia', fakultas: 'FMIPA UNJ' },
  '13066': { prodi: 'Kimia', fakultas: 'FMIPA UNJ' },
  '13076': { prodi: 'Pendidikan Biologi', fakultas: 'FMIPA UNJ' },
  '13086': { prodi: 'Biologi', fakultas: 'FMIPA UNJ' },

  // Fakultas Ilmu Pendidikan (11)
  '11016': { prodi: 'Bimbingan dan Konseling', fakultas: 'FIP UNJ' },
  '11026': { prodi: 'Kurikulum & Teknologi Pendidikan', fakultas: 'FIP UNJ' },
  '11036': { prodi: 'Pendidikan Khusus', fakultas: 'FIP UNJ' },
  '11046': { prodi: 'Manajemen Pendidikan', fakultas: 'FIP UNJ' },
  '11056': { prodi: 'PGPAUD', fakultas: 'FIP UNJ' },
  '11066': { prodi: 'PGSD', fakultas: 'FIP UNJ' },
  '11076': { prodi: 'Pendidikan Masyarakat', fakultas: 'FIP UNJ' },

  // Fakultas Bahasa dan Seni (12)
  '12016': { prodi: 'Pendidikan Bahasa Indonesia', fakultas: 'FBS UNJ' },
  '12026': { prodi: 'Sastra Indonesia', fakultas: 'FBS UNJ' },
  '12036': { prodi: 'Pendidikan Bahasa Inggris', fakultas: 'FBS UNJ' },
  '12046': { prodi: 'Sastra Inggris', fakultas: 'FBS UNJ' },
  '12056': { prodi: 'Pendidikan Bahasa Prancis', fakultas: 'FBS UNJ' },
  '12066': { prodi: 'Pendidikan Bahasa Jerman', fakultas: 'FBS UNJ' },
  '12076': { prodi: 'Pendidikan Bahasa Arab', fakultas: 'FBS UNJ' },
  '12086': { prodi: 'Pendidikan Bahasa Jepang', fakultas: 'FBS UNJ' },
  '12096': { prodi: 'Pendidikan Seni Rupa', fakultas: 'FBS UNJ' },
  '12106': { prodi: 'Pendidikan Seni Tari', fakultas: 'FBS UNJ' },
  '12116': { prodi: 'Pendidikan Seni Musik', fakultas: 'FBS UNJ' },

  // Fakultas Ilmu Sosial dan Hukum (14)
  '14016': { prodi: 'PPKN', fakultas: 'FISH UNJ' },
  '14026': { prodi: 'Pendidikan Geografi', fakultas: 'FISH UNJ' },
  '14036': { prodi: 'Pendidikan Sejarah', fakultas: 'FISH UNJ' },
  '14046': { prodi: 'Pendidikan Agama Islam', fakultas: 'FISH UNJ' },
  '14056': { prodi: 'Pendidikan Sosiologi', fakultas: 'FISH UNJ' },
  '14066': { prodi: 'Pendidikan IPS', fakultas: 'FISH UNJ' },
  '14076': { prodi: 'Sosiologi', fakultas: 'FISH UNJ' },
  '14086': { prodi: 'Geografi', fakultas: 'FISH UNJ' },
  '14096': { prodi: 'Ilmu Komunikasi', fakultas: 'FISH UNJ' },

  // Fakultas Ilmu Keolahragaan (16)
  '16016': { prodi: 'Pendidikan Jasmani', fakultas: 'FIK UNJ' },
  '16026': { prodi: 'Pendidikan Kepelatihan Olahraga', fakultas: 'FIK UNJ' },
  '16036': { prodi: 'Ilmu Keolahragaan', fakultas: 'FIK UNJ' },

  // Fakultas Ekonomi dan Bisnis (17)
  '17016': { prodi: 'Pendidikan Ekonomi', fakultas: 'FEB UNJ' },
  '17026': { prodi: 'Pendidikan Bisnis', fakultas: 'FEB UNJ' },
  '17036': { prodi: 'Pendidikan Administrasi Perkantoran', fakultas: 'FEB UNJ' },
  '17046': { prodi: 'Manajemen', fakultas: 'FEB UNJ' },
  '17056': { prodi: 'Akuntansi', fakultas: 'FEB UNJ' },
  '17066': { prodi: 'Bisnis Digital', fakultas: 'FEB UNJ' },

  // Fakultas Pendidikan Psikologi (18)
  '18016': { prodi: 'Psikologi', fakultas: 'FPPsi UNJ' }
};

// Pemetaan 2-digit Kode Fakultas UNJ
export const UNJ_FAKULTAS_MAP: Record<string, string> = {
  '11': 'Fakultas Ilmu Pendidikan (FIP UNJ)',
  '12': 'Fakultas Bahasa dan Seni (FBS UNJ)',
  '13': 'Fakultas MIPA (FMIPA UNJ)',
  '14': 'Fakultas Ilmu Sosial dan Hukum (FISH UNJ)',
  '15': 'Fakultas Teknik (FT UNJ)',
  '16': 'Fakultas Ilmu Keolahragaan (FIK UNJ)',
  '17': 'Fakultas Ekonomi dan Bisnis (FEB UNJ)',
  '18': 'Fakultas Pendidikan Psikologi (FPPsi UNJ)',
  '71': 'Sekolah Pascasarjana UNJ',
  '72': 'Sekolah Pascasarjana UNJ',
  '73': 'Sekolah Pascasarjana UNJ',
  '74': 'Sekolah Pascasarjana UNJ',
  '75': 'Sekolah Pascasarjana UNJ',
  '99': 'Sekolah Pascasarjana UNJ'
};

/**
 * Mengembalikan deskripsi peran atau fakultas struktural UNJ berdasarkan format input.
 * HANYA menampilkan deskripsi struktural (tanpa mengarang nama orang).
 */
export function getUnjCivitasHint(rawCode: string): string {
  const code = rawCode.trim();
  if (!code) return '';

  // 1. Format Email
  if (code.includes('@')) {
    const lower = code.toLowerCase();
    if (lower.includes('admin')) return 'Super Administrator UNJ';
    if (lower.includes('teknisi') || lower.includes('bpu')) return 'Teknisi Sarpras BPU UNJ';
    if (lower.includes('pimpinan')) return 'Pimpinan / Rektorat UNJ';
    if (lower.endsWith('@mhs.unj.ac.id')) return 'Mahasiswa Universitas Negeri Jakarta';
    if (lower.endsWith('@unj.ac.id')) return 'Dosen / Sivitas Akademika UNJ';
    return 'Sivitas Pelapor UNJ';
  }

  // 2. Prefix 3 digit khusus peran
  if (code === '021') return 'Pelapor (Sivitas Kampus UNJ)';
  if (code === '022') return 'Teknisi Sarpras BPU UNJ';
  if (code === '023') return 'Pimpinan / Rektorat UNJ';
  if (code === '020') return 'Super Administrator UNJ';

  // 3. NIM Mahasiswa UNJ (10 digit, diawali kode fakultas 11-18 atau 71-75/99)
  if (/^\d{10}$/.test(code)) {
    const prefix2 = code.slice(0, 2);
    const prefix5 = code.slice(0, 5);
    const angkatanDigits = code.slice(5, 7);
    const tahunAngkatan = `20${angkatanDigits}`;

    // Cek NIDN Dosen jika diawali angka 0
    if (code.startsWith('0')) {
      return 'Dosen / Tenaga Pengajar UNJ';
    }

    if (UNJ_FAKULTAS_MAP[prefix2]) {
      const prodiInfo = UNJ_PRODI_MAP[prefix5];
      if (prodiInfo) {
        return `Mahasiswa ${prodiInfo.prodi} (${prodiInfo.fakultas}) · Angkatan ${tahunAngkatan}`;
      }
      return `Mahasiswa ${UNJ_FAKULTAS_MAP[prefix2]} · Angkatan ${tahunAngkatan}`;
    }
  }

  // 4. NUPTK Tenaga Pendidik UNJ (16 digit)
  if (/^\d{16}$/.test(code)) {
    return 'Tenaga Pendidik / Staf UNJ';
  }

  // 5. NIP Pegawai / Dosen / Pimpinan UNJ (18 digit, diawali 19...)
  if (/^19\d{16}$/.test(code)) {
    return 'Dosen / Pegawai / Pimpinan UNJ';
  }

  // 6. Awalan digit sedang diketik
  if (/^\d{5,9}$/.test(code)) {
    const prefix2 = code.slice(0, 2);
    const prefix5 = code.slice(0, 5);
    if (UNJ_PRODI_MAP[prefix5]) {
      return `Sivitas ${UNJ_PRODI_MAP[prefix5].prodi} (${UNJ_PRODI_MAP[prefix5].fakultas})`;
    }
    if (UNJ_FAKULTAS_MAP[prefix2]) {
      return `Sivitas ${UNJ_FAKULTAS_MAP[prefix2]}`;
    }
  }

  return '';
}

export function getCivitasDetail(rawCode: string) {
  const code = rawCode.trim();
  if (!code || !/^\d+$/.test(code)) return null;

  if (/^\d{10}$/.test(code)) {
    const prefix5 = code.slice(0, 5);
    const prodiInfo = UNJ_PRODI_MAP[prefix5];
    if (prodiInfo) {
      return {
        isUnj: true,
        prodi: prodiInfo.prodi,
        fakultas: prodiInfo.fakultas,
        kampus: 'Universitas Negeri Jakarta',
        type: 'NIM',
        status: 'Mahasiswa'
      };
    }
  }

  return null;
}
