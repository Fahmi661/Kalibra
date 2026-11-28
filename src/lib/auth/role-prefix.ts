export type Role = 'super_admin' | 'pimpinan' | 'pelapor' | 'teknisi';

export const ROLE_PREFIXES: Record<string, Role> = {
  '021': 'pelapor',
  '022': 'teknisi',
  '023': 'pimpinan',
  '020': 'super_admin'
};

export const ROLE_DESTINATIONS: Record<Role, string> = {
  super_admin: '/dashboard/overview',
  pimpinan: '/pimpinan/dashboard',
  pelapor: '/pelapor/dashboard',
  teknisi: '/teknisi/dashboard'
};

export const ROLE_LABELS: Record<Role, string> = {
  super_admin: 'Super Admin',
  pimpinan: 'Pimpinan',
  pelapor: 'Pelapor',
  teknisi: 'Teknisi'
};

export type ResolveResult =
  | { ok: true; role: Role; destination: string }
  | { ok: false; error: string };

/**
 * Membaca karakter dari kode/identitas login (NIM/NIP/Email/Prefix)
 * lalu menentukan role dan tujuan halaman dashboard.
 */
export function resolveRoleFromCode(rawCode: string): ResolveResult {
  const code = rawCode.trim();

  if (code.length === 0) {
    return { ok: false, error: 'NIM, NIP, atau identitas login wajib diisi.' };
  }

  // Jika input berupa format email
  if (code.includes('@')) {
    const lower = code.toLowerCase();
    if (lower.includes('admin')) {
      return { ok: true, role: 'super_admin', destination: ROLE_DESTINATIONS.super_admin };
    }
    if (lower.includes('teknisi') || lower.includes('bpu') || lower.includes('bambang')) {
      return { ok: true, role: 'teknisi', destination: ROLE_DESTINATIONS.teknisi };
    }
    if (lower.includes('pimpinan') || lower.includes('hendra') || lower.includes('dosen')) {
      return { ok: true, role: 'pimpinan', destination: ROLE_DESTINATIONS.pimpinan };
    }
    return { ok: true, role: 'pelapor', destination: ROLE_DESTINATIONS.pelapor };
  }

  // 1. Cek prefix 3 digit khusus KALIBRA ('021', '022', '023', '020')
  const prefix3 = code.slice(0, 3);
  if (ROLE_PREFIXES[prefix3]) {
    const role = ROLE_PREFIXES[prefix3];
    return { ok: true, role, destination: ROLE_DESTINATIONS[role] };
  }

  // 2. Dukungan NIM Mahasiswa UNJ (diawali 131... atau format NIM panjang)
  if (/^131\d*/.test(code) || (/^1\d{8,}/.test(code) && !/^19\d{8,}/.test(code))) {
    return { ok: true, role: 'pelapor', destination: ROLE_DESTINATIONS.pelapor };
  }

  // 3. Dukungan NIP Dosen / Pimpinan / Pegawai (diawali 19...)
  if (/^19\d{8,}/.test(code)) {
    return { ok: true, role: 'pimpinan', destination: ROLE_DESTINATIONS.pimpinan };
  }

  // 4. Dukungan NIDN Dosen (10 digit diawali 00..09) atau NUPTK Tendik (16 digit)
  if (/^0\d{9}$/.test(code) || /^\d{16}$/.test(code)) {
    return { ok: true, role: 'pelapor', destination: ROLE_DESTINATIONS.pelapor };
  }

  // 5. Jika hanya angka tapi belum 3 digit
  if (/^\d+$/.test(code) && code.length < 3) {
    return { ok: false, error: 'Identitas minimal 3 karakter.' };
  }

  // 6. Fallback jika numeric tapi prefix tidak dikenal
  if (/^\d+$/.test(code)) {
    return {
      ok: false,
      error: 'Kode tidak dikenali. Gunakan NIM mahasiswa atau prefix 021 (Pelapor), 022 (Teknisi), 023 (Pimpinan), 020 (Admin).'
    };
  }

  return { ok: false, error: 'Format identitas tidak valid.' };
}
