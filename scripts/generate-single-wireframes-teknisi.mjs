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

const teknisiMenu = [
  'Dashboard',
  'Laporan Ditugaskan',
  'Papan Progres',
  'Helpdesk Layanan',
  'Notifikasi',
  'Profil Saya'
];

// Screen 11: Dashboard Teknisi Lapangan
export async function generateScreen11() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Dashboard', teknisiMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Teknisi > Dashboard Lapangan', 'Teknisi BPU', 'Bambang Haryanto')}
      
      <g transform="translate(32, 70)">
        <!-- Emergency Alert Banner -->
        <rect width="${CONTENT_W - 64}" height="85" rx="8" fill="#0f172a"/>
        <g transform="translate(28, 22)">
          <circle cx="20" cy="20" r="16" fill="#ef4444"/>
          <text x="20" y="26" font-family="'Segoe UI', sans-serif" font-size="16" fill="#ffffff" text-anchor="middle">⚠️</text>
          <text x="52" y="20" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="900" fill="#ffffff">
            PERHATIAN: 1 Tiket Masuk Kategori Prioritas Tinggi Membutuhkan Respon Cepat
          </text>
          <text x="52" y="38" font-family="'Segoe UI', sans-serif" font-size="12" fill="#cbd5e1">
            LAP-2026-001 • AC Ruang 402 Dewi Sartika Lt. 4 (Tetesan air mengenai stop kontak meja mahasiswa).
          </text>
          ${renderButton(CONTENT_W - 270, 8, 180, 42, 'Kerjakan Sekarang ➔', false)}
        </g>

        <!-- 4 Metric Cards -->
        <g transform="translate(0, 110)">
          ${renderMetricCard(0, 0, (CONTENT_W - 112) / 4, 100, 'TUGAS BARU MASUK', '3', 'Perlu verifikasi fisik')}
          ${renderMetricCard((CONTENT_W - 112) / 4 + 16, 0, (CONTENT_W - 112) / 4, 100, 'SEDANG DIKERJAKAN', '4', 'Progres aktif di lapangan')}
          ${renderMetricCard(((CONTENT_W - 112) / 4) * 2 + 32, 0, (CONTENT_W - 112) / 4, 100, 'MENUNGGU SUKU CADANG', '2', 'Proses bon gudang BPU')}
          ${renderMetricCard(((CONTENT_W - 112) / 4) * 3 + 48, 0, (CONTENT_W - 112) / 4, 100, 'SELESAI MINGGU INI', '14', '94% On-time SLA BPU')}
        </g>

        <!-- Penugasan Hari Ini Table -->
        <g transform="translate(0, 235)">
          <div style="display:flex; justify-content:space-between">
            <text x="0" y="22" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="900" fill="#0f172a">
              Daftar Penugasan Kerja Lapangan Hari Ini (Regu 1: Elektrikal &amp; HVAC)
            </text>
            <text x="${CONTENT_W - 64}" y="22" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#2563eb" text-anchor="end">
              Wilayah: Kampus A Rawamangun (Dewi Sartika / Rektorat)
            </text>
          </div>

          <g transform="translate(0, 36)">
            <rect width="${CONTENT_W - 64}" height="320" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
            <rect width="${CONTENT_W - 64}" height="40" rx="8" fill="#f1f5f9"/>
            <text x="24" y="25" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">ID TIKET</text>
            <text x="160" y="25" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">PRIORITAS</text>
            <text x="320" y="25" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">FASILITAS &amp; LOKASI RUANG</text>
            <text x="820" y="25" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">PELAPOR SIVITAS</text>
            <text x="1080" y="25" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">STATUS TAHAPAN</text>
            <text x="1350" y="25" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">AKSI TEKNISI</text>

            ${[
              { id: 'LAP-2026-001', prio: 'Tinggi', isDark: true, loc: 'AC Ruang 402 Dewi Sartika Lt. 4 (Bocor)', pel: 'Ahmad Fauzi (Mhs FT)', st: 'Sedang Dikerjakan' },
              { id: 'LAP-2026-004', prio: 'Sedang', isDark: false, loc: 'Port HDMI Proyektor LCD Lab 301 KHD', pel: 'Dr. Hendra (Dosen)', st: 'Menunggu Pengerjaan' },
              { id: 'LAP-2026-006', prio: 'Sedang', isDark: false, loc: 'Plafon Gypsum Koridor Barat Lt. 2 UTC', pel: 'Satpam Gedung UTC', st: 'Menunggu Material' },
              { id: 'LAP-2026-009', prio: 'Rendah', isDark: false, loc: 'Sakelar Lampu Longgar Ruang Rapat', pel: 'Staf Prodi Elektro', st: 'Sedang Dikerjakan' }
            ].map((row, idx) => `
              <g transform="translate(0, ${40 + idx * 65})">
                <line x1="0" y1="0" x2="${CONTENT_W - 64}" y2="0" stroke="#f1f5f9" stroke-width="1"/>
                <text x="24" y="36" font-family="'Segoe UI', monospace" font-size="13" font-weight="800" fill="#0f172a">${row.id}</text>
                ${renderBadge(160, 20, row.prio, row.isDark)}
                <text x="320" y="36" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#0f172a">${row.loc}</text>
                <text x="820" y="36" font-family="'Segoe UI', sans-serif" font-size="12" fill="#475569">${row.pel}</text>
                ${renderBadge(1080, 20, row.st, row.st === 'Sedang Dikerjakan')}
                ${renderButton(1350, 18, 140, 32, 'Perbarui Progres ➔', true)}
              </g>
            `).join('')}
          </g>
        </g>

        <!-- K3 Safety Box -->
        <g transform="translate(0, 615)">
          <rect width="${CONTENT_W - 64}" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <g transform="translate(24, 20)">
            <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="900" fill="#0f172a">
              Protokol Keselamatan Kerja &amp; K3 BPU UNJ
            </text>
            <text x="0" y="36" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#475569">
              Gunakan Full Body Harness &amp; Safety Shoes saat bekerja pada unit outdoor di ketinggian. Pastikan switch MCB di-off sebelum menyentuh terminal listrik.
            </text>
            <g transform="translate(0, 48)">
              ${renderButton(0, 0, 180, 28, '📖 Baca SOP K3 Lapangan', false)}
              ${renderButton(195, 0, 210, 28, '📦 Cek Ketersediaan Logistik BPU', false)}
            </g>
          </g>
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '11', 'Dashboard Tugas Teknisi Lapangan', 'kalibra.unj.ac.id/teknisi/dashboard')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/teknisi/dashboard', content)}
</svg>`;

  await saveScreenPng('11-teknisi-dashboard', svg);
}

// Screen 12: Daftar Laporan Ditugaskan
export async function generateScreen12() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Laporan Ditugaskan', teknisiMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Teknisi > Laporan Ditugaskan', 'Teknisi BPU', 'Bambang Haryanto')}
      
      <g transform="translate(32, 70)">
        <div style="display:flex; justify-content:space-between">
          <text x="0" y="24" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
            Daftar Seluruh Penugasan Kerja Lapangan
          </text>
          ${renderButton(CONTENT_W - 270, 0, 180, 40, 'Papan Progres Kanban ➔', true)}
        </div>
        <text x="0" y="48" font-family="'Segoe UI', sans-serif" font-size="13" fill="#64748b">
          Kelola tiket sarana yang dialokasikan oleh koordinator BPU dari status antrean hingga penyelesaian BAP fisik.
        </text>

        <!-- Filters -->
        <g transform="translate(0, 65)">
          ${renderInput(0, 0, 520, 40, '', 'Cari berdasarkan ID tiket, nama gedung, atau jenis fasilitas...')}
          ${renderButton(535, 0, 180, 40, 'Gedung: Semua ▾', false)}
          ${renderButton(730, 0, 180, 40, 'Urgensi: Semua ▾', false)}
          ${renderButton(925, 0, 180, 40, 'Status: Aktif ▾', false)}
        </g>

        <!-- Task Table -->
        <g transform="translate(0, 125)">
          <rect width="${CONTENT_W - 64}" height="640" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <rect width="${CONTENT_W - 64}" height="42" rx="8" fill="#f1f5f9"/>
          <text x="24" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">TIKET ID</text>
          <text x="160" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">FASILITAS &amp; DETAIL KENDALA</text>
          <text x="640" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">LOKASI GEDUNG &amp; LANTAI</text>
          <text x="1000" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">STATUS PENGERJAAN</text>
          <text x="1260" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">AKSI TEKNISI</text>

          ${[
            { id: 'LAP-2026-001', tgl: '13 Nov (08:30)', title: 'AC Split 2 PK Bocor & Tidak Dingin', loc: 'Gedung Dewi Sartika Lt. 4, R. 402', st: 'Sedang Dikerjakan' },
            { id: 'LAP-2026-004', tgl: '10 Nov (13:15)', title: 'Port HDMI Proyektor LCD Rusak Fisik', loc: 'Gedung Ki Hajar Dewantara Lt. 3, Lab 301', st: 'Menunggu Antrean' },
            { id: 'LAP-2026-006', tgl: '08 Nov (09:40)', title: 'Plafon Gypsum Jebol Terkena Rembesan Hujan', loc: 'Gedung UTC Kampus A Lt. 2 Koridor', st: 'Menunggu Material' },
            { id: 'LAP-2026-009', tgl: '05 Nov (14:20)', title: 'Korsleting Sakelar Utama Lampu Kelas', loc: 'Gedung Rektorat Lt. 2, R. 201', st: 'Sedang Dikerjakan' },
            { id: 'LAP-2026-011', tgl: '01 Nov (11:00)', title: 'Pipa Pembuangan Wastafel Tersumbat Total', loc: 'Gedung Serbaguna Kampus A Lt. 1', st: 'Tuntas Selesai' },
            { id: 'LAP-2026-014', tgl: '27 Okt (10:10)', title: 'Kipas Blower Exhaust Fan Macet Total', loc: 'Lab Kimia Gedung Hasjim Asyari Lt. 2', st: 'Tuntas Selesai' }
          ].map((row, idx) => `
            <g transform="translate(0, ${42 + idx * 88})">
              <line x1="0" y1="0" x2="${CONTENT_W - 64}" y2="0" stroke="#f1f5f9" stroke-width="1"/>
              <text x="24" y="32" font-family="'Segoe UI', monospace" font-size="13" font-weight="900" fill="#0f172a">${row.id}</text>
              <text x="24" y="52" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">${row.tgl}</text>

              <text x="160" y="32" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">${row.title}</text>
              <text x="160" y="52" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">Disposisi BPU • Suku Cadang: Standar</text>

              <text x="640" y="32" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="700" fill="#334155">${row.loc}</text>
              <text x="640" y="52" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">Kampus A Rawamangun</text>

              ${renderBadge(1000, 24, row.st, row.st.includes('Selesai'))}

              <g transform="translate(1260, 20)">
                ${renderButton(0, 0, 130, 34, row.st.includes('Selesai') ? 'Lihat BAP' : 'Perbarui Status', !row.st.includes('Selesai'))}
                ${renderButton(140, 0, 90, 34, 'Detail', false)}
              </g>
            </g>
          `).join('')}
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '12', 'Laporan Ditugaskan (Daftar Penugasan)', 'kalibra.unj.ac.id/teknisi/tugas')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/teknisi/tugas', content)}
</svg>`;

  await saveScreenPng('12-teknisi-daftar-tugas', svg);
}

