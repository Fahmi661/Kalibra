import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import { StatusBadge } from '@/features/role-common/components/status-badge';

const laporanData = [
  {
    lokasi: 'Gedung Dewi Sartika Lt. 4',
    item: 'AC Tidak Dingin & Bocor Air',
    avatar: 'https://api.slingacademy.com/public/sample-users/1.png',
    fallback: 'DS',
    status: 'Diproses'
  },
  {
    lokasi: 'Gedung Daksinapati FIP',
    item: 'Proyektor Ruang 201 Rusak',
    avatar: 'https://api.slingacademy.com/public/sample-users/2.png',
    fallback: 'DK',
    status: 'Diproses'
  },
  {
    lokasi: 'Lab Komputer FMIPA',
    item: 'MCB Listrik Sering Trip',
    avatar: 'https://api.slingacademy.com/public/sample-users/3.png',
    fallback: 'LK',
    status: 'Verifikasi'
  },
  {
    lokasi: 'Gedung RA Kartini FBS',
    item: 'Pintu Ruang 203 Macet',
    avatar: 'https://api.slingacademy.com/public/sample-users/4.png',
    fallback: 'RK',
    status: 'Selesai'
  },
  {
    lokasi: 'Toilet Gedung FIK Kampus B',
    item: 'Keran Air Patah & Rembes',
    avatar: 'https://api.slingacademy.com/public/sample-users/5.png',
    fallback: 'FI',
    status: 'Selesai'
  }
];

export function RecentSales() {
  return (
    <Card className='h-full'>
      <CardHeader>
        <CardTitle>Laporan Fasilitas Terbaru</CardTitle>
        <CardDescription>5 laporan pengaduan fasilitas terkini.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className='space-y-8'>
          {laporanData.map((item, index) => (
            <div key={index} className='flex items-center'>
              <Avatar className='h-9 w-9'>
                <AvatarImage src={item.avatar} alt='Avatar' />
                <AvatarFallback>{item.fallback}</AvatarFallback>
              </Avatar>
              <div className='ml-4 space-y-1'>
                <p className='text-sm leading-none font-medium'>{item.lokasi}</p>
                <p className='text-muted-foreground text-sm'>{item.item}</p>
              </div>
              <div className='ml-auto font-medium'>
                <StatusBadge status={item.status} />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
