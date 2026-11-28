import {
  saveSvgAndPng,
  renderHeaderBanner,
  renderWindow,
  renderPlaceholderBox,
  renderButton,
  renderInput,
  renderBadge
} from './wireframe-helpers.mjs';

export async function generateBoard1() {
  const width = 2600;
  const height = 1800;

  // Screen 1: Landing Page
  const landingSvg = `
    <!-- Navbar -->
    <rect width="1240" height="50" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
    <g transform="translate(24, 14)">
      <rect width="24" height="24" rx="5" fill="#0f172a"/>
      <text x="12" y="16.5" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="900" fill="#ffffff" text-anchor="middle">U</text>
      <text x="32" y="17" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">UNJ FIX</text>
    </g>
    <!-- Nav Links -->
    <g transform="translate(160, 20)">
      <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="600" fill="#0f172a">Beranda</text>
      <text x="70" y="12" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">Lacak Tiket</text>
      <text x="155" y="12" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">Alur SOP</text>
      <text x="230" y="12" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">Wilayah Kampus</text>
      <text x="340" y="12" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">Tanya Jawab (FAQ)</text>
    </g>
    ${renderButton(1080, 10, 130, 30, 'Masuk Sistem', true)}

    <!-- Hero Section -->
    <rect x="0" y="50" width="1240" height="260" fill="#f8fafc"/>
    <g transform="translate(40, 80)">
      ${renderBadge(0, 0, 'SISTEM PELAPORAN TERPADU • BPU UNJ')}
      <text x="0" y="55" font-family="'Segoe UI', sans-serif" font-size="24" font-weight="900" fill="#0f172a">
        Pengaduan &amp; Pemeliharaan Sarana Kampus
      </text>
      <text x="0" y="82" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#64748b">
        Layanan tanggap perbaikan fasilitas perkuliahan, laboratorium, dan sarana umum di 3 klaster kampus.
      </text>
      
      <!-- CTA Buttons -->
      ${renderButton(0, 110, 160, 38, '+ Buat Pengaduan', true)}
      ${renderButton(175, 110, 150, 38, '🔍 Lacak Tiket', false)}

      <!-- Mini KPI stats -->
      <g transform="translate(0, 175)">
        <text x="0" y="15" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="800" fill="#0f172a">248+</text>
        <text x="0" y="30" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">Tiket Tertangani</text>

        <text x="120" y="15" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="800" fill="#0f172a">94.6%</text>
        <text x="120" y="30" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">Kepuasan Sivitas</text>

        <text x="230" y="15" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="800" fill="#0f172a">&lt; 2 Jam</text>
        <text x="230" y="30" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">Respon Cepat</text>
      </g>
    </g>

    <!-- Hero Image Placeholder -->
    ${renderPlaceholderBox(680, 75, 520, 205, 'Hero Banner: Foto Rektorat / Fasilitas UNJ')}

    <!-- Quick Ticket Search Bar -->
    <g transform="translate(40, 330)">
      <rect width="1160" height="70" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="24" y="26" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">Cek Cepat Status Tiket Anda (Tanpa Login)</text>
      ${renderInput(24, 34, 940, 28, '', 'Ketik nomor tiket pengaduan Anda, misal: LAP-2026-001')}
      ${renderButton(980, 34, 155, 28, 'Lacak Tiket', true)}
    </g>

    <!-- SOP Alur Layanan Section -->
    <g transform="translate(40, 420)">
      <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="800" fill="#0f172a">Alur Standar Penanganan Fasilitas BPU UNJ</text>
      <text x="0" y="34" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">SOP transparan dari pengaduan masuk hingga perbaikan tuntas diverifikasi.</text>

      <!-- 4 Cards -->
      ${[
        { no: '01', title: 'Buat Laporan', desc: 'Sivitas memilih lokasi & unggah foto kendala sarana.' },
        { no: '02', title: 'Verifikasi BPU', desc: 'Admin memvalidasi urgensi & disposisi teknisi terkait.' },
        { no: '03', title: 'Tindakan Lapangan', desc: 'Teknisi memperbaiki kerusakan & input suku cadang.' },
        { no: '04', title: 'Tuntas & Feedback', desc: 'Pelapor menerima notifikasi & memberi rating kepuasan.' }
      ].map((step, idx) => `
        <g transform="translate(${idx * 295}, 50)">
          <rect width="275" height="110" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
          <circle cx="28" cy="28" r="14" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1"/>
          <text x="28" y="32" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${step.no}</text>
          <text x="52" y="32" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">${step.title}</text>
          <text x="14" y="62" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b" width="240">
            <tspan x="14" dy="0">${step.desc.slice(0, 36)}</tspan>
            <tspan x="14" dy="15">${step.desc.slice(36)}</tspan>
          </text>
          ${idx < 3 ? `<text x="282" y="60" font-family="'Segoe UI', sans-serif" font-size="16" fill="#94a3b8">➔</text>` : ''}
        </g>
      `).join('')}
    </g>

    <!-- Wilayah Kampus Bento Preview -->
    <g transform="translate(40, 600)">
      <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="800" fill="#0f172a">Wilayah Operasional Kampus UNJ</text>
      ${[
        { name: 'Kampus A (Rawamangun)', badge: 'Pusat Rektorat & 5 Fakultas', stat: '14 Gedung • 2 Regu Siaga' },
        { name: 'Kampus B (Pemuda)', badge: 'FIK & Pascasarjana', stat: '8 Gedung • 1 Regu Siaga' },
        { name: 'Kampus E (Setiabudi)', badge: 'FIP & Laboratorium', stat: '6 Gedung • 1 Regu Siaga' }
      ].map((k, idx) => `
        <g transform="translate(${idx * 395}, 30)">
          <rect width="375" height="85" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <rect x="14" y="14" width="24" height="24" rx="4" fill="#0f172a"/>
          <text x="26" y="29" font-family="'Segoe UI', sans-serif" font-size="11" fill="#ffffff" text-anchor="middle">🏛</text>
          <text x="46" y="24" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">${k.name}</text>
          <text x="46" y="38" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">${k.badge}</text>
          <line x1="14" y1="50" x2="360" y2="50" stroke="#e2e8f0" stroke-width="1"/>
          <text x="14" y="68" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="600" fill="#334155">${k.stat}</text>
        </g>
      `).join('')}
    </g>

    <!-- Footer Bar -->
    <rect x="0" y="710" width="1240" height="34" fill="#0f172a"/>
    <text x="24" y="731" font-family="'Segoe UI', sans-serif" font-size="10" fill="#94a3b8">© 2026 Biro Pengelolaan Umum (BPU) • Universitas Negeri Jakarta. Seluruh hak cipta dilindungi.</text>
    <text x="1216" y="731" font-family="'Segoe UI', sans-serif" font-size="10" fill="#94a3b8" text-anchor="end">Sistem Kalibra UNJ FIX v2.0</text>
  `;

  // Screen 2: Modal Lacak Tiket Publik
  const modalTrackerSvg = `
    <!-- Dimmed Background -->
    <rect width="1240" height="744" fill="#f1f5f9"/>

    <!-- Modal Dialog Box -->
    <g transform="translate(180, 45)">
      <rect width="880" height="650" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5" filter="drop-shadow(0 10px 15px rgba(0,0,0,0.1))"/>
      
      <!-- Modal Header -->
      <path d="M 0,10 A 10,10 0 0,1 10,0 L 870,0 A 10,10 0 0,1 880,10 L 880,50 L 0,50 Z" fill="#0f172a"/>
      <text x="24" y="31" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="700" fill="#ffffff">
        Lacak Status Penanganan Tiket Fasilitas
      </text>
      <text x="850" y="31" font-family="'Segoe UI', sans-serif" font-size="16" fill="#94a3b8" text-anchor="end">✕</text>

      <!-- Input Bar -->
      <g transform="translate(30, 70)">
        <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="600" fill="#475569">Nomor Tiket Pengaduan:</text>
        ${renderInput(0, 24, 660, 34, '', 'LAP-2026-001')}
        ${renderButton(680, 24, 140, 34, 'Cek Status', true)}
      </g>

      <!-- Ticket Result Container -->
      <g transform="translate(30, 150)">
        <rect width="820" height="420" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
        
        <!-- Header Info -->
        <g transform="translate(20, 20)">
          <text x="0" y="18" font-family="'Segoe UI', monospace" font-size="15" font-weight="800" fill="#0f172a">LAP-2026-001</text>
          ${renderBadge(130, 3, 'STATUS: SEDANG DIPROSES', true)}
          ${renderBadge(310, 3, 'URGENSI: TINGGI', false)}
          <text x="800" y="18" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b" text-anchor="end">Dilaporkan: 13 Nov 2026, 08:30 WIB</text>
        </g>

        <!-- Horizontal Stepper Tracker -->
        <g transform="translate(40, 80)">
          <!-- Line -->
          <line x1="40" y1="20" x2="700" y2="20" stroke="#cbd5e1" stroke-width="3"/>
          <line x1="40" y1="20" x2="480" y2="20" stroke="#0f172a" stroke-width="3"/>

          <!-- Step 1 Done -->
          <circle cx="40" cy="20" r="14" fill="#0f172a"/>
          <text x="40" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#ffffff" text-anchor="middle">✓</text>
          <text x="40" y="48" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#0f172a" text-anchor="middle">Laporan Masuk</text>
          <text x="40" y="60" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#64748b" text-anchor="middle">08:30 WIB</text>

          <!-- Step 2 Done -->
          <circle cx="260" cy="20" r="14" fill="#0f172a"/>
          <text x="260" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#ffffff" text-anchor="middle">✓</text>
          <text x="260" y="48" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#0f172a" text-anchor="middle">Disposisi BPU</text>
          <text x="260" y="60" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#64748b" text-anchor="middle">09:15 WIB</text>

          <!-- Step 3 Active -->
          <circle cx="480" cy="20" r="14" fill="#0f172a" stroke="#94a3b8" stroke-width="4"/>
          <text x="480" y="24" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="800" fill="#ffffff" text-anchor="middle">●</text>
          <text x="480" y="48" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#0f172a" text-anchor="middle">Tindakan Lapangan</text>
          <text x="480" y="60" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#0f172a" text-anchor="middle">Sedang Berlangsung</text>

          <!-- Step 4 Pending -->
          <circle cx="700" cy="20" r="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
          <text x="700" y="24" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#94a3b8" text-anchor="middle">○</text>
          <text x="700" y="48" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="600" fill="#94a3b8" text-anchor="middle">Selesai / Tuntas</text>
          <text x="700" y="60" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#94a3b8" text-anchor="middle">Menunggu Konfirmasi</text>
        </g>

        <!-- Detail Breakdown Grid -->
        <g transform="translate(20, 180)">
          <!-- Left Details -->
          <rect x="0" y="0" width="370" height="120" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
          <text x="14" y="20" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">INFORMASI KERUSAKAN</text>
          <text x="14" y="42" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">Judul: AC Ruang 402 Tidak Dingin &amp; Menetes</text>
          <text x="14" y="62" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#475569">Kategori: AC / Pendingin Ruangan (HVAC)</text>
          <text x="14" y="80" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#475569">Lokasi: Kampus A • Gedung Dewi Sartika Lt. 4</text>
          <text x="14" y="98" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#475569">Pelapor: Ahmad Fauzi (Mahasiswa FT UNJ)</text>

          <!-- Right Details -->
          <rect x="390" y="0" width="390" height="120" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
          <text x="404" y="20" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">STATUS TEKNISI LAPANGAN</text>
          <text x="404" y="42" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">Teknisi: Bambang H. (Regu 1 HVAC BPU)</text>
          <text x="404" y="62" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#475569">Status Suku Cadang: Freon R32 &amp; Kapasitor 35uF</text>
          <text x="404" y="80" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#475569">Estimasi Tuntas: Hari ini pukul 15.00 WIB</text>
          <text x="404" y="98" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a" font-weight="600">Catatan: Pengisian refrigeran &amp; sealing pipa drain.</text>
        </g>

        <!-- Live Technician Note Box -->
        <g transform="translate(20, 315)">
          <rect width="780" height="65" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1"/>
          <text x="14" y="22" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">Catatan Resmi Pemeliharaan BPU:</text>
          <text x="14" y="42" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">
            Unit outdoor telah dibersihkan, kebocoran pada flare nut telah diperbaiki. Menunggu pengeringan uji coba suhu ruangan.
          </text>
        </g>
      </g>

      <!-- Modal Footer -->
      <g transform="translate(30, 590)">
        ${renderButton(0, 0, 110, 34, 'Tutup', false)}
        ${renderButton(590, 0, 230, 34, 'Masuk ke Akun Civitas ➔', true)}
      </g>
    </g>
  `;

  // Screen 3: Halaman Masuk / Login
  const loginSvg = `
    <!-- Split Screen 50:50 -->
    <g>
      <!-- Left Hero Promo -->
      <rect x="0" y="0" width="580" height="744" fill="#f8fafc"/>
      ${renderPlaceholderBox(50, 60, 480, 280, 'Visual Banner: Kampus & Gedung UNJ')}
      <g transform="translate(50, 370)">
        <rect width="28" height="28" rx="6" fill="#0f172a"/>
        <text x="14" y="19" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">U</text>
        <text x="36" y="20" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="800" fill="#0f172a">KALIBRA UNJ FIX</text>
        <text x="0" y="60" font-family="'Segoe UI', sans-serif" font-size="18" font-weight="800" fill="#0f172a">
          Satu Pintu Layanan Fasilitas Kampus
        </text>
        <text x="0" y="85" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#64748b">
          Akses portal terintegrasi untuk mahasiswa, dosen, teknisi, pimpinan fakultas, dan jajaran Biro Pengelolaan Umum.
        </text>

        <!-- Feature List -->
        ${[
          'Verifikasi otomatis email resmi civitas (@mhs.unj.ac.id / @unj.ac.id)',
          'Notifikasi pembaruan progres status laporan real-time',
          'Akses peran terisolasi aman (Pelapor, Teknisi, Pimpinan, Admin)'
        ].map((f, i) => `
          <g transform="translate(0, ${115 + i * 26})">
            <circle cx="6" cy="6" r="5" fill="#0f172a"/>
            <text x="6" y="9" font-family="'Segoe UI', sans-serif" font-size="7" fill="#ffffff" text-anchor="middle">✓</text>
            <text x="18" y="10" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#334155">${f}</text>
          </g>
        `).join('')}
      </g>

      <!-- Vertical Divider -->
      <line x1="580" y1="0" x2="580" y2="744" stroke="#e2e8f0" stroke-width="1.5"/>

      <!-- Right Login Card -->
      <g transform="translate(640, 60)">
        <text x="0" y="24" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="800" fill="#0f172a">Masuk ke Akun Anda</text>
        <text x="0" y="44" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#64748b">Masukkan kredensial email resmi, NIM, atau NIP Anda.</text>

        <!-- Identitas Role Pills -->
        <g transform="translate(0, 65)">
          ${renderBadge(0, 0, 'Sivitas Mahasiswa', true)}
          ${renderBadge(125, 0, 'Dosen / Tendik', false)}
          ${renderBadge(230, 0, 'Tim Teknisi BPU', false)}
          ${renderBadge(340, 0, 'Pimpinan', false)}
          ${renderBadge(415, 0, 'Admin', false)}
        </g>

        <!-- Form Inputs -->
        <g transform="translate(0, 115)">
          ${renderInput(0, 0, 520, 36, 'Email Kampus / NIM / NIP', 'ahmad_1519625001@mhs.unj.ac.id')}
        </g>

        <g transform="translate(0, 185)">
          ${renderInput(0, 0, 520, 36, 'Kata Sandi', '••••••••••••••••')}
          <!-- Eye toggle -->
          <text x="495" y="23" font-family="'Segoe UI', sans-serif" font-size="12" fill="#94a3b8">👁</text>
        </g>

        <!-- Remember & Forgot -->
        <g transform="translate(0, 245)">
          <rect width="14" height="14" rx="3" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
          <text x="22" y="12" font-family="'Segoe UI', sans-serif" font-size="11" fill="#475569">Ingat saya di perangkat ini</text>
          <text x="520" y="12" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="600" fill="#0f172a" text-anchor="end">Lupa Kata Sandi?</text>
        </g>

        <!-- Submit Button -->
        <g transform="translate(0, 280)">
          ${renderButton(0, 0, 520, 42, 'Masuk ke Portal Layanan ➔', true)}
        </g>

        <!-- Divider -->
        <g transform="translate(0, 350)">
          <line x1="0" y1="0" x2="220" y2="0" stroke="#e2e8f0" stroke-width="1"/>
          <text x="260" y="4" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#94a3b8" text-anchor="middle">atau</text>
          <line x1="300" y1="0" x2="520" y2="0" stroke="#e2e8f0" stroke-width="1"/>
        </g>

        <!-- Quick Demo Switcher Wireframe -->
        <g transform="translate(0, 380)">
          <rect width="520" height="95" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="14" y="20" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">Mode Akses Cepat Simulasi Role (Demo Testing):</text>
          ${renderButton(14, 32, 110, 28, 'Pelapor (AF)', false)}
          ${renderButton(135, 32, 110, 28, 'Teknisi (BH)', false)}
          ${renderButton(255, 32, 110, 28, 'Pimpinan (DR)', false)}
          ${renderButton(375, 32, 130, 28, 'Super Admin (SA)', false)}
          <text x="14" y="80" font-family="'Segoe UI', sans-serif" font-size="9" fill="#64748b">*Memudahkan pengujian alur isolasi role RBAC secara instan.</text>
        </g>

        <!-- Register Link -->
        <g transform="translate(0, 510)">
          <text x="260" y="10" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#475569" text-anchor="middle">
            Belum memiliki akun sivitas? <tspan font-weight="700" fill="#0f172a">Daftar Akun Civitas Baru</tspan>
          </text>
        </g>
      </g>
    </g>
  `;

  // Screen 4: Registrasi Sivitas & OTP
  const registerSvg = `
    <g transform="translate(40, 25)">
      <text x="0" y="20" font-family="'Segoe UI', sans-serif" font-size="20" font-weight="800" fill="#0f172a">Registrasi Akun Sivitas UNJ</text>
      <text x="0" y="38" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#64748b">Pendaftaran mandiri mahasiswa, dosen, dan tenaga kependidikan Universitas Negeri Jakarta.</text>

      <!-- Stepper Indicator -->
      <g transform="translate(0, 55)">
        <rect width="1160" height="42" rx="6" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
        <text x="60" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">① Identitas Civitas</text>
        <line x1="180" y1="21" x2="280" y2="21" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="340" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">② Program Studi</text>
        <line x1="460" y1="21" x2="560" y2="21" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="630" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">③ Kontak &amp; Sandi</text>
        <line x1="750" y1="21" x2="850" y2="21" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="940" y="26" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#2563eb">④ Verifikasi OTP Email</text>
      </g>

      <!-- 2-Column Form Fields -->
      <g transform="translate(0, 120)">
        <!-- Row 1 -->
        ${renderInput(0, 0, 560, 36, 'Nomor Identitas (NIM / NIP / NIDN)', '1519625001')}
        ${renderInput(600, 0, 560, 36, 'Nama Lengkap Sesuai SIAKAD / PDDIKTI', 'Ahmad Fauzi')}

        <!-- Row 2 -->
        <g transform="translate(0, 65)">
          <text x="0" y="-5" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155">Fakultas</text>
          <rect width="560" height="36" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
          <text x="12" y="23" font-family="'Segoe UI', sans-serif" font-size="11" fill="#0f172a">Fakultas Teknik (FT)</text>
          <text x="540" y="22" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">▼</text>
        </g>
        <g transform="translate(600, 65)">
          <text x="0" y="-5" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155">Program Studi</text>
          <rect width="560" height="36" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
          <text x="12" y="23" font-family="'Segoe UI', sans-serif" font-size="11" fill="#0f172a">S1 Pendidikan Vokasional Teknik Elektro</text>
          <text x="540" y="22" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">▼</text>
        </g>

        <!-- Row 3 -->
        <g transform="translate(0, 130)">
          ${renderInput(0, 0, 560, 36, 'Email Verifikasi (Email Aktif / Kampus)', 'ahmad_1519625001@mhs.unj.ac.id')}
        </g>
        <g transform="translate(600, 130)">
          ${renderInput(0, 0, 560, 36, 'Nomor WhatsApp (Untuk Notifikasi Progres Tiket)', '081298765432')}
        </g>

        <!-- Row 4 -->
        <g transform="translate(0, 195)">
          ${renderInput(0, 0, 560, 36, 'Kata Sandi Baru (Min. 8 Karakter, Huruf & Angka)', '••••••••••••')}
        </g>
        <g transform="translate(600, 195)">
          ${renderInput(0, 0, 560, 36, 'Konfirmasi Kata Sandi Baru', '••••••••••••')}
        </g>
      </g>

      <!-- Embedded OTP Verification Section -->
      <g transform="translate(0, 385)">
        <rect width="1160" height="175" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
        <text x="24" y="28" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">
          Verifikasi Email: Masukkan Kode OTP 6-Digit
        </text>
        <text x="24" y="48" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">
          Kode 6 angka telah dikirimkan ke <tspan font-weight="700" fill="#0f172a">ahmad_1519625001@mhs.unj.ac.id</tspan>. Silakan masukkan kode untuk mengonfirmasi pendaftaran.
        </text>

        <!-- 6 OTP Boxes -->
        <g transform="translate(24, 70)">
          ${['6', '5', '9', '8', '2', '6'].map((d, i) => `
            <g transform="translate(${i * 60}, 0)">
              <rect width="48" height="52" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
              <text x="24" y="34" font-family="'Segoe UI', monospace" font-size="20" font-weight="800" fill="#0f172a" text-anchor="middle">${d}</text>
            </g>
          `).join('')}

          <g transform="translate(400, 15)">
            <text x="0" y="15" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">Belum menerima kode?</text>
            <text x="0" y="32" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">Kirim ulang OTP (00:48)</text>
          </g>
        </g>

        <!-- Security Badge -->
        <g transform="translate(24, 142)">
          <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">
            🔒 Token enkripsi HMAC-SHA256 • Perlindungan Rate Limiting 5 percobaan per IP
          </text>
        </g>
      </g>

      <!-- Bottom Actions -->
      <g transform="translate(0, 580)">
        ${renderButton(0, 0, 160, 40, 'Kembali ke Login', false)}
        ${renderButton(860, 0, 300, 40, 'Verifikasi &amp; Buat Akun Civitas ➔', true)}
      </g>
    </g>
  `;

  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <!-- Canvas Base -->
  <rect width="${width}" height="${height}" fill="#f1f5f9"/>

  <!-- Top Header Banner -->
  ${renderHeaderBanner(width, 'Modul 01', 'Autentikasi & Halaman Publik', 'Landing Page, Lacak Tiket Publik, Login SSO Civitas, dan Registrasi OTP')}

  <!-- Screen 1: Landing Page -->
  ${renderWindow(40, 145, 1240, 785, 'Landing Page Beranda Publik', 'http://kalibra.unj.ac.id/', landingSvg)}

  <!-- Screen 2: Modal Lacak Tiket -->
  ${renderWindow(1320, 145, 1240, 785, 'Modal Pelacakan Tiket Cepat', 'http://kalibra.unj.ac.id/#lacak-tiket', modalTrackerSvg)}

  <!-- Screen 3: Halaman Login -->
  ${renderWindow(40, 960, 1240, 785, 'Halaman Masuk (Login Multi-Role)', 'http://kalibra.unj.ac.id/login', loginSvg)}

  <!-- Screen 4: Halaman Registrasi & OTP -->
  ${renderWindow(1320, 960, 1240, 785, 'Registrasi Sivitas & Verifikasi OTP', 'http://kalibra.unj.ac.id/registrasi', registerSvg)}
</svg>`;

  await saveSvgAndPng('wireframe-01-publik-auth', svgContent);
}

