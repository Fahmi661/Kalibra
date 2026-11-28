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

export async function generateBoard2() {
  const width = 2600;
  const height = 1980;

  const pelaporMenu = [
    'Dashboard',
    'Buat Laporan',
    'Riwayat Laporan',
    'Helpdesk Layanan',
    'Feedback Layanan',
    'Notifikasi',
    'Profil Saya'
  ];

  // Screen 1: Dashboard Pelapor
  const dashboardPelaporSvg = `
    <!-- Layout Grid: Sidebar + Topbar + Content -->
    ${renderSidebar(200, 800, 'Dashboard', pelaporMenu)}
    <g transform="translate(200, 0)">
      ${renderTopbar(1040, 'Pelapor > Dashboard Utama', 'Pelapor Sivitas')}
      
      <!-- Content Area -->
      <g transform="translate(20, 52)">
        <!-- Welcome Banner -->
        <rect width="1000" height="90" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
        <g transform="translate(24, 22)">
          <text x="0" y="20" font-family="'Segoe UI', sans-serif" font-size="18" font-weight="800" fill="#0f172a">
            Selamat Datang, Ahmad Fauzi 👋
          </text>
          <text x="0" y="38" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
            NIM: 1519625001 • S1 Pendidikan Vokasional Teknik Elektro • Kampus A Rawamangun
          </text>
        </g>
        ${renderButton(820, 26, 155, 38, '+ Buat Pengaduan', true)}

        <!-- 3 Metric Cards -->
        <g transform="translate(0, 105)">
          ${renderMetricCard(0, 0, 315, 85, 'TOTAL LAPORAN SAYA', '7', 'Akumulasi semester berjalan')}
          ${renderMetricCard(342, 0, 315, 85, 'SEDANG DITANGANI', '2', 'Proses perbaikan oleh teknisi')}
          ${renderMetricCard(684, 0, 315, 85, 'TELAH SELESAI', '5', 'Telah tuntas diperbaiki')}
        </g>

        <!-- Active Tracker Widget -->
        <g transform="translate(0, 205)">
          <rect width="1000" height="235" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
          <g transform="translate(20, 20)">
            <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">
              Pantau Langsung: Laporan Terkini Anda
            </text>
            <text x="0" y="34" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
              ID Tiket: <tspan font-family="'Segoe UI', monospace" font-weight="700">LAP-2026-001</tspan> • AC Ruang 402 Tidak Dingin &amp; Menetes
            </text>
            ${renderBadge(750, 10, 'STATUS: SEDANG DIKERJAKAN', true)}

            <!-- Stepper -->
            <g transform="translate(20, 60)">
              <line x1="30" y1="20" x2="880" y2="20" stroke="#cbd5e1" stroke-width="2.5"/>
              <line x1="30" y1="20" x2="600" y2="20" stroke="#0f172a" stroke-width="2.5"/>

              <!-- Step 1 -->
              <circle cx="30" cy="20" r="12" fill="#0f172a"/>
              <text x="30" y="24" font-family="'Segoe UI', sans-serif" font-size="10" fill="#ffffff" text-anchor="middle">✓</text>
              <text x="30" y="45" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#0f172a" text-anchor="middle">Laporan Masuk</text>

              <!-- Step 2 -->
              <circle cx="310" cy="20" r="12" fill="#0f172a"/>
              <text x="310" y="24" font-family="'Segoe UI', sans-serif" font-size="10" fill="#ffffff" text-anchor="middle">✓</text>
              <text x="310" y="45" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#0f172a" text-anchor="middle">Disposisi BPU</text>

              <!-- Step 3 -->
              <circle cx="600" cy="20" r="12" fill="#0f172a" stroke="#94a3b8" stroke-width="3"/>
              <text x="600" y="24" font-family="'Segoe UI', sans-serif" font-size="10" fill="#ffffff" text-anchor="middle">●</text>
              <text x="600" y="45" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#0f172a" text-anchor="middle">Tindakan Teknisi</text>

              <!-- Step 4 -->
              <circle cx="880" cy="20" r="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
              <text x="880" y="24" font-family="'Segoe UI', sans-serif" font-size="10" fill="#94a3b8" text-anchor="middle">○</text>
              <text x="880" y="45" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="600" fill="#94a3b8" text-anchor="middle">Selesai</text>
            </g>

            <!-- Technician info bar -->
            <g transform="translate(0, 135)">
              <rect width="960" height="42" rx="6" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
              <text x="14" y="25" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#334155">
                Teknisi Bertugas: <tspan font-weight="700">Bambang H. (Regu HVAC)</tspan> • Catatan: "Pengisian freon R32 selesai, observasi dingin 30 menit."
              </text>
              ${renderButton(830, 8, 115, 26, 'Detail Laporan', false)}
            </g>
          </g>
        </g>

        <!-- Riwayat Singkat Table -->
        <g transform="translate(0, 455)">
          <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">Daftar Pengaduan Terakhir</text>
          <g transform="translate(0, 30)">
            <rect width="1000" height="230" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <!-- Table Header -->
            <rect width="1000" height="34" rx="8" fill="#f1f5f9"/>
            <text x="20" y="22" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">ID TIKET</text>
            <text x="130" y="22" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">TANGGAL</text>
            <text x="240" y="22" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">FASILITAS &amp; LOKASI</text>
            <text x="560" y="22" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">KATEGORI</text>
            <text x="730" y="22" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">STATUS</text>
            <text x="890" y="22" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">AKSI</text>

            <!-- Table Rows -->
            ${[
              { id: 'LAP-2026-001', tgl: '13 Nov 2026', loc: 'AC R. 402 Gedung Dewi Sartika Lt. 4', cat: 'HVAC / AC', st: 'Diproses' },
              { id: 'LAP-2026-004', tgl: '10 Nov 2026', loc: 'Proyektor HDMI Lab Komputer 301', cat: 'Multimedia', st: 'Diproses' },
              { id: 'LAP-2026-008', tgl: '04 Nov 2026', loc: 'Kran Air Wastafel Toilet Pria Lt. 1', cat: 'Plumbing', st: 'Selesai' },
              { id: 'LAP-2026-012', tgl: '28 Okt 2026', loc: 'Lampu LED Padam Koridor Barat KHD', cat: 'Kelistrikan', st: 'Selesai' }
            ].map((r, i) => `
              <g transform="translate(0, ${34 + i * 45})">
                <line x1="0" y1="0" x2="1000" y2="0" stroke="#f1f5f9" stroke-width="1"/>
                <text x="20" y="26" font-family="'Segoe UI', monospace" font-size="10.5" font-weight="700" fill="#0f172a">${r.id}</text>
                <text x="130" y="26" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">${r.tgl}</text>
                <text x="240" y="26" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#0f172a">${r.loc}</text>
                <text x="560" y="26" font-family="'Segoe UI', sans-serif" font-size="10" fill="#475569">${r.cat}</text>
                ${renderBadge(730, 11, r.st, r.st === 'Selesai')}
                ${renderButton(890, 8, 90, 26, 'Lihat Detail', false)}
              </g>
            `).join('')}
          </g>
        </g>
      </g>
    </g>
  `;

  // Screen 2: Form Buat Laporan Stepper
  const formLaporSvg = `
    ${renderSidebar(200, 800, 'Buat Laporan', pelaporMenu)}
    <g transform="translate(200, 0)">
      ${renderTopbar(1040, 'Pelapor > Buat Laporan Fasilitas Baru', 'Pelapor Sivitas')}
      
      <g transform="translate(20, 52)">
        <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="18" font-weight="800" fill="#0f172a">
          Form Pengaduan Kerusakan Sarana Prasarana
        </text>
        <text x="0" y="34" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
          Lengkapi data kerusakan fasilitas kampus dengan akurat untuk mempercepat penanganan regu teknisi BPU.
        </text>

        <!-- Stepper Indicator -->
        <g transform="translate(0, 50)">
          <rect width="1000" height="42" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="60" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">① Lokasi Gedung &amp; Ruang</text>
          <line x1="230" y1="21" x2="310" y2="21" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="350" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">② Kategori &amp; Urgensi</text>
          <line x1="510" y1="21" x2="590" y2="21" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="630" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#2563eb">③ Foto Bukti &amp; Gejala</text>
          <line x1="800" y1="21" x2="880" y2="21" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="910" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="600" fill="#94a3b8">④ Review &amp; Kirim</text>
        </g>

        <!-- Form Body 2 Columns -->
        <g transform="translate(0, 110)">
          <!-- Left Column: Lokasi & Kategori -->
          <g>
            <rect width="485" height="480" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="20" y="26" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">Titik Lokasi &amp; Kategori Sarana</text>

            <g transform="translate(20, 50)">
              <text x="0" y="-5" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155">Klaster Wilayah Kampus *</text>
              <rect width="445" height="34" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
              <text x="12" y="22" font-family="'Segoe UI', sans-serif" font-size="11" fill="#0f172a">Kampus A Rawamangun (Pusat)</text>
              <text x="425" y="21" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">▼</text>
            </g>

            <g transform="translate(20, 115)">
              <text x="0" y="-5" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155">Nama Gedung Perkuliahan / Lab *</text>
              <rect width="445" height="34" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
              <text x="12" y="22" font-family="'Segoe UI', sans-serif" font-size="11" fill="#0f172a">Gedung Dewi Sartika (Gedung Kuliah Bersama)</text>
              <text x="425" y="21" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">▼</text>
            </g>

            <g transform="translate(20, 180)">
              ${renderInput(0, 0, 215, 34, 'Lantai Gedung *', 'Lantai 4')}
              ${renderInput(230, 0, 215, 34, 'Nomor Ruangan / Titik *', 'Ruang Kuliah 402')}
            </g>

            <g transform="translate(20, 245)">
              <text x="0" y="-5" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155">Kategori Kerusakan Sarana *</text>
              <rect width="445" height="34" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
              <text x="12" y="22" font-family="'Segoe UI', sans-serif" font-size="11" fill="#0f172a">AC &amp; Pendingin Ruangan (HVAC)</text>
              <text x="425" y="21" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">▼</text>
            </g>

            <!-- Urgensi Selection Pills -->
            <g transform="translate(20, 310)">
              <text x="0" y="-5" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155">Tingkat Urgensi Kerusakan *</text>
              <g transform="translate(0, 5)">
                ${renderBadge(0, 0, '🟢 Rendah', false)}
                ${renderBadge(85, 0, '🟡 Sedang', false)}
                ${renderBadge(170, 0, '🔴 Tinggi (Urgent)', true)}
                ${renderBadge(295, 0, '⚠️ Darurat (Emergency)', false)}
              </g>
              <text x="0" y="44" font-family="'Segoe UI', sans-serif" font-size="9" fill="#64748b">
                *Pilih "Tinggi" jika mengganggu kegiatan kuliah hari ini.
              </text>
            </g>
          </g>

          <!-- Right Column: Deskripsi & Foto Bukti -->
          <g transform="translate(515, 0)">
            <rect width="485" height="480" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="20" y="26" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">Foto Kerusakan &amp; Rincian Masalah</text>

            <g transform="translate(20, 50)">
              <text x="0" y="-5" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155">Judul Pengaduan Singkat *</text>
              ${renderInput(0, 0, 445, 34, '', 'AC R. 402 bocor dan tidak berhembus dingin')}
            </g>

            <!-- Description Textarea -->
            <g transform="translate(20, 115)">
              <text x="0" y="-5" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155">Deskripsi Gejala Kerusakan Fisik *</text>
              <rect width="445" height="85" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
              <text x="12" y="20" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a">
                Unit indoor AC sebelah kiri mengeluarkan tetesan air ke baris meja mahasiswa.
              </text>
              <text x="12" y="38" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a">
                Hembusan kipas hanya mengeluarkan angin hangat dan timbul bunyi berisik.
              </text>
            </g>

            <!-- Drag & Drop Upload Placeholder with X -->
            <g transform="translate(20, 235)">
              <text x="0" y="-5" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155">Unggah Foto Dokumentasi Kerusakan</text>
              ${renderPlaceholderBox(0, 0, 445, 120, 'Unggah Foto Bukti Kerusakan (JPG / PNG Maks 5MB)')}
              <text x="222" y="105" font-family="'Segoe UI', sans-serif" font-size="9" fill="#64748b" text-anchor="middle">
                Tarik foto ke sini atau klik untuk memilih file dari galeri ponsel/laptop.
              </text>
            </g>

            <!-- Privacy Note -->
            <g transform="translate(20, 390)">
              <rect width="445" height="42" rx="5" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
              <text x="14" y="25" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">
                🛡️ Laporan akan langsung diteruskan ke sistem disposisi koordinator BPU UNJ.
              </text>
            </g>
          </g>
        </g>

        <!-- Stepper Buttons -->
        <g transform="translate(0, 615)">
          ${renderButton(0, 0, 140, 38, 'Kembali', false)}
          ${renderButton(840, 0, 160, 38, 'Kirim Laporan Pengaduan ➔', true)}
        </g>
      </g>
    </g>
  `;

  // Screen 3: Riwayat Laporan
  const riwayatSvg = `
    ${renderSidebar(160, 880, 'Riwayat Laporan', pelaporMenu)}
    <g transform="translate(160, 0)">
      ${renderTopbar(640, 'Pelapor > Riwayat', 'Pelapor')}
      <g transform="translate(16, 48)">
        <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="800" fill="#0f172a">Riwayat Pengaduan Saya</text>
        <text x="0" y="32" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">Daftar seluruh tiket sarpras yang pernah Anda laporkan.</text>

        <!-- Search & Filter bar -->
        <g transform="translate(0, 46)">
          ${renderInput(0, 0, 380, 30, '', 'Cari tiket atau fasilitas...')}
          ${renderButton(390, 0, 90, 30, 'Semua Status', false)}
          ${renderButton(490, 0, 110, 30, 'Kategori ▾', false)}
        </g>

        <!-- Ticket Cards List -->
        <g transform="translate(0, 95)">
          ${[
            { id: 'LAP-2026-001', st: 'Diproses', tgl: '13 Nov 2026', title: 'AC Ruang 402 Tidak Dingin & Bocor', loc: 'Gedung Dewi Sartika Lt. 4', cat: 'HVAC' },
            { id: 'LAP-2026-004', st: 'Diproses', tgl: '10 Nov 2026', title: 'Proyektor HDMI Mati Total di Lab 301', loc: 'Gedung Ki Hajar Dewantara Lt. 3', cat: 'Multimedia' },
            { id: 'LAP-2026-008', st: 'Selesai', tgl: '04 Nov 2026', title: 'Kran Wastafel Toilet Pria Patah', loc: 'Gedung Serbaguna Lt. 1', cat: 'Plumbing' },
            { id: 'LAP-2026-012', st: 'Selesai', tgl: '28 Okt 2026', title: 'Lampu LED Koridor Mati 3 Titik', loc: 'Gedung UTC Kampus A Lt. 2', cat: 'Listrik' },
            { id: 'LAP-2026-015', st: 'Selesai', tgl: '19 Okt 2026', title: 'Pintu Ruang Sidang Macet Total', loc: 'Gedung Rektorat Lt. 3', cat: 'Sipil' }
          ].map((t, idx) => `
            <g transform="translate(0, ${idx * 135})">
              <rect width="608" height="120" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
              <text x="14" y="24" font-family="'Segoe UI', monospace" font-size="12" font-weight="800" fill="#0f172a">${t.id}</text>
              <text x="120" y="24" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">• ${t.tgl}</text>
              ${renderBadge(480, 10, t.st, t.st === 'Selesai')}

              <text x="14" y="52" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">${t.title}</text>
              <text x="14" y="70" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">Lokasi: ${t.loc} • Kategori: ${t.cat}</text>
              
              <line x1="14" y1="84" x2="594" y2="84" stroke="#f1f5f9" stroke-width="1"/>
              <text x="14" y="103" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#334155">Teknisi: Tim Regu Lapangan BPU UNJ</text>
              ${renderButton(500, 89, 94, 24, 'Rincian Tiket', false)}
            </g>
          `).join('')}
        </g>
      </g>
    </g>
  `;

  // Screen 4: Feedback & Rating Layanan
  const feedbackSvg = `
    ${renderSidebar(160, 880, 'Feedback Layanan', pelaporMenu)}
    <g transform="translate(160, 0)">
      ${renderTopbar(660, 'Pelapor > Feedback Layanan', 'Pelapor')}
      <g transform="translate(18, 48)">
        <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="800" fill="#0f172a">Feedback &amp; Penilaian Layanan</text>
        <text x="0" y="32" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">Evaluasi kepuasan hasil kerja teknisi pemeliharaan fasilitas BPU.</text>

        <!-- Tabs -->
        <g transform="translate(0, 46)">
          ${renderButton(0, 0, 130, 28, 'Form Penilaian', true)}
          ${renderButton(140, 0, 150, 28, 'Riwayat Feedback Saya', false)}
        </g>

        <!-- Feedback Form Container -->
        <g transform="translate(0, 88)">
          <rect width="624" height="690" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
          <text x="20" y="26" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">Pilih Tiket Selesai yang Ingin Dinilai</text>

          <g transform="translate(20, 40)">
            <rect width="584" height="65" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
            <text x="16" y="24" font-family="'Segoe UI', monospace" font-size="11.5" font-weight="800" fill="#0f172a">LAP-2026-008 (Selesai 04 Nov 2026)</text>
            <text x="16" y="42" font-family="'Segoe UI', sans-serif" font-size="10" fill="#475569">Kran Wastafel Toilet Pria Patah • Teknisi: Joko Widodo (Plumbing BPU)</text>
            <text x="560" y="32" font-family="'Segoe UI', sans-serif" font-size="12" fill="#0f172a">✓</text>
          </g>

          <!-- Star Rating -->
          <g transform="translate(20, 130)">
            <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">Tingkat Kepuasan Hasil Perbaikan:</text>
            <g transform="translate(0, 28)">
              ${[1, 2, 3, 4, 5].map((s, i) => `
                <g transform="translate(${i * 45}, 0)">
                  <circle cx="18" cy="18" r="16" fill="#0f172a"/>
                  <text x="18" y="24" font-family="'Segoe UI', sans-serif" font-size="16" fill="#ffffff" text-anchor="middle">★</text>
                </g>
              `).join('')}
              <text x="250" y="24" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">5.0 / 5.0 (Sangat Puas)</text>
            </g>
          </g>

          <!-- Aspect Chips -->
          <g transform="translate(20, 220)">
            <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">Aspek yang Memuaskan (Pilih Sesuai Fakta):</text>
            <g transform="translate(0, 28)">
              ${renderBadge(0, 0, '✓ Respon Sangat Cepat', true)}
              ${renderBadge(140, 0, '✓ Hasil Perbaikan Rapi', true)}
              ${renderBadge(280, 0, '✓ Teknisi Sopan & Ramah', true)}
              <g transform="translate(0, 26)">
                ${renderBadge(0, 0, '✓ Fasilitas Berfungsi Normal', true)}
                ${renderBadge(170, 0, '✓ Ruangan Dibersihkan Kembali', true)}
              </g>
            </g>
          </g>

          <!-- Comment Box -->
          <g transform="translate(20, 325)">
            <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">Ulasan &amp; Saran Tambahan:</text>
            <rect y="24" width="584" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="12" y="46" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a">
              Terima kasih tim teknisi BPU, kran wastafel toilet pria langsung diganti dengan unit baru dalam waktu 2 jam setelah dilaporkan. Saluran air lancar dan tidak ada kebocoran lagi. Sangat profesional!
            </text>
          </g>

          <!-- Submit Button -->
          <g transform="translate(20, 485)">
            ${renderButton(0, 0, 584, 40, 'Kirim Penilaian Layanan ➔', true)}
          </g>

          <!-- Footnote -->
          <g transform="translate(20, 545)">
            <rect width="584" height="50" rx="5" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
            <text x="12" y="22" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">
              *Ulasan Anda langsung menjadi metrik evaluasi kinerja teknisi dan laporan IKM Kepala BPU.
            </text>
          </g>
        </g>
      </g>
    </g>
  `;

  // Screen 5: Helpdesk Layanan Sivitas
  const helpdeskSvg = `
    ${renderSidebar(160, 880, 'Helpdesk Layanan', pelaporMenu)}
    <g transform="translate(160, 0)">
      ${renderTopbar(680, 'Pelapor > Helpdesk Layanan Sivitas', 'Pelapor')}
      <g transform="translate(18, 48)">
        <!-- Chat Container -->
        <rect width="644" height="740" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        
        <!-- Assistant Header -->
        <g transform="translate(16, 14)">
          <circle cx="18" cy="18" r="16" fill="#0f172a"/>
          <text x="18" y="23" font-family="'Segoe UI', sans-serif" font-size="12" fill="#ffffff" text-anchor="middle">💬</text>
          <text x="44" y="16" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">Helpdesk Layanan Sivitas UNJ</text>
          <text x="44" y="30" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">Asisten Layanan Resmi Biro Pengelolaan Umum • Online 24/7</text>
          ${renderButton(540, 4, 80, 26, 'Reset Obrolan', false)}
        </g>

        <line x1="0" y1="58" x2="644" y2="58" stroke="#e2e8f0" stroke-width="1"/>

        <!-- Message Thread -->
        <g transform="translate(16, 75)">
          <!-- Assistant Bubble 1 -->
          <g>
            <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#64748b">Helpdesk Layanan BPU • 09:00 WIB</text>
            <rect y="18" width="540" height="90" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="38" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a">
              Halo Sivitas UNJ! Selamat datang di Helpdesk Layanan Fasilitas BPU.
            </text>
            <text x="14" y="56" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a">
              Temukan solusi cepat seputar kendala sarana kampus, panduan pemilihan kategori kerusakan, estimasi waktu penanganan, dan SOP perbaikan.
            </text>
            <text x="14" y="74" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#0f172a">
              Ada fasilitas kampus yang ingin Anda konsultasikan hari ini?
            </text>
          </g>

          <!-- User Bubble -->
          <g transform="translate(140, 130)">
            <text x="470" y="12" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#64748b" text-anchor="end">Anda • 09:02 WIB</text>
            <rect y="18" width="470" height="48" rx="7" fill="#0f172a"/>
            <text x="14" y="38" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#ffffff">
              Bagaimana cara melaporkan AC yang bocor dan tidak dingin di ruang kuliah?
            </text>
          </g>

          <!-- Assistant Bubble 2 (Streaming answer) -->
          <g transform="translate(0, 215)">
            <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#64748b">Helpdesk Layanan BPU • 09:02 WIB</text>
            <rect y="18" width="580" height="150" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
            <text x="14" y="38" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">
              Panduan Pelaporan Kendala AC Ruang Kuliah:
            </text>
            <text x="14" y="56" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">
              1. Pilih Kategori: AC &amp; Pendingin Ruangan (HVAC).
            </text>
            <text x="14" y="74" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">
              2. Tingkat Urgensi: Pilih "Tinggi" jika tetesan air mengenai stop kontak atau meja belajar.
            </text>
            <text x="14" y="92" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">
              3. Detail Lokasi: Sebutkan nomor ruangan dan posisi unit indoor yang bocor.
            </text>
            <text x="14" y="110" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">
              4. Foto Pendukung: Disarankan memotret titik tetesan air agar teknisi membawa tangga &amp; freon yang pas.
            </text>
            <text x="14" y="132" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="600" fill="#0f172a">
              Laporan Anda akan langsung masuk ke antrean teknisi Regu 1 HVAC BPU.
            </text>
          </g>
        </g>

        <!-- Quick Suggestion Pills -->
        <g transform="translate(16, 615)">
          <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#64748b">Saran Pertanyaan:</text>
          <g transform="translate(0, 20)">
            ${renderBadge(0, 0, 'Berapa lama laporan diproses?', false)}
            ${renderBadge(170, 0, 'Lampu padam pilih urgensi apa?', false)}
            ${renderBadge(345, 0, 'Di mana kantor BPU?', false)}
          </g>
        </g>

        <!-- Input Box -->
        <g transform="translate(16, 680)">
          ${renderInput(0, 0, 520, 36, '', 'Tanyakan masalah fasilitas kampus atau SOP pelaporan...')}
          ${renderButton(530, 0, 94, 36, 'Kirim ➔', true)}
        </g>
      </g>
    </g>
  `;

  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <!-- Canvas Base -->
  <rect width="${width}" height="${height}" fill="#f1f5f9"/>

  <!-- Top Header Banner -->
  ${renderHeaderBanner(width, 'Modul 02', 'Portal Pelapor (Sivitas Akademika)', 'Dashboard Pengaduan, Stepper Buat Laporan, Riwayat Tiket, Feedback Layanan, & Helpdesk AI')}

  <!-- Screen 1: Dashboard Pelapor -->
  ${renderWindow(40, 145, 1240, 835, 'Dashboard Pelapor Sivitas', 'http://kalibra.unj.ac.id/pelapor/dashboard', dashboardPelaporSvg)}

  <!-- Screen 2: Form Buat Laporan Stepper -->
  ${renderWindow(1320, 145, 1240, 835, 'Formulir Pengaduan Sarana (Stepper 4-Langkah)', 'http://kalibra.unj.ac.id/pelapor/buat-laporan', formLaporSvg)}

  <!-- Screen 3: Riwayat Laporan -->
  ${renderWindow(40, 1010, 800, 920, 'Riwayat & Pelacakan Tiket Sivitas', 'http://kalibra.unj.ac.id/pelapor/riwayat', riwayatSvg)}

  <!-- Screen 4: Feedback & Rating Layanan -->
  ${renderWindow(870, 1010, 820, 920, 'Feedback & Penilaian Mutu Layanan', 'http://kalibra.unj.ac.id/pelapor/feedback', feedbackSvg)}

  <!-- Screen 5: Helpdesk Layanan Sivitas -->
  ${renderWindow(1720, 1010, 840, 920, 'Helpdesk Layanan Sivitas (Panduan Interaktif)', 'http://kalibra.unj.ac.id/pelapor/ai-chat', helpdeskSvg)}
</svg>`;

  await saveSvgAndPng('wireframe-02-portal-pelapor', svgContent);
}

