import {
  saveScreenPng,
  renderStandaloneHeader,
  renderStandaloneWindow,
  renderPlaceholderBox,
  renderButton,
  renderInput,
  renderBadge
} from './single-wireframe-helpers.mjs';

const WIDTH = 1920;
const HEIGHT = 1100;
const WIN_W = 1840;
const WIN_H = 980;

// Screen 1: Landing Page
export async function generateScreen01() {
  const landingContent = `
    <!-- Top Institutional Bar -->
    <rect width="${WIN_W}" height="32" fill="#0f172a"/>
    <text x="32" y="21" font-family="'Segoe UI', sans-serif" font-size="11" fill="#cbd5e1">BIRO PENGELOLAAN UMUM (BPU) • UNIVERSITAS NEGERI JAKARTA</text>
    <text x="${WIN_W - 32}" y="21" font-family="'Segoe UI', sans-serif" font-size="11" fill="#cbd5e1" text-anchor="end">Layanan Terpadu Sarana &amp; Prasarana 3 Klaster Kampus (A, B, E)</text>

    <!-- Main Navbar -->
    <rect y="32" width="${WIN_W}" height="64" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <g transform="translate(32, 46)">
      <rect width="36" height="36" rx="8" fill="#0f172a"/>
      <text x="18" y="24" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="900" fill="#ffffff" text-anchor="middle">K</text>
      <text x="46" y="21" font-family="'Segoe UI', sans-serif" font-size="18" font-weight="900" fill="#0f172a" letter-spacing="1">KALIBRA</text>
      <text x="46" y="34" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#64748b">Sistem Fasilitas UNJ</text>
    </g>

    <g transform="translate(260, 56)">
      <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">Beranda</text>
      <text x="90" y="16" font-family="'Segoe UI', sans-serif" font-size="13" fill="#64748b">Lacak Tiket</text>
      <text x="200" y="16" font-family="'Segoe UI', sans-serif" font-size="13" fill="#64748b">Alur SOP BPU</text>
      <text x="320" y="16" font-family="'Segoe UI', sans-serif" font-size="13" fill="#64748b">Wilayah Kampus</text>
      <text x="460" y="16" font-family="'Segoe UI', sans-serif" font-size="13" fill="#64748b">Helpdesk Layanan</text>
    </g>

    ${renderButton(WIN_W - 190, 48, 160, 36, 'Masuk ke Sistem ➔', true)}

    <!-- Hero Section -->
    <rect y="96" width="${WIN_W}" height="380" fill="#f8fafc"/>
    <g transform="translate(60, 140)">
      ${renderBadge(0, 0, 'SISTEM PENGADUAN &amp; PEMELIHARAAN TERPADU • BPU UNJ', false)}
      <text x="0" y="65" font-family="'Segoe UI', sans-serif" font-size="34" font-weight="900" fill="#0f172a">
        Layanan Cepat Tanggap Fasilitas Kampus
      </text>
      <text x="0" y="102" font-family="'Segoe UI', sans-serif" font-size="15" fill="#475569">
        Pengaduan sarana ruang kuliah, laboratorium, kelistrikan, dan sanitasi di lingkungan Universitas Negeri Jakarta.
      </text>

      <!-- CTA Buttons -->
      ${renderButton(0, 135, 200, 48, '+ Buat Pengaduan Sarana', true)}
      ${renderButton(220, 135, 190, 48, '🔍 Lacak Status Tiket', false)}

      <!-- Mini KPI -->
      <g transform="translate(0, 220)">
        <text x="0" y="20" font-family="'Segoe UI', sans-serif" font-size="24" font-weight="900" fill="#0f172a">248+</text>
        <text x="0" y="38" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#64748b">Tiket Dituntaskan</text>

        <text x="160" y="20" font-family="'Segoe UI', sans-serif" font-size="24" font-weight="900" fill="#0f172a">94.6%</text>
        <text x="160" y="38" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#64748b">Kepuasan Sivitas (IKM)</text>

        <text x="340" y="20" font-family="'Segoe UI', sans-serif" font-size="24" font-weight="900" fill="#0f172a">&lt; 2 Jam</text>
        <text x="340" y="38" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#64748b">Rata-rata Respon Awal</text>
      </g>
    </g>

    <!-- Hero Image Placeholder -->
    ${renderPlaceholderBox(WIN_W - 740, 130, 680, 310, 'Foto Fasilitas & Gedung Rektorat UNJ [X]')}

    <!-- Cek Cepat Tiket Search Box -->
    <g transform="translate(60, 495)">
      <rect width="${WIN_W - 120}" height="75" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="24" y="26" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">Lacak Tiket Tanpa Login (Pelacakan Cepat):</text>
      ${renderInput(24, 32, WIN_W - 340, 32, '', 'Masukkan nomor tiket laporan, contoh: LAP-2026-001')}
      ${renderButton(WIN_W - 300, 32, 160, 32, 'Lacak Tiket Sekarang', true)}
    </g>

    <!-- Alur SOP Section -->
    <g transform="translate(60, 595)">
      <text x="0" y="20" font-family="'Segoe UI', sans-serif" font-size="18" font-weight="900" fill="#0f172a">
        Alur Standar Operasional Penanganan Sarpras BPU UNJ
      </text>
      <text x="0" y="40" font-family="'Segoe UI', sans-serif" font-size="12" fill="#64748b">
        Tahapan transparan dari penerimaan pengaduan hingga verifikasi kepuasan sivitas akademika.
      </text>

      ${[
        { no: '01', title: 'Pengaduan Masuk', desc: 'Sivitas memilih lokasi gedung, kategori sarana, dan mengunggah foto bukti fisik.' },
        { no: '02', title: 'Verifikasi & Disposisi', desc: 'Super Admin memvalidasi tingkat urgensi dan mendisposisi ke regu teknisi siaga.' },
        { no: '03', title: 'Perbaikan Lapangan', desc: 'Teknisi melakukan perbaikan fisik, input suku cadang bon gudang, dan uji fungsi.' },
        { no: '04', title: 'Tuntas & Evaluasi IKM', desc: 'Pelapor menerima notifikasi selesai dan mengisi ulasan rating mutu penanganan.' }
      ].map((st, idx) => `
        <g transform="translate(${idx * 440}, 65)">
          <rect width="415" height="135" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <circle cx="36" cy="36" r="18" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
          <text x="36" y="42" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900" fill="#0f172a" text-anchor="middle">${st.no}</text>
          <text x="68" y="41" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="800" fill="#0f172a">${st.title}</text>
          <text x="20" y="78" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#475569">
            <tspan x="20" dy="0">${st.desc.slice(0, 48)}</tspan>
            <tspan x="20" dy="18">${st.desc.slice(48)}</tspan>
          </text>
        </g>
      `).join('')}
    </g>

    <!-- Wilayah Kampus Bento -->
    <g transform="translate(60, 815)">
      <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="900" fill="#0f172a">Wilayah Klaster Operasional Kampus UNJ</text>
      ${[
        { name: 'Kampus A Rawamangun (Pusat)', sub: 'Rektorat, Dewi Sartika, UTC, KHD, Pascasarjana', reg: 'Regu 1 (HVAC/Listrik) &amp; Regu 2 (Multimedia/Plumbing)' },
        { name: 'Kampus B Pemuda (FIK)', sub: 'Fakultas Ilmu Keolahragaan &amp; Gelanggang Olahraga', reg: 'Regu Siaga Wilayah Kampus B BPU' },
        { name: 'Kampus E Setiabudi (FIP)', sub: 'Fakultas Ilmu Pendidikan &amp; Lab Pembelajaran', reg: 'Regu Siaga Wilayah Kampus E BPU' }
      ].map((c, i) => `
        <g transform="translate(${i * 595}, 32)">
          <rect width="570" height="85" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="18" y="26" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">${c.name}</text>
          <text x="18" y="46" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">${c.sub}</text>
          <text x="18" y="68" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#2563eb">• ${c.reg}</text>
        </g>
      `).join('')}
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '01', 'Landing Page Beranda Publik', 'kalibra.unj.ac.id/')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/', landingContent)}
</svg>`;

  await saveScreenPng('01-landing-page', svg);
}