// Screen 13: Papan Progres Kanban Teknisi
export async function generateScreen13() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Papan Progres', teknisiMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Teknisi > Papan Progres Kanban', 'Teknisi BPU', 'Bambang Haryanto')}
      
      <g transform="translate(32, 70)">
        <text x="0" y="24" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
          Papan Progres Kanban Penanganan Fasilitas Lapangan
        </text>
        <text x="0" y="48" font-family="'Segoe UI', sans-serif" font-size="13" fill="#64748b">
          Tarik dan geser kartu laporan antar kolom tahapan untuk memperbarui status pengerjaan secara langsung.
        </text>

        <!-- 4 Large Kanban Columns -->
        <g transform="translate(0, 75)">
          ${[
            {
              title: 'Antrean / Menunggu', count: '2', bg: '#f8fafc',
              cards: [
                { id: 'LAP-2026-004', title: 'Port HDMI Proyektor LCD Mati Total', loc: 'Lab Komputer KHD Lt. 3', prio: 'Sedang' },
                { id: 'LAP-2026-007', title: 'Fitting Lampu Koridor Copot Gantung', loc: 'Dewi Sartika Lt. 2', prio: 'Rendah' }
              ]
            },
            {
              title: 'Sedang Dikerjakan (In Progress)', count: '2', bg: '#ffffff',
              cards: [
                { id: 'LAP-2026-001', title: 'AC Ruang 402 Bocor & Tidak Dingin', loc: 'Dewi Sartika Lt. 4, R. 402', prio: 'Tinggi' },
                { id: 'LAP-2026-009', title: 'Sakelar Listrik MCB Trip Ruang Rapat', loc: 'Gedung Rektorat Lt. 2', prio: 'Sedang' }
              ]
            },
            {
              title: 'Menunggu Suku Cadang (Pending)', count: '1', bg: '#f8fafc',
              cards: [
                { id: 'LAP-2026-006', title: 'Plafon Gypsum & Rangka Hollow', loc: 'UTC Kampus A Lt. 2', prio: 'Sedang' }
              ]
            },
            {
              title: 'Tuntas & Selesai Diperbaiki', count: '4', bg: '#f8fafc',
              cards: [
                { id: 'LAP-2026-008', title: 'Kran Wastafel Toilet Pria Patah', loc: 'Serbaguna Lt. 1', prio: 'Selesai' },
                { id: 'LAP-2026-011', title: 'Pipa Pembuangan Air Tersumbat', loc: 'Dewi Sartika Lt. 1', prio: 'Selesai' }
              ]
            }
          ].map((col, idx) => `
            <g transform="translate(${idx * 375}, 0)">
              <rect width="360" height="690" rx="8" fill="${col.bg}" stroke="#cbd5e1" stroke-width="1.2"/>
              
              <!-- Column Header -->
              <rect width="360" height="46" rx="8" fill="#f1f5f9"/>
              <text x="18" y="28" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">${col.title}</text>
              <rect x="305" y="10" width="38" height="26" rx="5" fill="#0f172a"/>
              <text x="324" y="28" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="900" fill="#ffffff" text-anchor="middle">${col.count}</text>

              <!-- Cards -->
              <g transform="translate(14, 60)">
                ${col.cards.map((c, cI) => `
                  <g transform="translate(0, ${cI * 175})">
                    <rect width="332" height="160" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.05))"/>
                    <text x="16" y="28" font-family="'Segoe UI', monospace" font-size="12.5" font-weight="900" fill="#0f172a">${c.id}</text>
                    ${renderBadge(230, 12, c.prio, c.prio === 'Tinggi')}

                    <text x="16" y="60" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">
                      <tspan x="16" dy="0">${c.title.slice(0, 36)}</tspan>
                      <tspan x="16" dy="20">${c.title.slice(36)}</tspan>
                    </text>
                    
                    <text x="16" y="112" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#64748b">📍 ${c.loc}</text>

                    <line x1="16" y1="126" x2="316" y2="126" stroke="#f1f5f9" stroke-width="1"/>
                    <text x="16" y="146" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="600" fill="#334155">👤 Bambang H. (Regu 1)</text>
                    <text x="312" y="146" font-family="'Segoe UI', sans-serif" font-size="14" fill="#94a3b8" text-anchor="end">⠿</text>
                  </g>
                `).join('')}
              </g>
            </g>
          `).join('')}
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '13', 'Papan Progres Kanban Teknisi', 'kalibra.unj.ac.id/teknisi/kanban')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/teknisi/kanban', content)}
</svg>`;

  await saveScreenPng('13-teknisi-kanban', svg);
}

// Screen 14: Modal Update Status & BAP
export async function generateScreen14() {
  const content = `
    <!-- Dimmed Page -->
    <rect width="${WIN_W}" height="${WIN_H}" fill="#cbd5e1"/>

    <!-- Centered Form Modal -->
    <g transform="translate(${WIN_W / 2 - 460}, 60)">
      <rect width="920" height="820" rx="12" fill="#ffffff" stroke="#0f172a" stroke-width="2" filter="drop-shadow(0 15px 30px rgba(0,0,0,0.2))"/>
      <path d="M 0,12 A 12,12 0 0,1 12,0 L 908,0 A 12,12 0 0,1 920,12 L 920,54 L 0,54 Z" fill="#0f172a"/>
      <text x="28" y="34" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="800" fill="#ffffff">
        Pembaruan Status Penanganan Fasilitas (BAP Teknisi BPU)
      </text>
      <text x="890" y="34" font-family="'Segoe UI', sans-serif" font-size="18" fill="#94a3b8" text-anchor="end">✕</text>

      <g transform="translate(36, 75)">
        <text x="0" y="20" font-family="'Segoe UI', monospace" font-size="16" font-weight="900" fill="#0f172a">LAP-2026-001</text>
        <text x="0" y="42" font-family="'Segoe UI', sans-serif" font-size="13.5" font-weight="700" fill="#334155">
          AC Ruang 402 Gedung Dewi Sartika Lt. 4 (Tidak Dingin &amp; Menetes Air)
        </text>

        <!-- Status Selection -->
        <g transform="translate(0, 65)">
          <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">
            Pilih Status Pembaruan Pengerjaan Terkini:
          </text>
          ${[
            { label: 'Sedang Dikerjakan (In Progress) • Masih dalam proses survei atau reparasi aktif', checked: false },
            { label: 'Menunggu Pengadaan Suku Cadang Gudang BPU • Menunggu pengambilan komponen', checked: false },
            { label: 'Tuntas & Selesai Diperbaiki (Completed) • Fasilitas normal kembali dan siap digunakan', checked: true }
          ].map((opt, oIdx) => `
            <g transform="translate(0, ${32 + oIdx * 38})">
              <circle cx="12" cy="12" r="10" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
              ${opt.checked ? `<circle cx="12" cy="12" r="5" fill="#0f172a"/>` : ''}
              <text x="32" y="17" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="${opt.checked ? '800' : '500'}" fill="#0f172a">${opt.label}</text>
            </g>
          `).join('')}
        </g>

        <!-- Suku Cadang Terpakai -->
        <g transform="translate(0, 205)">
          ${renderInput(0, 0, 848, 42, 'Material / Suku Cadang yang Digunakan (Nomor Bon Gudang BPU):', 'Freon R32 (0.8 kg), Seal Tape Pipa, Kapasitor 35uF')}
        </g>

        <!-- Catatan Perbaikan -->
        <g transform="translate(0, 290)">
          <text x="0" y="-6" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">Catatan Tindakan Perbaikan *</text>
          <rect width="848" height="100" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="16" y="28" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#0f172a">
            Saluran drainase indoor AC diperbaiki kemiringannya agar air mengalir lancar ke jalur pipa pembuangan.
          </text>
          <text x="16" y="52" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#0f172a">
            Pengisian refrigeran freon R32 ditambah 30 PSI, filter dibersihkan, dan unit telah diuji coba dingin selama 30 menit.
          </text>
        </g>

        <!-- Photo Documentation Placeholder -->
        <g transform="translate(0, 440)">
          <text x="0" y="-6" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">Unggah Foto Bukti Pekerjaan Selesai (BAP Fisik) *</text>
          ${renderPlaceholderBox(0, 0, 848, 140, 'Unggah Foto Hasil Perbaikan Selesai (JPG / PNG) [X]')}
        </g>

        <!-- Note -->
        <g transform="translate(0, 615)">
          <rect width="848" height="44" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="16" y="27" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#334155">
            ✓ Setelah formulir ini disimpan, status tiket otomatis berubah "Selesai" dan pelapor menerima notifikasi evaluasi mutu.
          </text>
        </g>

        <!-- Actions -->
        <g transform="translate(0, 680)">
          ${renderButton(0, 0, 160, 44, 'Batal', false)}
          ${renderButton(598, 0, 250, 44, 'Simpan &amp; Tutup Tiket ➔', true)}
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '14', 'Modal Update Status & BAP Fisik', 'kalibra.unj.ac.id/teknisi/tugas#update')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/teknisi/tugas#update', content)}
</svg>`;

  await saveScreenPng('14-teknisi-modal-update', svg);
}

// Screen 15: Helpdesk Teknis SOP K3 & Suku Cadang
export async function generateScreen15() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Helpdesk Layanan', teknisiMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Teknisi > Helpdesk Teknis & K3', 'Teknisi BPU', 'Bambang Haryanto')}
      
      <g transform="translate(32, 70)">
        <rect width="${CONTENT_W - 64}" height="760" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
        
        <!-- Header -->
        <g transform="translate(24, 20)">
          <circle cx="20" cy="20" r="18" fill="#0f172a"/>
          <text x="20" y="26" font-family="'Segoe UI', sans-serif" font-size="15" fill="#ffffff" text-anchor="middle">⚙️</text>
          <text x="50" y="18" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="900" fill="#0f172a">
            Helpdesk Layanan Teknisi KALIBRA BPU UNJ
          </text>
          <text x="50" y="34" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#64748b">
            Panduan Standar Operasional Teknis, Keselamatan K3, &amp; Spesifikasi Suku Cadang Lapangan
          </text>
        </g>

        <line x1="0" y1="68" x2="${CONTENT_W - 64}" y2="68" stroke="#e2e8f0" stroke-width="1.2"/>

        <!-- Chat Area -->
        <g transform="translate(32, 90)">
          <!-- Bot Msg -->
          <g>
            <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">Helpdesk Lapangan BPU • Siaga</text>
            <rect y="22" width="800" height="85" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
            <text x="20" y="46" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#0f172a">
              Halo Tim Teknisi BPU! Selamat datang di Helpdesk Layanan Lapangan KALIBRA.
            </text>
            <text x="20" y="68" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#0f172a">
              Konsultasikan spesifikasi teknis peralatan, standar tekanan freon, batas arus MCB, dan SOP K3 saat bekerja di gedung perkuliahan.
            </text>
          </g>

          <!-- User Prompt -->
          <g transform="translate(${CONTENT_W - 750}, 130)">
            <text x="620" y="14" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b" text-anchor="end">Teknisi Bambang • 10:14 WIB</text>
            <rect y="22" width="620" height="52" rx="8" fill="#0f172a"/>
            <text x="20" y="46" font-family="'Segoe UI', sans-serif" font-size="13" fill="#ffffff">
              Berapa tekanan standar pengisian freon AC split Daikin R32 pada suhu ruang normal?
            </text>
          </g>

          <!-- Technical Answer -->
          <g transform="translate(0, 230)">
            <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">Helpdesk Lapangan BPU • 10:14 WIB</text>
            <rect y="22" width="920" height="230" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
            <text x="20" y="48" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="900" fill="#0f172a">
              Spesifikasi &amp; Standar Teknis Pengisian Freon R32 / R410A:
            </text>
            <text x="20" y="74" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#334155">
              1. Tekanan Operasional: Tekanan hisap (suction) standar AC R32 adalah 120 - 140 PSI pada suhu ruang normal (25 - 30°C).
            </text>
            <text x="20" y="98" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#334155">
              2. Monitoring Arus Listrik: Selalu ukur arus kerja kompresor menggunakan tang ampere (clamp meter) dan jangan melebihi batas ampere nameplate unit outdoor.
            </text>
            <text x="20" y="122" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#334155">
              3. Proses Vakum: Jika instalasi mengalami kebocoran total, wajib dilakukan pemvakuman minimal 15 - 20 menit hingga -30 inHg sebelum diisi freon baru.
            </text>
            <text x="20" y="146" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#334155">
              4. Uji Kebocoran: Periksa sambungan flare nut indoor dan kran service outdoor menggunakan cairan busa pendeteksi kebocoran.
            </text>
            <text x="20" y="174" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">
              ⚠️ Protokol K3: Pastikan aliran arus listrik utama diputus sebelum membuka penutup terminal kompresor outdoor!
            </text>
          </g>
        </g>

        <!-- Quick Suggestions -->
        <g transform="translate(32, 580)">
          <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#64748b">Topik Cepat Teknisi:</text>
          <g transform="translate(0, 24)">
            ${renderBadge(0, 0, 'SOP MCB Panel Listrik Gedung Trip', false)}
            ${renderBadge(230, 0, 'Standar K3 Ketinggian & Harness', false)}
            ${renderBadge(460, 0, 'Prosedur Permohonan Suku Cadang Gudang', false)}
          </g>
        </g>

        <!-- Input Box -->
        <g transform="translate(32, 660)">
          ${renderInput(0, 0, CONTENT_W - 250, 48, '', 'Tanyakan prosedur teknis perbaikan fasilitas atau standar K3...')}
          ${renderButton(CONTENT_W - 230, 0, 134, 48, 'Kirim ➔', true)}
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '15', 'Helpdesk Teknis & Standar K3', 'kalibra.unj.ac.id/teknisi/ai-chat')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/teknisi/ai-chat', content)}
</svg>`;

  await saveScreenPng('15-teknisi-helpdesk', svg);
}

