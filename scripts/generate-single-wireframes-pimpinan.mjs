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

const pimpinanMenu = [
  'Dashboard KPI',
  'Monitoring Laporan',
  'Direktori Sivitas & Tim',
  'Helpdesk Eksekutif',
  'Notifikasi',
  'Profil Saya'
];

// Screen 16: Dashboard Eksekutif & KPI Fasilitas Kampus
export async function generateScreen16() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Dashboard KPI', pimpinanMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Pimpinan > Dashboard Eksekutif', 'Wakil Rektor II / BPU', 'Dr. Ir. H. Sudirman, M.T.')}
      
      <g transform="translate(32, 70)">
        <!-- Executive Header & Date Range -->
        <g>
          <text x="0" y="22" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
            Executive Summary: Performa Fasilitas &amp; Pemeliharaan Kampus UNJ
          </text>
          <text x="0" y="44" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#64748b">
            Laporan Konsolidasi 3 Klaster Kampus (Rawamangun Kampus A, Halimun Kampus B, Setiabudi Kampus E) • Periode: Tahun 2026
          </text>
          
          <g transform="translate(${CONTENT_W - 380}, 0)">
            <rect width="316" height="38" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="24" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#334155">📅 01 Jan 2026 - 13 Nov 2026 (YTD)</text>
            <rect x="230" y="5" width="80" height="28" rx="4" fill="#0f172a"/>
            <text x="270" y="23" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#ffffff" text-anchor="middle">Ubah Filter</text>
          </g>
        </g>

        <!-- 4 KPI Cards -->
        <g transform="translate(0, 65)">
          ${renderMetricCard(0, 0, (CONTENT_W - 110) / 4, 105, 'TOTAL LAPORAN MASUK', '1.428', '▲ +12% dibanding semester lalu')}
          ${renderMetricCard((CONTENT_W - 110) / 4 + 16, 0, (CONTENT_W - 110) / 4, 105, 'TINGKAT KEPATUHAN SLA', '94.2%', 'Target Rektorat min. 90.0% (Tercapai)')}
          ${renderMetricCard(((CONTENT_W - 110) / 4) * 2 + 32, 0, (CONTENT_W - 110) / 4, 105, 'DURASI RATA-RATA SELESAI', '3.8 Jam', '▼ Membaik 0.5 jam dari bulan lalu')}
          ${renderMetricCard(((CONTENT_W - 110) / 4) * 3 + 48, 0, (CONTENT_W - 110) / 4, 105, 'INDEKS KEPUASAN (CSAT)', '4.85 / 5', '★ 892 responden sivitas puas')}
        </g>

        <!-- Charts Row: Monthly Trend & Category Distribution -->
        <g transform="translate(0, 195)">
          <!-- Chart 1: Tren Bulanan -->
          <g>
            <rect width="920" height="320" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
            <g transform="translate(24, 24)">
              <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900" fill="#0f172a">
                Tren Volume Laporan Fasilitas per Bulan (2026)
              </text>
              <text x="0" y="34" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
                Grafik perbandingan laporan masuk vs penyelesaian tepat waktu oleh BPU
              </text>
              
              <!-- Legend -->
              <circle cx="700" cy="18" r="4" fill="#0f172a"/>
              <text x="712" y="22" font-family="'Segoe UI', sans-serif" font-size="11" fill="#334155">Laporan Selesai</text>
              <circle cx="810" cy="18" r="4" fill="#94a3b8"/>
              <text x="822" y="22" font-family="'Segoe UI', sans-serif" font-size="11" fill="#334155">Laporan Masuk</text>

              <!-- Chart Visual (Grid & Bars) -->
              <g transform="translate(40, 60)">
                <!-- Y Axis lines -->
                <line x1="0" y1="0" x2="820" y2="0" stroke="#f1f5f9" stroke-width="1"/>
                <text x="-12" y="4" font-family="'Segoe UI', sans-serif" font-size="10" fill="#94a3b8" text-anchor="end">200</text>
                
                <line x1="0" y1="50" x2="820" y2="50" stroke="#f1f5f9" stroke-width="1"/>
                <text x="-12" y="54" font-family="'Segoe UI', sans-serif" font-size="10" fill="#94a3b8" text-anchor="end">150</text>
                
                <line x1="0" y1="100" x2="820" y2="100" stroke="#f1f5f9" stroke-width="1"/>
                <text x="-12" y="104" font-family="'Segoe UI', sans-serif" font-size="10" fill="#94a3b8" text-anchor="end">100</text>
                
                <line x1="0" y1="150" x2="820" y2="150" stroke="#f1f5f9" stroke-width="1"/>
                <text x="-12" y="154" font-family="'Segoe UI', sans-serif" font-size="10" fill="#94a3b8" text-anchor="end">50</text>
                
                <line x1="0" y1="200" x2="820" y2="200" stroke="#cbd5e1" stroke-width="1.2"/>
                <text x="-12" y="204" font-family="'Segoe UI', sans-serif" font-size="10" fill="#94a3b8" text-anchor="end">0</text>

                <!-- Month Bars (Jan - Nov) -->
                ${['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov'].map((m, idx) => {
                  const xPos = idx * 72 + 20;
                  const heights = [90, 110, 140, 130, 95, 80, 100, 160, 175, 185, 150];
                  const selHeights = [85, 104, 132, 125, 90, 78, 96, 152, 168, 174, 142];
                  const hVal = heights[idx];
                  const sVal = selHeights[idx];
                  return `
                    <g transform="translate(${xPos}, 0)">
                      <rect x="0" y="${200 - hVal}" width="22" height="${hVal}" rx="3" fill="#cbd5e1"/>
                      <rect x="25" y="${200 - sVal}" width="22" height="${sVal}" rx="3" fill="#0f172a"/>
                      <text x="23" y="218" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b" text-anchor="middle">${m}</text>
                    </g>
                  `;
                }).join('')}
              </g>
            </g>
          </g>

          <!-- Chart 2: Komposisi Kategori Kerusakan -->
          <g transform="translate(940, 0)">
            <rect width="${CONTENT_W - 940 - 64}" height="320" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
            <g transform="translate(24, 24)">
              <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900" fill="#0f172a">
                Distribusi Kategori Fasilitas
              </text>
              <text x="0" y="34" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
                Persentase beban aduan per bidang teknis
              </text>

              <!-- Donut Representation -->
              <g transform="translate(110, 150)">
                <circle cx="0" cy="0" r="85" fill="none" stroke="#e2e8f0" stroke-width="32"/>
                <circle cx="0" cy="0" r="85" fill="none" stroke="#0f172a" stroke-width="32" stroke-dasharray="224 534" stroke-dashoffset="0"/>
                <circle cx="0" cy="0" r="85" fill="none" stroke="#475569" stroke-width="32" stroke-dasharray="139 534" stroke-dashoffset="-224"/>
                <circle cx="0" cy="0" r="85" fill="none" stroke="#94a3b8" stroke-width="32" stroke-dasharray="96 534" stroke-dashoffset="-363"/>
                <circle cx="0" cy="0" r="85" fill="none" stroke="#cbd5e1" stroke-width="32" stroke-dasharray="75 534" stroke-dashoffset="-459"/>
                
                <text x="0" y="-4" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a" text-anchor="middle">1.428</text>
                <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b" text-anchor="middle">Total Kasus</text>
              </g>

              <!-- Legends on right side -->
              <g transform="translate(250, 70)">
                <rect x="0" y="0" width="14" height="14" rx="3" fill="#0f172a"/>
                <text x="24" y="12" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">AC &amp; Pendingin Ruang</text>
                <text x="24" y="28" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">42% • 600 laporan</text>

                <rect x="0" y="45" width="14" height="14" rx="3" fill="#475569"/>
                <text x="24" y="57" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">Kelistrikan &amp; Panel</text>
                <text x="24" y="73" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">26% • 371 laporan</text>

                <rect x="0" y="90" width="14" height="14" rx="3" fill="#94a3b8"/>
                <text x="24" y="102" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">Sanitasi &amp; Plumbing</text>
                <text x="24" y="118" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">18% • 257 laporan</text>

                <rect x="0" y="135" width="14" height="14" rx="3" fill="#cbd5e1"/>
                <text x="24" y="147" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">Sipil, Mebel &amp; Pintu</text>
                <text x="24" y="163" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">14% • 200 laporan</text>
              </g>
            </g>
          </g>
        </g>

        <!-- Bottom Row: Top Damaged Buildings Table & Preventative Maintenance Strategy -->
        <g transform="translate(0, 535)">
          <rect width="${CONTENT_W - 64}" height="320" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <g transform="translate(24, 24)">
            <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900" fill="#0f172a">
              Analisis Titik Rawan Sarpras per Gedung Kampus (Prioritas Rehabilitasi)
            </text>
            <text x="0" y="34" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
              Pemetaan gedung dengan frekuensi keluhan sarpras tertinggi untuk rencana penganggaran preventif tahun berjalan
            </text>

            <g transform="translate(0, 55)">
              <!-- Table Header -->
              <rect width="${CONTENT_W - 112}" height="34" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
              <text x="16" y="22" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">NAMA LOKASI GEDUNG</text>
              <text x="320" y="22" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">KLASTER KAMPUS</text>
              <text x="490" y="22" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">TOTAL ADUAN</text>
              <text x="640" y="22" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">ISU DOMINAN</text>
              <text x="890" y="22" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">SLA TEPAT WAKTU</text>
              <text x="${CONTENT_W - 250}" y="22" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">STATUS REKOMENDASI BPU</text>

              <!-- Rows -->
              ${[
                ['Gedung Dewi Sartika (FT)', 'Kampus A Rawamangun', '312 Kasus', 'AC Sentral & Kebocoran Pipa', '93.5%', 'Peremajaan Unit Freon Inverter'],
                ['Gedung Hasjim Asj\'ari (FIP)', 'Kampus A Rawamangun', '248 Kasus', 'Kran Wastafel & Pompa Toilet', '95.1%', 'Instalasi Pipa Tekanan Tinggi'],
                ['Gedung IDB I (Laboratorium Sains)', 'Kampus A Rawamangun', '194 Kasus', 'Panel Listrik & Stop Kontak Trip', '97.4%', 'Penyeimbangan Beban Trafo Lab'],
                ['Gedung Daksinapati (FIP/FIS)', 'Kampus A Rawamangun', '168 Kasus', 'Engsel Pintu & Meja Kelas Rusak', '91.8%', 'Pengadaan Mebel Bersama'],
                ['Kompleks Fakultas Ilmu Olahraga', 'Kampus B Halimun', '142 Kasus', 'Penerangan GOR & Pompa Lapangan', '96.2%', 'Konversi Lampu LED Floodlight']
              ].map((r, idx) => {
                const yPos = 34 + idx * 36;
                return `
                  <g transform="translate(0, ${yPos})">
                    <line x1="0" y1="36" x2="${CONTENT_W - 112}" y2="36" stroke="#f1f5f9" stroke-width="1"/>
                    <text x="16" y="23" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">${r[0]}</text>
                    <text x="320" y="23" font-family="'Segoe UI', sans-serif" font-size="11" fill="#475569">${r[1]}</text>
                    <text x="490" y="23" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">${r[2]}</text>
                    <text x="640" y="23" font-family="'Segoe UI', sans-serif" font-size="11" fill="#475569">${r[3]}</text>
                    <text x="890" y="23" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#16a34a">${r[4]}</text>
                    <g transform="translate(${CONTENT_W - 250}, 6)">
                      <rect width="180" height="24" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.8"/>
                      <text x="90" y="16" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155" text-anchor="middle">${r[5]}</text>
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
  ${renderStandaloneHeader(WIDTH, '16', 'Dashboard Eksekutif & KPI Fasilitas', 'kalibra.unj.ac.id/pimpinan/overview')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/pimpinan/overview', content)}
</svg>`;

  await saveScreenPng('16-pimpinan-dashboard', svg);
}

// Screen 17: Monitoring Laporan Fasilitas & Ekspor Rekapitulasi
export async function generateScreen17() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Monitoring Laporan', pimpinanMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Pimpinan > Monitoring Laporan Kampus', 'Wakil Rektor II / BPU', 'Dr. Ir. H. Sudirman, M.T.')}
      
      <g transform="translate(32, 70)">
        <!-- Header & Action Buttons -->
        <g>
          <text x="0" y="22" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
            Monitoring Menyeluruh Laporan Fasilitas Kampus
          </text>
          <text x="0" y="44" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#64748b">
            Rekapitulasi berkas aduan, waktu respon regu teknisi, kepuasan sivitas, dan riwayat penyelesaian BPU
          </text>
          
          <g transform="translate(${CONTENT_W - 440}, 0)">
            ${renderButton(0, 4, 175, 42, '📊 Ekspor Rekap Excel', false)}
            ${renderButton(185, 4, 185, 42, '📥 Cetak Laporan PDF', true)}
          </g>
        </g>

        <!-- Multi-Filter Toolbar -->
        <g transform="translate(0, 68)">
          <rect width="${CONTENT_W - 64}" height="62" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          
          <!-- Search box -->
          <g transform="translate(18, 12)">
            <rect width="280" height="38" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="24" font-family="'Segoe UI', sans-serif" font-size="12" fill="#94a3b8">🔍 Cari tiket, lokasi, teknisi...</text>
          </g>

          <!-- Filter Dropdown 1: Klaster Kampus -->
          <g transform="translate(315, 12)">
            <rect width="180" height="38" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="24" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">Kampus: Semua Kampus ▾</text>
          </g>

          <!-- Filter Dropdown 2: Kategori Kerusakan -->
          <g transform="translate(510, 12)">
            <rect width="180" height="38" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="24" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">Kategori: Semua ▾</text>
          </g>

          <!-- Filter Dropdown 3: Status Laporan -->
          <g transform="translate(705, 12)">
            <rect width="160" height="38" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="24" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">Status: Selesai ▾</text>
          </g>

          <!-- Filter Date Range -->
          <g transform="translate(880, 12)">
            <rect width="220" height="38" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="24" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#334155">📅 01 Nov 2026 - 13 Nov 2026</text>
          </g>

          <g transform="translate(${CONTENT_W - 240}, 12)">
            ${renderButton(0, 0, 150, 38, 'Terapkan Filter', true)}
          </g>
        </g>

        <!-- Comprehensive Data Table -->
        <g transform="translate(0, 146)">
          <rect width="${CONTENT_W - 64}" height="640" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          
          <!-- Table Header -->
          <rect width="${CONTENT_W - 64}" height="42" rx="8" fill="#f1f5f9"/>
          <text x="20" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">NO TIKET</text>
          <text x="150" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">TANGGAL</text>
          <text x="260" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">IDENTITAS PELAPOR</text>
          <text x="440" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">LOKASI &amp; FASILITAS</text>
          <text x="730" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">TIM TEKNISI</text>
          <text x="940" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">DURASI KERJA</text>
          <text x="1080" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">STATUS TIKET</text>
          <text x="1240" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">CSAT RATING</text>
          <text x="${CONTENT_W - 130}" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569">DETAIL</text>

          <!-- Table Rows (8 sample items) -->
          ${[
            ['LAP-2026-089', '12 Nov 2026, 14:10', 'Dosen FT (NIP 1982...)', 'Lab Komputer Lt. 3 • Stop Kontak Konslet', 'Regu Listrik (Sutrisno)', '1j 15m', 'SELESAI', '★★★★★ (5.0)', 'Lihat BAP'],
            ['LAP-2026-088', '12 Nov 2026, 09:25', 'Mhs FMIPA (1312...)', 'Gedung Hasjim Asj\'ari • Kran Wastafel Mampet', 'Regu Sanitasi (Dedi S.)', '2j 30m', 'SELESAI', '★★★★☆ (4.5)', 'Lihat BAP'],
            ['LAP-2026-087', '11 Nov 2026, 16:00', 'Tendik BPU (NIP 1979...)', 'Rektorat Lt. 2 • AC Sentral Berisik', 'Regu HVAC (Bambang H.)', '4j 00m', 'SELESAI', '★★★★★ (5.0)', 'Lihat BAP'],
            ['LAP-2026-086', '11 Nov 2026, 11:15', 'Mhs FIS (1401...)', 'Teater Perpustakaan • Proyektor Mati Total', 'Regu IT & Multimedia', '0j 45m', 'SELESAI', '★★★★★ (5.0)', 'Lihat BAP'],
            ['LAP-2026-085', '10 Nov 2026, 13:40', 'Dosen FE (NIP 1985...)', 'Gedung K Kampus A • Plafon Gypsum Retak', 'Regu Sipil & Mebel', '1 Hari', 'SELESAI', '★★★★★ (4.8)', 'Lihat BAP'],
            ['LAP-2026-084', '10 Nov 2026, 08:30', 'Mhs FBS (1209...)', 'Gedung Sertifikasi Guru • Lampu Koridor Padam', 'Regu Listrik (Sutrisno)', '1j 10m', 'SELESAI', '★★★★★ (5.0)', 'Lihat BAP'],
            ['LAP-2026-083', '09 Nov 2026, 15:20', 'Tendik Pascasarjana', 'Gedung Pasca Kampus A • Kunci Pintu Macet', 'Regu Sipil (Eko P.)', '0j 50m', 'SELESAI', '★★★★☆ (4.0)', 'Lihat BAP'],
            ['LAP-2026-082', '09 Nov 2026, 10:05', 'Mhs FIO Kampus B', 'GOR Kampus B Halimun • Kran Air Kamar Ganti', 'Regu Sanitasi (Dedi S.)', '1j 40m', 'SELESAI', '★★★★★ (5.0)', 'Lihat BAP']
          ].map((r, idx) => {
            const yPos = 42 + idx * 64;
            return `
              <g transform="translate(0, ${yPos})">
                <line x1="0" y1="64" x2="${CONTENT_W - 64}" y2="64" stroke="#f1f5f9" stroke-width="1"/>
                <text x="20" y="36" font-family="'Segoe UI', monospace" font-size="12" font-weight="800" fill="#0f172a">${r[0]}</text>
                <text x="150" y="36" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">${r[1]}</text>
                <text x="260" y="36" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="600" fill="#334155">${r[2]}</text>
                <text x="440" y="36" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">${r[3]}</text>
                <text x="730" y="36" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#334155">${r[4]}</text>
                <text x="940" y="36" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">${r[5]}</text>
                <g transform="translate(1080, 20)">
                  <rect width="90" height="24" rx="4" fill="#f0fdf4" stroke="#86efac" stroke-width="1"/>
                  <text x="45" y="16" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="800" fill="#16a34a" text-anchor="middle">${r[6]}</text>
                </g>
                <text x="1240" y="36" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">${r[7]}</text>
                <g transform="translate(${CONTENT_W - 145}, 18)">
                  ${renderButton(0, 0, 75, 28, r[8], false)}
                </g>
              </g>
            `;
          }).join('')}

          <!-- Pagination & Totals footer -->
          <g transform="translate(20, 580)">
            <text x="0" y="24" font-family="'Segoe UI', sans-serif" font-size="12" fill="#64748b">
              Menampilkan 1 - 8 dari total <tspan font-weight="800" fill="#0f172a">1.428 Rekap Laporan Fasilitas</tspan>
            </text>
            <g transform="translate(${CONTENT_W - 320}, 4)">
              ${renderButton(0, 0, 36, 32, '❮', false)}
              <rect x="44" y="0" width="36" height="32" rx="4" fill="#0f172a"/>
              <text x="62" y="20" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">1</text>
              ${renderButton(88, 0, 36, 32, '2', false)}
              ${renderButton(132, 0, 36, 32, '3', false)}
              <text x="180" y="20" font-family="'Segoe UI', sans-serif" font-size="12" fill="#94a3b8">...</text>
              ${renderButton(200, 0, 42, 32, '179', false)}
              ${renderButton(250, 0, 36, 32, '❯', false)}
            </g>
          </g>
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '17', 'Monitoring & Rekapitulasi Laporan', 'kalibra.unj.ac.id/pimpinan/laporan')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/pimpinan/laporan', content)}
</svg>`;

  await saveScreenPng('17-pimpinan-laporan', svg);
}

// Screen 18: Direktori Sivitas & Tim Teknisi BPU
export async function generateScreen18() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Direktori Sivitas & Tim', pimpinanMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Pimpinan > Direktori Pengguna & Tim Kerja', 'Wakil Rektor II / BPU', 'Dr. Ir. H. Sudirman, M.T.')}
      
      <g transform="translate(32, 70)">
        <g>
          <text x="0" y="22" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
            Direktori Sumber Daya Manusia &amp; Regu Kerja BPU
          </text>
          <text x="0" y="44" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#64748b">
            Pemantauan alokasi regu teknisi lapangan, kualifikasi keahlian, beban penugasan, dan direktori sivitas terdaftar
          </text>
        </g>

        <!-- Tab Controls -->
        <g transform="translate(0, 68)">
          <rect width="250" height="40" rx="6" fill="#0f172a"/>
          <text x="125" y="25" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="700" fill="#ffffff" text-anchor="middle">
            Tim Teknisi Lapangan BPU (18)
          </text>
          
          <rect x="260" y="0" width="230" height="40" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="375" y="25" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="600" fill="#64748b" text-anchor="middle">
            Sivitas Pelapor Terdaftar (1.842)
          </text>
          
          <rect x="500" y="0" width="210" height="40" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="605" y="25" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="600" fill="#64748b" text-anchor="middle">
            Staf &amp; Pengawas BPU (12)
          </text>
        </g>

        <!-- Grid of 4 Technician Squads -->
        <g transform="translate(0, 126)">
          ${[
            {
              regu: 'Regu HVAC & Tata Udara Kampus',
              ketua: 'Bambang Haryanto',
              anggota: '5 Personel Teknisi',
              wilayah: 'Kampus A Rawamangun & Kampus B Halimun',
              spesialis: 'Freon R32, Cuci AC Split/Cassette, Chiller Sentral',
              beban: '12 Tiket Aktif',
              sla: '93.8%',
              csat: '4.8 / 5.0'
            },
            {
              regu: 'Regu Kelistrikan & Penerangan',
              ketua: 'Sutrisno, A.Md.',
              anggota: '4 Personel Teknisi',
              wilayah: 'Seluruh Klaster Kampus (A, B, E)',
              spesialis: 'Trafo Utama, Panel MCB, Instalasi Lampu & Genset',
              beban: '8 Tiket Aktif',
              sla: '96.2%',
              csat: '4.9 / 5.0'
            },
            {
              regu: 'Regu Sanitasi, Pompa & Plumbing',
              ketua: 'Dedi Supriadi',
              anggota: '4 Personel Teknisi',
              wilayah: 'Kampus A & Kampus E Setiabudi',
              spesialis: 'Pipa Toren, Pompa Booster, Wastafel & Drainase',
              beban: '5 Tiket Aktif',
              sla: '95.5%',
              csat: '4.7 / 5.0'
            },
            {
              regu: 'Regu Sipil, Mebel & Bangunan Gedung',
              ketua: 'Eko Prasetyo',
              anggota: '5 Personel Teknisi',
              wilayah: 'Seluruh Klaster Kampus (A, B, E)',
              spesialis: 'Plafon Gypsum, Engsel Pintu, Kaca Jendela, Kursi Kuliah',
              beban: '6 Tiket Aktif',
              sla: '91.4%',
              csat: '4.6 / 5.0'
            }
          ].map((sq, idx) => {
            const xPos = (idx % 2) * ((CONTENT_W - 80) / 2 + 16);
            const yPos = Math.floor(idx / 2) * 230;
            const cardW = (CONTENT_W - 80) / 2;
            return `
              <g transform="translate(${xPos}, ${yPos})">
                <rect width="${cardW}" height="215" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
                
                <!-- Card Header -->
                <rect width="${cardW}" height="48" rx="8" fill="#f8fafc"/>
                <circle cx="28" cy="24" r="14" fill="#0f172a"/>
                <text x="28" y="29" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900" fill="#ffffff" text-anchor="middle">${idx + 1}</text>
                <text x="52" y="28" font-family="'Segoe UI', sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">${sq.regu}</text>
                <g transform="translate(${cardW - 130}, 12)">
                  ${renderBadge(0, 0, sq.anggota, false)}
                </g>

                <!-- Details Body -->
                <g transform="translate(24, 70)">
                  <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">Koordinator Regu:</text>
                  <text x="140" y="14" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">${sq.ketua}</text>

                  <text x="0" y="38" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">Wilayah Operasional:</text>
                  <text x="140" y="38" font-family="'Segoe UI', sans-serif" font-size="11" fill="#334155">${sq.wilayah}</text>

                  <text x="0" y="62" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">Kompetensi Utama:</text>
                  <text x="140" y="62" font-family="'Segoe UI', sans-serif" font-size="11" fill="#334155">${sq.spesialis}</text>
                </g>

                <!-- Metrics Footer inside Card -->
                <line x1="20" y1="150" x2="${cardW - 20}" y2="150" stroke="#f1f5f9" stroke-width="1"/>
                <g transform="translate(24, 165)">
                  <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">BEBAN AKTIF</text>
                  <text x="0" y="34" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900" fill="#0f172a">${sq.beban}</text>

                  <text x="180" y="14" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">KEPATUHAN SLA</text>
                  <text x="180" y="34" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900" fill="#16a34a">${sq.sla}</text>

                  <text x="360" y="14" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">RATING SIVITAS</text>
                  <text x="360" y="34" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900" fill="#0f172a">${sq.csat}</text>

                  <g transform="translate(${cardW - 170}, 8)">
                    ${renderButton(0, 0, 120, 30, 'Lihat Anggota', false)}
                  </g>
                </g>
              </g>
            `;
          }).join('')}
        </g>

        <!-- Summary Note for Executive -->
        <g transform="translate(0, 600)">
          <rect width="${CONTENT_W - 64}" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <g transform="translate(24, 24)">
            <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">
              Catatan Evaluasi Kebutuhan SDM BPU (Triwulan IV 2026):
            </text>
            <text x="0" y="44" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
              1. Peningkatan volume komplain pendingin ruang di Gedung Dewi Sartika (FT) membutuhkan penambahan 2 orang teknisi bersertifikasi HVAC inverter.
            </text>
            <text x="0" y="68" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
              2. Kepatuhan SLA seluruh regu melampaui target minimum universitas (90%), dengan Regu Kelistrikan mencatat kepatuhan tertinggi 96.2%.
            </text>
            <text x="0" y="92" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
              3. Seluruh personel telah dibekali APD standar K3 dan terhubung secara realtime dengan aplikasi lapangan KALIBRA.
            </text>
          </g>
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '18', 'Direktori Personel & Regu Teknisi', 'kalibra.unj.ac.id/pimpinan/users')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/pimpinan/users', content)}
</svg>`;

  await saveScreenPng('18-pimpinan-users', svg);
}

