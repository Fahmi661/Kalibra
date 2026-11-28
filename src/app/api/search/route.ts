export const runtime = 'nodejs';

import { NextResponse, NextRequest } from 'next/server';
import { lookupPDDiktiMahasiswa, getPDDiktiEndpoints } from '@/lib/pddikti';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q') || searchParams.get('keyword') || '';
  const category = searchParams.get('category') || 'mahasiswa';

  const clean = q.replace(/\D/g, '').trim();

  if (!clean) {
    return NextResponse.json({
      success: false,
      message: 'Parameter q (NIM) wajib disertakan'
    }, { status: 400 });
  }

  // 1. Coba lookup via helper PDDikti
  const student = await lookupPDDiktiMahasiswa(clean);
  if (student) {
    return NextResponse.json({
      success: true,
      query: clean,
      category,
      totalMahasiswa: 1,
      data: {
        mahasiswa: [
          {
            nim: student.nim,
            nama: student.nama,
            nama_prodi: student.nama_prodi,
            fakultas: student.fakultas,
            nama_pt: student.nama_pt,
            sinkatan_pt: student.singkatan_pt,
            status_saat_ini: student.status_saat_ini,
            jenjang: student.jenjang
          }
        ]
      }
    });
  }

  // 2. Fallback langsung proxy ke Cloudflare bridge jika ada
  const endpoints = getPDDiktiEndpoints(clean);
  for (const url of endpoints) {
    if (url.includes('/api/search') && !url.includes('localhost')) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 4000);
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(timeout);
        if (res.ok) {
          const json = await res.json();
          return NextResponse.json(json);
        }
      } catch {
        // continue
      }
    }
  }

  return NextResponse.json({
    success: false,
    query: clean,
    category,
    totalMahasiswa: 0,
    data: { mahasiswa: [] }
  });
}

