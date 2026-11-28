import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const prisma = new PrismaClient();

async function checkIsRegistered(nomor) {
  if (!nomor) return false;
  try {
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { nomor_identitas: nomor },
          { email: `${nomor}@mhs.unj.ac.id` },
          { email: `${nomor}@unj.ac.id` }
        ]
      },
      select: { id: true, password_hash: true }
    });
    return Boolean(existingUser && existingUser.password_hash && existingUser.password_hash.length > 5);
  } catch (err) {
    console.error('checkIsRegistered error:', err);
    return false;
  }
}

async function main() {
  console.log('\n======================================================');
  console.log('   PENGUJIAN DETEKSI STATUS REGISTRASI DI DATABASE    ');
  console.log('======================================================\n');

  // Test 1: NIM 1519625001 (Sudah buat password di DB)
  const isReg1 = await checkIsRegistered('1519625001');
  console.log('1. Cek NIM 1519625001 (Ahmad Fahmi Fadillah - sudah terdaftar):');
  console.log('   Hasil isRegistered:', isReg1);
  if (isReg1 === true) {
    console.log('   ✔ PASS: Terdeteksi terdaftar (isRegistered = true). Pada halaman login, TIDAK AKAN menampilkan dialog registrasi!');
  } else {
    console.error('   ❌ FAIL: Harusnya true!');
    process.exit(1);
  }

  // Test 2: NIM 1519625002 (Belum ada akun di DB)
  const isReg2 = await checkIsRegistered('1519625002');
  console.log('\n2. Cek NIM 1519625002 (Civitas UNJ yang belum mendaftar):');
  console.log('   Hasil isRegistered:', isReg2);
  if (isReg2 === false) {
    console.log('   ✔ PASS: Terdeteksi belum memiliki akun (isRegistered = false). Diarahkan ke registrasi sandi baru!');
  } else {
    console.error('   ❌ FAIL: Harusnya false!');
    process.exit(1);
  }

  console.log('\n======================================================');
  console.log('TOTAL HASIL: SEMUA PENGUJIAN STATUS REGISTRASI PASS!');
  console.log('======================================================\n');
}

main().catch(console.error).finally(() => prisma.$disconnect());
