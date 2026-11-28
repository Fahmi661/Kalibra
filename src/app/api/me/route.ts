export const runtime = 'nodejs';

import { NextResponse, NextRequest } from 'next/server';
import { validateSessionToken, toSafeUser, SESSION_COOKIE_NAME } from '@/lib/auth/server-session';
import { prisma } from '@/lib/db';

export async function GET(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const sessionData = await validateSessionToken(token);

  if (!sessionData) {
    const res = NextResponse.json(
      { status: 'error', message: 'Sesi berakhir. Masuk kembali untuk melanjutkan.' },
      { status: 401 }
    );
    res.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
    return res;
  }

  const safe = toSafeUser(sessionData.user);
  const res = NextResponse.json({
    status: 'success',
    data: safe
  });
  res.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
  return res;
}

export async function PATCH(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const sessionData = await validateSessionToken(token);

  if (!sessionData) {
    const res = NextResponse.json(
      { status: 'error', message: 'Sesi berakhir. Masuk kembali untuk melanjutkan.' },
      { status: 401 }
    );
    res.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
    return res;
  }

  try {
    const body = await req.json().catch(() => ({}));
    const nama = typeof body.nama === 'string' ? body.nama.trim() : undefined;
    const nomorHp = typeof body.nomor_hp === 'string' ? body.nomor_hp.trim() : undefined;

    const now = Date.now();
    const current = sessionData.user;
    const updatedNama = nama !== undefined && nama.length > 0 ? nama : current.nama;
    const updatedHp = nomorHp !== undefined ? nomorHp : current.nomor_hp;

    const updatedUser = await prisma.user.update({
      where: { id: current.id },
      data: {
        nama: updatedNama,
        nomor_hp: updatedHp,
        updated_at: BigInt(now)
      }
    });

    const res = NextResponse.json({
      status: 'success',
      data: toSafeUser(updatedUser)
    });
    res.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
    return res;
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'Gagal memperbarui profil.' },
      { status: 500 }
    );
  }
}
