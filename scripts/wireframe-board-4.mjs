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

export async function generateBoard4() {
  const width = 2600;
  const height = 1980;

  const pimpinanMenu = [
    'Dashboard',
    'Laporan Fasilitas',
    'Sivitas & Teknisi',
    'Helpdesk Layanan',
    'Profil Pimpinan',
    'Notifikasi'
  ];

  // Screen 1: Dashboard Eksekutif Pimpinan
  const dashboardPimpinanSvg = `
    ${renderSidebar(200, 800, 'Dashboard', pimpinanMenu)}
    <g transform="translate(200, 0)">
      ${renderTopbar(1040, 'Pimpinan > Ringkasan Eksekutif', 'Pimpinan BPU')}
      
      <g transform="translate(20, 50)">
        <div style="display:flex; justify-content:space-between">
          <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="18" font-weight="800" fill="#0f172a">
            Ringkasan Eksekutif Pemeliharaan Sarana UNJ
          </text>
          <text x="1000" y="18" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="600" fill="#0f172a" text-anchor="end">Semester Ganjil 2026/2027</text>
        </div>
        <text x="0" y="34" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
          Monitoring terpadu indikator kinerja utama (KPI) fasilitas dan efisiensi waktu penanganan teknisi BPU.
        </text>

        <!-- 4 KPI Cards -->
        <g transform="translate(0, 48)">
          ${renderMetricCard(0, 0, 235, 85, 'TOTAL LAPORAN MASUK', '248', '+12.5% dibanding bulan lalu')}
          ${renderMetricCard(255, 0, 235, 85, 'TINGKAT SELESAI', '81.2%', 'Target minimal BPU: 75%')}
          ${renderMetricCard(510, 0, 235, 85, 'RATA-RATA RESPON', '1.8 Jam', 'Kecepatan respon teknisi')}
          ${renderMetricCard(765, 0, 235, 85, 'KEPUASAN SIVITAS (IKM)', '94.6%', 'Rating ulasan bintang 4 & 5')}
        </g>

        <!-- Charts Grid (2 Columns) -->
        <g transform="translate(0, 150)">
          <!-- Left Chart: Tren Laporan Bulanan (Bar Chart) -->
          <g>
            <rect width="485" height="280" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="16" y="24" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">
              Tren Volume Pengaduan Sarana Per Bulan (2026)
            </text>
            <text x="16" y="40" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">Jumlah laporan masuk per bulan seluruh kampus</text>

            <!-- Bar Chart Wireframe -->
            <g transform="translate(40, 70)">
              <!-- Y Axis -->
              <line x1="0" y1="0" x2="0" y2="150" stroke="#cbd5e1" stroke-width="1.5"/>
              <line x1="0" y1="150" x2="400" y2="150" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Gridlines -->
              <line x1="0" y1="30" x2="400" y2="30" stroke="#f1f5f9" stroke-width="1"/>
              <line x1="0" y1="75" x2="400" y2="75" stroke="#f1f5f9" stroke-width="1"/>
              <line x1="0" y1="115" x2="400" y2="115" stroke="#f1f5f9" stroke-width="1"/>

              <!-- Bars -->
              ${[
                { m: 'Mei', h: 65, val: '28' },
                { m: 'Jun', h: 90, val: '42' },
                { m: 'Jul', h: 45, val: '19' },
                { m: 'Agu', h: 120, val: '56' },
                { m: 'Sep', h: 140, val: '68' },
                { m: 'Okt', h: 110, val: '51' },
                { m: 'Nov', h: 80, val: '38' }
              ].map((b, i) => `
                <g transform="translate(${20 + i * 54}, 0)">
                  <rect x="0" y="${150 - b.h}" width="32" height="${b.h}" rx="3" fill="#0f172a"/>
                  <text x="16" y="${142 - b.h}" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="700" fill="#0f172a" text-anchor="middle">${b.val}</text>
                  <text x="16" y="166" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b" text-anchor="middle">${b.m}</text>
                </g>
              `).join('')}
            </g>
          </g>

          <!-- Right Chart: Donut & Kategori Sarana -->
          <g transform="translate(515, 0)">
            <rect width="485" height="280" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="16" y="24" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">
              Distribusi Kategori Kerusakan Fasilitas
            </text>
            <text x="16" y="40" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">Persentase pengaduan berdasarkan jenis sarpras</text>

            <!-- Donut Mockup -->
            <g transform="translate(80, 80)">
              <circle cx="70" cy="70" r="60" fill="none" stroke="#0f172a" stroke-width="26"/>
              <circle cx="70" cy="70" r="60" fill="none" stroke="#475569" stroke-width="26" stroke-dasharray="110 380"/>
              <circle cx="70" cy="70" r="60" fill="none" stroke="#94a3b8" stroke-width="26" stroke-dasharray="70 380" stroke-dashoffset="-110"/>
              <circle cx="70" cy="70" r="60" fill="none" stroke="#cbd5e1" stroke-width="26" stroke-dasharray="50 380" stroke-dashoffset="-180"/>
              <text x="70" y="68" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="800" fill="#0f172a" text-anchor="middle">248</text>
              <text x="70" y="82" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#64748b" text-anchor="middle">Total Tiket</text>
            </g>

            <!-- Legend List -->
            <g transform="translate(240, 80)">
              ${[
                { label: 'AC / HVAC (42%)', color: '#0f172a' },
                { label: 'Multimedia / Proyektor (26%)', color: '#475569' },
                { label: 'Kelistrikan & Penerangan (16%)', color: '#94a3b8' },
                { label: 'Plumbing & Sanitasi (10%)', color: '#cbd5e1' },
                { label: 'Mebel & Bangunan Sipil (6%)', color: '#e2e8f0' }
              ].map((l, i) => `
                <g transform="translate(0, ${i * 26})">
                  <rect width="12" height="12" rx="2" fill="${l.color}" stroke="#cbd5e1" stroke-width="0.8"/>
                  <text x="20" y="10" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#334155">${l.label}</text>
                </g>
              `).join('')}
            </g>
          </g>
        </g>

        <!-- Titik Rawan Kerusakan Berdasarkan Gedung -->
        <g transform="translate(0, 450)">
          <rect width="1000" height="160" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="20" y="24" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">
            Analisis Frekuensi Gedung Kampus Paling Banyak Melapor (Titik Rawan)
          </text>
          
          <g transform="translate(20, 45)">
            ${[
              { g: 'Gedung Dewi Sartika (Kampus A)', val: '68 Tiket (27%)', w: 320, alert: 'Prioritas Peremajaan HVAC' },
              { g: 'Gedung UTC / Lab Terpadu (Kampus A)', val: '54 Tiket (22%)', w: 250, alert: 'Perbaikan Port HDMI Kelas' },
              { g: 'Gedung Ki Hajar Dewantara (Kampus A)', val: '46 Tiket (18%)', w: 210, alert: 'Perawatan Mebel Kursi Kuliah' },
              { g: 'Gedung Fakultas Kampus B & E', val: '80 Tiket (33%)', w: 380, alert: 'Distribusi Tersebar Merata' }
            ].map((item, idx) => `
              <g transform="translate(0, ${idx * 26})">
                <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="600" fill="#0f172a" width="220">${item.g}</text>
                <rect x="250" y="2" width="400" height="14" rx="3" fill="#e2e8f0"/>
                <rect x="250" y="2" width="${item.w}" height="14" rx="3" fill="#0f172a"/>
                <text x="665" y="13" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#0f172a">${item.val}</text>
                <text x="820" y="13" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">• ${item.alert}</text>
              </g>
            `).join('')}
          </g>
        </g>
      </g>
    </g>
  `;

  // Screen 2: Monitoring Laporan Fasilitas & Ekspor
  const laporanPimpinanSvg = `
    ${renderSidebar(200, 800, 'Laporan Fasilitas', pimpinanMenu)}
    <g transform="translate(200, 0)">
      ${renderTopbar(1040, 'Pimpinan > Monitoring Laporan Fasilitas', 'Pimpinan BPU')}
      
      <g transform="translate(20, 50)">
        <div style="display:flex; justify-content:space-between">
          <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="18" font-weight="800" fill="#0f172a">
            Data Komprehensif Laporan Fasilitas Seluruh Universitas
          </text>
          <g transform="translate(780, 0)">
            ${renderButton(0, 0, 105, 30, '📥 Ekspor Excel', false)}
            ${renderButton(115, 0, 105, 30, '🖨️ Cetak PDF', true)}
          </g>
        </div>
        <text x="0" y="34" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
          Pengawasan menyeluruh laporan sarpras di Kampus A, Kampus B, dan Kampus E secara terpadu.
        </text>

        <!-- Multi-Parameter Filters -->
        <g transform="translate(0, 48)">
          ${renderInput(0, 0, 360, 32, '', 'Cari tiket, nama gedung, atau teknisi...')}
          ${renderButton(375, 0, 140, 32, 'Kampus: Semua ▾', false)}
          ${renderButton(525, 0, 150, 32, 'Kategori: Semua ▾', false)}
          ${renderButton(685, 0, 140, 32, 'Status: Semua ▾', false)}
          ${renderButton(835, 0, 165, 32, 'Periode: 30 Hari Terakhir ▾', false)}
        </g>

        <!-- Comprehensive Table -->
        <g transform="translate(0, 100)">
          <rect width="1000" height="530" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
          <rect width="1000" height="36" rx="8" fill="#f1f5f9"/>
          <text x="20" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">ID TIKET</text>
          <text x="140" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">LOKASI &amp; RUANG</text>
          <text x="380" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">KATEGORI</text>
          <text x="540" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">TEKNISI PENANGGUNG JAWAB</text>
          <text x="750" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">URGENSI</text>
          <text x="870" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">STATUS</text>

          ${[
            { id: 'LAP-2026-001', loc: 'Dewi Sartika Lt. 4, R. 402', cat: 'HVAC / AC', tek: 'Bambang H. (Regu 1)', urg: 'Tinggi', st: 'Diproses' },
            { id: 'LAP-2026-002', loc: 'Rektorat Lt. 1 Lobby Barat', cat: 'Kelistrikan', tek: 'Asep Saepudin (Regu 1)', urg: 'Sedang', st: 'Selesai' },
            { id: 'LAP-2026-003', loc: 'UTC Lt. 2 Ruang Seminar', cat: 'Multimedia', tek: 'Dedi Kurniawan (Regu 2)', urg: 'Darurat', st: 'Selesai' },
            { id: 'LAP-2026-004', loc: 'Ki Hajar Dewantara Lt. 3', cat: 'Multimedia', tek: 'Dedi Kurniawan (Regu 2)', urg: 'Sedang', st: 'Menunggu' },
            { id: 'LAP-2026-005', loc: 'Gedung Serbaguna Lt. 2', cat: 'Sipil / Pintu', tek: 'Wawan S. (Regu Sipil)', urg: 'Rendah', st: 'Selesai' },
            { id: 'LAP-2026-006', loc: 'UTC Kampus A Lt. 2 Koridor', cat: 'Plafon / Atap', tek: 'Wawan S. (Regu Sipil)', urg: 'Sedang', st: 'Tunggu Material' },
            { id: 'LAP-2026-007', loc: 'Dewi Sartika Lt. 2 R. Dosen', cat: 'Listrik', tek: 'Asep Saepudin (Regu 1)', urg: 'Rendah', st: 'Menunggu' },
            { id: 'LAP-2026-008', loc: 'Serbaguna Toilet Pria Lt. 1', cat: 'Plumbing', tek: 'Joko Widodo (Plumbing)', urg: 'Tinggi', st: 'Selesai' }
          ].map((row, i) => `
            <g transform="translate(0, ${36 + i * 55})">
              <line x1="0" y1="0" x2="1000" y2="0" stroke="#f1f5f9" stroke-width="1"/>
              <text x="20" y="32" font-family="'Segoe UI', monospace" font-size="10.5" font-weight="800" fill="#0f172a">${row.id}</text>
              <text x="140" y="32" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#0f172a">${row.loc}</text>
              <text x="380" y="32" font-family="'Segoe UI', sans-serif" font-size="10" fill="#475569">${row.cat}</text>
              <text x="540" y="32" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">${row.tek}</text>
              ${renderBadge(750, 16, row.urg, row.urg === 'Tinggi' || row.urg === 'Darurat')}
              ${renderBadge(870, 16, row.st, row.st === 'Selesai')}
            </g>
          `).join('')}
        </g>
      </g>
    </g>
  `;

  // Screen 3: Direktori Sivitas & Tim Teknisi
  const usersPimpinanSvg = `
    ${renderSidebar(200, 880, 'Sivitas & Teknisi', pimpinanMenu)}
    <g transform="translate(200, 0)">
      ${renderTopbar(1040, 'Pimpinan > Sivitas & Tim Teknisi', 'Pimpinan BPU')}
      
      <g transform="translate(20, 48)">
        <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="800" fill="#0f172a">
          Direktori Pengguna &amp; Beban Kerja Teknisi
        </text>
        <text x="0" y="32" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">
          Pengawasan akun civitas pelapor serta pemantauan jumlah penugasan aktif tiap personel lapangan.
        </text>

        <!-- Tabs -->
        <g transform="translate(0, 48)">
          ${renderButton(0, 0, 170, 30, 'Personel Tim Teknisi (8)', true)}
          ${renderButton(180, 0, 180, 30, 'Sivitas Civitas Pelapor (1.240)', false)}
        </g>

        <!-- Teknisi Directory Table -->
        <g transform="translate(0, 95)">
          <rect width="1000" height="660" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
          <rect width="1000" height="36" rx="8" fill="#f1f5f9"/>
          <text x="20" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">NAMA &amp; NIP</text>
          <text x="220" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">REGU &amp; KEAHLIAN</text>
          <text x="440" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">WILAYAH KAMPUS</text>
          <text x="620" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">BEBAN KERJA AKTIF</text>
          <text x="800" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">KEPUASAN (RATING)</text>

          ${[
            { nama: 'Bambang Haryanto', nip: 'NIP: 198204152010121001', regu: 'Regu 1 • HVAC & AC Split', camp: 'Kampus A (Dewi Sartika / Rektorat)', load: '2 Aktif (1 Tinggi)', rate: '★ 4.9 (48 Ulasan)' },
            { nama: 'Asep Saepudin', nip: 'NIP: 198507202012121002', regu: 'Regu 1 • Kelistrikan & Panel', camp: 'Kampus A (Zona Barat)', load: '1 Aktif', rate: '★ 4.8 (52 Ulasan)' },
            { nama: 'Dedi Kurniawan', nip: 'NIP: 198811052014041003', regu: 'Regu 2 • Audio Visual / Proyektor', camp: 'Kampus A (UTC & KHD)', load: '3 Aktif', rate: '★ 4.7 (39 Ulasan)' },
            { nama: 'Joko Widodo', nip: 'NIP: 198003102008011004', regu: 'Regu 2 • Plumbing & Sanitasi', camp: 'Kampus A & Serbaguna', load: '1 Aktif', rate: '★ 5.0 (61 Ulasan)' },
            { nama: 'Wawan Setiawan', nip: 'NIP: 198309122010121005', regu: 'Regu Sipil • Plafon, Kunci, Mebel', camp: 'Kampus A & B (Pemuda)', load: '2 Aktif', rate: '★ 4.8 (44 Ulasan)' },
            { nama: 'M. Rizky Pratama', nip: 'NIP: 199105182018031006', regu: 'Regu Wilayah • Multiguna', camp: 'Kampus B (FIK Pemuda)', load: '2 Aktif', rate: '★ 4.7 (31 Ulasan)' },
            { nama: 'Suryadi', nip: 'NIP: 198602222011011007', regu: 'Regu Wilayah • Multiguna', camp: 'Kampus E (Setiabudi)', load: '1 Aktif', rate: '★ 4.9 (28 Ulasan)' }
          ].map((tek, idx) => `
            <g transform="translate(0, ${36 + idx * 82})">
              <line x1="0" y1="0" x2="1000" y2="0" stroke="#f1f5f9" stroke-width="1"/>
              <text x="20" y="32" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">${tek.nama}</text>
              <text x="20" y="48" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">${tek.nip}</text>

              <text x="220" y="32" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#0f172a">${tek.regu}</text>
              <text x="220" y="48" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">Sertifikasi BNSP Teknisi Madya</text>

              <text x="440" y="32" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">${tek.camp}</text>
              
              <rect x="620" y="16" width="130" height="24" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
              <text x="685" y="32" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#0f172a" text-anchor="middle">${tek.load}</text>

              <text x="800" y="32" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">${tek.rate}</text>
              <text x="800" y="48" font-family="'Segoe UI', sans-serif" font-size="9" fill="#10b981">● Performa Prima</text>
            </g>
          `).join('')}
        </g>
      </g>
    </g>
  `;

  // Screen 4: Helpdesk Layanan Eksekutif
  const helpdeskPimpinanSvg = `
    ${renderSidebar(200, 880, 'Helpdesk Layanan', pimpinanMenu)}
    <g transform="translate(200, 0)">
      ${renderTopbar(1040, 'Pimpinan > Helpdesk Eksekutif', 'Pimpinan BPU')}
      
      <g transform="translate(20, 48)">
        <rect width="1000" height="740" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        
        <g transform="translate(18, 16)">
          <circle cx="18" cy="18" r="16" fill="#0f172a"/>
          <text x="18" y="23" font-family="'Segoe UI', sans-serif" font-size="12" fill="#ffffff" text-anchor="middle">📊</text>
          <text x="44" y="16" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="700" fill="#0f172a">Helpdesk Layanan &amp; Konsultasi Eksekutif BPU</text>
          <text x="44" y="30" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">Analisis Data Fasilitas Kampus, Tren Kerusakan, &amp; Rekomendasi Anggaran Pemeliharaan</text>
        </g>

        <line x1="0" y1="58" x2="1000" y2="58" stroke="#e2e8f0" stroke-width="1"/>

        <!-- Conversation -->
        <g transform="translate(20, 80)">
          <!-- Assistant Intro -->
          <g>
            <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#64748b">Asisten Eksekutif BPU • Realtime Database</text>
            <rect y="18" width="920" height="65" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="36" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a">
              Selamat datang, Pimpinan. Ini adalah Helpdesk Layanan &amp; Ringkasan Data Eksekutif UNJ FIX.
            </text>
            <text x="14" y="54" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a">
              Silakan ajukan pertanyaan seputar metrik KPI sarpras, beban kerja teknisi, atau proyeksi kebutuhan pemeliharaan sarana kampus.
            </text>
          </g>

          <!-- Executive User Prompt -->
          <g transform="translate(380, 105)">
            <text x="540" y="12" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#64748b" text-anchor="end">Pimpinan BPU • 11:20 WIB</text>
            <rect y="18" width="540" height="42" rx="7" fill="#0f172a"/>
            <text x="14" y="34" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#ffffff">
              Apa rekomendasi strategis pemeliharaan fasilitas kampus untuk semester depan?
            </text>
          </g>

          <!-- Assistant Insight Answer -->
          <g transform="translate(0, 180)">
            <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#64748b">Asisten Eksekutif BPU • 11:20 WIB</text>
            <rect y="18" width="940" height="235" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="36" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">
              Rekomendasi Strategis Pemeliharaan Fasilitas Berdasarkan Data Riil:
            </text>
            <text x="14" y="58" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">
              1. Servis AC Massal Saat Libur Semester: Mengingat 42% pengeluaran menyerap pada sektor HVAC, jadwalkan pencucian evaporator serentak di Gedung Dewi Sartika dan UTC.
            </text>
            <text x="14" y="80" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">
              2. Standardisasi Kabel HDMI Ruang Kuliah: 26% kendala multimedia disebabkan kabel putus fisik. Disarankan beralih ke kabel HDMI braided permanen dengan pelindung paten di meja dosen.
            </text>
            <text x="14" y="102" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">
              3. Buffer Stock Komponen Kritis: Menambah stok kapasitor outdoor 35uF/45uF, sakelar lampu 16A, dan kran otomatis di gudang BPU untuk menekan durasi tunggu material.
            </text>
            <text x="14" y="124" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">
              4. Distribusi Beban Regu Teknisi: Perlu rotasi berkala antara Regu 1 Kampus A dan Regu Wilayah Kampus B demi menjaga performa fisik teknisi.
            </text>
            <text x="14" y="150" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="600" fill="#0f172a">
              Proyeksi: Langkah pencegahan di atas berpotensi menekan angka komplain civitas hingga 38% pada semester depan.
            </text>
          </g>
        </g>

        <!-- Quick Questions for Leadership -->
        <g transform="translate(20, 520)">
          <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#64748b">Pertanyaan Strategis Eksekutif:</text>
          <g transform="translate(0, 20)">
            ${renderBadge(0, 0, 'Berapa persentase penyelesaian bulan ini?', false)}
            ${renderBadge(230, 0, 'Gedung mana dengan laporan terbanyak?', false)}
            ${renderBadge(485, 0, 'Kategori apa yang paling menyerap anggaran?', false)}
          </g>
        </g>

        <!-- Input Box -->
        <g transform="translate(20, 600)">
          ${renderInput(0, 0, 830, 36, '', 'Tanyakan indikator fasilitas kampus, metrik SLA, atau proyeksi anggaran...')}
          ${renderButton(845, 0, 115, 36, 'Kirim ➔', true)}
        </g>
      </g>
    </g>
  `;

  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <rect width="${width}" height="${height}" fill="#f1f5f9"/>

  ${renderHeaderBanner(width, 'Modul 04', 'Portal Pimpinan (Eksekutif & Kepala BPU)', 'Dashboard Eksekutif, Analisis Tren Kerusakan, Monitoring Laporan Komprehensif, & Direktori Pengguna')}

  <!-- Screen 1: Dashboard Eksekutif -->
  ${renderWindow(40, 145, 1240, 835, 'Dashboard Eksekutif Pimpinan BPU', 'http://kalibra.unj.ac.id/pimpinan/dashboard', dashboardPimpinanSvg)}

  <!-- Screen 2: Monitoring Laporan Fasilitas -->
  ${renderWindow(1320, 145, 1240, 835, 'Monitoring Fasilitas & Ekspor Data', 'http://kalibra.unj.ac.id/pimpinan/laporan', laporanPimpinanSvg)}

  <!-- Screen 3: Direktori Sivitas & Tim Teknisi -->
  ${renderWindow(40, 1010, 1240, 920, 'Direktori Sivitas & Pengawasan Teknisi', 'http://kalibra.unj.ac.id/pimpinan/users', usersPimpinanSvg)}

  <!-- Screen 4: Helpdesk Layanan Eksekutif -->
  ${renderWindow(1320, 1010, 1240, 920, 'Helpdesk Eksekutif & Analisis Data', 'http://kalibra.unj.ac.id/pimpinan/ai-chat', helpdeskPimpinanSvg)}
</svg>`;

  await saveSvgAndPng('wireframe-04-portal-pimpinan', svgContent);
}

