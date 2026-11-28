import {
  saveScreenPng,
  renderStandaloneHeader,
  renderStandaloneWindow,
  renderSidebar,
  renderTopbar,
  renderMetricCard,
  renderPlaceholderBox,
  renderButton,
  renderInput,
  renderBadge
} from './single-wireframe-helpers.mjs';

const WIDTH = 1920;
const HEIGHT = 1100;
const WIN_W = 1840;
const WIN_H = 980;
const SIDE_W = 260;
const CONTENT_W = WIN_W - SIDE_W;

const adminMenu = [
  'Dashboard Overview',
  'Kelola Laporan',
  'Papan Progres',
  'Manajemen Pengguna',
  'Helpdesk Layanan',
  'Log Sistem',
  'Pengaturan'
];

// Screen 20: Dashboard Super Admin Pusat Komando Operasional
export async function generateScreen20() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Dashboard Overview', adminMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Super Admin > Pusat Komando Operasional', 'Super Admin BPU', 'Raden Sukmono, S.Kom.')}
      
      <g transform="translate(32, 70)">
        <!-- Header -->
        <g>
          <text x="0" y="22" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
            Pusat Komando Operasional Layanan Sarpras BPU
          </text>
          <text x="0" y="44" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#64748b">
            Monitoring lalu lintas aduan masuk, status regu siaga, dan dispatching tiket darurat kampus secara realtime
          </text>

          <g transform="translate(${CONTENT_W - 320}, 4)">
            ${renderButton(0, 0, 140, 38, '🔄 Refresh Realtime', false)}
            ${renderButton(150, 0, 110, 38, '+ Tiket Baru', true)}
          </g>
        </g>

        <!-- 4 Metric Cards -->
        <g transform="translate(0, 65)">
          ${renderMetricCard(0, 0, (CONTENT_W - 110) / 4, 105, 'MENUNGGU DISPOSISI', '8 Tiket', 'Perlu segera dialokasikan')}
          ${renderMetricCard((CONTENT_W - 110) / 4 + 16, 0, (CONTENT_W - 110) / 4, 105, 'DALAM PENANGANAN', '24 Tiket', '4 regu lapangan aktif')}
          ${renderMetricCard(((CONTENT_W - 110) / 4) * 2 + 32, 0, (CONTENT_W - 110) / 4, 105, 'TEKNISI SIAGA', '16 / 18', '2 teknisi sedang cuti/sakit')}
          ${renderMetricCard(((CONTENT_W - 110) / 4) * 3 + 48, 0, (CONTENT_W - 110) / 4, 105, 'RESPON RATA-RATA', '14 Menit', 'Target BPU &lt; 30 menit (Bagus)')}
        </g>

        <!-- Main Middle Grid: Activity Volume Chart & Real-time Live Log -->
        <g transform="translate(0, 195)">
          <!-- Area Chart: Volume Laporan Masuk vs Penugasan -->
          <g>
            <rect width="940" height="340" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
            <g transform="translate(24, 24)">
              <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900" fill="#0f172a">
                Trafik Penanganan Aduan Hari Ini (13 November 2026)
              </text>
              <text x="0" y="34" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
                Aktivitas per jam: Laporan Masuk vs Disposisi vs Tiket Selesai
              </text>

              <!-- Legend -->
              <circle cx="700" cy="18" r="4" fill="#0f172a"/>
              <text x="712" y="22" font-family="'Segoe UI', sans-serif" font-size="11" fill="#334155">Masuk</text>
              <circle cx="780" cy="18" r="4" fill="#3b82f6"/>
              <text x="792" y="22" font-family="'Segoe UI', sans-serif" font-size="11" fill="#334155">Disposisi</text>
              <circle cx="870" cy="18" r="4" fill="#16a34a"/>
              <text x="882" y="22" font-family="'Segoe UI', sans-serif" font-size="11" fill="#334155">Selesai</text>

              <!-- Chart Graphic -->
              <g transform="translate(40, 70)">
                <line x1="0" y1="0" x2="840" y2="0" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="0" y1="50" x2="840" y2="50" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="0" y1="100" x2="840" y2="100" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="0" y1="150" x2="840" y2="150" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="0" y1="200" x2="840" y2="200" stroke="#cbd5e1" stroke-width="1.2"/>

                <!-- Time Axis Labels -->
                ${['07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map((t, idx) => {
                  const xPos = idx * 78;
                  return `<text x="${xPos}" y="220" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b" text-anchor="middle">${t}</text>`;
                }).join('')}

                <!-- Curve Lines representation -->
                <path d="M 0,170 Q 78,130 156,110 T 312,80 T 468,140 T 624,90 T 780,130" fill="none" stroke="#0f172a" stroke-width="3"/>
                <path d="M 0,180 Q 78,140 156,120 T 312,90 T 468,145 T 624,100 T 780,140" fill="none" stroke="#3b82f6" stroke-width="2.5" stroke-dasharray="4 4"/>
                <path d="M 0,195 Q 78,170 156,150 T 312,120 T 468,160 T 624,120 T 780,155" fill="none" stroke="#16a34a" stroke-width="2.5"/>
              </g>
            </g>
          </g>

          <!-- Live Audit Log Feed -->
          <g transform="translate(960, 0)">
            <rect width="${CONTENT_W - 960 - 64}" height="340" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
            <g transform="translate(20, 20)">
              <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="13.5" font-weight="900" fill="#0f172a">
                Live Activity Log &amp; Audit Trail
              </text>
              <circle cx="${CONTENT_W - 960 - 110}" cy="12" r="4" fill="#16a34a"/>
              <text x="${CONTENT_W - 960 - 98}" y="16" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#16a34a">Realtime</text>

              <!-- Feed Items -->
              <g transform="translate(0, 42)">
                ${[
                  ['14:28:10', 'Disposisi Tiket', 'Admin mendisposisi LAP-2026-092 ke Regu HVAC (Bambang H.)', '#0f172a'],
                  ['14:15:02', 'Laporan Masuk', 'Ahmad Fauzi membuat tiket LAP-2026-092 (AC Dewi Sartika)', '#3b82f6'],
                  ['13:50:44', 'Penyelesaian BAP', 'Teknisi Sutrisno menyelesaikan LAP-2026-089 (Stop Kontak FT)', '#16a34a'],
                  ['13:30:19', 'Feedback Masuk', 'Pelapor memberi rating 5.0 ★ pada tiket LAP-2026-086', '#eab308'],
                  ['12:45:00', 'Status Berubah', 'Teknisi Dedi Supriadi memulai pengerjaan LAP-2026-088', '#64748b'],
                  ['11:10:22', 'Login Sistem', 'Super Admin Raden Sukmono berhasil login dari IP 10.20.1.45', '#0f172a']
                ].map((item, idx) => {
                  const yPos = idx * 44;
                  return `
                    <g transform="translate(0, ${yPos})">
                      <line x1="0" y1="44" x2="${CONTENT_W - 960 - 104}" y2="44" stroke="#f1f5f9" stroke-width="1"/>
                      <circle cx="8" cy="18" r="4" fill="${item[3]}"/>
                      <text x="24" y="15" font-family="'Segoe UI', monospace" font-size="10.5" font-weight="700" fill="#64748b">${item[0]}</text>
                      <text x="90" y="15" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#0f172a">${item[1]}</text>
                      <text x="24" y="32" font-family="'Segoe UI', sans-serif" font-size="11" fill="#334155">${item[2]}</text>
                    </g>
                  `;
                }).join('')}
              </g>
            </g>
          </g>
        </g>

        <!-- Bottom Row: Emergency Urgent Queue Table -->
        <g transform="translate(0, 555)">
          <rect width="${CONTENT_W - 64}" height="280" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <g transform="translate(24, 20)">
            <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900" fill="#0f172a">
              Antrean Tiket Prioritas Mendesak Butuh Disposisi Segera (SLA Respon &lt; 30 Menit)
            </text>
            
            <g transform="translate(0, 36)">
              <rect width="${CONTENT_W - 112}" height="32" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
              <text x="16" y="20" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">NO TIKET</text>
              <text x="140" y="20" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">WAKTU MASUK</text>
              <text x="260" y="20" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">LOKASI GEDUNG</text>
              <text x="490" y="20" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">URAIAN KERUSAKAN</text>
              <text x="820" y="20" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">PRIORITAS</text>
              <text x="960" y="20" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">SARAN REGU</text>
              <text x="${CONTENT_W - 200}" y="20" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">TINDAKAN</text>

              <!-- Rows -->
              ${[
                ['LAP-2026-092', '10 Menit Lalu', 'Gedung Dewi Sartika Lt. 4', 'AC bocor menetes ke instalasi stop kontak komputer', 'MENDESAK', 'Regu HVAC BPU'],
                ['LAP-2026-091', '18 Menit Lalu', 'Lab Biologi FMIPA', 'Kran cuci tangan kimia patah dan air meluap', 'TINGGI', 'Regu Sanitasi BPU'],
                ['LAP-2026-090', '25 Menit Lalu', 'Gedung Rektorat Sayap Timur', 'Listrik koridor padam total dan MCB utama panas', 'MENDESAK', 'Regu Listrik BPU']
              ].map((row, idx) => {
                const yPos = 32 + idx * 48;
                return `
                  <g transform="translate(0, ${yPos})">
                    <line x1="0" y1="48" x2="${CONTENT_W - 112}" y2="48" stroke="#f1f5f9" stroke-width="1"/>
                    <text x="16" y="28" font-family="'Segoe UI', monospace" font-size="11.5" font-weight="800" fill="#0f172a">${row[0]}</text>
                    <text x="140" y="28" font-family="'Segoe UI', sans-serif" font-size="11" fill="#ef4444" font-weight="700">⚠️ ${row[1]}</text>
                    <text x="260" y="28" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">${row[2]}</text>
                    <text x="490" y="28" font-family="'Segoe UI', sans-serif" font-size="11" fill="#475569">${row[3]}</text>
                    <g transform="translate(820, 14)">
                      ${renderBadge(0, 0, row[4], true)}
                    </g>
                    <text x="960" y="28" font-family="'Segoe UI', sans-serif" font-size="11" fill="#0f172a" font-weight="600">${row[5]}</text>
                    <g transform="translate(${CONTENT_W - 200}, 10)">
                      ${renderButton(0, 0, 120, 28, '⚡ Disposisi Cepat', true)}
                    </g>
                  </g>
                `;
              }).join('')}
            </g>
          </g>
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '20', 'Pusat Komando Operasional Super Admin', 'kalibra.unj.ac.id/admin/overview')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/admin/overview', content)}
</svg>`;

  await saveScreenPng('20-admin-dashboard', svg);
}

// Screen 21: Kelola Laporan Fasilitas & Disposisi Teknisi
export async function generateScreen21() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Kelola Laporan', adminMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Super Admin > Kelola Laporan & Disposisi', 'Super Admin BPU', 'Raden Sukmono, S.Kom.')}
      
      <g transform="translate(32, 70)">
        <g>
          <text x="0" y="22" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
            Master Pengelolaan Laporan Sarpras &amp; Disposisi
          </text>
          <text x="0" y="44" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#64748b">
            Verifikasi validitas aduan, alokasikan regu teknisi lapangan, dan tetapkan batas waktu SLA penanganan
          </text>

          <g transform="translate(${CONTENT_W - 320}, 4)">
            ${renderButton(0, 0, 140, 38, '📥 Unduh Rekap', false)}
            ${renderButton(150, 0, 140, 38, '+ Input Aduan', true)}
          </g>
        </g>

        <!-- Filter Row -->
        <g transform="translate(0, 65)">
          <rect width="${CONTENT_W - 64}" height="56" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          
          <g transform="translate(16, 10)">
            <rect width="280" height="36" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="23" font-family="'Segoe UI', sans-serif" font-size="12" fill="#94a3b8">🔍 Cari no tiket, pelapor, fasilitas...</text>
          </g>

          <g transform="translate(310, 10)">
            <rect width="180" height="36" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="23" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">Status: Semua Status ▾</text>
          </g>

          <g transform="translate(505, 10)">
            <rect width="180" height="36" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="23" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">Klaster: Kampus A ▾</text>
          </g>

          <g transform="translate(700, 10)">
            <rect width="180" height="36" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="23" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">Prioritas: Semua ▾</text>
          </g>
        </g>

        <!-- Base Table Behind Modal -->
        <g transform="translate(0, 135)">
          <rect width="${CONTENT_W - 64}" height="660" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          
          <rect width="${CONTENT_W - 64}" height="38" rx="8" fill="#f1f5f9"/>
          <text x="20" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">NO TIKET</text>
          <text x="140" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">TANGGAL</text>
          <text x="250" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">PELAPOR</text>
          <text x="420" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">LOKASI &amp; FASILITAS</text>
          <text x="740" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">REGU TEKNISI</text>
          <text x="940" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">PRIORITAS</text>
          <text x="1080" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">STATUS</text>
          <text x="${CONTENT_W - 140}" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">AKSI</text>

          <!-- Dimmed Rows behind modal -->
          ${[
            ['LAP-2026-092', '13 Nov 14:15', 'Ahmad Fauzi (Mhs FT)', 'Dewi Sartika Lt. 4 • AC Bocor', 'Belum Ditugaskan', 'TINGGI', 'MENUNGGU'],
            ['LAP-2026-091', '13 Nov 13:50', 'Siti Nurhaliza (Mhs FMIPA)', 'Hasjim Asj\'ari • Kran Air Patah', 'Regu Sanitasi', 'SEDANG', 'DITUGASKAN'],
            ['LAP-2026-090', '13 Nov 12:10', 'Dr. Budi Santoso (Dosen)', 'Lab IDB I • Panel Listrik Trip', 'Regu Listrik', 'TINGGI', 'DIKERJAKAN'],
            ['LAP-2026-089', '12 Nov 14:10', 'Dosen FT (NIP 1982...)', 'Lab Komputer Lt. 3 • Stop Kontak', 'Regu Listrik', 'SEDANG', 'SELESAI']
          ].map((r, idx) => {
            const yPos = 38 + idx * 56;
            return `
              <g transform="translate(0, ${yPos})" opacity="0.45">
                <line x1="0" y1="56" x2="${CONTENT_W - 64}" y2="56" stroke="#f1f5f9" stroke-width="1"/>
                <text x="20" y="32" font-family="'Segoe UI', monospace" font-size="11.5" font-weight="800" fill="#0f172a">${r[0]}</text>
                <text x="140" y="32" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">${r[1]}</text>
                <text x="250" y="32" font-family="'Segoe UI', sans-serif" font-size="11" fill="#334155">${r[2]}</text>
                <text x="420" y="32" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">${r[3]}</text>
                <text x="740" y="32" font-family="'Segoe UI', sans-serif" font-size="11" fill="#334155">${r[4]}</text>
                <text x="940" y="32" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#ef4444">${r[5]}</text>
                <text x="1080" y="32" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">${r[6]}</text>
                <g transform="translate(${CONTENT_W - 145}, 16)">
                  ${renderButton(0, 0, 70, 26, 'Disposisi', true)}
                </g>
              </g>
            `;
          }).join('')}
        </g>

        <!-- Floating Modal Overlay: Form Disposisi Penugasan Teknisi -->
        <g transform="translate(${CONTENT_W / 2 - 420}, 40)">
          <!-- Modal Shadow / Backdrop -->
          <rect x="-80" y="-30" width="940" height="780" rx="12" fill="rgba(15, 23, 42, 0.45)"/>
          
          <!-- Modal Window -->
          <rect width="840" height="710" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="2" filter="drop-shadow(0 15px 30px rgba(0,0,0,0.25))"/>
          
          <!-- Modal Header -->
          <path d="M 0,10 A 10,10 0 0,1 10,0 L 830,0 A 10,10 0 0,1 840,10 L 840,54 L 0,54 Z" fill="#0f172a"/>
          <text x="24" y="34" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="900" fill="#ffffff">
            ⚡ FORMULIR DISPOSISI PENUGASAN TEKNISI BPU
          </text>
          <text x="815" y="34" font-family="'Segoe UI', sans-serif" font-size="18" fill="#cbd5e1" text-anchor="end" font-weight="700">✕</text>

          <!-- Modal Body Content -->
          <g transform="translate(32, 75)">
            <!-- Ticket Info Summary Box -->
            <rect width="776" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
            <g transform="translate(18, 18)">
              <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">NO TIKET ADUAN:</text>
              <text x="140" y="16" font-family="'Segoe UI', monospace" font-size="13" font-weight="900" fill="#0f172a">LAP-2026-092</text>
              
              <text x="360" y="16" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">KLASTER KAMPUS:</text>
              <text x="480" y="16" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">Kampus A Rawamangun</text>

              <text x="0" y="44" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">LOKASI TEPAT:</text>
              <text x="140" y="44" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">Gedung Dewi Sartika Lt. 4, Ruang 402</text>

              <text x="360" y="44" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">PELAPOR SIVITAS:</text>
              <text x="480" y="44" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">Ahmad Fauzi (NIM 1519625001 • FT)</text>
            </g>

            <!-- Form Field 1: Pilih Regu Kerja Lapangan -->
            <g transform="translate(0, 115)">
              <text x="0" y="0" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">1. Pilih Divisi / Regu Teknisi BPU:</text>
              <rect y="10" width="776" height="42" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
              <text x="16" y="36" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="700" fill="#0f172a">
                Regu HVAC &amp; Tata Udara (Status: 1 Teknisi Siaga Tersedia)
              </text>
              <text x="750" y="36" font-family="'Segoe UI', sans-serif" font-size="12" fill="#64748b">▾</text>
            </g>

            <!-- Form Field 2: Pilih Teknisi Penanggung Jawab Utama (PIC) -->
            <g transform="translate(0, 190)">
              <text x="0" y="0" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">2. Tentukan Teknisi Utama Penanggung Jawab (PIC):</text>
              <rect y="10" width="776" height="42" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="16" y="36" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#0f172a">
                Bambang Haryanto (Koordinator HVAC • NIP 19840212...)
              </text>
              <text x="750" y="36" font-family="'Segoe UI', sans-serif" font-size="12" fill="#64748b">▾</text>
            </g>

            <!-- Form Field 3: Tingkat Prioritas & SLA Target -->
            <g transform="translate(0, 265)">
              <g>
                <text x="0" y="0" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">3. Tingkat Urgensi / Prioritas:</text>
                <rect y="10" width="375" height="42" rx="6" fill="#fee2e2" stroke="#ef4444" stroke-width="1.5"/>
                <circle cx="20" cy="31" r="5" fill="#ef4444"/>
                <text x="34" y="36" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="800" fill="#991b1b">
                  Prioritas Tinggi (Darurat Konslet)
                </text>
              </g>

              <g transform="translate(400, 0)">
                <text x="0" y="0" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">Target Waktu Penyelesaian (SLA):</text>
                <rect y="10" width="376" height="42" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
                <text x="16" y="36" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#0f172a">Maksimal 3 Jam Kerja (Sebelum 17:15)</text>
              </g>
            </g>

            <!-- Form Field 4: Instruksi Khusus untuk Teknisi Lapangan -->
            <g transform="translate(0, 340)">
              <text x="0" y="0" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">4. Instruksi Kerja Khusus / Catatan BPU:</text>
              <rect y="10" width="776" height="75" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="16" y="34" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
                Bawa tangga lipat 3 meter dan pompa pembersih drainase AC. Matikan saklar MCB lokal ruang 402 sebelum
              </text>
              <text x="16" y="54" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
                memeriksa kabel instalasi untuk mencegah resiko sengatan listrik.
              </text>
            </g>

            <!-- Checkbox Notifikasi WhatsApp -->
            <g transform="translate(0, 445)">
              <rect width="18" height="18" rx="4" fill="#0f172a"/>
              <text x="9" y="14" font-family="'Segoe UI', sans-serif" font-size="12" fill="#ffffff" text-anchor="middle">✓</text>
              <text x="30" y="14" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="600" fill="#0f172a">
                Kirim pesan notifikasi otomatis via WhatsApp Gateway ke teknisi Bambang Haryanto (+62 812-8889-xxxx)
              </text>
            </g>

            <!-- Modal Action Buttons -->
            <g transform="translate(0, 490)">
              ${renderButton(0, 0, 160, 46, 'Batal / Tutup', false)}
              ${renderButton(180, 0, 596, 46, '⚡ Konfirmasi Disposisi &amp; Tugaskan Teknisi Lapangan ➔', true)}
            </g>
          </g>
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '21', 'Kelola Laporan Fasilitas & Disposisi', 'kalibra.unj.ac.id/admin/laporan')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/admin/laporan', content)}
</svg>`;

  await saveScreenPng('21-admin-kelola-laporan', svg);
}

