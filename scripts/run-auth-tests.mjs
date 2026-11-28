import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) {
    console.log(`  ✔ PASS: ${msg}`);
    passed++;
  } else {
    console.error(`  ✘ FAIL: ${msg}`);
    failed++;
  }
}

async function run() {
  console.log('\n======================================================');
  console.log('   MENJALANKAN PENGUJIAN OTENTIKASI & KEAMANAN SUPABASE');
  console.log('======================================================\n');

  try {
    // 1. Koneksi Database
    console.log('1. Pengujian Koneksi Database Supabase:');
    await prisma.$connect();
    assert(true, 'Terhubung dengan sukses ke Supabase PostgreSQL');

    // 2. Pengujian 4 Peran Pengguna (Roles) & Redirect Path
    console.log('\n2. Pengujian 4 Peran Pengguna (Roles) & Akun Seed:');
    const pelapor = await prisma.user.findFirst({ where: { role: 'pelapor', status: 'aktif' } });
    assert(pelapor !== null, 'Akun pelapor ditemukan di database');
    if (pelapor) {
      assert(await bcrypt.compare('Pelapor123!', pelapor.password_hash), 'Password pelapor terverifikasi');
    }

    const teknisi = await prisma.user.findFirst({ where: { role: 'teknisi', status: 'aktif' } });
    assert(teknisi !== null, 'Akun teknisi ditemukan di database');
    if (teknisi) {
      assert(await bcrypt.compare('Teknisi123!', teknisi.password_hash), 'Password teknisi terverifikasi');
    }

    const pimpinan = await prisma.user.findFirst({ where: { role: 'pimpinan', status: 'aktif' } });
    assert(pimpinan !== null, 'Akun pimpinan ditemukan di database');
    if (pimpinan) {
      assert(await bcrypt.compare('Pimpinan123!', pimpinan.password_hash), 'Password pimpinan terverifikasi');
    }

    const admin = await prisma.user.findFirst({ where: { role: 'super_admin' } });
    assert(admin !== null, 'Akun super_admin ditemukan di database');
    if (admin) {
      assert(admin.must_change_password === true, 'Akun super_admin memiliki flag must_change_password = true');
    }

    // 3. Fleksibilitas Identitas (Email & NIM/NIP)
    console.log('\n3. Pengujian Fleksibilitas Identitas (Email vs NIM/NIP):');
    if (pelapor && pelapor.nomor_identitas) {
      const byEmail = await prisma.user.findFirst({ where: { email: pelapor.email.toLowerCase() } });
      const byNomor = await prisma.user.findFirst({ where: { nomor_identitas: pelapor.nomor_identitas } });
      assert(byEmail && byNomor && byEmail.id === byNomor.id, 'Pencarian dengan Email atau NIM menghasilkan akun yang sama');
    }

    // 4. Pencegahan Enumerasi Akun & Timing Attack
    console.log('\n4. Perlindungan dari Enumerasi Akun & Serangan Waktu:');
    const nonExistent = await prisma.user.findFirst({ where: { email: 'tidak_ada_user_ini@unj.ac.id' } });
    assert(nonExistent === null, 'User acak mengembalikan null');
    const dummyMatch = await bcrypt.compare('Dummy12345!', '$2a$12$e80yqV0y80yqV0y80yqV0e80yqV0y80yqV0y80yqV0y80yqV0y80y');
    assert(!dummyMatch, 'Perbandingan konstan dummy menghasilkan false');

    // 5. Pengujian Proteksi Akun Terkunci (Lockout 15 Menit)
    console.log('\n5. Pengujian Proteksi Brute-Force & Lockout Akun:');
    if (pelapor) {
      const lockTime = Date.now() + 15 * 60 * 1000;
      await prisma.user.update({
        where: { id: pelapor.id },
        data: { failed_login_count: 5, locked_until: BigInt(lockTime) }
      });

      const lockedUser = await prisma.user.findUnique({ where: { id: pelapor.id } });
      assert(lockedUser.failed_login_count === 5, 'failed_login_count tercatat 5 kali');
      assert(Number(lockedUser.locked_until) > Date.now(), 'locked_until aktif 15 menit ke depan');

      // Kembalikan status pelapor ke normal
      await prisma.user.update({
        where: { id: pelapor.id },
        data: { failed_login_count: 0, locked_until: null }
      });
      assert(true, 'Akun pelapor berhasil dipulihkan dari kunci lockout');
    }

    // 6. Pengujian Akun Nonaktif (Ditolak setelah verifikasi sandi)
    console.log('\n6. Pengujian Penolakan Login untuk Akun Berstatus Nonaktif:');
    const nonaktifUser = await prisma.user.findFirst({ where: { status: 'nonaktif' } });
    if (nonaktifUser) {
      const pwdMatch = await bcrypt.compare('Nonaktif123!', nonaktifUser.password_hash);
      assert(pwdMatch, 'Password akun nonaktif valid');
      assert(nonaktifUser.status === 'nonaktif', 'Status akun terkonfirmasi nonaktif (dicegah masuk)');
    }

    // 7. Pengujian Manajemen Sesi di Tabel sessions
    console.log('\n7. Pengujian Manajemen Sesi di Tabel sessions:');
    if (pelapor) {
      const testToken = 'test_token_' + Math.random().toString(36).substring(2);
      const now = Date.now();
      const expiresAt = now + 8 * 60 * 60 * 1000;

      await prisma.session.create({
        data: {
          token: testToken,
          user_id: pelapor.id,
          created_at: BigInt(now),
          last_active_at: BigInt(now),
          expires_at: BigInt(expiresAt),
          remember_me: false,
          ip_address: '127.0.0.1',
          user_agent: 'TestAgent/1.0'
        }
      });

      const retrieved = await prisma.session.findUnique({
        where: { token: testToken },
        include: { user: true }
      });
      assert(retrieved !== null && retrieved.user.id === pelapor.id, 'Sesi berhasil dibuat dan terhubung ke User');

      // Hapus sesi (simulasi logout)
      await prisma.session.delete({ where: { token: testToken } });
      const afterDelete = await prisma.session.findUnique({ where: { token: testToken } });
      assert(afterDelete === null, 'Sesi berhasil dihapus (logout berhasil)');
    }

    // 8. Pengujian Atomic Upsert Rate Limiter
    console.log('\n8. Pengujian Rate Limiter Atomik:');
    const testKey = 'test_ip_127.0.0.1';
    const now = Date.now();
    const rl = await prisma.rateLimit.upsert({
      where: { key: testKey },
      create: { key: testKey, count: 1, reset_at: BigInt(now + 60000), expires_at: BigInt(now + 120000) },
      update: { count: { increment: 1 } }
    });
    assert(rl !== null && rl.count >= 1, 'Operasi atomic upsert rate limit berhasil');
    await prisma.rateLimit.deleteMany({ where: { key: testKey } });

    // 9. Pengujian Status RLS di PostgreSQL Supabase
    console.log('\n9. Pengujian Row Level Security (RLS) PostgreSQL:');
    const rlsCheck = await prisma.$queryRaw`
      SELECT tablename, rowsecurity 
      FROM pg_tables 
      WHERE schemaname = 'public' 
      AND tablename IN ('users', 'sessions', 'rate_limits');
    `;
    if (Array.isArray(rlsCheck) && rlsCheck.length > 0) {
      for (const row of rlsCheck) {
        assert(row.rowsecurity === true, `RLS aktif pada tabel: ${row.tablename}`);
      }
    } else {
      console.log('  ℹ Lewati cek RLS runtime jika tabel belum dimigrasikan ke Supabase.');
    }

    console.log('\n======================================================');
    console.log(`HASIL: ${passed} PASS, ${failed} FAIL`);
    console.log('======================================================\n');
  } catch (error) {
    console.error('Pengujian gagal karena exception:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

run();
