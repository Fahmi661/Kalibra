export const runtime = 'nodejs';

import { NextResponse } from 'next/server';

/**
 * DEPRECATED & BLOCKED (SECURITY HARDENING - VULN-01)
 * Pengaturan ulang kata sandi wajib melalui verifikasi kode OTP resmi di /api/auth/verify-otp-reset.
 * Endpoint tanpa OTP ini dinonaktifkan secara permanen untuk mencegah Account Takeover.
 */
export async function POST() {
  return NextResponse.json(
    {
      status: 'error',
      code: 'ENDPOINT_DEPRECATED',
      message:
        'Metode reset sandi langsung tanpa verifikasi OTP dinonaktifkan demi keamanan akun. Silakan gunakan alur resmi di /lupa-kata-sandi.'
    },
    { status: 410 }
  );
}
