export const runtime = 'nodejs';

import { NextResponse, NextRequest } from 'next/server';
import { destroySession, SESSION_COOKIE_NAME } from '@/lib/auth/server-session';
import { ROLE_COOKIE_NAME } from '@/lib/auth/constants';

export async function POST(req: NextRequest) {
  return handleLogout(req);
}

export async function GET(req: NextRequest) {
  return handleLogout(req);
}

async function handleLogout(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (token) {
    await destroySession(token);
  }

  const loginUrl = new URL('/login', req.url);
  const response = NextResponse.redirect(loginUrl);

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
