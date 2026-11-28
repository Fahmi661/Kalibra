export const runtime = 'nodejs';

import { NextResponse, NextRequest } from 'next/server';
import { destroySession, SESSION_COOKIE_NAME } from '@/lib/auth/server-session';
import { ROLE_COOKIE_NAME } from '@/lib/auth/constants';

export async function POST(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (token) {
    await destroySession(token);
  }

  const response = NextResponse.json({
    status: 'success',
    message: 'Logout berhasil'
  });

  response.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0
  });
  response.cookies.set({
    name: ROLE_COOKIE_NAME,
    value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0
  });

  response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
  return response;
}
