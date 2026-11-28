import { generateScreen01, generateScreen02, generateScreen03, generateScreen04 } from './generate-single-wireframes-auth.mjs';
import { generateScreen05, generateScreen06, generateScreen07, generateScreen08, generateScreen09, generateScreen10 } from './generate-single-wireframes-pelapor.mjs';
import { generateScreen11, generateScreen12, generateScreen13, generateScreen14, generateScreen15 } from './generate-single-wireframes-teknisi.mjs';
import { generateScreen16, generateScreen17, generateScreen18, generateScreen19 } from './generate-single-wireframes-pimpinan.mjs';
import { generateScreen20, generateScreen21, generateScreen22, generateScreen23, generateScreen24 } from './generate-single-wireframes-admin.mjs';

const tasks = [
  // Modul 01: Publik & Autentikasi
  { id: '01', name: 'Landing Page KALIBRA', fn: generateScreen01 },
  { id: '02', name: 'Modal Lacak Tiket Realtime', fn: generateScreen02 },
  { id: '03', name: 'Halaman Masuk (Login Multi-Role)', fn: generateScreen03 },
  { id: '04', name: 'Registrasi Sivitas & Verifikasi OTP', fn: generateScreen04 },

  // Modul 02: Portal Pelapor (Sivitas Akademika)
  { id: '05', name: 'Dashboard Pelapor (Sivitas)', fn: generateScreen05 },
  { id: '06', name: 'Buat Laporan Baru (4-Step Wizard)', fn: generateScreen06 },
  { id: '07', name: 'Riwayat Laporan & Timeline Progres', fn: generateScreen07 },
  { id: '08', name: 'Feedback & Penilaian Layanan (CSAT)', fn: generateScreen08 },
  { id: '09', name: 'Helpdesk Layanan Sivitas (AI Chat)', fn: generateScreen09 },
  { id: '10', name: 'Profil & Pengaturan Akun Pelapor', fn: generateScreen10 },

  // Modul 03: Portal Teknisi Lapangan
  { id: '11', name: 'Dashboard Teknisi Lapangan', fn: generateScreen11 },
  { id: '12', name: 'Daftar Tugas & Antrean Perbaikan', fn: generateScreen12 },
  { id: '13', name: 'Papan Kanban Lapangan (dnd-kit)', fn: generateScreen13 },
  { id: '14', name: 'Modal Update Progres & Berita Acara BAP', fn: generateScreen14 },
  { id: '15', name: 'Helpdesk Teknis & Standar K3', fn: generateScreen15 },

  // Modul 04: Portal Pimpinan (Eksekutif BPU / WR II)
  { id: '16', name: 'Dashboard Eksekutif & KPI Fasilitas', fn: generateScreen16 },
  { id: '17', name: 'Monitoring & Rekapitulasi Laporan', fn: generateScreen17 },
  { id: '18', name: 'Direktori Personel & Regu Teknisi', fn: generateScreen18 },
  { id: '19', name: 'Helpdesk Eksekutif & Analisis Data', fn: generateScreen19 },

  // Modul 05: Portal Super Admin (Pusat Operasional BPU)
  { id: '20', name: 'Pusat Komando Operasional Super Admin', fn: generateScreen20 },
  { id: '21', name: 'Kelola Laporan Fasilitas & Disposisi', fn: generateScreen21 },
  { id: '22', name: 'Papan Kanban Operasional Multi-Regu', fn: generateScreen22 },
  { id: '23', name: 'Manajemen Pengguna & Hak Akses', fn: generateScreen23 },
  { id: '24', name: 'Helpdesk Layanan Operasional BPU', fn: generateScreen24 }
];

async function run() {
  console.log('================================================================');
  console.log('🚀 MEMULAI GENERASI 24 SINGLE LOW-FIDELITY WIREFRAME KALIBRA');
  console.log('   STANDAR: 1 GAMBAR = 1 TAMPILAN PENUH (1920x1100 px)');
  console.log('   BRANDING: KALIBRA (Biro Pengelolaan Umum Universitas Negeri Jakarta)');
  console.log('================================================================\n');

  const startTime = Date.now();
  let successCount = 0;

  for (let i = 0; i < tasks.length; i++) {
    const t = tasks[i];
    const itemStart = Date.now();
    try {
      process.stdout.write(`[${i + 1}/24] Screen ${t.id}: ${t.name}... `);
      await t.fn();
      const dur = ((Date.now() - itemStart) / 1000).toFixed(2);
      console.log(`✓ Selesai (${dur}s)`);
      successCount++;
    } catch (err) {
      console.error(`\n❌ GAGAL pada Screen ${t.id}:`, err);
    }
  }

  const totalDur = ((Date.now() - startTime) / 1000).toFixed(2);
  console.log('\n================================================================');
  console.log(`🎉 BERHASIL: ${successCount} DARI ${tasks.length} WIREFRAME BERHASIL DIBUAT!`);
  console.log(`⏱️ Total Waktu: ${totalDur} detik`);
  console.log('📁 Folder Output:');
  console.log('   - public/wireframes/*.png');
  console.log('   - wireframes/*.png');
  console.log('   - Artifact folder');
  console.log('================================================================');
}

run();

