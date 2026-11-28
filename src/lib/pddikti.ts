export interface PDDiktiMahasiswa {
  nim: string;
  nama: string;
  nama_prodi: string;
  fakultas: string;
  nama_pt: string;
  singkatan_pt: string;
  jenjang?: string;
  angkatan: string;
  status_saat_ini: string;
  email_saran: string;
  is_active: boolean;
}

const FACULTY_KEYWORDS = [
  {
    faculty: 'Fakultas Teknik (FT)',
    keywords: [
      'teknik',
      'informatika',
      'mesin',
      'sipil',
      'bangunan',
      'elektro',
      'elektronika',
      'tata boga',
      'tata busana',
      'tata rias',
      'rekayasa',
      'sistem dan teknologi informasi',
      'otomasi',
      'manufaktur',
      'kuliner'
    ]
  },
  {
    faculty: 'Fakultas Matematika dan Ilmu Pengetahuan Alam (FMIPA)',
    keywords: ['matematika', 'fisika', 'kimia', 'biologi', 'ilmu komputer', 'statistika', 'sains']
  },
  {
    faculty: 'Fakultas Bahasa dan Seni (FBS)',
    keywords: ['bahasa', 'sastra', 'seni', 'tari', 'musik', 'sendratasik', 'linguistik']
  },
  {
    faculty: 'Fakultas Ilmu Pendidikan (FIP)',
    keywords: [
      'ilmu pendidikan',
      'bimbingan',
      'konseling',
      'teknologi pendidikan',
      'paud',
      'sekolah dasar',
      'pgsd',
      'masyarakat',
      'perpustakaan',
      'pendidikan khusus'
    ]
  },
  {
    faculty: 'Fakultas Ekonomi dan Bisnis (FEB)',
    keywords: ['ekonomi', 'manajemen', 'akuntansi', 'bisnis', 'pemasaran', 'keuangan']
  },
  {
    faculty: 'Fakultas Ilmu Sosial dan Hukum (FISH)',
    keywords: [
      'sosial',
      'hukum',
      'sejarah',
      'geografi',
      'sosiologi',
      'agama',
      'pancasila',
      'pkn',
      'komunikasi',
      'humas',
      'pariwisata',
      'wisata'
    ]
  },
  {
    faculty: 'Fakultas Ilmu Keolahragaan (FIKK)',
    keywords: ['olahraga', 'keolahragaan', 'jasmani', 'rekreasi', 'kepelatihan']
  },
  {
    faculty: 'Fakultas Psikologi (FPsi)',
    keywords: ['psikologi']
  }
];

export function toTitleCase(str: string): string {
  if (!str) return '';
  return str
    .toLowerCase()
    .split(' ')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function resolveFaculty(majorName: string): string {
  if (!majorName) return 'Fakultas Umum';
  const low = majorName.toLowerCase();
  for (const item of FACULTY_KEYWORDS) {
    if (item.keywords.some((k) => low.includes(k))) return item.faculty;
  }
  return 'Fakultas Umum';
}

export function getAngkatan(nim: string): string {
  const clean = String(nim || '').replace(/\D/g, '');
  if (clean.length >= 8) {
    const sub = clean.slice(5, 7);
    const yr = parseInt(sub, 10);
    if (!isNaN(yr) && yr >= 10 && yr <= 35) return '20' + sub;
    const sub2 = clean.slice(6, 8);
    const yr2 = parseInt(sub2, 10);
    if (!isNaN(yr2) && yr2 >= 10 && yr2 <= 35) return '20' + sub2;
  }
  return String(new Date().getFullYear());
}

export function getPDDiktiEndpoints(nimDigits: string): string[] {
  const enc = encodeURIComponent(nimDigits);
  return [
    `https://leads-ranks-rebecca-greg.trycloudflare.com/api/search?q=${enc}&category=mahasiswa`,
    `https://leads-ranks-rebecca-greg.trycloudflare.com/api/pddikti?keyword=${enc}`,
    `https://unjconnect.site/api/search?q=${enc}&category=mahasiswa`,
    `http://localhost:3001/api/verify/${enc}`
  ];
}

/**
 * Mencari data mahasiswa di PDDikti Kemdiktisaintek berdasarkan NIM persis (exact match).
 */
export async function lookupPDDiktiMahasiswa(nim: string): Promise<PDDiktiMahasiswa | null> {
  const cleanNim = String(nim || '').replace(/\D/g, '').trim();
  if (!cleanNim || cleanNim.length < 8) return null;

  const endpoints = getPDDiktiEndpoints(cleanNim);

  for (const url of endpoints) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4500);

      const res = await fetch(url, {
        signal: controller.signal,
        headers: { Accept: 'application/json' }
      });
      clearTimeout(timeout);

      if (!res.ok) continue;

      const json = await res.json().catch(() => ({}));

      // 1. Format /api/verify
      if (json.data && json.data.nim && json.data.nama) {
        return json.data as PDDiktiMahasiswa;
      }

      // 2. Format /api/search atau /api/pddikti raw
      const list =
        json.data?.mahasiswa ||
        (Array.isArray(json.data) ? json.data : Array.isArray(json) ? json : []);

      if (Array.isArray(list) && list.length > 0) {
        const match = list.find((m: any) => m.nim && String(m.nim).replace(/\D/g, '') === cleanNim);
        if (match) {
          const namaTitle = toTitleCase(match.nama);
          const firstName = namaTitle.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '') || 'mhs';
          const majorTitle = toTitleCase(match.nama_prodi);

          return {
            nim: cleanNim,
            nama: namaTitle,
            nama_prodi: majorTitle,
            fakultas: resolveFaculty(majorTitle),
            nama_pt: toTitleCase(match.nama_pt || 'Universitas Negeri Jakarta'),
            singkatan_pt: (match.sinkatan_pt || 'UNJ').toUpperCase(),
            jenjang: match.jenjang || 'Sarjana (S1)',
            angkatan: getAngkatan(cleanNim),
            status_saat_ini: match.status_saat_ini || 'Aktif',
            email_saran: `${firstName}_${cleanNim}@mhs.unj.ac.id`,
            is_active: !String(match.status_saat_ini || '').toUpperCase().includes('LULUS')
          };
        }
      }
    } catch {
      // Coba endpoint cadangan
    }
  }

  return null;
}

