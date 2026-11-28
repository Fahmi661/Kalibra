// scripts/test-civitas-hint.mjs
import { getUnjCivitasHint, KNOWN_CIVITAS } from '../src/lib/auth/unj-civitas.ts';

const testCases = [
  {
    input: '1519625004',
    expectedContains: ['Annisa Salsabila', 'Sistem Dan Teknologi Informasi', 'FT UNJ'],
    desc: 'NIM UNJ STI Angkatan 2025 terdaftar (1519625004)'
  },
  {
    input: '1519625001',
    expectedContains: ['Ahmad Fahmi Fadillah', 'Sistem Dan Teknologi Informasi'],
    desc: 'NIM Mahasiswa UNJ terdaftar (Ahmad Fahmi Fadillah)'
  },
  {
    input: '1519625003',
    expectedContains: ['Elpa Padila', 'Sistem Dan Teknologi Informasi'],
    desc: 'NIM Mahasiswa UNJ terdaftar (Elpa Padila)'
  },
  {
    input: '1313620001',
    expectedContains: ['Ahmad Fauzi', 'Ilmu Komputer', 'FMIPA UNJ'],
    desc: 'NIM Mahasiswa UNJ terdaftar (Ahmad Fauzi)'
  },
  {
    input: '0021047506',
    expectedContains: ['Dr. Suparlan', 'Dosen'],
    desc: 'NIDN Dosen UNJ terdaftar (Dr. Suparlan)'
  },
  {
    input: '2260773674130293',
    expectedContains: ['Dedi Suryadi', 'Tenaga Pendidik'],
    desc: 'NUPTK Tendik UNJ terdaftar (Dedi Suryadi)'
  },
  {
    input: '197505052005011002',
    expectedContains: ['Prof. Dr. Ir. Hendra Gunawan', 'Pimpinan UNJ'],
    desc: 'NIP Pimpinan UNJ terdaftar (Prof. Hendra)'
  },
  {
    input: '198001012010121001',
    expectedContains: ['Budi Santoso', 'Teknisi'],
    desc: 'NIP Teknisi UNJ terdaftar (Budi Santoso)'
  },
  {
    input: '1313624010',
    expectedContains: ['Mahasiswa Ilmu Komputer', 'FMIPA UNJ', '2024'],
    desc: 'NIM Ilmu Komputer UNJ Angkatan 2024'
  },
  {
    input: '1106623005',
    expectedContains: ['Mahasiswa PGSD', 'FIP UNJ', '2023'],
    desc: 'NIM PGSD FIP UNJ Angkatan 2023'
  },
  {
    input: '021',
    expectedContains: ['Pelapor', 'Sivitas Kampus UNJ'],
    desc: 'Prefix 021'
  },
  {
    input: '022',
    expectedContains: ['Teknisi Sarpras BPU UNJ'],
    desc: 'Prefix 022'
  }
];

let failed = 0;
console.log('Testing getUnjCivitasHint:');
for (const tc of testCases) {
  const result = getUnjCivitasHint(tc.input);
  const pass = tc.expectedContains.every((part) => result.includes(part));
  if (pass) {
    console.log(`  ✔ PASS [${tc.desc}]: "${result}"`);
  } else {
    console.error(`  ✖ FAIL [${tc.desc}]: expected to contain ${JSON.stringify(tc.expectedContains)}, got: "${result}"`);
    failed++;
  }
}

if (failed === 0) {
  console.log(`\nAll ${testCases.length} tests passed successfully!`);
} else {
  process.exit(1);
}

