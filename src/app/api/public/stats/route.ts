export const runtime = 'nodejs';

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSystemMetrics } from '@/lib/laporan-stats';

export async function GET() {
  const metrics = getSystemMetrics();

  let activeUsersCount = 0;
  let activeTeknisiCount = 0;
  let dbConnected = false;

  try {
    const [usersCount, teknisiCount] = await Promise.all([
      prisma.user.count({ where: { status: 'aktif' } }),
      prisma.user.count({ where: { role: 'teknisi', status: 'aktif' } })
    ]);
    activeUsersCount = usersCount;
    activeTeknisiCount = teknisiCount;
    dbConnected = true;
  } catch {
    // Fallback deterministik jika DB sedang tidak terjangkau
    dbConnected = false;
  }

  return NextResponse.json(
    {
      status: 'success',
      data: {
        dbConnected,
        activeUsersCount,
        activeTeknisiCount,
        totalLaporan: metrics.totalLaporan,
        selesaiCount: metrics.selesaiCount,
        diprosesCount: metrics.diprosesCount,
        menungguCount: metrics.menungguCount,
        selesaiPercentage: metrics.selesaiPercentage,
        slaResponJam: metrics.slaResponJam,
        averageRating: metrics.satisfaction.averageRating,
        totalReviews: metrics.satisfaction.totalReviews,
        csatPercentage: metrics.satisfaction.csatPercentage
      }
    },
    {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate'
      }
    }
  );
}