// Screen 2: Modal Lacak Tiket
export async function generateScreen02() {
  const modalContent = `
    <!-- Dimmed Page Backdrop -->
    <rect width="${WIN_W}" height="${WIN_H}" fill="#e2e8f0"/>

    <!-- Centered Modal Frame -->
    <g transform="translate(${WIN_W / 2 - 550}, 80)">
      <rect width="1100" height="780" rx="12" fill="#ffffff" stroke="#0f172a" stroke-width="2" filter="drop-shadow(0 15px 30px rgba(0,0,0,0.15))"/>
      
      <!-- Modal Header -->
      <path d="M 0,12 A 12,12 0 0,1 12,0 L 1088,0 A 12,12 0 0,1 1100,12 L 1100,56 L 0,56 Z" fill="#0f172a"/>
      <text x="28" y="35" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="800" fill="#ffffff">
        Pelacakan Real-time Tiket Pengaduan Sarana KALIBRA
      </text>
      <text x="1065" y="35" font-family="'Segoe UI', sans-serif" font-size="18" fill="#94a3b8" text-anchor="end">✕</text>

      <!-- Search Bar Inside Modal -->
      <g transform="translate(36, 80)">
        <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#334155">Nomor Tiket Pengaduan:</text>
        ${renderInput(0, 26, 840, 40, '', 'LAP-2026-001')}
        ${renderButton(860, 26, 175, 40, 'Periksa Status', true)}
      </g>

      <!-- Ticket Result Container -->
      <g transform="translate(36, 175)">
        <rect width="1028" height="490" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        
        <!-- Ticket Meta Header -->
        <g transform="translate(24, 24)">
          <text x="0" y="24" font-family="'Segoe UI', monospace" font-size="20" font-weight="900" fill="#0f172a">LAP-2026-001</text>
          ${renderBadge(170, 4, 'STATUS: SEDANG DIKERJAKAN', true)}
          ${renderBadge(390, 4, 'URGENSI: TINGGI', false)}
          <text x="980" y="22" font-family="'Segoe UI', sans-serif" font-size="12" fill="#64748b" text-anchor="end">Dilaporkan: 13 Nov 2026, 08:30 WIB</text>
        </g>

        <!-- Stepper Tracker -->
        <g transform="translate(40, 95)">
          <line x1="50" y1="24" x2="880" y2="24" stroke="#cbd5e1" stroke-width="3"/>
          <line x1="50" y1="24" x2="600" y2="24" stroke="#0f172a" stroke-width="3"/>

          <!-- Step 1 -->
          <circle cx="50" cy="24" r="16" fill="#0f172a"/>
          <text x="50" y="30" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">✓</text>
          <text x="50" y="58" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="middle">Laporan Masuk</text>
          <text x="50" y="74" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b" text-anchor="middle">08:30 WIB</text>

          <!-- Step 2 -->
          <circle cx="320" cy="24" r="16" fill="#0f172a"/>
          <text x="320" y="30" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">✓</text>
          <text x="320" y="58" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="middle">Disposisi BPU</text>
          <text x="320" y="74" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b" text-anchor="middle">09:15 WIB</text>

          <!-- Step 3 Active -->
          <circle cx="600" cy="24" r="16" fill="#0f172a" stroke="#94a3b8" stroke-width="4"/>
          <text x="600" y="29" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="900" fill="#ffffff" text-anchor="middle">●</text>
          <text x="600" y="58" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="middle">Tindakan Teknisi</text>
          <text x="600" y="74" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#0f172a" text-anchor="middle">Sedang Berlangsung</text>

          <!-- Step 4 Pending -->
          <circle cx="880" cy="24" r="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
          <text x="880" y="29" font-family="'Segoe UI', sans-serif" font-size="12" fill="#94a3b8" text-anchor="middle">○</text>
          <text x="880" y="58" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="600" fill="#94a3b8" text-anchor="middle">Selesai / Tuntas</text>
          <text x="880" y="74" font-family="'Segoe UI', sans-serif" font-size="10" fill="#94a3b8" text-anchor="middle">Menunggu Konfirmasi</text>
        </g>

        <!-- 2 Columns Detail Cards -->
        <g transform="translate(24, 215)">
          <rect width="470" height="145" rx="7" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
          <text x="18" y="26" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#64748b">INFORMASI KERUSAKAN FASILITAS</text>
          <text x="18" y="52" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">AC R. 402 Tidak Dingin &amp; Menetes Air</text>
          <text x="18" y="76" font-family="'Segoe UI', sans-serif" font-size="12" fill="#475569">Kategori: AC / Pendingin Ruangan (HVAC)</text>
          <text x="18" y="98" font-family="'Segoe UI', sans-serif" font-size="12" fill="#475569">Lokasi: Kampus A • Gedung Dewi Sartika Lt. 4, R. 402</text>
          <text x="18" y="120" font-family="'Segoe UI', sans-serif" font-size="12" fill="#475569">Pelapor: Ahmad Fauzi (NIM: 1519625001)</text>

          <g transform="translate(500, 0)">
            <rect width="480" height="145" rx="7" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
            <text x="18" y="26" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#64748b">PETUGAS TEKNISI BPU LAPANGAN</text>
            <text x="18" y="52" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">Teknisi: Bambang Haryanto (Regu 1 HVAC)</text>
            <text x="18" y="76" font-family="'Segoe UI', sans-serif" font-size="12" fill="#475569">Suku Cadang Terpakai: Freon R32 (0.8 kg) &amp; Kapasitor 35uF</text>
            <text x="18" y="98" font-family="'Segoe UI', sans-serif" font-size="12" fill="#475569">Estimasi Selesai: Hari ini, Pukul 15.00 WIB</text>
            <text x="18" y="120" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">Tindakan: Pengisian freon &amp; sealing pipa pembuangan.</text>
          </g>
        </g>

        <!-- Official Technician Note -->
        <g transform="translate(24, 380)">
          <rect width="978" height="85" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <text x="18" y="28" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">Catatan Resmi Pemeliharaan BPU Terkini:</text>
          <text x="18" y="52" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
            Unit outdoor telah dibersihkan dan kebocoran pada nepel telah diatasi. Saat ini sedang dilakukan running test suhu dingin ruangan selama 30 menit.
          </text>
        </g>
      </g>

      <!-- Modal Footer -->
      <g transform="translate(36, 715)">
        ${renderButton(0, 0, 140, 42, 'Tutup Dialog', false)}
        ${renderButton(788, 0, 240, 42, 'Masuk ke Akun Civitas ➔', true)}
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '02', 'Modal Pelacakan Tiket Cepat', 'kalibra.unj.ac.id/#lacak-tiket')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/#lacak-tiket', modalContent)}
</svg>`;

  await saveScreenPng('02-modal-lacak-tiket', svg);
}

