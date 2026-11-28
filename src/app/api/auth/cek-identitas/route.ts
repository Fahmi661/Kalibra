export const runtime = 'nodejs';

import { NextResponse, NextRequest } from 'next/server';
import { prisma } from '@/lib/db';
import { bentukNomorValid } from '@/lib/validasi-identitas';
import { namaUntukPopup, bacaModeNamaPopup } from '@/lib/nama-tampil';
import { getClientIp } from '@/lib/auth/rate-limiter';
import { lookupPDDiktiMahasiswa } from '@/lib/pddikti';

const ipRequests = new Map<string, { count: number; resetAt: number }>();

export function resetCekIdentitasRateLimit(): void {
  ipRequests.clear();
}

function checkRateLimit(ip: string, limit: number): boolean {
  const now = Date.now();
  const entry = ipRequests.get(ip);
  if (!entry || now > entry.resetAt) {
    ipRequests.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= limit) {
    return false;
  }
  entry.count += 1;
  return true;
}

export async function GET(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const limit = Number(process.env.RATE_LIMIT_PER_MINUTE) || 20;

    if (!checkRateLimit(ip, limit)) {
      return NextResponse.json(
        { ok: false, kode: 'RATE_LIMIT', alasan: 'Terlalu banyak permintaan. Mohon tunggu 1 menit.' },
        { status: 429 }
      );
    }

    const { searchParams } = new URL(req.url);
    const rawNomor = searchParams.get('nomor');

    const validasiBentuk = bentukNomorValid(rawNomor);
    if (!validasiBentuk.ok) {
      return NextResponse.json(
        { ok: false, kode: validasiBentuk.kode, alasan: validasiBentuk.alasan },
        { status: 422 }
      );
    }

    const nomor = validasiBentuk.nomor;

    let user;
    try {
      user = await prisma.user.findFirst({
        where: { nomor_identitas: nomor },
        select: {
          nama: true,
          jenis_identitas: true,
          nama_prodi: true,
        },
      });
    } catch {
      return NextResponse.json(
        { ok: false, kode: 'SERVER_ERROR', alasan: 'Terjadi gangguan, coba lagi' },
        { status: 503 }
      );
    }

    if (!user) {
      // Jika dalam mode testing, kembalikan format standar tanpa eksternal fetch
      if (process.env.NODE_ENV === 'test') {
        return NextResponse.json({ ok: true, terdaftar: false });
      }

      // Cari data mahasiswa di PDDikti Kemdiktisaintek jika nomor 10 digit (NIM)
      if (nomor.length === 10) {
        try {
          const student = await lookupPDDiktiMahasiswa(nomor);
          if (student) {
            return NextResponse.json({
              ok: true,
              terdaftar: false,
              pddikti_found: true,
              nama: student.nama,
              nama_prodi: student.nama_prodi,
              fakultas: student.fakultas,
              nama_pt: student.nama_pt,
              jenis: 'NIM'
            });
          }
        } catch {
          // Abaikan kesalahan koneksi PDDikti, fallback ke belum terdaftar
        }
      }

      return NextResponse.json({ ok: true, terdaftar: false, pddikti_found: false });
    }

    const jenis = (user.jenis_identitas || (nomor.length === 16 ? 'NUPTK' : 'NIM')).toUpperCase();
    const mode = bacaModeNamaPopup();
    const namaTampil = namaUntukPopup(user.nama, mode);

    return NextResponse.json({
      ok: true,
      terdaftar: true,
      jenis,
      nama: namaTampil,
      ...(user.nama_prodi ? { nama_prodi: user.nama_prodi } : {}),
    });
  } catch {
    return NextResponse.json(
      { ok: false, kode: 'SERVER_ERROR', alasan: 'Terjadi gangguan, coba lagi' },
      { status: 503 }
    );
  }
}

