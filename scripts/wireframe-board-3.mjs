import {
  saveSvgAndPng,
  renderHeaderBanner,
  renderWindow,
  renderPlaceholderBox,
  renderButton,
  renderInput,
  renderBadge,
  renderSidebar,
  renderTopbar,
  renderMetricCard
} from './wireframe-helpers.mjs';

export async function generateBoard3() {
  const width = 2600;
  const height = 1980;

  const teknisiMenu = [
    'Dashboard',
    'Laporan Ditugaskan',
    'Papan Progres',
    'Helpdesk Layanan',
    'Notifikasi',
    'Profil Saya'
  ];

  // Screen 1: Dashboard Teknisi
  const dashboardTeknisiSvg = `
    ${renderSidebar(200, 800, 'Dashboard', teknisiMenu)}
    <g transform="translate(200, 0)">
      ${renderTopbar(1040, 'Teknisi > Dashboard Lapangan', 'Teknisi BPU')}
      
      <g transform="translate(20, 52)">
        <!-- Emergency Alert Banner -->
        <rect width="1000" height="75" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
        <g transform="translate(20, 20)">
          <circle cx="16" cy="16" r="14" fill="#0f172a"/>
          <text x="16" y="21" font-family="'Segoe UI', sans-serif" font-size="12" fill="#ffffff" text-anchor="middle">⚠️</text>
          <text x="40" y="16" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">
            PERHATIAN: 1 Tiket Prioritas Tinggi Memerlukan Penanganan Cepat
          </text>
          <text x="40" y="32" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#475569">
            LAP-2026-001 • AC Ruang 402 Dewi Sartika (Menetes ke stop kontak meja praktikum).
          </text>
          ${renderButton(820, 4, 150, 30, 'Kerjakan Sekarang ➔', true)}
        </g>

        <!-- 4 Metric Cards -->
        <g transform="translate(0, 95)">
          ${renderMetricCard(0, 0, 235, 85, 'TUGAS BARU', '3', 'Perlu verifikasi & mulai')}
          ${renderMetricCard(255, 0, 235, 85, 'SEDANG DIKERJAKAN', '4', 'Progres aktif di lapangan')}
          ${renderMetricCard(510, 0, 235, 85, 'MENUNGGU MATERIAL', '2', 'Proses bon gudang BPU')}
          ${renderMetricCard(765, 0, 235, 85, 'SELESAI MINGGU INI', '14', '94% SLA on-time')}
        </g>

        <!-- Penugasan Hari Ini Table -->
        <g transform="translate(0, 205)">
          <div style="display:flex; justify-content:space-between">
            <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">
              Daftar Penugasan Aktif Hari Ini (Jumat, 13 Nov 2026)
            </text>
            <text x="1000" y="18" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#0f172a" text-anchor="end">Regu 1: Elektrikal &amp; HVAC</text>
          </div>

          <g transform="translate(0, 30)">
            <rect width="1000" height="260" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <rect width="1000" height="34" rx="8" fill="#f1f5f9"/>
            <text x="20" y="22" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">ID TIKET</text>
            <text x="130" y="22" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">PRIORITAS</text>
            <text x="250" y="22" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">FASILITAS &amp; GEDUNG</text>
            <text x="570" y="22" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">PELAPOR</text>
            <text x="730" y="22" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">STATUS</text>
            <text x="880" y="22" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">AKSI TEKNISI</text>

            ${[
              { id: 'LAP-2026-001', prio: 'Tinggi', prioDark: true, loc: 'AC Ruang 402 Dewi Sartika Lt. 4', pel: 'Ahmad Fauzi (Mhs)', st: 'Diproses' },
              { id: 'LAP-2026-004', prio: 'Sedang', prioDark: false, loc: 'Proyektor HDMI Lab Komputer 301 KHD', pel: 'Dr. Hendra (Dosen)', st: 'Menunggu' },
              { id: 'LAP-2026-006', prio: 'Sedang', prioDark: false, loc: 'Kabel Tray Koridor Terbuka Lt. 2 UTC', pel: 'Satpam BPU', st: 'Tunggu Material' },
              { id: 'LAP-2026-009', prio: 'Rendah', prioDark: false, loc: 'Sakelar Lampu Longgar R. Rapat', pel: 'Staf Prodi', st: 'Diproses' }
            ].map((t, idx) => `
              <g transform="translate(0, ${34 + idx * 52})">
                <line x1="0" y1="0" x2="1000" y2="0" stroke="#f1f5f9" stroke-width="1"/>
                <text x="20" y="30" font-family="'Segoe UI', monospace" font-size="11" font-weight="700" fill="#0f172a">${t.id}</text>
                ${renderBadge(130, 14, t.prio, t.prioDark)}
                <text x="250" y="30" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#0f172a">${t.loc}</text>
                <text x="570" y="30" font-family="'Segoe UI', sans-serif" font-size="10" fill="#475569">${t.pel}</text>
                ${renderBadge(730, 14, t.st, t.st === 'Diproses')}
                ${renderButton(880, 14, 100, 26, 'Update Progres', true)}
              </g>
            `).join('')}
          </g>
        </g>

        <!-- Shortcut SOP Box -->
        <g transform="translate(0, 520)">
          <rect width="1000" height="95" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="20" y="24" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">
            Standar Keselamatan Kerja &amp; K3 Teknisi BPU UNJ
          </text>
          <text x="20" y="44" font-family="'Segoe UI', sans-serif" font-size="10" fill="#475569">
            Wajib gunakan Full Body Harness saat bekerja di ketinggian &gt; 2 meter, pastikan isolasi arus listrik utama sebelum membuka panel MCB.
          </text>
          <g transform="translate(20, 56)">
            ${renderButton(0, 0, 140, 26, '📖 Baca SOP K3 BPU', false)}
            ${renderButton(150, 0, 170, 26, '📦 Cek Stok Gudang Logistik', false)}
          </g>
        </g>
      </g>
    </g>
  `;

  // Screen 2: Laporan Ditugaskan (Daftar Tugas)
  const tugasTeknisiSvg = `
    ${renderSidebar(200, 800, 'Laporan Ditugaskan', teknisiMenu)}
    <g transform="translate(200, 0)">
      ${renderTopbar(1040, 'Teknisi > Laporan Ditugaskan', 'Teknisi BPU')}
      
      <g transform="translate(20, 52)">
        <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="18" font-weight="800" fill="#0f172a">
          Daftar Seluruh Penugasan Kerja Lapangan
        </text>
        <text x="0" y="34" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
          Kelola progres perbaikan sarana dari disposisi BPU hingga selesai diverifikasi civitas.
        </text>

        <!-- Filter Bar -->
        <g transform="translate(0, 48)">
          ${renderInput(0, 0, 420, 32, '', 'Cari berdasarkan ID tiket, gedung, atau jenis fasilitas...')}
          ${renderButton(435, 0, 130, 32, 'Gedung: Semua ▾', false)}
          ${renderButton(575, 0, 130, 32, 'Urgensi: Semua ▾', false)}
          ${renderButton(715, 0, 130, 32, 'Status: Aktif ▾', false)}
          ${renderButton(860, 0, 140, 32, 'Papan Progres Kanban ➔', false)}
        </g>

        <!-- Task List Table -->
        <g transform="translate(0, 100)">
          <rect width="1000" height="530" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
          <rect width="1000" height="36" rx="8" fill="#f1f5f9"/>
          <text x="20" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">TIKET &amp; TGL</text>
          <text x="160" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">DETAIL KENDALA</text>
          <text x="470" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">LOKASI GEDUNG</text>
          <text x="690" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">STATUS KERJA</text>
          <text x="850" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">TINDAKAN</text>

          ${[
            { id: 'LAP-2026-001', tgl: '13 Nov (08:30)', title: 'AC Split 2 PK Bocor & Tidak Dingin', loc: 'Gedung Dewi Sartika Lt. 4, R. 402', st: 'Sedang Dikerjakan' },
            { id: 'LAP-2026-004', tgl: '10 Nov (13:15)', title: 'Port HDMI Proyektor LCD Rusak Fisik', loc: 'Gedung Ki Hajar Dewantara Lt. 3', st: 'Menunggu Antrean' },
            { id: 'LAP-2026-006', tgl: '08 Nov (09:40)', title: 'Plafon Gypsum Jebol Terkena Rembesan', loc: 'Gedung UTC Kampus A Lt. 2', st: 'Tunggu Material' },
            { id: 'LAP-2026-009', tgl: '05 Nov (14:20)', title: 'Korsleting Sakelar Utama Lampu Kelas', loc: 'Gedung Rektorat Lt. 2, R. 201', st: 'Sedang Dikerjakan' },
            { id: 'LAP-2026-011', tgl: '01 Nov (11:00)', title: 'Pipa Pembuangan Wastafel Tersumbat', loc: 'Gedung Serbaguna Lt. 1', st: 'Selesai Dikerjakan' },
            { id: 'LAP-2026-014', tgl: '27 Okt (10:10)', title: 'Kipas Blower Exhaust Fan Macet Total', loc: 'Lab Kimia Gedung Hasjim Asyari', st: 'Selesai Dikerjakan' }
          ].map((row, i) => `
            <g transform="translate(0, ${36 + i * 72})">
              <line x1="0" y1="0" x2="1000" y2="0" stroke="#f1f5f9" stroke-width="1"/>
              <text x="20" y="28" font-family="'Segoe UI', monospace" font-size="11" font-weight="800" fill="#0f172a">${row.id}</text>
              <text x="20" y="44" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">${row.tgl}</text>
              
              <text x="160" y="28" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">${row.title}</text>
              <text x="160" y="44" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">Disposisi BPU • Suku Cadang: Standar</text>

              <text x="470" y="28" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155">${row.loc}</text>
              <text x="470" y="44" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">Kampus A Rawamangun</text>

              ${renderBadge(690, 20, row.st, row.st.includes('Selesai'))}

              ${renderButton(850, 16, 130, 28, row.st.includes('Selesai') ? 'Lihat BAP' : 'Perbarui Status', !row.st.includes('Selesai'))}
            </g>
          `).join('')}
        </g>
      </g>
    </g>
  `;

  // Screen 3: Papan Progres Kanban Teknisi
  const kanbanTeknisiSvg = `
    ${renderSidebar(200, 880, 'Papan Progres', teknisiMenu)}
    <g transform="translate(200, 0)">
      ${renderTopbar(1040, 'Teknisi > Papan Progres Kanban', 'Teknisi BPU')}
      
      <g transform="translate(20, 48)">
        <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="800" fill="#0f172a">
          Papan Progres Kanban Penanganan Fasilitas
        </text>
        <text x="0" y="32" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">
          Tarik dan lepas kartu laporan untuk memperbarui status tahapan pengerjaan di lapangan secara visual.
        </text>

        <!-- 4 Kanban Columns -->
        <g transform="translate(0, 50)">
          ${[
            {
              title: 'Antrean / Menunggu', count: '2', bg: '#f8fafc',
              cards: [
                { id: 'LAP-2026-004', title: 'Port HDMI Proyektor LCD Mati', loc: 'Lab Komputer KHD Lt. 3', prio: 'Sedang' },
                { id: 'LAP-2026-007', title: 'Fitting Lampu Koridor Copot', loc: 'Dewi Sartika Lt. 2', prio: 'Rendah' }
              ]
            },
            {
              title: 'Sedang Dikerjakan', count: '2', bg: '#ffffff',
              cards: [
                { id: 'LAP-2026-001', title: 'AC Ruang 402 Bocor & Tidak Dingin', loc: 'Dewi Sartika Lt. 4', prio: 'Tinggi' },
                { id: 'LAP-2026-009', title: 'Sakelar Listrik MCB Trip Rapat', loc: 'Gedung Rektorat Lt. 2', prio: 'Sedang' }
              ]
            },
            {
              title: 'Menunggu Material', count: '1', bg: '#f8fafc',
              cards: [
                { id: 'LAP-2026-006', title: 'Plafon Gypsum & Rangka Hollow', loc: 'UTC Kampus A Lt. 2', prio: 'Sedang' }
              ]
            },
            {
              title: 'Tuntas / Selesai', count: '4', bg: '#f8fafc',
              cards: [
                { id: 'LAP-2026-008', title: 'Kran Wastafel Toilet Pria Patah', loc: 'Serbaguna Lt. 1', prio: 'Selesai' },
                { id: 'LAP-2026-011', title: 'Pipa Pembuangan Air Tersumbat', loc: 'Dewi Sartika Lt. 1', prio: 'Selesai' }
              ]
            }
          ].map((col, idx) => `
            <g transform="translate(${idx * 252}, 0)">
              <rect width="242" height="740" rx="8" fill="${col.bg}" stroke="#cbd5e1" stroke-width="1"/>
              
              <!-- Column Header -->
              <rect width="242" height="38" rx="8" fill="#f1f5f9"/>
              <text x="14" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">${col.title}</text>
              <rect x="200" y="10" width="28" height="20" rx="4" fill="#0f172a"/>
              <text x="214" y="24" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="800" fill="#ffffff" text-anchor="middle">${col.count}</text>

              <!-- Draggable Cards -->
              <g transform="translate(10, 48)">
                ${col.cards.map((c, cIdx) => `
                  <g transform="translate(0, ${cIdx * 135})">
                    <rect width="222" height="125" rx="7" fill="#ffffff" stroke="#94a3b8" stroke-width="1" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.05))"/>
                    <text x="10" y="22" font-family="'Segoe UI', monospace" font-size="10.5" font-weight="800" fill="#0f172a">${c.id}</text>
                    ${renderBadge(140, 8, c.prio, c.prio === 'Tinggi')}

                    <text x="10" y="46" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">
                      <tspan x="10" dy="0">${c.title.slice(0, 26)}</tspan>
                      <tspan x="10" dy="15">${c.title.slice(26)}</tspan>
                    </text>
                    
                    <text x="10" y="86" font-family="'Segoe UI', sans-serif" font-size="9" fill="#64748b">📍 ${c.loc}</text>

                    <line x1="10" y1="96" x2="212" y2="96" stroke="#f1f5f9" stroke-width="1"/>
                    <text x="10" y="113" font-family="'Segoe UI', sans-serif" font-size="9" fill="#475569">👤 Regu Teknisi 1 BPU</text>
                    <text x="208" y="113" font-family="'Segoe UI', sans-serif" font-size="10" fill="#94a3b8" text-anchor="end">⠿</text>
                  </g>
                `).join('')}
              </g>
            </g>
          `).join('')}
        </g>
      </g>
    </g>
  `;

  // Screen 4: Modal Update Progres / Selesaikan Pekerjaan
  const modalUpdateSvg = `
    <rect width="580" height="880" fill="#f8fafc"/>
    <g transform="translate(20, 20)">
      <rect width="540" height="835" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <path d="M 0,8 A 8,8 0 0,1 8,0 L 532,0 A 8,8 0 0,1 540,8 L 540,46 L 0,46 Z" fill="#0f172a"/>
      <text x="18" y="28" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#ffffff">
        Pembaruan Status Penanganan Fasilitas
      </text>
      <text x="515" y="28" font-family="'Segoe UI', sans-serif" font-size="14" fill="#94a3b8" text-anchor="end">✕</text>

      <g transform="translate(20, 65)">
        <text x="0" y="14" font-family="'Segoe UI', monospace" font-size="13" font-weight="800" fill="#0f172a">LAP-2026-001</text>
        <text x="0" y="32" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="600" fill="#334155">AC Ruang 402 Dewi Sartika Tidak Dingin &amp; Menetes</text>

        <!-- Status Radio Selection -->
        <g transform="translate(0, 50)">
          <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">Pilih Status Penanganan Terkini *</text>
          ${[
            { label: 'Sedang Dikerjakan (In Progress)', checked: false },
            { label: 'Menunggu Pengadaan Suku Cadang Gudang', checked: false },
            { label: 'Tuntas & Selesai Diperbaiki (Completed)', checked: true }
          ].map((opt, oIdx) => `
            <g transform="translate(0, ${24 + oIdx * 32})">
              <circle cx="10" cy="10" r="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
              ${opt.checked ? `<circle cx="10" cy="10" r="4.5" fill="#0f172a"/>` : ''}
              <text x="26" y="14" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="${opt.checked ? '700' : '500'}" fill="#0f172a">${opt.label}</text>
            </g>
          `).join('')}
        </g>

        <!-- Material Used -->
        <g transform="translate(0, 175)">
          <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">Material / Suku Cadang Terpakai (Bon Gudang):</text>
          ${renderInput(0, 20, 500, 32, '', 'Freon R32 (0.8 kg), Seal Tape, Kapasitor 35uF')}
        </g>

        <!-- Technician Action Notes -->
        <g transform="translate(0, 245)">
          <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">Catatan Tindakan Perbaikan *</text>
          <rect y="20" width="500" height="90" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
          <text x="10" y="40" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a">
            Kran drainase indoor diperbaiki kemiringannya agar air mengalir lancar ke pipa pembuangan.
          </text>
          <text x="10" y="58" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a">
            Pengisian freon R32 ditambah 30 PSI dan unit telah diuji coba dingin selama 30 menit.
          </text>
        </g>

        <!-- Photo Documentation Placeholder with X -->
        <g transform="translate(0, 375)">
          <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">Unggah Foto Bukti Pekerjaan Selesai (BAP Fisik) *</text>
          ${renderPlaceholderBox(0, 20, 500, 115, 'Unggah Foto Hasil Perbaikan Selesai (JPG / PNG)')}
        </g>

        <!-- Signature Note -->
        <g transform="translate(0, 530)">
          <rect width="500" height="46" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="12" y="27" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">
            ✓ Setelah disimpan, status tiket akan berubah "Selesai" dan pelapor menerima notifikasi verifikasi.
          </text>
        </g>

        <!-- Submit Buttons -->
        <g transform="translate(0, 600)">
          ${renderButton(0, 0, 140, 38, 'Batal', false)}
          ${renderButton(280, 0, 220, 38, 'Simpan &amp; Tutup Tiket ➔', true)}
        </g>
      </g>
    </g>
  `;

  // Screen 5: Helpdesk Layanan Teknisi
  const helpdeskTeknisiSvg = `
    <rect width="640" height="880" fill="#ffffff"/>
    <g transform="translate(18, 18)">
      <rect width="604" height="844" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
      
      <!-- Header -->
      <g transform="translate(14, 14)">
        <circle cx="18" cy="18" r="16" fill="#0f172a"/>
        <text x="18" y="23" font-family="'Segoe UI', sans-serif" font-size="12" fill="#ffffff" text-anchor="middle">⚙️</text>
        <text x="44" y="16" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">Helpdesk Layanan Teknisi BPU</text>
        <text x="44" y="30" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">Panduan Standar Teknis Perbaikan &amp; K3 Lapangan</text>
      </g>

      <line x1="0" y1="58" x2="604" y2="58" stroke="#e2e8f0" stroke-width="1"/>

      <!-- Chat Thread -->
      <g transform="translate(14, 75)">
        <g>
          <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#64748b">Helpdesk Layanan BPU • Otomatis</text>
          <rect y="18" width="576" height="75" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="12" y="36" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a">
            Halo Tim Teknisi BPU! Selamat datang di Helpdesk Layanan Lapangan.
          </text>
          <text x="12" y="54" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a">
            Konsultasikan SOP teknis perbaikan, standar K3 ketinggian, dan spesifikasi suku cadang resmi.
          </text>
        </g>

        <!-- User Prompt -->
        <g transform="translate(140, 115)">
          <text x="436" y="12" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#64748b" text-anchor="end">Teknisi Bambang • 10:14 WIB</text>
          <rect y="18" width="436" height="42" rx="7" fill="#0f172a"/>
          <text x="12" y="34" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#ffffff">
            Berapa tekanan standar pengisian freon AC split Daikin R32?
          </text>
        </g>

        <!-- Technical Answer -->
        <g transform="translate(0, 185)">
          <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#64748b">Helpdesk Layanan BPU • 10:14 WIB</text>
          <rect y="18" width="576" height="235" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="12" y="36" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">
            Panduan Teknis Pengisian Freon R32 / R410A:
          </text>
          <text x="12" y="58" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">
            1. Tekanan Operasional: Tekanan hisap (suction) standar AC R32 adalah 120 - 140 PSI pada suhu ruang normal (25 - 30°C).
          </text>
          <text x="12" y="80" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">
            2. Monitoring Arus: Selalu pantau arus kerja kompresor dengan tang ampere dan pastikan tidak melebihi ampere nameplate unit outdoor.
          </text>
          <text x="12" y="102" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">
            3. Proses Vakum: Jika terjadi kebocoran total, wajib divakum minimal 15 - 20 menit hingga -30 inHg sebelum diisi freon baru.
          </text>
          <text x="12" y="124" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">
            4. Uji Kebocoran: Periksa sambungan flare nut indoor dan kran service dengan busa sabun pendeteksi kebocoran.
          </text>
          <text x="12" y="148" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#0f172a">
            Protokol K3: Pastikan aliran listrik dimatikan saat membuka casing unit outdoor!
          </text>
        </g>
      </g>

      <!-- Quick Suggestions -->
      <g transform="translate(14, 520)">
        <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#64748b">Topik Cepat Teknisi:</text>
        <g transform="translate(0, 20)">
          ${renderBadge(0, 0, 'SOP MCB Panel Listrik Trip', false)}
          ${renderBadge(170, 0, 'Standar K3 Ketinggian', false)}
          ${renderBadge(325, 0, 'Form Bon Barang Gudang', false)}
        </g>
      </g>

      <!-- Input Box -->
      <g transform="translate(14, 600)">
        ${renderInput(0, 0, 480, 36, '', 'Tanyakan prosedur teknis atau standar K3...')}
        ${renderButton(490, 0, 86, 36, 'Kirim ➔', true)}
      </g>
    </g>
  `;

  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <rect width="${width}" height="${height}" fill="#f1f5f9"/>

  ${renderHeaderBanner(width, 'Modul 03', 'Portal Teknisi (Tim Lapangan BPU)', 'Dashboard Penugasan, Daftar Laporan Ditugaskan, Papan Kanban, Modal Progres, & SOP Helpdesk')}

  <!-- Screen 1: Dashboard Teknisi -->
  ${renderWindow(40, 145, 1240, 835, 'Dashboard Teknisi Lapangan BPU', 'http://kalibra.unj.ac.id/teknisi/dashboard', dashboardTeknisiSvg)}

  <!-- Screen 2: Laporan Ditugaskan -->
  ${renderWindow(1320, 145, 1240, 835, 'Daftar Laporan Penugasan Kerja', 'http://kalibra.unj.ac.id/teknisi/tugas', tugasTeknisiSvg)}

  <!-- Screen 3: Papan Progres Kanban -->
  ${renderWindow(40, 1010, 1240, 920, 'Papan Progres Kanban Penanganan', 'http://kalibra.unj.ac.id/teknisi/kanban', kanbanTeknisiSvg)}

  <!-- Screen 4: Modal Update Progres -->
  ${renderWindow(1320, 1010, 580, 920, 'Modal Pemutakhiran Status & BAP', 'http://kalibra.unj.ac.id/teknisi/tugas#update', modalUpdateSvg)}

  <!-- Screen 5: Helpdesk Layanan Teknisi -->
  ${renderWindow(1920, 1010, 640, 920, 'Helpdesk Teknis & Standar K3', 'http://kalibra.unj.ac.id/teknisi/ai-chat', helpdeskTeknisiSvg)}
</svg>`;

  await saveSvgAndPng('wireframe-03-portal-teknisi', svgContent);
}