// Screen 22: Papan Kanban Operasional Multi-Regu Lapangan
export async function generateScreen22() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Papan Progres', adminMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Super Admin > Papan Kanban Lapangan', 'Super Admin BPU', 'Raden Sukmono, S.Kom.')}
      
      <g transform="translate(32, 70)">
        <g>
          <text x="0" y="22" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
            Papan Kanban Progres Operasional Seluruh Regu Lapangan
          </text>
          <text x="0" y="44" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#64748b">
            Visualisasi alur kerja real-time: Disposisi Tiket ➔ Penugasan Teknisi ➔ Pengerjaan Lapangan ➔ Validasi BAP Selesai
          </text>

          <!-- Regu Filter Switcher -->
          <g transform="translate(${CONTENT_W - 480}, 6)">
            <rect width="130" height="34" rx="4" fill="#0f172a"/>
            <text x="65" y="22" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#ffffff" text-anchor="middle">Semua Regu (24)</text>

            <rect x="140" y="0" width="95" height="34" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
            <text x="187" y="22" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#475569" text-anchor="middle">HVAC (12)</text>

            <rect x="245" y="0" width="95" height="34" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
            <text x="292" y="22" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#475569" text-anchor="middle">Listrik (8)</text>

            <rect x="350" y="0" width="95" height="34" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
            <text x="397" y="22" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#475569" text-anchor="middle">Sanitasi (4)</text>
          </g>
        </g>

        <!-- 4 Kanban Columns -->
        <g transform="translate(0, 68)">
          ${[
            { title: 'MENUNGGU DISPOSISI', count: '3', bg: '#f1f5f9', border: '#cbd5e1', color: '#0f172a' },
            { title: 'SUDAH DITUGASKAN', count: '5', bg: '#eff6ff', border: '#bfdbfe', color: '#2563eb' },
            { title: 'SEDANG DIKERJAKAN', count: '8', bg: '#fefce8', border: '#fef08a', color: '#ca8a04' },
            { title: 'SELESAI / REVIEW BAP', count: '14', bg: '#f0fdf4', border: '#bbf7d0', color: '#16a34a' }
          ].map((col, idx) => {
            const colW = (CONTENT_W - 64 - 48) / 4;
            const xPos = idx * (colW + 16);
            return `
              <g transform="translate(${xPos}, 0)">
                <!-- Column Background -->
                <rect width="${colW}" height="740" rx="8" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.2"/>
                
                <!-- Column Header -->
                <rect width="${colW}" height="42" rx="8" fill="${col.bg}" stroke="${col.border}" stroke-width="1"/>
                <text x="16" y="26" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="900" fill="${col.color}">
                  ${col.title}
                </text>
                <circle cx="${colW - 24}" cy="21" r="11" fill="${col.color}"/>
                <text x="${colW - 24}" y="25.5" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900" fill="#ffffff" text-anchor="middle">${col.count}</text>

                <!-- Sample Cards inside Columns -->
                ${idx === 0 ? `
                  <!-- Column 1: Menunggu Disposisi -->
                  <g transform="translate(12, 54)">
                    <rect width="${colW - 24}" height="140" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
                    <g transform="translate(14, 16)">
                      <text x="0" y="14" font-family="'Segoe UI', monospace" font-size="12" font-weight="800" fill="#0f172a">LAP-2026-092</text>
                      ${renderBadge(colW - 130, 0, 'Prioritas Tinggi', true)}
                      <text x="0" y="38" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">AC Bocor Menetes ke Meja</text>
                      <text x="0" y="56" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">Dewi Sartika Lt. 4 • Ruang 402</text>
                      <text x="0" y="74" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#475569">Pelapor: Ahmad Fauzi (Mhs FT)</text>
                      ${renderButton(0, 84, colW - 52, 28, '⚡ Disposisi Teknisi', true)}
                    </g>
                  </g>

                  <g transform="translate(12, 206)">
                    <rect width="${colW - 24}" height="140" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
                    <g transform="translate(14, 16)">
                      <text x="0" y="14" font-family="'Segoe UI', monospace" font-size="12" font-weight="800" fill="#0f172a">LAP-2026-093</text>
                      ${renderBadge(colW - 120, 0, 'Prioritas Sedang', false)}
                      <text x="0" y="38" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">Kaca Jendela Retak Koridor</text>
                      <text x="0" y="56" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">Gedung IDB II Lt. 2</text>
                      <text x="0" y="74" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#475569">Pelapor: Tendik FBS</text>
                      ${renderButton(0, 84, colW - 52, 28, '⚡ Disposisi Teknisi', true)}
                    </g>
                  </g>
                ` : ''}

                ${idx === 1 ? `
                  <!-- Column 2: Sudah Ditugaskan -->
                  <g transform="translate(12, 54)">
                    <rect width="${colW - 24}" height="155" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
                    <g transform="translate(14, 16)">
                      <text x="0" y="14" font-family="'Segoe UI', monospace" font-size="12" font-weight="800" fill="#0f172a">LAP-2026-091</text>
                      <text x="0" y="38" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">Kran Wastafel Toilet Patah</text>
                      <text x="0" y="56" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">Hasjim Asj'ari Lt. 1</text>
                      <line x1="0" y1="68" x2="${colW - 52}" y2="68" stroke="#f1f5f9" stroke-width="1"/>
                      <text x="0" y="86" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">Teknisi PIC:</text>
                      <text x="70" y="86" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">Dedi Supriadi (Sanitasi)</text>
                      <text x="0" y="104" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">Status Lapangan:</text>
                      <text x="95" y="104" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#2563eb">Menuju Lokasi</text>
                      <text x="0" y="126" font-family="'Segoe UI', sans-serif" font-size="10" fill="#94a3b8">SLA: Sisa 2 Jam 15 Mnt</text>
                    </g>
                  </g>
                ` : ''}

                ${idx === 2 ? `
                  <!-- Column 3: Sedang Dikerjakan -->
                  <g transform="translate(12, 54)">
                    <rect width="${colW - 24}" height="170" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
                    <g transform="translate(14, 16)">
                      <text x="0" y="14" font-family="'Segoe UI', monospace" font-size="12" font-weight="800" fill="#0f172a">LAP-2026-090</text>
                      <text x="0" y="38" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">MCB Panel Listrik Koridor Trip</text>
                      <text x="0" y="56" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">Lab IDB I Lt. 3</text>
                      <line x1="0" y1="68" x2="${colW - 52}" y2="68" stroke="#f1f5f9" stroke-width="1"/>
                      <text x="0" y="86" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">Teknisi PIC:</text>
                      <text x="70" y="86" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">Sutrisno, A.Md.</text>
                      <text x="0" y="104" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">Progres Fisik:</text>
                      <text x="80" y="104" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#ca8a04">Penggantian Saklar (65%)</text>
                      
                      <!-- Mini Progress bar -->
                      <rect y="114" width="${colW - 52}" height="6" rx="3" fill="#f1f5f9"/>
                      <rect y="114" width="${(colW - 52) * 0.65}" height="6" rx="3" fill="#ca8a04"/>
                      
                      <text x="0" y="138" font-family="'Segoe UI', sans-serif" font-size="10" fill="#16a34a" font-weight="600">Mulai: 13:10 WIB (Berjalan 45m)</text>
                    </g>
                  </g>
                ` : ''}

                ${idx === 3 ? `
                  <!-- Column 4: Selesai / Review BAP -->
                  <g transform="translate(12, 54)">
                    <rect width="${colW - 24}" height="160" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
                    <g transform="translate(14, 16)">
                      <text x="0" y="14" font-family="'Segoe UI', monospace" font-size="12" font-weight="800" fill="#0f172a">LAP-2026-089</text>
                      <text x="0" y="38" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">Stop Kontak Konslet Terbakar</text>
                      <text x="0" y="56" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">Lab Komputer FT Lt. 3</text>
                      <line x1="0" y1="68" x2="${colW - 52}" y2="68" stroke="#f1f5f9" stroke-width="1"/>
                      <text x="0" y="86" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">BAP Lapangan:</text>
                      <text x="85" y="86" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#16a34a">Lengkap + Foto Bukti</text>
                      <text x="0" y="104" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">Rating Pelapor:</text>
                      <text x="85" y="104" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">★★★★★ (5.0)</text>
                      ${renderButton(0, 116, colW - 52, 28, 'Verifikasi &amp; Arsipkan', false)}
                    </g>
                  </g>
                ` : ''}
              </g>
            `;
          }).join('')}
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '22', 'Papan Kanban Operasional Multi-Regu', 'kalibra.unj.ac.id/admin/kanban')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/admin/kanban', content)}
</svg>`;

  await saveScreenPng('22-admin-kanban', svg);
}

// Screen 23: Manajemen Pengguna & Hak Akses Sistem
export async function generateScreen23() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Manajemen Pengguna', adminMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Super Admin > Manajemen Pengguna & Hak Akses', 'Super Admin BPU', 'Raden Sukmono, S.Kom.')}
      
      <g transform="translate(32, 70)">
        <g>
          <text x="0" y="22" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
            Manajemen Pengguna &amp; Kontrol Akses Berbasis Peran (RBAC)
          </text>
          <text x="0" y="44" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#64748b">
            Kelola hak akses entitas sistem (CRUD Akun Sivitas, Akun Teknisi BPU, Pimpinan, dan Log Sesi)
          </text>

          <g transform="translate(${CONTENT_W - 360}, 4)">
            ${renderButton(0, 0, 150, 38, '📥 Ekspor Akun', false)}
            ${renderButton(160, 0, 140, 38, '+ Tambah Akun', true)}
          </g>
        </g>

        <!-- Role Tabs -->
        <g transform="translate(0, 68)">
          <rect width="210" height="38" rx="6" fill="#0f172a"/>
          <text x="105" y="24" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">
            Semua Pengguna (1.872)
          </text>

          <rect x="220" y="0" width="200" height="38" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="320" y="24" font-family="'Segoe UI', sans-serif" font-size="12" fill="#475569" text-anchor="middle">
            Sivitas Pelapor (1.842)
          </text>

          <rect x="430" y="0" width="180" height="38" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="520" y="24" font-family="'Segoe UI', sans-serif" font-size="12" fill="#475569" text-anchor="middle">
            Teknisi BPU (18)
          </text>

          <rect x="620" y="0" width="180" height="38" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="710" y="24" font-family="'Segoe UI', sans-serif" font-size="12" fill="#475569" text-anchor="middle">
            Pimpinan &amp; Admin (12)
          </text>
        </g>

        <!-- Search & Filter Bar -->
        <g transform="translate(0, 118)">
          <rect width="${CONTENT_W - 64}" height="52" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <g transform="translate(16, 8)">
            <rect width="320" height="36" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="23" font-family="'Segoe UI', sans-serif" font-size="12" fill="#94a3b8">🔍 Cari nama, NIM, NIP, email...</text>
          </g>

          <g transform="translate(350, 8)">
            <rect width="180" height="36" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="23" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">Role: Semua Role ▾</text>
          </g>

          <g transform="translate(545, 8)">
            <rect width="180" height="36" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="23" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">Status: Aktif ▾</text>
          </g>
        </g>

        <!-- Base Table Behind Modal -->
        <g transform="translate(0, 182)">
          <rect width="${CONTENT_W - 64}" height="640" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          
          <rect width="${CONTENT_W - 64}" height="38" rx="8" fill="#f1f5f9"/>
          <text x="20" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">NAMA LENGKAP</text>
          <text x="240" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">IDENTITAS / NIM / NIP</text>
          <text x="440" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">EMAIL RESMI KAMPUS</text>
          <text x="680" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">EMAIL KONTAK / OTP</text>
          <text x="920" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">ROLE SISTEM</text>
          <text x="1080" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">STATUS</text>
          <text x="${CONTENT_W - 140}" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">AKSI CRUD</text>

          <!-- Table Rows with Dimmed Background for Modal Pop-up -->
          ${[
            ['Ahmad Fauzi', '1519625001 (Mhs)', 'ahmadfauzi@mhs.unj.ac.id', 'ahmad.fauzi99@gmail.com', 'Pelapor Sivitas', 'AKTIF'],
            ['Bambang Haryanto', '198402122008 (Teknisi)', 'bambang.h@unj.ac.id', 'bambang.tech@gmail.com', 'Teknisi Lapangan', 'AKTIF'],
            ['Dr. Ir. H. Sudirman, M.T.', '196805141994 (WR II)', 'sudirman@unj.ac.id', 'sudirman.wr2@gmail.com', 'Pimpinan / BPU', 'AKTIF'],
            ['Raden Sukmono, S.Kom.', '198907232014 (Admin)', 'sukmono@unj.ac.id', 'raden.sukmono@gmail.com', 'Super Admin', 'AKTIF'],
            ['Sutrisno, A.Md.', '198611042010 (Teknisi)', 'sutrisno.listrik@unj.ac.id', 'sutrisno86@gmail.com', 'Teknisi Lapangan', 'AKTIF']
          ].map((r, idx) => {
            const yPos = 38 + idx * 56;
            return `
              <g transform="translate(0, ${yPos})" opacity="0.45">
                <line x1="0" y1="56" x2="${CONTENT_W - 64}" y2="56" stroke="#f1f5f9" stroke-width="1"/>
                <text x="20" y="32" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">${r[0]}</text>
                <text x="240" y="32" font-family="'Segoe UI', monospace" font-size="11.5" fill="#334155">${r[1]}</text>
                <text x="440" y="32" font-family="'Segoe UI', sans-serif" font-size="11" fill="#0f172a">${r[2]}</text>
                <text x="680" y="32" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">${r[3]}</text>
                <g transform="translate(920, 16)">
                  ${renderBadge(0, 0, r[4], r[4].includes('Super Admin'))}
                </g>
                <g transform="translate(1080, 18)">
                  <rect width="65" height="22" rx="4" fill="#f0fdf4" stroke="#86efac" stroke-width="1"/>
                  <text x="32" y="15" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="800" fill="#16a34a" text-anchor="middle">${r[5]}</text>
                </g>
                <g transform="translate(${CONTENT_W - 145}, 16)">
                  <rect width="28" height="26" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
                  <text x="14" y="17" font-family="'Segoe UI', sans-serif" font-size="11" fill="#0f172a" text-anchor="middle">✎</text>
                  <rect x="34" y="0" width="28" height="26" rx="4" fill="#fee2e2" stroke="#fca5a5" stroke-width="1"/>
                  <text x="48" y="17" font-family="'Segoe UI', sans-serif" font-size="11" fill="#dc2626" text-anchor="middle">🗑</text>
                </g>
              </g>
            `;
          }).join('')}
        </g>

        <!-- Floating Modal Overlay: Form Tambah Personel Teknisi BPU Baru -->
        <g transform="translate(${CONTENT_W / 2 - 400}, 20)">
          <rect x="-80" y="-20" width="900" height="780" rx="12" fill="rgba(15, 23, 42, 0.45)"/>
          
          <rect width="800" height="710" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="2" filter="drop-shadow(0 15px 30px rgba(0,0,0,0.25))"/>
          
          <!-- Modal Top Header -->
          <path d="M 0,10 A 10,10 0 0,1 10,0 L 790,0 A 10,10 0 0,1 800,10 L 800,54 L 0,54 Z" fill="#0f172a"/>
          <text x="24" y="34" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="900" fill="#ffffff">
            ➕ TAMBAH DATA PERSONEL TEKNISI BPU BARU
          </text>
          <text x="775" y="34" font-family="'Segoe UI', sans-serif" font-size="18" fill="#cbd5e1" text-anchor="end" font-weight="700">✕</text>

          <!-- Modal Body Form -->
          <g transform="translate(32, 75)">
            <g transform="translate(0, 10)">
              ${renderInput(0, 0, 736, 42, 'Nama Lengkap Personel Teknisi:', 'Contoh: Hendra Kusuma, A.Md.')}
            </g>

            <g transform="translate(0, 85)">
              <g>
                ${renderInput(0, 0, 355, 42, 'Nomor Induk Pegawai (NIP / NIK):', '199208152024...')}
              </g>
              <g transform="translate(380, 0)">
                <text x="0" y="-6" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">Divisi / Regu Spesialisasi:</text>
                <rect width="356" height="42" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
                <text x="14" y="26" font-family="'Segoe UI', sans-serif" font-size="12" fill="#0f172a">Regu HVAC &amp; Tata Udara ▾</text>
              </g>
            </g>

            <g transform="translate(0, 160)">
              <g>
                ${renderInput(0, 0, 355, 42, 'Email Resmi BPU (@unj.ac.id):', 'hendra.k@unj.ac.id')}
              </g>
              <g transform="translate(380, 0)">
                ${renderInput(0, 0, 356, 42, 'Nomor WhatsApp Lapangan:', '+62 813-1234-5678')}
              </g>
            </g>

            <g transform="translate(0, 235)">
              <text x="0" y="-6" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">Wilayah Penugasan Utama:</text>
              <rect width="736" height="42" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="14" y="26" font-family="'Segoe UI', sans-serif" font-size="12" fill="#0f172a">Kampus A Rawamangun (Prioritas Gedung Dewi Sartika &amp; IDB) ▾</text>
            </g>

            <g transform="translate(0, 310)">
              <g>
                ${renderInput(0, 0, 355, 42, 'Kata Sandi Awal Akun:', '••••••••••••')}
              </g>
              <g transform="translate(380, 0)">
                <text x="0" y="-6" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">Role Hak Akses:</text>
                <rect width="356" height="42" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
                <text x="14" y="26" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">Teknisi Lapangan (RBAC RU Laporan)</text>
              </g>
            </g>

            <!-- Role Scope Information Box -->
            <g transform="translate(0, 385)">
              <rect width="736" height="90" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
              <g transform="translate(18, 16)">
                <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">
                  Hak Akses Matriks CRUD Teknisi:
                </text>
                <text x="0" y="38" font-family="'Segoe UI', sans-serif" font-size="11" fill="#334155">
                  • Dapat melihat aduan yang ditugaskan kepadanya (Read Laporan)
                </text>
                <text x="0" y="56" font-family="'Segoe UI', sans-serif" font-size="11" fill="#334155">
                  • Dapat memperbarui status lapangan &amp; mengunggah Berita Acara Perbaikan (Update Laporan)
                </text>
                <text x="0" y="74" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
                  • Tidak dapat menghapus tiket (Delete dilarang) demi integritas audit BPU.
                </text>
              </g>
            </g>

            <!-- Buttons -->
            <g transform="translate(0, 505)">
              ${renderButton(0, 0, 160, 46, 'Batal', false)}
              ${renderButton(180, 0, 556, 46, 'Simpan Data Teknisi &amp; Kirim Kredensial Aktivasi ➔', true)}
            </g>
          </g>
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '23', 'Manajemen Pengguna & Hak Akses', 'kalibra.unj.ac.id/admin/users')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/admin/users', content)}
</svg>`;

  await saveScreenPng('23-admin-users', svg);
}

