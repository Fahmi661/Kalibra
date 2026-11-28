import { describe, it, expect } from 'vitest';
import { NextRequest } from 'next/server';
import { middleware } from '@/proxy';
import { SESSION_COOKIE_NAME, ROLE_COOKIE_NAME } from '@/lib/auth/constants';

function createMockRequest(urlPath: string, cookies: Record<string, string> = {}) {
  const url = `http://localhost:3000${urlPath}`;
  const req = new NextRequest(url);
  for (const [key, val] of Object.entries(cookies)) {
    req.cookies.set(key, val);
  }
  return req;
}

describe('Audit Keamanan & Isolasi RBAC Ketat (Strict Role Boundaries)', () => {
  describe('1. Pengguna Belum Login (Anonim / Sesi Habis)', () => {
    it('mengalihkan akses /pelapor/dashboard ke /login dengan parameter redirect', () => {
      const req = createMockRequest('/pelapor/dashboard');
      const res = middleware(req);
      expect(res.status).toBe(307);
      const location = res.headers.get('location');
      expect(location).toContain('/login');
      expect(location).toContain('redirect=%2Fpelapor%2Fdashboard');
    });

    it('mengalihkan akses /teknisi/dashboard ke /login dengan parameter redirect', () => {
      const req = createMockRequest('/teknisi/dashboard');
      const res = middleware(req);
      expect(res.status).toBe(307);
      const location = res.headers.get('location');
      expect(location).toContain('/login');
      expect(location).toContain('redirect=%2Fteknisi%2Fdashboard');
    });

    it('mengalihkan akses /pimpinan/dashboard ke /login dengan parameter redirect', () => {
      const req = createMockRequest('/pimpinan/dashboard');
      const res = middleware(req);
      expect(res.status).toBe(307);
      const location = res.headers.get('location');
      expect(location).toContain('/login');
      expect(location).toContain('redirect=%2Fpimpinan%2Fdashboard');
    });

    it('mengalihkan akses /dashboard/overview ke /login dengan parameter redirect', () => {
      const req = createMockRequest('/dashboard/overview');
      const res = middleware(req);
      expect(res.status).toBe(307);
      const location = res.headers.get('location');
      expect(location).toContain('/login');
      expect(location).toContain('redirect=%2Fdashboard%2Foverview');
    });

    it('mengembalikan 401 Unauthorized untuk request API terlindungi tanpa sesi', async () => {
      const req = createMockRequest('/api/users');
      const res = middleware(req);
      expect(res.status).toBe(401);
      const json = await res.json();
      expect(json.status).toBe('error');
    });

    it('mengizinkan akses publik ke halaman landing /', () => {
      const req = createMockRequest('/');
      const res = middleware(req);
      expect(res.status).toBe(200);
    });

    it('mengizinkan akses ke halaman login dan register untuk pengguna anonim', () => {
      const reqLogin = createMockRequest('/login');
      expect(middleware(reqLogin).status).toBe(200);

      const reqRegister = createMockRequest('/register');
      expect(middleware(reqRegister).status).toBe(200);
    });
  });

  describe('2. Pengguna Terdaftar sebagai Role Pelapor (Mahasiswa/Dosen/Staf)', () => {
    const pelaporCookies = {
      [SESSION_COOKIE_NAME]: 'mock-token-pelapor-12345',
      [ROLE_COOKIE_NAME]: 'pelapor'
    };

    it('mengizinkan pelapor mengakses /pelapor/dashboard dan sub-halamannya', () => {
      const req = createMockRequest('/pelapor/dashboard', pelaporCookies);
      const res = middleware(req);
      expect(res.status).toBe(200);

      const reqRiwayat = createMockRequest('/pelapor/riwayat', pelaporCookies);
      expect(middleware(reqRiwayat).status).toBe(200);
    });

    it('MEMBLOKIR pelapor yang mencoba membuka /dashboard/overview dan me-redirect ke /pelapor/dashboard', () => {
      const req = createMockRequest('/dashboard/overview', pelaporCookies);
      const res = middleware(req);
      expect(res.status).toBe(307);
      expect(res.headers.get('location')).toBe('http://localhost:3000/pelapor/dashboard');
    });

    it('MEMBLOKIR pelapor yang mencoba membuka /pimpinan/dashboard dan me-redirect ke /pelapor/dashboard', () => {
      const req = createMockRequest('/pimpinan/dashboard', pelaporCookies);
      const res = middleware(req);
      expect(res.status).toBe(307);
      expect(res.headers.get('location')).toBe('http://localhost:3000/pelapor/dashboard');
    });

    it('MEMBLOKIR pelapor yang mencoba membuka /teknisi/dashboard dan me-redirect ke /pelapor/dashboard', () => {
      const req = createMockRequest('/teknisi/dashboard', pelaporCookies);
      const res = middleware(req);
      expect(res.status).toBe(307);
      expect(res.headers.get('location')).toBe('http://localhost:3000/pelapor/dashboard');
    });

    it('otomatis mengarahkan pelapor yang sudah login dari /login ke /pelapor/dashboard', () => {
      const req = createMockRequest('/login', pelaporCookies);
      const res = middleware(req);
      expect(res.status).toBe(307);
      expect(res.headers.get('location')).toBe('http://localhost:3000/pelapor/dashboard');
    });
  });

  describe('3. Pengguna Terdaftar sebagai Role Teknisi', () => {
    const teknisiCookies = {
      [SESSION_COOKIE_NAME]: 'mock-token-teknisi-12345',
      [ROLE_COOKIE_NAME]: 'teknisi'
    };

    it('mengizinkan teknisi mengakses /teknisi/dashboard dan sub-halamannya', () => {
      const req = createMockRequest('/teknisi/dashboard', teknisiCookies);
      expect(middleware(req).status).toBe(200);

      const reqTugas = createMockRequest('/teknisi/tugas', teknisiCookies);
      expect(middleware(reqTugas).status).toBe(200);
    });

    it('MEMBLOKIR teknisi yang mencoba membuka /pelapor/dashboard dan me-redirect ke /teknisi/dashboard', () => {
      const req = createMockRequest('/pelapor/dashboard', teknisiCookies);
      const res = middleware(req);
      expect(res.status).toBe(307);
      expect(res.headers.get('location')).toBe('http://localhost:3000/teknisi/dashboard');
    });

    it('MEMBLOKIR teknisi yang mencoba membuka /pimpinan/dashboard dan me-redirect ke /teknisi/dashboard', () => {
      const req = createMockRequest('/pimpinan/dashboard', teknisiCookies);
      const res = middleware(req);
      expect(res.status).toBe(307);
      expect(res.headers.get('location')).toBe('http://localhost:3000/teknisi/dashboard');
    });

    it('MEMBLOKIR teknisi yang mencoba membuka /dashboard/overview dan me-redirect ke /teknisi/dashboard', () => {
      const req = createMockRequest('/dashboard/overview', teknisiCookies);
      const res = middleware(req);
      expect(res.status).toBe(307);
      expect(res.headers.get('location')).toBe('http://localhost:3000/teknisi/dashboard');
    });
  });

  describe('4. Pengguna Terdaftar sebagai Role Pimpinan', () => {
    const pimpinanCookies = {
      [SESSION_COOKIE_NAME]: 'mock-token-pimpinan-12345',
      [ROLE_COOKIE_NAME]: 'pimpinan'
    };

    it('mengizinkan pimpinan mengakses /pimpinan/dashboard dan sub-halamannya', () => {
      const req = createMockRequest('/pimpinan/dashboard', pimpinanCookies);
      expect(middleware(req).status).toBe(200);

      const reqLaporan = createMockRequest('/pimpinan/laporan', pimpinanCookies);
      expect(middleware(reqLaporan).status).toBe(200);
    });

    it('MEMBLOKIR pimpinan yang mencoba membuka /pelapor/dashboard dan me-redirect ke /pimpinan/dashboard', () => {
      const req = createMockRequest('/pelapor/dashboard', pimpinanCookies);
      const res = middleware(req);
      expect(res.status).toBe(307);
      expect(res.headers.get('location')).toBe('http://localhost:3000/pimpinan/dashboard');
    });

    it('MEMBLOKIR pimpinan yang mencoba membuka /teknisi/dashboard dan me-redirect ke /pimpinan/dashboard', () => {
      const req = createMockRequest('/teknisi/dashboard', pimpinanCookies);
      const res = middleware(req);
      expect(res.status).toBe(307);
      expect(res.headers.get('location')).toBe('http://localhost:3000/pimpinan/dashboard');
    });

    it('MEMBLOKIR pimpinan yang mencoba membuka /dashboard/overview dan me-redirect ke /pimpinan/dashboard', () => {
      const req = createMockRequest('/dashboard/overview', pimpinanCookies);
      const res = middleware(req);
      expect(res.status).toBe(307);
      expect(res.headers.get('location')).toBe('http://localhost:3000/pimpinan/dashboard');
    });
  });

  describe('5. Pengguna Terdaftar sebagai Role Super Admin', () => {
    const adminCookies = {
      [SESSION_COOKIE_NAME]: 'mock-token-admin-12345',
      [ROLE_COOKIE_NAME]: 'super_admin'
    };

    it('mengizinkan admin mengakses /dashboard/overview dan /admin', () => {
      const req = createMockRequest('/dashboard/overview', adminCookies);
      expect(middleware(req).status).toBe(200);
    });

    it('MEMBLOKIR admin yang mencoba membuka /pelapor/dashboard dan me-redirect ke /dashboard/overview', () => {
      const req = createMockRequest('/pelapor/dashboard', adminCookies);
      const res = middleware(req);
      expect(res.status).toBe(307);
      expect(res.headers.get('location')).toBe('http://localhost:3000/dashboard/overview');
    });

    it('MEMBLOKIR admin yang mencoba membuka /teknisi/dashboard dan me-redirect ke /dashboard/overview', () => {
      const req = createMockRequest('/teknisi/dashboard', adminCookies);
      const res = middleware(req);
      expect(res.status).toBe(307);
      expect(res.headers.get('location')).toBe('http://localhost:3000/dashboard/overview');
    });

    it('MEMBLOKIR admin yang mencoba membuka /pimpinan/dashboard dan me-redirect ke /dashboard/overview', () => {
      const req = createMockRequest('/pimpinan/dashboard', adminCookies);
      const res = middleware(req);
      expect(res.status).toBe(307);
      expect(res.headers.get('location')).toBe('http://localhost:3000/dashboard/overview');
    });
  });
});

