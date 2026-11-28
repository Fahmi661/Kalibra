export const runtime = 'nodejs';

import { NextResponse, NextRequest } from 'next/server';
import { validateSessionToken, SESSION_COOKIE_NAME } from '@/lib/auth/server-session';
import { prisma } from '@/lib/db';
import { hashPassword, verifyPassword } from '@/lib/auth/crypto';

export async function POST(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const sessionData = await validateSessionToken(token);

  if (!sessionData) {
    return NextResponse.json(
      { status: 'error', message: 'Sesi tidak valid.' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json().catch(() => ({}));
    const currentPassword =
      typeof body.currentPassword === 'string'
        ? body.currentPassword
        : typeof body.oldPassword === 'string'
          ? body.oldPassword
          : '';
    const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';

    // Security Hardening (VULN-06): Verifikasi kata sandi saat ini untuk akun aktif
    const mustChange = Boolean(sessionData.user.must_change_password);
    if (!mustChange) {
      if (!currentPassword) {
        return NextResponse.json(
          { status: 'error', message: 'Kata sandi saat ini wajib diisi.' },
          { status: 400 }
        );
      }
      const isMatch = await verifyPassword(currentPassword, sessionData.user.password_hash);
      if (!isMatch) {
        return NextResponse.json(
          { status: 'error', message: 'Kata sandi saat ini salah.' },
          { status: 400 }
        );
      }
      if (currentPassword === newPassword) {
        return NextResponse.json(
          { status: 'error', message: 'Kata sandi baru tidak boleh sama dengan kata sandi lama.' },
          { status: 400 }
        );
      }
    }

    if (!newPassword || newPassword.length < 8 || !/[A-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
      return NextResponse.json(
        {
          status: 'error',
          message: 'Kata sandi baru minimal 8 karakter, harus memuat sedikitnya 1 huruf besar dan 1 angka.'
        },
        { status: 400 }
      );
    }

    const newHash = await hashPassword(newPassword);
    const now = Date.now();

    await prisma.user.update({
      where: { id: sessionData.user.id },
      data: {
        password_hash: newHash,
        must_change_password: false,
        updated_at: BigInt(now)
      }
    });

    return NextResponse.json({
      status: 'success',
      message: 'Kata sandi berhasil diperbarui.'
    });
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'Gagal memperbarui kata sandi.' },
      { status: 500 }
    );
  }
}
