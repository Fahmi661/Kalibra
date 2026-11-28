import 'server-only';
import { prisma } from '../db';
import { hashPassword, generateToken } from './crypto';

/**
 * Fungsi Super Admin untuk mereset password akun pengguna (tanpa aliran email).
 * Menghasilkan password sementara yang hanya ditampilkan sekali,
 * dan menandai must_change_password = true.
 */
export async function resetUserPasswordByAdmin(
  adminUserId: string,
  targetUserId: string
): Promise<{ success: boolean; temporaryPassword?: string; error?: string }> {
  const admin = await prisma.user.findUnique({
    where: { id: adminUserId },
    select: { role: true }
  });

  if (!admin || admin.role !== 'super_admin') {
    return { success: false, error: 'Hanya Super Admin yang diizinkan mereset kata sandi.' };
  }

  const target = await prisma.user.findUnique({
    where: { id: targetUserId },
    select: { id: true }
  });

  if (!target) {
    return { success: false, error: 'Pengguna tidak ditemukan.' };
  }

  const tempPassword = `UNJ${generateToken(4).toUpperCase()}!9`;
  const passwordHash = await hashPassword(tempPassword);
  const now = Date.now();

  // Hapus semua sesi aktif pengguna target agar wajib login ulang
  await prisma.session.deleteMany({
    where: { user_id: targetUserId }
  });

  await prisma.user.update({
    where: { id: targetUserId },
    data: {
      password_hash: passwordHash,
      must_change_password: true,
      failed_login_count: 0,
      locked_until: null,
      updated_at: BigInt(now)
    }
  });

  return {
    success: true,
    temporaryPassword: tempPassword
  };
}