// Screen 3: Halaman Login
export async function generateScreen03() {
  const loginContent = `
    <!-- Split Layout 50 : 50 -->
    <g>
      <!-- Left Promotional Hero -->
      <rect width="${WIN_W / 2}" height="${WIN_H}" fill="#f8fafc"/>
      ${renderPlaceholderBox(60, 60, WIN_W / 2 - 120, 420, 'Visual Kampus & Biro Pengelolaan Umum UNJ [X]')}
      
      <g transform="translate(60, 520)">
        <g transform="translate(0, 0)">
          <rect width="36" height="36" rx="8" fill="#0f172a"/>
          <text x="18" y="24" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="900" fill="#ffffff" text-anchor="middle">K</text>
          <text x="46" y="23" font-family="'Segoe UI', sans-serif" font-size="20" font-weight="900" fill="#0f172a" letter-spacing="1">KALIBRA</text>
        </g>
        
        <text x="0" y="70" font-family="'Segoe UI', sans-serif" font-size="24" font-weight="900" fill="#0f172a">
          Satu Pintu Layanan Fasilitas Kampus
        </text>
        <text x="0" y="102" font-family="'Segoe UI', sans-serif" font-size="13.5" fill="#64748b">
          Akses portal terisolasi untuk Sivitas Akademika, Tim Teknisi, Pimpinan, dan Super Admin BPU.
        </text>

        ${[
          'Validasi email resmi civitas UNJ (@mhs.unj.ac.id / @unj.ac.id)',
          'Notifikasi pembaruan progres status tiket langsung ke ponsel',
          'Alur pengerjaan cepat dengan pengawasan mutu pimpinan'
        ].map((f, i) => `
          <g transform="translate(0, ${135 + i * 36})">
            <circle cx="8" cy="8" r="7" fill="#0f172a"/>
            <text x="8" y="12" font-family="'Segoe UI', sans-serif" font-size="9" fill="#ffffff" text-anchor="middle">✓</text>
            <text x="24" y="12" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="600" fill="#334155">${f}</text>
          </g>
        `).join('')}
      </g>

      <!-- Vertical Divider -->
      <line x1="${WIN_W / 2}" y1="0" x2="${WIN_W / 2}" y2="${WIN_H}" stroke="#e2e8f0" stroke-width="1.5"/>

      <!-- Right Login Form -->
      <g transform="translate(${WIN_W / 2 + 100}, 80)">
        <text x="0" y="30" font-family="'Segoe UI', sans-serif" font-size="28" font-weight="900" fill="#0f172a">Masuk ke Akun Anda</text>
        <text x="0" y="58" font-family="'Segoe UI', sans-serif" font-size="13.5" fill="#64748b">Gunakan email resmi kampus, NIM, atau NIP Anda yang terdaftar.</text>

        <!-- Role Pills Selector Mockup -->
        <g transform="translate(0, 85)">
          ${renderBadge(0, 0, 'Sivitas Mahasiswa', true)}
          ${renderBadge(140, 0, 'Dosen / Tendik', false)}
          ${renderBadge(255, 0, 'Teknisi Lapangan', false)}
          ${renderBadge(380, 0, 'Pimpinan BPU', false)}
          ${renderBadge(485, 0, 'Super Admin', false)}
        </g>

        <!-- Inputs -->
        <g transform="translate(0, 145)">
          ${renderInput(0, 0, 700, 46, 'Email Kampus / NIM / NIP Pegawai *', 'ahmad_1519625001@mhs.unj.ac.id')}
        </g>

        <g transform="translate(0, 240)">
          ${renderInput(0, 0, 700, 46, 'Kata Sandi Akun *', '••••••••••••••••••••')}
          <text x="670" y="30" font-family="'Segoe UI', sans-serif" font-size="16" fill="#94a3b8">👁</text>
        </g>

        <!-- Remember & Forgot -->
        <g transform="translate(0, 320)">
          <rect width="18" height="18" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
          <text x="18" y="14" font-family="'Segoe UI', sans-serif" font-size="11" fill="#0f172a" text-anchor="middle">✓</text>
          <text x="28" y="14" font-family="'Segoe UI', sans-serif" font-size="13" fill="#475569">Ingat kredensial saya di perangkat ini</text>
          <text x="700" y="14" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#2563eb" text-anchor="end">Lupa Kata Sandi?</text>
        </g>

        <!-- Submit Button -->
        <g transform="translate(0, 370)">
          ${renderButton(0, 0, 700, 52, 'Masuk ke Portal Layanan KALIBRA ➔', true)}
        </g>

        <!-- Quick Simulation Box (Anti-Slop Craftsmanship) -->
        <g transform="translate(0, 465)">
          <rect width="700" height="135" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="20" y="28" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">
            Simulasi Cepat Hak Akses Role (RBAC Switcher Testing):
          </text>
          <g transform="translate(20, 45)">
            ${renderButton(0, 0, 150, 34, 'Pelapor (Ahmad F.)', false)}
            ${renderButton(165, 0, 150, 34, 'Teknisi (Bambang)', false)}
            ${renderButton(330, 0, 150, 34, 'Pimpinan (Dr. R.)', false)}
            ${renderButton(495, 0, 165, 34, 'Super Admin (BPU)', false)}
          </g>
          <text x="20" y="112" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
            *Fitur simulasi mempermudah pengujian autentikasi sesi dan proteksi middleware portal.
          </text>
        </g>

        <g transform="translate(0, 640)">
          <text x="350" y="14" font-family="'Segoe UI', sans-serif" font-size="13.5" fill="#475569" text-anchor="middle">
            Belum memiliki akun sivitas? <tspan font-weight="800" fill="#0f172a">Daftar Akun Civitas Baru</tspan>
          </text>
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '03', 'Halaman Masuk (Login Multi-Role)', 'kalibra.unj.ac.id/login')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/login', loginContent)}
</svg>`;

  await saveScreenPng('03-login', svg);
}