// Screen 24: Helpdesk Layanan Operasional BPU
export async function generateScreen24() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Helpdesk Layanan', adminMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Super Admin > Helpdesk Operasional & SOP BPU', 'Super Admin BPU', 'Raden Sukmono, S.Kom.')}
      
      <g transform="translate(32, 70)">
        <g>
          <text x="0" y="22" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
            Helpdesk Operasional &amp; Basis Pengetahuan SOP BPU
          </text>
          <text x="0" y="44" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#64748b">
            Panduan penanganan situasi darurat, prosedur eskalasi pihak ketiga/vendor luar, dan FAQ operasional sistem KALIBRA
          </text>
        </g>

        <!-- Chat Container -->
        <g transform="translate(0, 68)">
          <rect width="${CONTENT_W - 64}" height="740" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          
          <g transform="translate(32, 24)">
            <!-- User Prompt (Admin) -->
            <g transform="translate(${CONTENT_W - 760}, 0)">
              <rect width="630" height="74" rx="8" fill="#0f172a"/>
              <text x="24" y="28" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#ffffff">
                Bagaimana SOP jika teknisi lapangan menemukan kerusakan berat yang
              </text>
              <text x="24" y="50" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#ffffff">
                memerlukan pengadaan suku cadang khusus dan persetujuan PPK BPU?
              </text>
              <text x="610" y="66" font-family="'Segoe UI', sans-serif" font-size="10" fill="#94a3b8" text-anchor="end">14:22 • Terkirim</text>
            </g>

            <!-- AI Bot Response -->
            <g transform="translate(0, 95)">
              <circle cx="20" cy="20" r="16" fill="#0f172a"/>
              <text x="20" y="25" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900" fill="#ffffff" text-anchor="middle">AI</text>
              
              <g transform="translate(50, 0)">
                <rect width="1050" height="340" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
                <g transform="translate(24, 24)">
                  <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="900" fill="#0f172a">
                    Prosedur Operasional Standar (SOP) Eskalasi Kerusakan Berat &amp; Pengadaan Sparepart:
                  </text>
                  
                  <text x="0" y="44" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
                    Jika teknisi mendeteksi kerusakan yang melampaui persediaan darurat gudang BPU:
                  </text>

                  <text x="0" y="72" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
                    1. <tspan font-weight="700">Penerbitan Berita Acara Kerusakan (BAK):</tspan> Teknisi lapangan wajib mengambil foto detail komponen rusak dan mengunggahnya pada menu BAP dengan status "Perlu Suku Cadang Luar".
                  </text>

                  <text x="0" y="98" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
                    2. <tspan font-weight="700">Ubah Status Tiket ke Eskalasi Pengadaan:</tspan> Super Admin mengunci tiket pada status "Dalam Pengadaan PPK" agar SLA tidak terhitung terlambat.
                  </text>

                  <text x="0" y="124" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
                    3. <tspan font-weight="700">Persetujuan PPK / Wakil Rektor II:</tspan> Sistem KALIBRA akan otomatis meneruskan notifikasi persetujuan biaya ke dashboard Pimpinan BPU.
                  </text>

                  <text x="0" y="150" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
                    4. <tspan font-weight="700">Notifikasi Pelapor Sivitas:</tspan> Sivitas pelapor akan menerima pemberitahuan transparan bahwa perbaikan sedang menunggu suku cadang resmi kampus.
                  </text>

                  <g transform="translate(0, 190)">
                    ${renderButton(0, 0, 230, 36, '📄 Unduh Template Dokumen BAK', true)}
                    ${renderButton(245, 0, 240, 36, '🔗 Buka Form Eskalasi Tiket Manual', false)}
                  </g>
                </g>
              </g>
            </g>

            <!-- Quick Suggestions -->
            <g transform="translate(50, 480)">
              <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#64748b">
                Topik Panduan Operasional BPU:
              </text>
              <g transform="translate(0, 26)">
                ${renderBadge(0, 0, 'Alur Penggantian Teknisi Berhalangan', false)}
                ${renderBadge(260, 0, 'Konfigurasi Notifikasi WhatsApp Gateway', false)}
                ${renderBadge(550, 0, 'SOP Penanganan Korsleting Listrik Darurat', false)}
              </g>
            </g>

            <!-- Input Box -->
            <g transform="translate(50, 570)">
              ${renderInput(0, 0, CONTENT_W - 270, 52, '', 'Tanyakan SOP operasional, alur disposisi eskalasi, atau prosedur K3 kampus...')}
              ${renderButton(CONTENT_W - 250, 0, 134, 52, 'Kirim ➔', true)}
            </g>
          </g>
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '24', 'Helpdesk Layanan Operasional BPU', 'kalibra.unj.ac.id/admin/ai-chat')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/admin/ai-chat', content)}
</svg>`;

  await saveScreenPng('24-admin-helpdesk', svg);
}
