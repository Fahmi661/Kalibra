import 'server-only';
import { prisma } from '../db';
import { generateToken } from './crypto';
import { cookies } from 'next/headers';
import { SESSION_COOKIE_NAME, CSRF_COOKIE_NAME } from './constants';
import { Role } from './role-prefix';

export { SESSION_COOKIE_NAME, CSRF_COOKIE_NAME };

const EIGHT_HOURS_MS = 8 * 60 * 60 * 1000;
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

export interface SafeUser {
  id: string;
  nama: string;
  email: string;
  role: 'pelapor' | 'teknisi' | 'pimpinan' | 'super_admin';
  nomor_identitas: string;
  jenis_identitas: string;
  nama_pt: string;
  nama_prodi: string;
  nomor_hp: string;
}

export function toSafeUser(u: {
  id: string;
  nama: string;
  email: string;
  role: string;
  nomor_identitas?: string | null;
  jenis_identitas?: string | null;
  nama_pt?: string | null;
  nama_prodi?: string | null;
  nomor_hp?: string | null;
}): SafeUser {
  return {
    id: u.id,
    nama: u.nama,
    email: u.email,
    role: u.role as any,
    nomor_identitas: u.nomor_identitas || '',
    jenis_identitas: u.jenis_identitas || '',
    nama_pt: u.nama_pt || '',
    nama_prodi: u.nama_prodi || '',
    nomor_hp: u.nomor_hp || ''
  };
}

/**
 * Buat sesi server baru dan simpan ke database PostgreSQL via Prisma
 */
export async function createServerSession(
  userId: string,
  rememberMe: boolean,
  ipAddress?: string | null,
  userAgent?: string | null
): Promise<{ token: string; expiresAt: number; maxAgeSeconds: number }> {
  const token = generateToken(32);
  const now = Date.now();
  const durationMs = rememberMe ? THIRTY_DAYS_MS : EIGHT_HOURS_MS;
  const expiresAt = now + durationMs;
  const maxAgeSeconds = rememberMe ? Math.floor(THIRTY_DAYS_MS / 1000) : 8 * 60 * 60;

  // Bersihkan sesi kedaluwarsa secara otomatis
  prisma.session
    .deleteMany({
      where: { expires_at: { lt: BigInt(now) } }
    })
    .catch(() => {});

  await prisma.session.create({
    data: {
      token,
      user_id: userId,
      created_at: BigInt(now),
      last_active_at: BigInt(now),
      expires_at: BigInt(expiresAt),
      remember_me: rememberMe,
      ip_address: ipAddress || null,
      user_agent: userAgent || null
    }
  });

  return {
    token,
    expiresAt,
    maxAgeSeconds
  };
}

/**
 * Validasi token sesi dari database PostgreSQL
 */
export async function validateSessionToken(token?: string | null) {
  if (!token || typeof token !== 'string') return null;

  try {
    const session = await prisma.session.findUnique({
      where: { token },
      include: { user: true }
    });

    if (!session || !session.user) return null;

    const now = Date.now();
    const expiresAt = Number(session.expires_at);
    const lastActiveAt = Number(session.last_active_at);

    // Cek kadaluwarsa waktu
    if (now > expiresAt) {
      await destroySession(token);
      return null;
    }

    // Cek idle 8 jam tanpa aktivitas (jika bukan remember me)
    if (!session.remember_me && now - lastActiveAt > EIGHT_HOURS_MS) {
      await destroySession(token);
      return null;
    }

    // Perbarui waktu aktivitas terakhir
    await prisma.session.update({
      where: { token },
      data: { last_active_at: BigInt(now) }
    });

    return {
      session,
      user: session.user
    };
  } catch {
    return null;
  }
}

/**
 * Hapus sesi dari database
 */
export async function destroySession(token: string): Promise<void> {
  try {
    await prisma.session.delete({
      where: { token }
    });
  } catch {}
}

/**
 * Dapatkan user yang sedang login saat ini (Server Component / Route Handler)
 */
export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const validated = await validateSessionToken(token);
  return validated ? validated.user : null;
}