// Screen 4: Registrasi Sivitas & OTP
export async function generateScreen04() {
  const registerContent = `
    <g transform="translate(80, 40)">
      <text x="0" y="30" font-family="'Segoe UI', sans-serif" font-size="28" font-weight="900" fill="#0f172a">
        Registrasi Akun Sivitas Akademika UNJ
      </text>
      <text x="0" y="56" font-family="'Segoe UI', sans-serif" font-size="13.5" fill="#64748b">
        Pendaftaran mandiri mahasiswa, dosen, dan tendik dengan validasi identitas dan kode OTP terenkripsi.
      </text>

      <!-- Stepper Header -->
      <g transform="translate(0, 80)">
        <rect width="${WIN_W - 160}" height="54" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="80" y="33" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">① Identitas Resmi UNJ</text>
        <line x1="280" y1="27" x2="440" y2="27" stroke="#cbd5e1" stroke-width="2"/>
        <text x="520" y="33" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">② Program Studi &amp; Unit</text>
        <line x1="720" y1="27" x2="880" y2="27" stroke="#cbd5e1" stroke-width="2"/>
        <text x="960" y="33" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">③ Kontak &amp; Kata Sandi</text>
        <line x1="1160" y1="27" x2="1320" y2="27" stroke="#cbd5e1" stroke-width="2"/>
        <text x="1410" y="33" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="900" fill="#2563eb">④ Verifikasi Kode OTP Email</text>
      </g>

      <!-- Form Grid 2 Columns -->
      <g transform="translate(0, 165)">
        <!-- Row 1 -->
        ${renderInput(0, 0, (WIN_W - 200) / 2, 44, 'Nomor Identitas Civitas (NIM / NIP / NIDN) *', '1519625001')}
        ${renderInput((WIN_W - 200) / 2 + 40, 0, (WIN_W - 200) / 2, 44, 'Nama Lengkap Sesuai PDDIKTI / SIAKAD *', 'Ahmad Fauzi')}

        <!-- Row 2 -->
        <g transform="translate(0, 85)">
          <text x="0" y="-6" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">Fakultas / Unit Kerja *</text>
          <rect width="${(WIN_W - 200) / 2}" height="44" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="16" y="27" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#0f172a">Fakultas Teknik (FT)</text>
          <text x="${(WIN_W - 200) / 2 - 30}" y="27" font-family="'Segoe UI', sans-serif" font-size="12" fill="#64748b">▼</text>
        </g>
        <g transform="translate(${(WIN_W - 200) / 2 + 40}, 85)">
          <text x="0" y="-6" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">Program Studi *</text>
          <rect width="${(WIN_W - 200) / 2}" height="44" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="16" y="27" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#0f172a">S1 Pendidikan Vokasional Teknik Elektro</text>
          <text x="${(WIN_W - 200) / 2 - 30}" y="27" font-family="'Segoe UI', sans-serif" font-size="12" fill="#64748b">▼</text>
        </g>

        <!-- Row 3 -->
        <g transform="translate(0, 170)">
          ${renderInput(0, 0, (WIN_W - 200) / 2, 44, 'Email Verifikasi (Email Resmi Kampus / Email Aktif) *', 'ahmad_1519625001@mhs.unj.ac.id')}
          ${renderInput((WIN_W - 200) / 2 + 40, 0, (WIN_W - 200) / 2, 44, 'Nomor WhatsApp Aktif (Untuk Notifikasi Perbaikan) *', '081298765432')}
        </g>

        <!-- Row 4 -->
        <g transform="translate(0, 255)">
          ${renderInput(0, 0, (WIN_W - 200) / 2, 44, 'Kata Sandi Baru (Min. 8 Karakter, Huruf & Angka) *', '••••••••••••••••')}
          ${renderInput((WIN_W - 200) / 2 + 40, 0, (WIN_W - 200) / 2, 44, 'Konfirmasi Kata Sandi Baru *', '••••••••••••••••')}
        </g>
      </g>

      <!-- Embedded OTP Verification Section -->
      <g transform="translate(0, 520)">
        <rect width="${WIN_W - 160}" height="190" rx="10" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
        <g transform="translate(30, 24)">
          <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="900" fill="#0f172a">
            Verifikasi Kode OTP 6 Digit Terkirim
          </text>
          <text x="0" y="38" font-family="'Segoe UI', sans-serif" font-size="12" fill="#475569">
            Kode rahasia 6 angka telah dikirimkan ke <tspan font-weight="800" fill="#0f172a">ahmad_1519625001@mhs.unj.ac.id</tspan>. Silakan masukkan kode untuk mengonfirmasi pendaftaran.
          </text>

          <!-- 6 Boxes -->
          <g transform="translate(0, 60)">
            ${['6', '5', '9', '8', '2', '6'].map((d, i) => `
              <g transform="translate(${i * 68}, 0)">
                <rect width="54" height="60" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
                <text x="27" y="40" font-family="'Segoe UI', monospace" font-size="26" font-weight="900" fill="#0f172a" text-anchor="middle">${d}</text>
              </g>
            `).join('')}

            <g transform="translate(470, 20)">
              <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="12" fill="#64748b">Belum menerima kode OTP?</text>
              <text x="0" y="30" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">Kirim Ulang Kode (00:48)</text>
            </g>
          </g>
        </g>
      </g>

      <!-- Actions -->
      <g transform="translate(0, 750)">
        ${renderButton(0, 0, 180, 48, 'Kembali ke Login', false)}
        ${renderButton(WIN_W - 510, 0, 350, 48, 'Verifikasi &amp; Terbitkan Akun Civitas ➔', true)}
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '04', 'Registrasi Sivitas & Verifikasi OTP', 'kalibra.unj.ac.id/registrasi')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/registrasi', registerContent)}
</svg>`;

  await saveScreenPng('04-registrasi-sivitas', svg);
}

