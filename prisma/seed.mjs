import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();
const BCRYPT_COST = 12;

async function hash(pwd) {
  return bcrypt.hash(pwd, BCRYPT_COST);
}

async function main() {
  console.log('Seeding Supabase PostgreSQL database...');
  const now = Date.now();

  const adminEmail = (process.env.SEED_ADMIN_EMAIL || 'admin@unj.ac.id').toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'AdminUNJ2026!';

  // 1. Super Admin
  const adminHash = await hash(adminPassword);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      password_hash: adminHash,
      must_change_password: false,
      role: 'super_admin',
      status: 'aktif',
      updated_at: BigInt(now)
    },
    create: {
      nama: 'Super Administrator BPU UNJ',
      email: adminEmail,
      nomor_identitas: '197001011995011001',
      jenis_identitas: 'nip',
      password_hash: adminHash,
      role: 'super_admin',
      status: 'aktif',
      nama_pt: 'Universitas Negeri Jakarta',
      nama_prodi: 'Pusat Komputer & TI',
      nomor_hp: '081299990001',
      must_change_password: false,
      failed_login_count: 0,
      created_at: BigInt(now),
      updated_at: BigInt(now)
    }
  });

  // 1b. Super Admin alias (admin@unj.ac.id / AdminUNJ2026!)
  const aliasAdminHash = await hash('AdminUNJ2026!');
  await prisma.user.upsert({
    where: { email: 'admin@unj.ac.id' },
    update: {
      password_hash: aliasAdminHash,
      must_change_password: false,
      role: 'super_admin',
      status: 'aktif',
      updated_at: BigInt(now)
    },
    create: {
      nama: 'Super Administrator UNJ',
      email: 'admin@unj.ac.id',
      nomor_identitas: '197001011995011002',
      jenis_identitas: 'nip',
      password_hash: aliasAdminHash,
      role: 'super_admin',
      status: 'aktif',
      nama_pt: 'Universitas Negeri Jakarta',
      nama_prodi: 'Pusat Komputer & TI',
      nomor_hp: '081299990002',
      must_change_password: false,
      failed_login_count: 0,
      created_at: BigInt(now),
      updated_at: BigInt(now)
    }
  });
  console.log(`✓ Super Admin seeded: ${adminEmail} & admin@unj.ac.id`);

  // 2. Pelapor (Mahasiswa)
  const pelaporEmail = 'pelapor@unj.ac.id';
  const pelaporHash = await hash('Pelapor123!');
  await prisma.user.upsert({
    where: { email: pelaporEmail },
    update: { password_hash: pelaporHash, status: 'aktif' },
    create: {
      nama: 'Ahmad Fauzi',
      email: pelaporEmail,
      nomor_identitas: '1313620001',
      jenis_identitas: 'nim',
      password_hash: pelaporHash,
      role: 'pelapor',
      status: 'aktif',
      nama_pt: 'Universitas Negeri Jakarta',
      nama_prodi: 'S1 Ilmu Komputer',
      nomor_hp: '081234567890',
      must_change_password: false,
      failed_login_count: 0,
      created_at: BigInt(now),
      updated_at: BigInt(now)
    }
  });
  console.log(`✓ Pelapor seeded: ${pelaporEmail}`);

  // 3. Teknisi
  const teknisiEmail = 'teknisi@unj.ac.id';
  const teknisiHash = await hash('Teknisi123!');
  await prisma.user.upsert({
    where: { email: teknisiEmail },
    update: { password_hash: teknisiHash, status: 'aktif' },
    create: {
      nama: 'Budi Santoso, S.T.',
      email: teknisiEmail,
      nomor_identitas: '198001012010121001',
      jenis_identitas: 'nip',
      password_hash: teknisiHash,
      role: 'teknisi',
      status: 'aktif',
      nama_pt: 'Universitas Negeri Jakarta',
      nama_prodi: 'Unit Pelaksana Teknis Sarpras',
      nomor_hp: '081298765432',
      must_change_password: false,
      failed_login_count: 0,
      created_at: BigInt(now),
      updated_at: BigInt(now)
    }
  });
  console.log(`✓ Teknisi seeded: ${teknisiEmail}`);

  // 4. Pimpinan
  const pimpinanEmail = 'pimpinan@unj.ac.id';
  const pimpinanHash = await hash('Pimpinan123!');
  await prisma.user.upsert({
    where: { email: pimpinanEmail },
    update: { password_hash: pimpinanHash, status: 'aktif' },
    create: {
      nama: 'Prof. Dr. Ir. Hendra Gunawan, M.T.',
      email: pimpinanEmail,
      nomor_identitas: '197505052005011002',
      jenis_identitas: 'nip',
      password_hash: pimpinanHash,
      role: 'pimpinan',
      status: 'aktif',
      nama_pt: 'Universitas Negeri Jakarta',
      nama_prodi: 'Dekanat Fakultas Teknik',
      nomor_hp: '081122334455',
      must_change_password: false,
      failed_login_count: 0,
      created_at: BigInt(now),
      updated_at: BigInt(now)
    }
  });
  console.log(`✓ Pimpinan seeded: ${pimpinanEmail}`);

  // 5. Akun Nonaktif (untuk pengujian penolakan akun dinonaktifkan)
  const nonaktifEmail = 'nonaktif@unj.ac.id';
  const nonaktifHash = await hash('Nonaktif123!');
  await prisma.user.upsert({
    where: { email: nonaktifEmail },
    update: { password_hash: nonaktifHash, status: 'nonaktif' },
    create: {
      nama: 'User Dinonaktifkan',
      email: nonaktifEmail,
      nomor_identitas: '1313620999',
      jenis_identitas: 'nim',
      password_hash: nonaktifHash,
      role: 'pelapor',
      status: 'nonaktif',
      nama_pt: 'Universitas Negeri Jakarta',
      nama_prodi: 'S1 Sistem Informasi',
      nomor_hp: '081399998888',
      must_change_password: false,
      failed_login_count: 0,
      created_at: BigInt(now),
      updated_at: BigInt(now)
    }
  });
  console.log(`✓ Akun Nonaktif seeded: ${nonaktifEmail}`);

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