// Screen 19: Helpdesk Eksekutif & Asisten AI Analisis Data
export async function generateScreen19() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Helpdesk Eksekutif', pimpinanMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Pimpinan > Helpdesk Eksekutif & Analisis Data', 'Wakil Rektor II / BPU', 'Dr. Ir. H. Sudirman, M.T.')}
      
      <g transform="translate(32, 70)">
        <g>
          <text x="0" y="22" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
            Helpdesk Eksekutif &amp; Asisten Analisis Sarpras BPU
          </text>
          <text x="0" y="44" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#64748b">
            Layanan tanya-jawab cerdas berbasis data histori pemeliharaan, proyeksi efisiensi anggaran, dan rekomendasi peremajaan sarpras
          </text>
        </g>

        <!-- Chat Container -->
        <g transform="translate(0, 68)">
          <rect width="${CONTENT_W - 64}" height="740" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          
          <!-- Chat Messages Area -->
          <g transform="translate(32, 24)">
            <!-- User Bubble (Pimpinan) -->
            <g transform="translate(${CONTENT_W - 750}, 0)">
              <rect width="620" height="74" rx="8" fill="#0f172a"/>
              <text x="24" y="28" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#ffffff">
                Bagaimana tren tingkat kerusakan AC di Gedung Dewi Sartika (FT) selama
              </text>
              <text x="24" y="50" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#ffffff">
                semester ini dan apa rekomendasi efisiensi anggaran pemeliharaannya?
              </text>
              <text x="600" y="66" font-family="'Segoe UI', sans-serif" font-size="10" fill="#94a3b8" text-anchor="end">14:15 • Dibaca</text>
            </g>

            <!-- AI Bot Response -->
            <g transform="translate(0, 95)">
              <circle cx="20" cy="20" r="16" fill="#0f172a"/>
              <text x="20" y="25" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900" fill="#ffffff" text-anchor="middle">AI</text>
              
              <g transform="translate(50, 0)">
                <rect width="1050" height="340" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
                <g transform="translate(24, 24)">
                  <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="900" fill="#0f172a">
                    Laporan Analisis Eksekutif Sistem KALIBRA (BPU UNJ):
                  </text>
                  
                  <text x="0" y="44" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
                    Berdasarkan data 312 laporan tercatat di Gedung Dewi Sartika pada semester genap 2026:
                  </text>

                  <text x="0" y="72" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
                    • <tspan font-weight="700">Frekuensi Kerusakan:</tspan> 68% keluhan disebabkan oleh kebocoran freon dan usia kompresor AC split non-inverter yang telah beroperasi &gt; 8 tahun.
                  </text>

                  <text x="0" y="98" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
                    • <tspan font-weight="700">Beban Biaya Perbaikan Darurat:</tspan> Pengeluaran kuratif mencapai Rp 48.500.000,- hanya untuk isi ulang freon berulang dan ganti kapasitor.
                  </text>

                  <text x="0" y="124" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">
                    Rekomendasi Kebijakan untuk Pimpinan BPU:
                  </text>

                  <text x="0" y="150" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
                    1. <tspan font-weight="700">Peremajaan Terencana:</tspan> Lakukan pengadaan 24 unit AC Inverter 2 PK hemat daya untuk menggantikan unit ruang kuliah lantai 3 dan 4.
                  </text>

                  <text x="0" y="174" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
                    2. <tspan font-weight="700">Preventive Maintenance Rutin:</tspan> Ubah skema servis dari "panggilan saat rusak" menjadi kontrak pembersihan berkala tiap 60 hari.
                  </text>

                  <text x="0" y="198" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
                    3. <tspan font-weight="700">Proyeksi Penghematan:</tspan> Diestimasikan dapat menurunkan beban listrik fakultas hingga 28% dan memangkas anggaran perbaikan darurat sebesar Rp 32.000.000,- per tahun.
                  </text>

                  <g transform="translate(0, 230)">
                    ${renderButton(0, 0, 210, 36, '📥 Unduh Berkas Analisis PDF', true)}
                    ${renderButton(225, 0, 230, 36, '📊 Buka Simulasi Anggaran 2027', false)}
                  </g>
                </g>
              </g>
            </g>

            <!-- Quick Questions Prompts -->
            <g transform="translate(50, 480)">
              <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#64748b">
                Pertanyaan Cepat untuk Eksekutif:
              </text>
              <g transform="translate(0, 26)">
                ${renderBadge(0, 0, 'Bandingkan Waktu Respon Tim Listrik vs HVAC', false)}
                ${renderBadge(280, 0, 'Rekapitulasi Rating Kepuasan Sivitas Kampus B', false)}
                ${renderBadge(580, 0, 'Gedung dengan Tingkat Insiden Konslet Tertinggi', false)}
              </g>
            </g>

            <!-- Chat Input Area -->
            <g transform="translate(50, 570)">
              ${renderInput(0, 0, CONTENT_W - 270, 52, '', 'Ketik pertanyaan mengenai analisis KPI sarpras, efisiensi anggaran, atau audit fasilitas kampus...')}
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
  ${renderStandaloneHeader(WIDTH, '19', 'Helpdesk Eksekutif & Analisis Data', 'kalibra.unj.ac.id/pimpinan/ai-chat')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/pimpinan/ai-chat', content)}
</svg>`;

  await saveScreenPng('19-pimpinan-helpdesk', svg);
}

