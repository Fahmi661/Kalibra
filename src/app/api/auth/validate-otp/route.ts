export const runtime = 'nodejs';

import { NextResponse, NextRequest } from 'next/server';
import { prisma } from '@/lib/db';
import { checkIpRateLimit, getClientIp } from '@/lib/auth/rate-limiter';
import { sanitizeInput } from '@/lib/security';

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rateCheck = await checkIpRateLimit(ip);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { status: 'error', message: 'Terlalu banyak percobaan. Mohon tunggu beberapa saat.' },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const rawEmail = typeof body.email === 'string' ? body.email : '';
    const rawOtp = typeof body.otp === 'string' ? body.otp : '';
    const rawNomor = typeof body.nomor === 'string' ? body.nomor : '';

    const email = sanitizeInput(rawEmail).trim().toLowerCase();
    const otp = sanitizeInput(rawOtp).trim();
    const nomor = sanitizeInput(rawNomor).trim();

    if (!email && !nomor) {
      return NextResponse.json(
        { status: 'error', message: 'Email atau nomor identitas wajib diisi.' },
        { status: 400 }
      );
    }

    if (!otp || otp.length !== 6) {
      return NextResponse.json(
        { status: 'error', message: 'Kode OTP 6 digit wajib diisi lengkap.' },
        { status: 400 }
      );
    }

    const now = Date.now();
    const nimMatch = (nomor || email).match(/\d{8,18}/);
    const extractedNim = nimMatch ? nimMatch[0] : null;

    const tokenSearchEmails = Array.from(
      new Set(
        [
          email,
          nomor,
          nomor ? `${nomor}@mhs.unj.ac.id` : null,
          nomor ? `${nomor}@unj.ac.id` : null,
          extractedNim ? `${extractedNim}@mhs.unj.ac.id` : null,
          extractedNim ? `${extractedNim}@unj.ac.id` : null
        ].filter(Boolean) as string[]
      )
    );

    const tokenRecord = await prisma.passwordResetToken.findFirst({
      where: {
        email: { in: tokenSearchEmails },
        otp_code: otp,
        expires_at: { gt: BigInt(now) }
      }
    });

    if (!tokenRecord) {
      return NextResponse.json(
        { status: 'error', message: 'Kode OTP salah atau sudah kedaluwarsa. Silakan periksa kembali.' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      status: 'success',
      message: 'Kode OTP valid. Silakan buat kata sandi baru Anda.'
    });
  } catch (error: any) {
    console.error('[API_VALIDATE_OTP_ERROR]:', error);
    return NextResponse.json(
      { status: 'error', message: 'Terjadi kesalahan sistem saat memvalidasi kode OTP.' },
      { status: 500 }
    );
  }
}

