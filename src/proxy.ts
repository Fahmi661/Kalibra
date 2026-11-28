import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { SESSION_COOKIE_NAME, ROLE_COOKIE_NAME } from './lib/auth/constants';

const PUBLIC_PREFIXES = [
  '/_next',
  '/api/public',
  '/api/search',
  '/api/auth/login',
  '/api/auth/register',
  '/api/auth/send-otp',
  '/api/auth/verify-otp-reset',
  '/api/auth/activate-pelapor',
  '/api/auth/lookup-identity',
  '/api/auth/validate-otp',
  '/api/auth/cek-identitas',
  '/favicon.ico',
  '/images',
  '/icons',
  '/lupa-kata-sandi',
  '/logout',
  '/api/auth/logout'
];

const PUBLIC_EXACT_ROUTES = ['/', '/login', '/masuk', '/register', '/registrasi'];

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 1. Lewati aset statis, font, media, dan rute publik API otentikasi
  if (
    pathname.match(/\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map|txt|woff|woff2)$/) ||
    PUBLIC_PREFIXES.some((prefix) => pathname.startsWith(prefix))
  ) {
    return NextResponse.next();
  }

  // 2. Baca cookie sesi & cookie role
  const sessionToken = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const userRole = req.cookies.get(ROLE_COOKIE_NAME)?.value;

  // 3. Tangani rute publik (landing, login, register)
  if (PUBLIC_EXACT_ROUTES.includes(pathname)) {
    // Jika user sudah memiliki sesi aktif dan mencoba membuka /login atau /register
    if (
      sessionToken &&
      userRole &&
      (pathname === '/login' ||
        pathname === '/register' ||
        pathname === '/masuk' ||
        pathname === '/registrasi')
    ) {
      const destination =
        userRole === 'pelapor'
          ? '/pelapor/dashboard'
          : userRole === 'teknisi'
            ? '/teknisi/dashboard'
            : userRole === 'pimpinan'
              ? '/pimpinan/dashboard'
              : userRole === 'super_admin'
                ? '/dashboard/overview'
                : null;

      if (destination) {
        return NextResponse.redirect(new URL(destination, req.url));
      }
    }
    return NextResponse.next();
  }

  // 4. Jika belum memiliki sesi (anonim) dan mencoba membuka rute terlindungi
  if (!sessionToken) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json(
        { status: 'error', message: 'Sesi berakhir. Masuk kembali untuk melanjutkan.' },
        { status: 401, headers: { 'Cache-Control': 'no-store' } }
      );
    }
    const loginUrl = new URL('/login', req.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 5. VALIDASI KETAT BATASAN PERAN (RBAC Boundary Enforcement)
  // Tidak ada role yang boleh melenceng ke portal role lain
  if (userRole) {
    // Pelapor: HANYA boleh mengakses /pelapor/*
    if (userRole === 'pelapor') {
      if (
        pathname.startsWith('/dashboard') ||
        pathname.startsWith('/admin') ||
        pathname.startsWith('/teknisi') ||
        pathname.startsWith('/pimpinan')
      ) {
        return NextResponse.redirect(new URL('/pelapor/dashboard', req.url));
      }
    }

    // Teknisi: HANYA boleh mengakses /teknisi/*
    if (userRole === 'teknisi') {
      if (
        pathname.startsWith('/dashboard') ||
        pathname.startsWith('/admin') ||
        pathname.startsWith('/pelapor') ||
        pathname.startsWith('/pimpinan')
      ) {
        return NextResponse.redirect(new URL('/teknisi/dashboard', req.url));
      }
    }

    // Pimpinan: HANYA boleh mengakses /pimpinan/* (kecuali /pimpinan/users yang telah dihapus)
    if (userRole === 'pimpinan') {
      if (
        pathname.startsWith('/dashboard') ||
        pathname.startsWith('/admin') ||
        pathname.startsWith('/pelapor') ||
        pathname.startsWith('/teknisi') ||
        pathname.startsWith('/pimpinan/users')
      ) {
        return NextResponse.redirect(new URL('/pimpinan/dashboard', req.url));
      }
    }

    // Super Admin: HANYA boleh mengakses /dashboard/* dan /admin/*
    if (userRole === 'super_admin') {
      if (
        pathname.startsWith('/pelapor') ||
        pathname.startsWith('/teknisi') ||
        pathname.startsWith('/pimpinan')
      ) {
        return NextResponse.redirect(new URL('/dashboard/overview', req.url));
      }
    }
  }

  // 6. Set Security Headers
  const response = NextResponse.next();
  response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  return response;
}

export { proxy as middleware };
export default proxy;

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|json)$).*)'
  ]
};
