import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Aturan validasi nama (sesuai src/lib/validasi-nama.ts)
const SINGKATAN_GELAR = new Set([
  'm', 'muh', 'moh', 'mhd', 'md', 'mohd', 'muhd', 'moch', 'mch', 'abd',
  'dr', 'ir', 'drs', 'dra', 'prof'
]);

const PLACEHOLDER = new Set([
  'test', 'tes', 'admin', 'anonim', 'anonymous', 'nama', 'user', 'asdf',
  'qwerty', 'unknown', 'lengkap', 'abc', 'xxx', 'aaa'
]);

const POLA_NAMA = /^\p{L}[\p{L}'’-]*(?: \p{L}[\p{L}'’-]*)*$/u;
const ADA_VOKAL = /[aeiouyáàâäéèêëíìîïóòôöúùûü]/i;

function validasiNamaLengkap(input, opsi = {}) {
  const minKata = opsi.minKata ?? 2;
  const dasar = (input ?? '').replace(/\s+/g, ' ').trim();

  if (dasar === '') return { valid: false, kode: 'KOSONG', alasan: 'Nama lengkap wajib diisi.' };
  if (dasar.length > 100) return { valid: false, kode: 'TERLALU_PANJANG', alasan: 'Nama terlalu panjang.' };

  if (!POLA_NAMA.test(dasar)) {
    return { valid: false, kode: 'KARAKTER_TIDAK_VALID', alasan: 'Nama hanya boleh berisi huruf.' };
  }

  const kata = dasar.split(' ');
  if (kata.length < minKata) {
    return { valid: false, kode: 'MINIMAL_DUA_KATA', alasan: 'Minimal 2 kata.' };
  }
  if (dasar.length < 6) return { valid: false, kode: 'TERLALU_PENDEK', alasan: 'Nama terlalu pendek.' };
  if (kata.length > 8) {
    return { valid: false, kode: 'TERLALU_BANYAK_KATA', alasan: 'Maksimal 8 kata.' };
  }

  for (const k of kata) {
    const huruf = k.replace(/['’-]/g, '');
    const kecil = huruf.toLowerCase();

    if (huruf.length < 2) {
      return { valid: false, kode: 'KATA_TERLALU_PENDEK', alasan: 'Setiap kata min 2 huruf.' };
    }
    if (SINGKATAN_GELAR.has(kecil)) {
      return { valid: false, kode: 'SINGKATAN_ATAU_GELAR', alasan: 'Jangan memakai singkatan/gelar.' };
    }
    if (PLACEHOLDER.has(kecil)) {
      return { valid: false, kode: 'NAMA_TIDAK_WAJAR', alasan: 'Nama tidak wajar.' };
    }
    if (!ADA_VOKAL.test(huruf)) {
      return { valid: false, kode: 'KATA_TIDAK_WAJAR', alasan: 'Ada kata tanpa vokal.' };
    }
    if (/(.)\1\1/u.test(kecil)) {
      return { valid: false, kode: 'KATA_TIDAK_WAJAR', alasan: 'Huruf berulang berlebihan.' };
    }
  }

  return { valid: true };
}

// Aturan validasi identitas (sesuai src/lib/validasi-identitas.ts)
function validasiIdentitas(jenis, input, opsi = {}) {
  const nomor = (input ?? '').trim();
  if (nomor === '') return { valid: false, kode: 'KOSONG' };
  if (!/^[0-9]+$/.test(nomor)) return { valid: false, kode: 'BUKAN_ANGKA' };
  if (/^([0-9])\1+$/.test(nomor)) return { valid: false, kode: 'ANGKA_SAMA_SEMUA' };

  const j = (jenis || (nomor.length === 16 ? 'NUPTK' : 'NIM')).toUpperCase();

  if (j === 'NUPTK') {
    if (nomor.length !== 16) return { valid: false, kode: 'PANJANG_TIDAK_SESUAI' };
    return { valid: true };
  }

  if (j === 'NIDN') {
    if (nomor.length !== 10) return { valid: false, kode: 'PANJANG_TIDAK_SESUAI' };
    return { valid: true };
  }

  // Mahasiswa (NIM)
  if (nomor.length !== 10) return { valid: false, kode: 'PANJANG_TIDAK_SESUAI' };
  const tahunSekarang = opsi.tahunSekarang ?? new Date().getFullYear();
  const angkatanMin = opsi.angkatanMin ?? 2010;
  const kodeProdi = nomor.slice(0, 5);
  const angkatan = 2000 + Number(nomor.slice(5, 7));
  const urut = nomor.slice(7);

  if (angkatan < angkatanMin || angkatan > tahunSekarang) {
    return { valid: false, kode: 'NIM_ANGKATAN_TIDAK_VALID' };
  }
  if (urut === '000') {
    return { valid: false, kode: 'NIM_URUT_TIDAK_VALID' };
  }
  if (opsi.kodeProdiValid && opsi.kodeProdiValid.length > 0 && !opsi.kodeProdiValid.includes(kodeProdi)) {
    return { valid: false, kode: 'NIM_PRODI_TIDAK_DIKENAL' };
  }

  return { valid: true };
}

async function runAudit() {
  console.log('======================================================');
  console.log('   AUDIT DATA USER (READ-ONLY: NAMA & NOMOR IDENTITAS)');
  console.log('======================================================\n');

  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        nama: true,
        nomor_identitas: true,
        jenis_identitas: true,
        role: true
      }
    });

    console.log(`Total pengguna di database: ${users.length}`);

    const namaFailures = {};
    const nomorFailures = {};
    let namaValidCount = 0;
    let nomorValidCount = 0;

    const minKata = Number(process.env.NAMA_MIN_KATA) || 2;
    const angkatanMin = Number(process.env.UNJ_ANGKATAN_MIN) || 2010;

    for (const u of users) {
      // 1. Audit Nama
      const cekNama = validasiNamaLengkap(u.nama, { minKata });
      if (cekNama.valid) {
        namaValidCount++;
      } else {
        namaFailures[cekNama.kode] = (namaFailures[cekNama.kode] || 0) + 1;
      }

      // 2. Audit Nomor Identitas (khusus pelapor / civitas yang memiliki nomor)
      if (u.nomor_identitas) {
        const cekNomor = validasiIdentitas(u.jenis_identitas, u.nomor_identitas, { angkatanMin });
        if (cekNomor.valid) {
          nomorValidCount++;
        } else {
          nomorFailures[cekNomor.kode] = (nomorFailures[cekNomor.kode] || 0) + 1;
        }
      }
    }

    console.log('\n--- HASIL AUDIT NAMA LENGKAP ---');
    console.log(`Lolos validasi: ${namaValidCount}`);
    console.log(`Tidak lolos validasi: ${users.length - namaValidCount}`);
    console.log('Rincian kode kesalahan nama:');
    if (Object.keys(namaFailures).length === 0) {
      console.log('  (Tidak ada)');
    } else {
      for (const [kode, count] of Object.entries(namaFailures)) {
        console.log(`  - ${kode}: ${count}`);
      }
    }

    console.log('\n--- HASIL AUDIT NOMOR IDENTITAS ---');
    console.log(`Lolos validasi: ${nomorValidCount}`);
    console.log('Rincian kode kesalahan nomor:');
    if (Object.keys(nomorFailures).length === 0) {
      console.log('  (Tidak ada)');
    } else {
      for (const [kode, count] of Object.entries(nomorFailures)) {
        console.log(`  - ${kode}: ${count}`);
      }
    }

    console.log('\nCatatan Keamanan: Tidak ada PII (nama atau nomor pengguna) yang dicetak ke log.');
    console.log('======================================================\n');
  } catch (err) {
    console.error('Audit gagal dieksekusi:', err.message);
  } finally {
    await prisma.$disconnect();
  }
}

runAudit();
