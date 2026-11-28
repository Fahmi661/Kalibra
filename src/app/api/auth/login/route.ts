export const runtime = 'nodejs';

import { NextResponse, NextRequest } from 'next/server';
import { prisma } from '@/lib/db';
import { createServerSession, SESSION_COOKIE_NAME } from '@/lib/auth/server-session';
import { ROLE_COOKIE_NAME } from '@/lib/auth/constants';
import { checkIpRateLimit, getClientIp } from '@/lib/auth/rate-limiter';
import { verifyPassword, dummyVerifyPassword } from '@/lib/auth/crypto';

const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rateCheck = await checkIpRateLimit(ip);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { status: 'error', message: 'Terlalu banyak percobaan. Coba lagi dalam 15 menit.' },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const identifier = typeof body.identifier === 'string' ? body.identifier.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const rememberMe = Boolean(body.rememberMe);

    if (!identifier || !password) {
      return NextResponse.json(
        { status: 'error', message: 'Email/NIM/NIP atau password salah.' },
        { status: 400 }
      );
    }

    const cleanId = identifier.toLowerCase();
    const nimMatch = cleanId.match(/\d{8,18}/);
    const extractedNim = nimMatch ? nimMatch[0] : null;

    const searchConditions: any[] = [
      { email: cleanId },
      { nomor_identitas: cleanId },
      { email: `${cleanId}@mhs.unj.ac.id` },
      { email: `${cleanId}@unj.ac.id` }
    ];

    if (extractedNim) {
      searchConditions.push(
        { nomor_identitas: extractedNim },
        { email: `${extractedNim}@mhs.unj.ac.id` },
        { email: `${extractedNim}@unj.ac.id` }
      );
    }

    // Cari user berdasarkan email (lowercase) atau nomor_identitas
    const user = await prisma.user.findFirst({
      where: {
        OR: searchConditions
      }
    });

    const now = Date.now();

    // Jika user ditemukan dan akun terkunci
    if (user && user.locked_until && Number(user.locked_until) > now) {
      return NextResponse.json(
        { status: 'error', message: 'Terlalu banyak percobaan. Coba lagi dalam 15 menit.' },
        { status: 423 }
      );
    }

    // Jika user tidak ditemukan, lakukan perbandingan dummy konstan untuk mencegah timing attack
    if (!user) {
      await dummyVerifyPassword(password);
      return NextResponse.json(
        { status: 'error', message: 'Email/NIM/NIP atau password salah.' },
        { status: 401 }
      );
    }

    // Cek password hash
    const isPasswordMatch = await verifyPassword(password, user.password_hash);
    if (!isPasswordMatch) {
      const newCount = user.failed_login_count + 1;
      const lockUntil = newCount >= 5 ? BigInt(now + FIFTEEN_MINUTES_MS) : null;

      await prisma.user.update({
        where: { id: user.id },
        data: {
          failed_login_count: { increment: 1 },
          locked_until: lockUntil,
          updated_at: BigInt(now)
        }
      });

      if (newCount >= 5) {
        return NextResponse.json(
          { status: 'error', message: 'Terlalu banyak percobaan. Coba lagi dalam 15 menit.' },
          { status: 423 }
        );
      }

      return NextResponse.json(
        { status: 'error', message: 'Email/NIM/NIP atau password salah.' },
        { status: 401 }
      );
    }

    // Password cocok! Periksa status akun nonaktif SETELAH password diverifikasi (mencegah enumerasi akun)
    if (user.status === 'nonaktif') {
      return NextResponse.json(
        {
          status: 'error',
          message: 'Akun ini dinonaktifkan. Hubungi Super Admin untuk mengaktifkannya.'
        },
        { status: 403 }
      );
    }

    // Reset failed count & perbarui waktu login secara atomik
    await prisma.user.update({
      where: { id: user.id },
      data: {
        failed_login_count: 0,
        locked_until: null,
        last_login_at: BigInt(now),
        updated_at: BigInt(now)
      }
    });

    // Buat sesi server di PostgreSQL
    const userAgent = req.headers.get('user-agent') || '';
    const sessionData = await createServerSession(user.id, rememberMe, ip, userAgent);

    // Tentukan destinasi rute sesuai role & status must_change_password
    let destination = '/dashboard/overview';
    if (user.must_change_password) {
      destination = '/ubah-kata-sandi';
    } else {
      switch (user.role) {
        case 'pelapor':
          destination = '/pelapor/dashboard';
          break;
        case 'teknisi':
          destination = '/teknisi/dashboard';
          break;
        case 'pimpinan':
          destination = '/pimpinan/dashboard';
          break;
        case 'super_admin':
          destination = '/dashboard/overview';
          break;
      }
    }

    const response = NextResponse.json({
      status: 'success',
      data: {
        destination,
        must_change_password: Boolean(user.must_change_password),
        user: {
          id: user.id,
          nama: user.nama,
          email: user.email,
          role: user.role
        }
      }
    });

    const isProduction = process.env.NODE_ENV === 'production';
    const cookieMaxAge = sessionData.maxAgeSeconds;
    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: sessionData.token,
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      path: '/',
      maxAge: cookieMaxAge
    });
    response.cookies.set({
      name: ROLE_COOKIE_NAME,
      value: user.role,
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      path: '/',
      maxAge: cookieMaxAge
    });

    response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
    return response;
  } catch (error: any) {
    console.error('[AUTH LOGIN ERROR]:', error);
    const detail =
      process.env.NODE_ENV !== 'production' && error?.message ? `: ${error.message}` : '';
    return NextResponse.json(
      { status: 'error', message: `Terjadi kesalahan server saat memproses login${detail}` },
      { status: 500 }
    );
  }
}
