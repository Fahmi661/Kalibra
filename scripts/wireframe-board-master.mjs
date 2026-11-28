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

export async function generateBoardMaster() {
  const width = 3840;
  const height = 2400;

  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <!-- Canvas Base -->
  <rect width="${width}" height="${height}" fill="#f8fafc"/>

  <!-- Master Header Banner -->
  <g transform="translate(60, 40)">
    <rect width="${width - 120}" height="130" rx="14" fill="#0f172a"/>
    <rect x="0" y="122" width="${width - 120}" height="8" rx="4" fill="#2563eb"/>
    <text x="50" y="55" font-family="'Segoe UI', Inter, sans-serif" font-size="28" font-weight="900" fill="#ffffff" letter-spacing="0.5">
      MASTER UI/UX WIREFRAME BLUEPRINT • ARSITEKTUR SELURUH TAMPILAN SISTEM UNJ FIX (KALIBRA)
    </text>
    <text x="50" y="92" font-family="'Segoe UI', Inter, sans-serif" font-size="16" font-weight="500" fill="#94a3b8">
      Peta Komprehensif Antarmuka Pengguna Berbasis Multi-Role: Publik, Pelapor (Sivitas), Teknisi Lapangan, Pimpinan BPU, &amp; Super Admin
    </text>
    
    <g transform="translate(${width - 550}, 38)">
      <rect width="440" height="54" rx="8" fill="#1e293b" stroke="#334155" stroke-width="1.2"/>
      <text x="24" y="33" font-family="'Segoe UI', Inter, sans-serif" font-size="13" font-weight="700" fill="#cbd5e1">
        📐 ARSITEKTUR SISTEM TERPADU • SKALA 1:1
      </text>
    </g>
  </g>

  <!-- 5 CLUSTER PANELS -->

  <!-- ==================== CLUSTER 1: PUBLIK & AUTENTIKASI ==================== -->
  <g transform="translate(60, 200)">
    <rect width="700" height="2140" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <rect width="700" height="46" rx="12" fill="#0f172a"/>
    <text x="24" y="30" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="800" fill="#ffffff">
      01. LAYER PUBLIK &amp; AUTENTIKASI AKSES
    </text>
    <text x="680" y="30" font-family="'Segoe UI', sans-serif" font-size="11" fill="#94a3b8" text-anchor="end">4 Antarmuka</text>

    <!-- Wireframe Screen Mini 1: Landing Page -->
    <g transform="translate(24, 70)">
      <rect width="652" height="460" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="652" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">http://kalibra.unj.ac.id/ (Landing Page Beranda)</text>

      <!-- Mini Navbar -->
      <rect y="26" width="652" height="30" fill="#ffffff" stroke="#e2e8f0" stroke-width="0.8"/>
      <text x="16" y="45" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="800" fill="#0f172a">UNJ FIX</text>
      <text x="80" y="45" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#64748b">Beranda • Lacak • SOP • Kampus • FAQ</text>
      ${renderButton(550, 30, 90, 22, 'Masuk', true)}

      <!-- Mini Hero -->
      <g transform="translate(20, 70)">
        <text x="0" y="20" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="900" fill="#0f172a">
          Layanan Pengaduan &amp; Perbaikan Sarana UNJ
        </text>
        <text x="0" y="34" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#64748b">
          Penanganan fasilitas di Kampus A (Rawamangun), B (Pemuda), &amp; E (Setiabudi).
        </text>
        ${renderButton(0, 48, 110, 24, '+ Buat Pengaduan', true)}
        ${renderButton(120, 48, 100, 24, 'Lacak Tiket', false)}

        <!-- Image Place -->
        ${renderPlaceholderBox(370, 0, 240, 95, 'Hero Banner UNJ')}
      </g>

      <!-- Quick Tracker Bar -->
      <g transform="translate(20, 190)">
        <rect width="612" height="42" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <text x="12" y="25" font-family="'Segoe UI', sans-serif" font-size="9" fill="#94a3b8">Ketik No. Tiket: LAP-2026-XXX...</text>
        ${renderButton(500, 7, 100, 28, 'Lacak Tiket', true)}
      </g>

      <!-- SOP Steps -->
      <g transform="translate(20, 245)">
        <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#0f172a">SOP 4 Tahapan:</text>
        ${['1. Lapor', '2. Disposisi', '3. Tindakan', '4. Tuntas'].map((s, i) => `
          <g transform="translate(${i * 155}, 24)">
            <rect width="145" height="40" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
            <text x="10" y="24" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#0f172a">${s}</text>
          </g>
        `).join('')}
      </g>

      <!-- Wilayah Kampus Bento -->
      <g transform="translate(20, 330)">
        <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#0f172a">3 Klaster Kampus Operasional:</text>
        ${['Kampus A (Rawamangun)', 'Kampus B (Pemuda)', 'Kampus E (Setiabudi)'].map((k, i) => `
          <g transform="translate(${i * 208}, 24)">
            <rect width="196" height="50" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
            <text x="10" y="24" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="700" fill="#0f172a">${k}</text>
            <text x="10" y="38" font-family="'Segoe UI', sans-serif" font-size="7.5" fill="#64748b">Regu Teknisi Siaga BPU</text>
          </g>
        `).join('')}
      </g>

      <!-- Footer -->
      <rect y="430" width="652" height="30" fill="#0f172a"/>
      <text x="16" y="449" font-family="'Segoe UI', sans-serif" font-size="8" fill="#94a3b8">© 2026 Biro Pengelolaan Umum UNJ</text>
    </g>

    <!-- Wireframe Screen Mini 2: Modal Lacak Tiket -->
    <g transform="translate(24, 555)">
      <rect width="652" height="470" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="652" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">http://kalibra.unj.ac.id/#lacak-tiket (Dialog Tracking)</text>

      <!-- Modal Card -->
      <g transform="translate(20, 42)">
        <rect width="612" height="400" rx="7" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
        <path d="M 0,7 A 7,7 0 0,1 7,0 L 605,0 A 7,7 0 0,1 612,7 L 612,34 L 0,34 Z" fill="#0f172a"/>
        <text x="14" y="22" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#ffffff">
          Pelacakan Tiket Pengaduan Sarana Cepat
        </text>

        <!-- Stepper Visual -->
        <g transform="translate(20, 60)">
          <line x1="20" y1="15" x2="550" y2="15" stroke="#0f172a" stroke-width="2"/>
          ${[
            { lbl: 'Lapor', st: '✓' },
            { lbl: 'Disposisi', st: '✓' },
            { lbl: 'Pengerjaan', st: '●' },
            { lbl: 'Selesai', st: '○' }
          ].map((sp, idx) => `
            <g transform="translate(${idx * 175}, 0)">
              <circle cx="20" cy="15" r="10" fill="${sp.st === '○' ? '#ffffff' : '#0f172a'}" stroke="#0f172a" stroke-width="1.5"/>
              <text x="20" y="19" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="800" fill="${sp.st === '○' ? '#0f172a' : '#ffffff'}" text-anchor="middle">${sp.st}</text>
              <text x="20" y="38" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#0f172a" text-anchor="middle">${sp.lbl}</text>
            </g>
          `).join('')}
        </g>

        <!-- Info Grid -->
        <g transform="translate(20, 130)">
          <rect width="572" height="150" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
          <text x="14" y="24" font-family="'Segoe UI', monospace" font-size="11" font-weight="800" fill="#0f172a">LAP-2026-001 • AC Ruang 402 Dewi Sartika</text>
          <text x="14" y="44" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#334155">Status: Sedang Dikerjakan Teknisi (Bambang H. - Regu HVAC)</text>
          <text x="14" y="62" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#334155">Suku Cadang: Freon R32 &amp; Kapasitor 35uF</text>
          <text x="14" y="80" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#334155">Catatan: Pipa drainase diperbaiki, observasi dingin 30 menit.</text>
          ${renderBadge(14, 98, 'PRIORITAS TINGGI', true)}
          ${renderBadge(130, 98, 'ESTIMASI: HARI INI', false)}
        </g>

        <g transform="translate(20, 345)">
          ${renderButton(0, 0, 100, 30, 'Tutup', false)}
          ${renderButton(440, 0, 132, 30, 'Login Akun ➔', true)}
        </g>
      </g>
    </g>

    <!-- Wireframe Screen Mini 3: Login Page -->
    <g transform="translate(24, 1050)">
      <rect width="652" height="510" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="652" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">http://kalibra.unj.ac.id/login (Masuk Multi-Role)</text>

      <g transform="translate(20, 42)">
        <rect width="612" height="445" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <text x="24" y="32" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="800" fill="#0f172a">Masuk ke Portal UNJ FIX</text>
        <text x="24" y="50" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">Autentikasi terpadu civitas, teknisi, pimpinan, dan admin.</text>

        <!-- Role Pills -->
        <g transform="translate(24, 68)">
          ${renderBadge(0, 0, 'Sivitas', true)}
          ${renderBadge(65, 0, 'Teknisi', false)}
          ${renderBadge(130, 0, 'Pimpinan', false)}
          ${renderBadge(205, 0, 'Admin', false)}
        </g>

        <!-- Form -->
        <g transform="translate(24, 105)">
          ${renderInput(0, 0, 564, 32, 'Email Resmi / NIM / NIP', 'ahmad_1519625001@mhs.unj.ac.id')}
        </g>
        <g transform="translate(24, 165)">
          ${renderInput(0, 0, 564, 32, 'Kata Sandi', '••••••••••••••••')}
        </g>
        <g transform="translate(24, 220)">
          <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="9" fill="#475569">[✓] Ingat saya di perangkat ini</text>
          <text x="564" y="12" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="700" fill="#0f172a" text-anchor="end">Lupa Sandi?</text>
        </g>
        <g transform="translate(24, 245)">
          ${renderButton(0, 0, 564, 36, 'Masuk ke Sistem ➔', true)}
        </g>

        <!-- Simulator switcher -->
        <g transform="translate(24, 305)">
          <rect width="564" height="60" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
          <text x="10" y="18" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="700" fill="#0f172a">Simulasi Role (Pengujian RBAC):</text>
          ${renderButton(10, 26, 120, 24, 'Pelapor (AF)', false)}
          ${renderButton(140, 26, 120, 24, 'Teknisi (BH)', false)}
          ${renderButton(270, 26, 120, 24, 'Pimpinan (DR)', false)}
          ${renderButton(400, 26, 150, 24, 'Super Admin (SA)', false)}
        </g>

        <g transform="translate(24, 395)">
          <text x="282" y="12" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#475569" text-anchor="middle">
            Belum punya akun? <tspan font-weight="700" fill="#0f172a">Daftar Civitas Baru</tspan>
          </text>
        </g>
      </g>
    </g>

    <!-- Wireframe Screen Mini 4: Registrasi Civitas & OTP -->
    <g transform="translate(24, 1585)">
      <rect width="652" height="520" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="652" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">http://kalibra.unj.ac.id/registrasi (Daftar &amp; OTP)</text>

      <g transform="translate(20, 42)">
        <rect width="612" height="455" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <text x="20" y="28" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="800" fill="#0f172a">Pendaftaran Mandiri Sivitas</text>
        <text x="20" y="44" font-family="'Segoe UI', sans-serif" font-size="9" fill="#64748b">Validasi otomatis identitas mahasiswa / dosen UNJ.</text>

        <!-- Form fields -->
        <g transform="translate(20, 60)">
          ${renderInput(0, 0, 275, 28, 'NIM / NIP', '1519625001')}
          ${renderInput(295, 0, 275, 28, 'Nama Lengkap', 'Ahmad Fauzi')}
          
          <g transform="translate(0, 52)">
            ${renderInput(0, 0, 275, 28, 'Fakultas', 'Fakultas Teknik (FT)')}
            ${renderInput(295, 0, 275, 28, 'Program Studi', 'PV Teknik Elektro')}
          </g>

          <g transform="translate(0, 104)">
            ${renderInput(0, 0, 275, 28, 'Email Kampus / Aktif', 'ahmad@gmail.com')}
            ${renderInput(295, 0, 275, 28, 'WhatsApp', '081298765432')}
          </g>
        </g>

        <!-- OTP verification box -->
        <g transform="translate(20, 225)">
          <rect width="570" height="120" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
          <text x="14" y="24" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="800" fill="#0f172a">
            Masukkan Kode OTP 6 Digit dari Email:
          </text>
          
          <!-- 6 mini boxes -->
          <g transform="translate(14, 40)">
            ${['6', '5', '9', '8', '2', '6'].map((n, i) => `
              <g transform="translate(${i * 44}, 0)">
                <rect width="36" height="42" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
                <text x="18" y="27" font-family="'Segoe UI', monospace" font-size="16" font-weight="800" fill="#0f172a" text-anchor="middle">${n}</text>
              </g>
            `).join('')}
            <text x="300" y="27" font-family="'Segoe UI', sans-serif" font-size="9" fill="#64748b">Kode berlaku 5 menit</text>
          </g>
          <text x="14" y="104" font-family="'Segoe UI', sans-serif" font-size="8" fill="#64748b">🔒 Terverifikasi otomatis oleh auth service</text>
        </g>

        <g transform="translate(20, 385)">
          ${renderButton(0, 0, 570, 36, 'Verifikasi &amp; Terbitkan Akun ➔', true)}
        </g>
      </g>
    </g>
  </g>

  <!-- ==================== CLUSTER 2: PORTAL PELAPOR ==================== -->
  <g transform="translate(790, 200)">
    <rect width="720" height="2140" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <rect width="720" height="46" rx="12" fill="#0f172a"/>
    <text x="24" y="30" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="800" fill="#ffffff">
      02. PORTAL PELAPOR (SIVITAS AKADEMIKA)
    </text>
    <text x="700" y="30" font-family="'Segoe UI', sans-serif" font-size="11" fill="#94a3b8" text-anchor="end">5 Antarmuka</text>

    <!-- Screen 1: Dashboard Pelapor -->
    <g transform="translate(24, 70)">
      <rect width="672" height="460" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="672" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">http://kalibra.unj.ac.id/pelapor/dashboard</text>

      ${renderSidebar(130, 434, 'Dashboard', ['Dashboard', 'Buat Lapor', 'Riwayat', 'Helpdesk', 'Feedback'])}
      <g transform="translate(130, 26)">
        ${renderTopbar(542, 'Pelapor > Dashboard', 'Pelapor')}
        <g transform="translate(14, 46)">
          <!-- Banner -->
          <rect width="514" height="60" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
          <text x="12" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#0f172a">Halo, Ahmad Fauzi 👋</text>
          <text x="12" y="40" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#64748b">NIM: 1519625001 • FT UNJ</text>
          ${renderButton(400, 14, 100, 28, '+ Buat Lapor', true)}

          <!-- Metrics -->
          <g transform="translate(0, 70)">
            ${renderMetricCard(0, 0, 160, 65, 'TOTAL LAPORAN', '7', 'Semester aktif')}
            ${renderMetricCard(175, 0, 160, 65, 'DIPROSES', '2', 'Pengerjaan')}
            ${renderMetricCard(350, 0, 164, 65, 'SELESAI', '5', 'Tuntas')}
          </g>

          <!-- Active Tracker -->
          <g transform="translate(0, 145)">
            <rect width="514" height="120" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
            <text x="12" y="22" font-family="'Segoe UI', monospace" font-size="10.5" font-weight="800" fill="#0f172a">LAP-2026-001 • AC Ruang 402</text>
            ${renderBadge(380, 8, 'DIPROSES', true)}
            <line x1="20" y1="50" x2="490" y2="50" stroke="#0f172a" stroke-width="2"/>
            <text x="20" y="70" font-family="'Segoe UI', sans-serif" font-size="8" fill="#64748b">1. Lapor (08:30) ➔ 2. Disposisi (09:15) ➔ 3. Pengerjaan (Aktif) ➔ 4. Selesai</text>
            <text x="12" y="98" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#0f172a" font-weight="600">Teknisi: Bambang H. (Regu HVAC)</text>
          </g>

          <!-- History preview -->
          <g transform="translate(0, 275)">
            <rect width="514" height="100" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
            <text x="12" y="20" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="700" fill="#0f172a">Tiket Terkini</text>
            <text x="12" y="42" font-family="'Segoe UI', monospace" font-size="8.5" fill="#0f172a">LAP-2026-004 • Proyektor HDMI Lab 301 (Diproses)</text>
            <text x="12" y="62" font-family="'Segoe UI', monospace" font-size="8.5" fill="#0f172a">LAP-2026-008 • Kran Wastafel Pria Patah (Selesai)</text>
            <text x="12" y="82" font-family="'Segoe UI', monospace" font-size="8.5" fill="#0f172a">LAP-2026-012 • Lampu LED Koridor Mati (Selesai)</text>
          </g>
        </g>
      </g>
    </g>

    <!-- Screen 2: Form Buat Laporan Stepper -->
    <g transform="translate(24, 555)">
      <rect width="672" height="470" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="672" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">http://kalibra.unj.ac.id/pelapor/buat-laporan (Form Stepper)</text>

      ${renderSidebar(130, 444, 'Buat Lapor', ['Dashboard', 'Buat Lapor', 'Riwayat', 'Helpdesk', 'Feedback'])}
      <g transform="translate(130, 26)">
        ${renderTopbar(542, 'Pelapor > Buat Laporan', 'Pelapor')}
        <g transform="translate(14, 46)">
          <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">Pengaduan Kerusakan Fasilitas</text>
          
          <!-- Mini Stepper -->
          <g transform="translate(0, 26)">
            <rect width="514" height="28" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
            <text x="10" y="18" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="700" fill="#0f172a">① Lokasi ➔ ② Kategori &amp; Urgensi ➔ ③ Bukti Foto ➔ ④ Review</text>
          </g>

          <g transform="translate(0, 65)">
            ${renderInput(0, 0, 250, 28, 'Klaster Kampus', 'Kampus A Rawamangun')}
            ${renderInput(264, 0, 250, 28, 'Gedung', 'Gedung Dewi Sartika')}

            <g transform="translate(0, 50)">
              ${renderInput(0, 0, 120, 28, 'Lantai', 'Lt. 4')}
              ${renderInput(130, 0, 120, 28, 'Ruangan', 'R. 402')}
              ${renderInput(264, 0, 250, 28, 'Kategori', 'AC & Pendingin Ruangan')}
            </g>

            <g transform="translate(0, 100)">
              <text x="0" y="10" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#334155">Urgensi:</text>
              <g transform="translate(50, 0)">
                ${renderBadge(0, 0, 'Sedang', false)}
                ${renderBadge(70, 0, 'Tinggi (Urgent)', true)}
              </g>
            </g>

            <g transform="translate(0, 135)">
              ${renderInput(0, 0, 514, 28, 'Judul', 'AC R. 402 tidak dingin dan menetes')}
            </g>

            <g transform="translate(0, 185)">
              ${renderPlaceholderBox(0, 0, 514, 100, 'Unggah Foto Bukti Kerusakan [X]')}
            </g>

            <g transform="translate(0, 310)">
              ${renderButton(0, 0, 100, 30, 'Kembali', false)}
              ${renderButton(374, 0, 140, 30, 'Kirim Laporan ➔', true)}
            </g>
          </g>
        </g>
      </g>
    </g>

    <!-- Screen 3: Riwayat & Feedback & Helpdesk (Grouped mini cards) -->
    <g transform="translate(24, 1050)">
      <rect width="672" height="1055" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="672" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">Riwayat Tiket, Feedback Mutu, &amp; Helpdesk Layanan Sivitas</text>

      <!-- Sub-screen A: Riwayat Laporan -->
      <g transform="translate(20, 40)">
        <rect width="632" height="300" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <text x="16" y="24" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">Riwayat Pengaduan Sivitas (/pelapor/riwayat)</text>
        <g transform="translate(16, 40)">
          ${renderInput(0, 0, 350, 26, '', 'Cari tiket...')}
          ${renderButton(360, 0, 110, 26, 'Filter Status ▾', false)}
          ${renderButton(480, 0, 120, 26, 'Filter Kategori ▾', false)}
        </g>
        <g transform="translate(16, 80)">
          ${[
            { id: 'LAP-2026-001', title: 'AC Ruang 402 Tidak Dingin', st: 'Diproses' },
            { id: 'LAP-2026-004', title: 'Proyektor HDMI Lab 301 Mati', st: 'Diproses' },
            { id: 'LAP-2026-008', title: 'Kran Wastafel Toilet Pria Patah', st: 'Selesai' }
          ].map((item, idx) => `
            <g transform="translate(0, ${idx * 65})">
              <rect width="600" height="55" rx="5" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.8"/>
              <text x="10" y="24" font-family="'Segoe UI', monospace" font-size="10" font-weight="700" fill="#0f172a">${item.id}</text>
              <text x="120" y="24" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="600" fill="#0f172a">${item.title}</text>
              ${renderBadge(430, 12, item.st, item.st === 'Selesai')}
              ${renderButton(510, 12, 80, 24, 'Rincian', false)}
            </g>
          `).join('')}
        </g>
      </g>

      <!-- Sub-screen B: Feedback Layanan -->
      <g transform="translate(20, 360)">
        <rect width="632" height="320" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <text x="16" y="24" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">Penilaian &amp; Feedback Layanan (/pelapor/feedback)</text>
        <g transform="translate(16, 40)">
          <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#0f172a">Tiket Selesai: LAP-2026-008 (Kran Wastafel Toilet)</text>
          <g transform="translate(0, 28)">
            <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="14" fill="#0f172a">★★★★★</text>
            <text x="80" y="16" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#0f172a">5.0 / 5.0 (Sangat Puas)</text>
          </g>
          <g transform="translate(0, 60)">
            ${renderBadge(0, 0, '✓ Respon Cepat', true)}
            ${renderBadge(110, 0, '✓ Penanganan Rapi', true)}
            ${renderBadge(230, 0, '✓ Teknisi Ramah', true)}
          </g>
          <g transform="translate(0, 95)">
            ${renderInput(0, 0, 600, 60, 'Komentar Kepuasan', 'Pelayanan prima, 2 jam langsung selesai diganti unit baru.')}
          </g>
          <g transform="translate(0, 195)">
            ${renderButton(0, 0, 600, 32, 'Kirim Penilaian Layanan ➔', true)}
          </g>
        </g>
      </g>

      <!-- Sub-screen C: Helpdesk Layanan Sivitas -->
      <g transform="translate(20, 700)">
        <rect width="632" height="330" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <text x="16" y="24" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">Helpdesk Layanan Sivitas AI (/pelapor/ai-chat)</text>
        <g transform="translate(16, 40)">
          <!-- Assistant -->
          <rect width="530" height="50" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
          <text x="10" y="22" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#0f172a">Halo! Ada kendala fasilitas kampus yang ingin dikonsultasikan?</text>
          <text x="10" y="38" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="600" fill="#0f172a">Helpdesk BPU siap membantu panduan pelaporan &amp; kategori sarpras.</text>

          <!-- User -->
          <g transform="translate(120, 60)">
            <rect width="480" height="35" rx="5" fill="#0f172a"/>
            <text x="10" y="22" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#ffffff">Bagaimana prosedur lapor AC tidak dingin di kelas?</text>
          </g>

          <!-- Response -->
          <g transform="translate(0, 105)">
            <rect width="600" height="75" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
            <text x="10" y="20" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#0f172a">Panduan AC: Pilih kategori HVAC, urgensi Tinggi bila menetes ke meja.</text>
            <text x="10" y="36" font-family="'Segoe UI', sans-serif" font-size="8" fill="#334155">Sertakan foto unit indoor agar teknisi menyiapkan tangga dan freon yang tepat.</text>
          </g>

          <!-- Input -->
          <g transform="translate(0, 200)">
            ${renderInput(0, 0, 480, 30, '', 'Tanyakan seputar fasilitas kampus...')}
            ${renderButton(490, 0, 110, 30, 'Kirim', true)}
          </g>
        </g>
      </g>
    </g>
  </g>

  <!-- ==================== CLUSTER 3: PORTAL TEKNISI ==================== -->
  <g transform="translate(1530, 200)">
    <rect width="720" height="2140" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <rect width="720" height="46" rx="12" fill="#0f172a"/>
    <text x="24" y="30" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="800" fill="#ffffff">
      03. PORTAL TEKNISI (TIM LAPANGAN BPU)
    </text>
    <text x="700" y="30" font-family="'Segoe UI', sans-serif" font-size="11" fill="#94a3b8" text-anchor="end">4 Antarmuka</text>

    <!-- Screen 1: Dashboard Teknisi -->
    <g transform="translate(24, 70)">
      <rect width="672" height="460" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="672" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">http://kalibra.unj.ac.id/teknisi/dashboard</text>

      ${renderSidebar(130, 434, 'Dashboard', ['Dashboard', 'Penugasan', 'Kanban', 'Helpdesk', 'Profil'])}
      <g transform="translate(130, 26)">
        ${renderTopbar(542, 'Teknisi > Dashboard', 'Teknisi')}
        <g transform="translate(14, 46)">
          <rect width="514" height="50" rx="5" fill="#0f172a"/>
          <text x="12" y="22" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#ffffff">⚠️ TUGAS PRIORITAS TINGGI MASUK</text>
          <text x="12" y="38" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#cbd5e1">LAP-2026-001 • AC Dewi Sartika Lt. 4 (Bocoran air ke stop kontak)</text>
          ${renderButton(410, 10, 95, 28, 'Mulai Kerjakan', false)}

          <g transform="translate(0, 60)">
            ${renderMetricCard(0, 0, 120, 60, 'TUGAS BARU', '3', 'Antrean')}
            ${renderMetricCard(130, 0, 120, 60, 'DIKERJAKAN', '4', 'Progres')}
            ${renderMetricCard(260, 0, 120, 60, 'TUNGGU MATERIAL', '2', 'Gudang')}
            ${renderMetricCard(390, 0, 124, 60, 'SELESAI', '14', 'Minggu ini')}
          </g>

          <g transform="translate(0, 135)">
            <rect width="514" height="235" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
            <text x="12" y="20" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">Jadwal Tugas Lapangan Hari Ini</text>
            ${[
              { id: 'LAP-001', loc: 'AC R. 402 Dewi Sartika', urg: 'Tinggi', st: 'Diproses' },
              { id: 'LAP-004', loc: 'Proyektor KHD Lab 301', urg: 'Sedang', st: 'Menunggu' },
              { id: 'LAP-006', loc: 'Plafon Gypsum UTC Lt. 2', urg: 'Sedang', st: 'Tunggu Material' }
            ].map((t, i) => `
              <g transform="translate(10, ${35 + i * 60})">
                <rect width="494" height="50" rx="4" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.8"/>
                <text x="10" y="22" font-family="'Segoe UI', monospace" font-size="9.5" font-weight="700" fill="#0f172a">${t.id}</text>
                <text x="90" y="22" font-family="'Segoe UI', sans-serif" font-size="9" fill="#0f172a">${t.loc}</text>
                ${renderBadge(320, 12, t.urg, t.urg === 'Tinggi')}
                ${renderButton(410, 12, 75, 24, 'Update', true)}
              </g>
            `).join('')}
          </g>
        </g>
      </g>
    </g>

    <!-- Screen 2: Laporan Ditugaskan -->
    <g transform="translate(24, 555)">
      <rect width="672" height="470" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="672" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">http://kalibra.unj.ac.id/teknisi/tugas (Daftar Penugasan)</text>

      ${renderSidebar(130, 444, 'Penugasan', ['Dashboard', 'Penugasan', 'Kanban', 'Helpdesk', 'Profil'])}
      <g transform="translate(130, 26)">
        ${renderTopbar(542, 'Teknisi > Laporan Ditugaskan', 'Teknisi')}
        <g transform="translate(14, 46)">
          <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">Daftar Penugasan Aktif</text>
          
          <g transform="translate(0, 28)">
            ${renderInput(0, 0, 320, 26, '', 'Cari penugasan tiket...')}
            ${renderButton(330, 0, 90, 26, 'Filter ▾', false)}
            ${renderButton(430, 0, 84, 26, 'Kanban', false)}
          </g>

          <g transform="translate(0, 68)">
            <rect width="514" height="315" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
            <rect width="514" height="26" rx="6" fill="#f1f5f9"/>
            <text x="10" y="17" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#64748b">TIKET</text>
            <text x="90" y="17" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#64748b">LOKASI GEDUNG</text>
            <text x="280" y="17" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#64748b">STATUS</text>
            <text x="420" y="17" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#64748b">AKSI</text>

            ${[
              { id: 'LAP-001', loc: 'AC R. 402 Dewi Sartika Lt. 4', st: 'Diproses' },
              { id: 'LAP-004', loc: 'Proyektor Lab 301 KHD', st: 'Menunggu' },
              { id: 'LAP-006', loc: 'Plafon Gypsum UTC Lt. 2', st: 'Tunggu Material' },
              { id: 'LAP-009', loc: 'Sakelar Listrik Rektorat', st: 'Diproses' },
              { id: 'LAP-011', loc: 'Pipa Wastafel Serbaguna', st: 'Selesai' }
            ].map((r, i) => `
              <g transform="translate(0, ${26 + i * 55})">
                <line x1="0" y1="0" x2="514" y2="0" stroke="#f1f5f9" stroke-width="1"/>
                <text x="10" y="24" font-family="'Segoe UI', monospace" font-size="9.5" font-weight="700" fill="#0f172a">${r.id}</text>
                <text x="90" y="24" font-family="'Segoe UI', sans-serif" font-size="9" fill="#0f172a">${r.loc}</text>
                ${renderBadge(280, 10, r.st, r.st === 'Selesai')}
                ${renderButton(420, 10, 80, 22, 'Progres', true)}
              </g>
            `).join('')}
          </g>
        </g>
      </g>
    </g>

    <!-- Screen 3: Kanban Lapangan -->
    <g transform="translate(24, 1050)">
      <rect width="672" height="520" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="672" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">http://kalibra.unj.ac.id/teknisi/kanban (Papan Progres)</text>

      <g transform="translate(16, 40)">
        <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">Papan Progres Kanban Teknisi</text>
        <g transform="translate(0, 30)">
          ${[
            { title: 'Antrean (2)', cards: ['LAP-004 Proyektor', 'LAP-007 Lampu'] },
            { title: 'Dikerjakan (2)', cards: ['LAP-001 AC Split', 'LAP-009 MCB'] },
            { title: 'Material (1)', cards: ['LAP-006 Plafon'] },
            { title: 'Selesai (4)', cards: ['LAP-008 Kran', 'LAP-011 Pipa'] }
          ].map((col, idx) => `
            <g transform="translate(${idx * 160}, 0)">
              <rect width="150" height="420" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
              <rect width="150" height="28" rx="6" fill="#f1f5f9"/>
              <text x="10" y="18" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#0f172a">${col.title}</text>
              <g transform="translate(8, 36)">
                ${col.cards.map((c, cI) => `
                  <g transform="translate(0, ${cI * 70})">
                    <rect width="134" height="60" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.8"/>
                    <text x="8" y="18" font-family="'Segoe UI', monospace" font-size="8.5" font-weight="700" fill="#0f172a">${c}</text>
                    <text x="8" y="32" font-family="'Segoe UI', sans-serif" font-size="7.5" fill="#64748b">Regu 1 HVAC/Listrik</text>
                    ${renderBadge(8, 38, 'Tinggi', true)}
                  </g>
                `).join('')}
              </g>
            </g>
          `).join('')}
        </g>
      </g>
    </g>

    <!-- Screen 4: Modal Update BAP & Helpdesk Teknis -->
    <g transform="translate(24, 1595)">
      <rect width="672" height="510" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="672" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">Modal Selesai Pengerjaan &amp; Helpdesk Teknis BPU</text>

      <g transform="translate(20, 40)">
        <!-- Modal Update Wireframe -->
        <g>
          <rect width="305" height="450" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
          <path d="M 0,6 A 6,6 0 0,1 6,0 L 299,0 A 6,6 0 0,1 305,6 L 305,28 L 0,28 Z" fill="#0f172a"/>
          <text x="10" y="18" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#ffffff">BAP Penyelesaian Tiket LAP-001</text>
          <g transform="translate(10, 40)">
            <text x="0" y="10" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#0f172a">Status: [✓] Tuntas / Selesai</text>
            <text x="0" y="30" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#334155">Material: Freon R32 (0.8kg), Seal Tape</text>
            <text x="0" y="55" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#0f172a">Catatan Perbaikan:</text>
            ${renderInput(0, 65, 285, 45, '', 'Drainase indoor diperbaiki, hembusan dingin normal.')}
            <g transform="translate(0, 130)">
              ${renderPlaceholderBox(0, 0, 285, 75, 'Upload Foto BAP Selesai [X]')}
            </g>
            <g transform="translate(0, 225)">
              ${renderButton(0, 0, 285, 30, 'Simpan &amp; Tutup Tiket', true)}
            </g>
          </g>
        </g>

        <!-- Helpdesk Teknis -->
        <g transform="translate(325, 0)">
          <rect width="305" height="450" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
          <rect width="305" height="28" rx="6" fill="#f1f5f9"/>
          <text x="10" y="18" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="700" fill="#0f172a">Helpdesk Standar K3 BPU</text>
          <g transform="translate(10, 40)">
            <rect width="285" height="50" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
            <text x="8" y="18" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="700" fill="#0f172a">Standar Freon R32 Daikin Split:</text>
            <text x="8" y="34" font-family="'Segoe UI', sans-serif" font-size="8" fill="#334155">Tekanan hisap normal: 120-140 PSI pada 28°C.</text>

            <rect y="60" width="285" height="50" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
            <text x="8" y="78" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="700" fill="#0f172a">Standar K3 Ketinggian:</text>
            <text x="8" y="94" font-family="'Segoe UI', sans-serif" font-size="8" fill="#334155">Wajib harness ganda &amp; tangga kemiringan 75°.</text>

            <g transform="translate(0, 135)">
              ${renderInput(0, 0, 285, 28, '', 'Tanyakan teknis / K3...')}
            </g>
            <g transform="translate(0, 180)">
              ${renderButton(0, 0, 285, 28, 'Kirim Konsultasi', true)}
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>

  <!-- ==================== CLUSTER 4: PORTAL PIMPINAN ==================== -->
  <g transform="translate(2270, 200)">
    <rect width="720" height="2140" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <rect width="720" height="46" rx="12" fill="#0f172a"/>
    <text x="24" y="30" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="800" fill="#ffffff">
      04. PORTAL PIMPINAN (EKSEKUTIF &amp; KEPALA BPU)
    </text>
    <text x="700" y="30" font-family="'Segoe UI', sans-serif" font-size="11" fill="#94a3b8" text-anchor="end">4 Antarmuka</text>

    <!-- Screen 1: Dashboard Eksekutif -->
    <g transform="translate(24, 70)">
      <rect width="672" height="460" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="672" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">http://kalibra.unj.ac.id/pimpinan/dashboard</text>

      ${renderSidebar(130, 434, 'Dashboard', ['Dashboard', 'Laporan Fas', 'Sivitas/Tek', 'Helpdesk'])}
      <g transform="translate(130, 26)">
        ${renderTopbar(542, 'Pimpinan > Dashboard', 'Pimpinan')}
        <g transform="translate(14, 46)">
          <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">Ringkasan Eksekutif Sarpras</text>
          
          <g transform="translate(0, 26)">
            ${renderMetricCard(0, 0, 120, 60, 'LAPORAN MASUK', '248', 'Semester ini')}
            ${renderMetricCard(130, 0, 120, 60, 'PENYELESAIAN', '81.2%', 'Target 75%')}
            ${renderMetricCard(260, 0, 120, 60, 'RESPON RATA2', '1.8 Jam', 'Prima')}
            ${renderMetricCard(390, 0, 124, 60, 'KEPUASAN IKM', '94.6%', 'Rating 4.8★')}
          </g>

          <!-- 2 Mini Charts -->
          <g transform="translate(0, 100)">
            <!-- Bar Chart -->
            <g>
              <rect width="250" height="150" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
              <text x="10" y="18" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#0f172a">Tren Laporan Bulanan</text>
              <g transform="translate(20, 40)">
                <line x1="0" y1="80" x2="200" y2="80" stroke="#cbd5e1" stroke-width="1"/>
                ${[30, 45, 20, 60, 75, 55, 40].map((h, i) => `
                  <rect x="${i * 26 + 10}" y="${80 - h}" width="16" height="${h}" rx="2" fill="#0f172a"/>
                `).join('')}
              </g>
            </g>

            <!-- Donut Chart -->
            <g transform="translate(264, 0)">
              <rect width="250" height="150" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
              <text x="10" y="18" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#0f172a">Kategori Sarana</text>
              <circle cx="65" cy="80" r="40" fill="none" stroke="#0f172a" stroke-width="16"/>
              <circle cx="65" cy="80" r="40" fill="none" stroke="#64748b" stroke-width="16" stroke-dasharray="80 250"/>
              <g transform="translate(130, 50)">
                <text x="0" y="10" font-family="'Segoe UI', sans-serif" font-size="8" fill="#0f172a">■ HVAC (42%)</text>
                <text x="0" y="26" font-family="'Segoe UI', sans-serif" font-size="8" fill="#475569">■ Multimedia (26%)</text>
                <text x="0" y="42" font-family="'Segoe UI', sans-serif" font-size="8" fill="#94a3b8">■ Listrik (16%)</text>
              </g>
            </g>
          </g>

          <!-- Titik Rawan -->
          <g transform="translate(0, 260)">
            <rect width="514" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
            <text x="10" y="18" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#0f172a">Gedung Paling Banyak Melapor:</text>
            <text x="10" y="40" font-family="'Segoe UI', sans-serif" font-size="8" fill="#334155">1. Dewi Sartika (Kampus A): 68 Tiket [===================] (27%)</text>
            <text x="10" y="60" font-family="'Segoe UI', sans-serif" font-size="8" fill="#334155">2. UTC / Lab Terpadu: 54 Tiket [===============] (22%)</text>
            <text x="10" y="80" font-family="'Segoe UI', sans-serif" font-size="8" fill="#334155">3. Ki Hajar Dewantara: 46 Tiket [============] (18%)</text>
          </g>
        </g>
      </g>
    </g>

    <!-- Screen 2: Monitoring Laporan Fasilitas & Ekspor -->
    <g transform="translate(24, 555)">
      <rect width="672" height="470" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="672" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">http://kalibra.unj.ac.id/pimpinan/laporan (Monitoring &amp; Ekspor)</text>

      ${renderSidebar(130, 444, 'Laporan Fas', ['Dashboard', 'Laporan Fas', 'Sivitas/Tek', 'Helpdesk'])}
      <g transform="translate(130, 26)">
        ${renderTopbar(542, 'Pimpinan > Laporan Fasilitas', 'Pimpinan')}
        <g transform="translate(14, 46)">
          <div style="display:flex; justify-content:space-between">
            <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">Monitoring Seluruh Kampus</text>
            ${renderButton(400, 0, 114, 24, '📥 Ekspor PDF/XLS', true)}
          </div>

          <g transform="translate(0, 30)">
            ${renderInput(0, 0, 310, 26, '', 'Filter multi-parameter...')}
            ${renderButton(320, 0, 90, 26, 'Kampus ▾', false)}
            ${renderButton(420, 0, 94, 26, 'Periode ▾', false)}
          </g>

          <g transform="translate(0, 70)">
            <rect width="514" height="315" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
            <rect width="514" height="26" rx="6" fill="#f1f5f9"/>
            <text x="10" y="17" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#64748b">TIKET</text>
            <text x="90" y="17" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#64748b">LOKASI &amp; SARANA</text>
            <text x="280" y="17" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#64748b">TEKNISI</text>
            <text x="420" y="17" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#64748b">STATUS</text>

            ${[
              { id: 'LAP-001', loc: 'Dewi Sartika Lt. 4 (AC)', tek: 'Bambang H.', st: 'Diproses' },
              { id: 'LAP-002', loc: 'Rektorat Lt. 1 (Lampu)', tek: 'Asep S.', st: 'Selesai' },
              { id: 'LAP-003', loc: 'UTC Lt. 2 (Pipa Meluap)', tek: 'Dedi K.', st: 'Selesai' },
              { id: 'LAP-004', loc: 'KHD Lt. 3 (Proyektor)', tek: 'Dedi K.', st: 'Menunggu' },
              { id: 'LAP-008', loc: 'Serbaguna (Wastafel)', tek: 'Joko W.', st: 'Selesai' }
            ].map((r, i) => `
              <g transform="translate(0, ${26 + i * 55})">
                <line x1="0" y1="0" x2="514" y2="0" stroke="#f1f5f9" stroke-width="1"/>
                <text x="10" y="24" font-family="'Segoe UI', monospace" font-size="9.5" font-weight="700" fill="#0f172a">${r.id}</text>
                <text x="90" y="24" font-family="'Segoe UI', sans-serif" font-size="9" fill="#0f172a">${r.loc}</text>
                <text x="280" y="24" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#475569">${r.tek}</text>
                ${renderBadge(420, 10, r.st, r.st === 'Selesai')}
              </g>
            `).join('')}
          </g>
        </g>
      </g>
    </g>

    <!-- Screen 3 & 4: Sivitas & Helpdesk Eksekutif -->
    <g transform="translate(24, 1050)">
      <rect width="672" height="1055" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="672" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">Direktori Pengguna &amp; Helpdesk Eksekutif Pimpinan</text>

      <!-- Direktori Pengguna -->
      <g transform="translate(20, 40)">
        <rect width="632" height="460" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <text x="16" y="24" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">Direktori Sivitas &amp; Pengawasan Teknisi (/pimpinan/users)</text>
        <g transform="translate(16, 40)">
          ${renderButton(0, 0, 140, 26, 'Tim Teknisi (8)', true)}
          ${renderButton(150, 0, 160, 26, 'Sivitas Pelapor (1.240)', false)}
        </g>
        <g transform="translate(16, 80)">
          ${[
            { n: 'Bambang Haryanto', reg: 'Regu 1 HVAC', load: '2 Aktif', rate: '★ 4.9' },
            { n: 'Asep Saepudin', reg: 'Regu 1 Listrik', load: '1 Aktif', rate: '★ 4.8' },
            { n: 'Dedi Kurniawan', reg: 'Regu 2 Multimedia', load: '3 Aktif', rate: '★ 4.7' },
            { n: 'Joko Widodo', reg: 'Regu 2 Plumbing', load: '1 Aktif', rate: '★ 5.0' },
            { n: 'Wawan Setiawan', reg: 'Regu Sipil & Mebel', load: '2 Aktif', rate: '★ 4.8' }
          ].map((tek, idx) => `
            <g transform="translate(0, ${idx * 68})">
              <rect width="600" height="58" rx="4" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.8"/>
              <text x="10" y="24" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#0f172a">${tek.n}</text>
              <text x="10" y="40" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#64748b">${tek.reg}</text>
              <text x="320" y="28" font-family="'Segoe UI', sans-serif" font-size="9" fill="#0f172a">Beban: ${tek.load}</text>
              <text x="480" y="28" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#0f172a">${tek.rate}</text>
            </g>
          `).join('')}
        </g>
      </g>

      <!-- Helpdesk Eksekutif -->
      <g transform="translate(20, 530)">
        <rect width="632" height="490" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <text x="16" y="24" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">Helpdesk Layanan Eksekutif (/pimpinan/ai-chat)</text>
        <g transform="translate(16, 40)">
          <rect width="600" height="70" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
          <text x="10" y="22" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="700" fill="#0f172a">Konsultasi Eksekutif Sarpras BPU:</text>
          <text x="10" y="40" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#334155">Tanyakan tren anggaran pemeliharaan, efisiensi penanganan, atau prediksi peremajaan AC.</text>

          <g transform="translate(100, 85)">
            <rect width="500" height="35" rx="5" fill="#0f172a"/>
            <text x="10" y="22" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#ffffff">Apa rekomendasi pemeliharaan sarpras semester depan?</text>
          </g>

          <g transform="translate(0, 130)">
            <rect width="600" height="150" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
            <text x="10" y="22" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="700" fill="#0f172a">Rekomendasi Strategis Data-Driven:</text>
            <text x="10" y="42" font-family="'Segoe UI', sans-serif" font-size="8" fill="#334155">1. Servis AC massal libur semester (42% anggaran terserap HVAC Dewi Sartika).</text>
            <text x="10" y="62" font-family="'Segoe UI', sans-serif" font-size="8" fill="#334155">2. Standardisasi kabel HDMI berkepang tebal di seluruh ruang kuliah (tekan komplain 26%).</text>
            <text x="10" y="82" font-family="'Segoe UI', sans-serif" font-size="8" fill="#334155">3. Tambah buffer stock kapasitor &amp; sakelar di gudang BPU untuk memangkas SLA.</text>
          </g>

          <g transform="translate(0, 310)">
            ${renderInput(0, 0, 480, 30, '', 'Tanyakan metrik KPI / evaluasi anggaran...')}
            ${renderButton(490, 0, 110, 30, 'Kirim', true)}
          </g>
        </g>
      </g>
    </g>
  </g>

  <!-- ==================== CLUSTER 5: PORTAL SUPER ADMIN ==================== -->
  <g transform="translate(3010, 200)">
    <rect width="770" height="2140" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <rect width="770" height="46" rx="12" fill="#0f172a"/>
    <text x="24" y="30" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="800" fill="#ffffff">
      05. PORTAL SUPER ADMIN (PENGENDALI SISTEM)
    </text>
    <text x="746" y="30" font-family="'Segoe UI', sans-serif" font-size="11" fill="#94a3b8" text-anchor="end">4 Antarmuka</text>

    <!-- Screen 1: Dashboard Overview Global -->
    <g transform="translate(24, 70)">
      <rect width="722" height="460" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="722" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">http://kalibra.unj.ac.id/dashboard/overview</text>

      ${renderSidebar(130, 434, 'Dashboard', ['Dashboard', 'Laporan Fas', 'Kanban', 'Sivitas/Tek', 'Helpdesk'])}
      <g transform="translate(130, 26)">
        ${renderTopbar(592, 'Dashboard > Overview', 'Admin')}
        <g transform="translate(14, 46)">
          <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">Pusat Operasional Tata Kelola</text>
          
          <g transform="translate(0, 26)">
            ${renderMetricCard(0, 0, 130, 60, 'BUTUH DISPOSISI', '18', 'Antrean')}
            ${renderMetricCard(140, 0, 130, 60, 'PENGERJAAN', '42', 'Aktif')}
            ${renderMetricCard(280, 0, 130, 60, 'TUNGGU MATERIAL', '6', 'Gudang')}
            ${renderMetricCard(420, 0, 144, 60, 'OVERDUE >3 HARI', '2', 'Eskalasi')}
          </g>

          <!-- Area Chart -->
          <g transform="translate(0, 100)">
            <rect width="564" height="150" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
            <text x="10" y="18" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#0f172a">Volume Laporan Masuk vs Selesai (30 Hari)</text>
            <g transform="translate(20, 35)">
              <polygon points="0,80 50,55 100,65 150,40 200,50 250,25 300,35 350,15 400,30 450,10 500,20 500,80" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.5"/>
            </g>
          </g>

          <!-- Activity logs -->
          <g transform="translate(0, 260)">
            <rect width="564" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
            <text x="10" y="18" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#0f172a">Log Aktivitas Sistem:</text>
            <text x="10" y="38" font-family="'Segoe UI', sans-serif" font-size="8" fill="#334155">• 11:15 - Teknisi Bambang selesaikan LAP-001 (AC Dewi Sartika)</text>
            <text x="10" y="56" font-family="'Segoe UI', sans-serif" font-size="8" fill="#334155">• 10:48 - Admin mendisposisi LAP-004 ke Regu 2 Audio Visual</text>
            <text x="10" y="74" font-family="'Segoe UI', sans-serif" font-size="8" fill="#334155">• 09:30 - Sivitas Ahmad Fauzi membuat pengaduan AC bocor</text>
          </g>
        </g>
      </g>
    </g>

    <!-- Screen 2: Kelola Laporan Fasilitas & Modal Disposisi -->
    <g transform="translate(24, 555)">
      <rect width="722" height="470" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="722" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">http://kalibra.unj.ac.id/dashboard/product (CRUD Laporan &amp; Disposisi)</text>

      ${renderSidebar(130, 444, 'Laporan Fas', ['Dashboard', 'Laporan Fas', 'Kanban', 'Sivitas/Tek', 'Helpdesk'])}
      <g transform="translate(130, 26)">
        ${renderTopbar(592, 'Admin > Kelola Laporan', 'Admin')}
        <g transform="translate(14, 46)">
          <div style="display:flex; justify-content:space-between">
            <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">Master Laporan Fasilitas</text>
            ${renderButton(450, 0, 114, 24, '+ Input Tiket', true)}
          </div>

          <g transform="translate(0, 30)">
            <rect width="564" height="355" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
            <rect width="564" height="26" rx="6" fill="#f1f5f9"/>
            <text x="10" y="17" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#64748b">TIKET</text>
            <text x="90" y="17" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#64748b">PELAPOR</text>
            <text x="240" y="17" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#64748b">LOKASI</text>
            <text x="400" y="17" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#64748b">TEKNISI</text>
            <text x="500" y="17" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#64748b">AKSI</text>

            ${[
              { id: 'LAP-001', pel: 'Ahmad F.', loc: 'Dewi Sartika Lt. 4', tek: 'Bambang H.' },
              { id: 'LAP-003', pel: 'Satpam UTC', loc: 'Pipa Air UTC Lt. 2', tek: 'Belum Ada' },
              { id: 'LAP-004', pel: 'Dr. Hendra', loc: 'Proyektor KHD', tek: 'Dedi K.' },
              { id: 'LAP-005', pel: 'Siti Sarah', loc: 'Pintu Ruang Sidang', tek: 'Wawan S.' }
            ].map((r, i) => `
              <g transform="translate(0, ${26 + i * 45})">
                <line x1="0" y1="0" x2="564" y2="0" stroke="#f1f5f9" stroke-width="1"/>
                <text x="10" y="24" font-family="'Segoe UI', monospace" font-size="9" font-weight="700" fill="#0f172a">${r.id}</text>
                <text x="90" y="24" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#0f172a">${r.pel}</text>
                <text x="240" y="24" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="#475569">${r.loc}</text>
                <text x="400" y="24" font-family="'Segoe UI', sans-serif" font-size="8.5" fill="${r.tek.includes('Belum') ? '#dc2626' : '#0f172a'}">${r.tek}</text>
                ${renderButton(500, 10, 56, 20, 'Disposisi', true)}
              </g>
            `).join('')}

            <!-- Floating Modal Disposisi -->
            <g transform="translate(240, 120)">
              <rect width="310" height="220" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.1))"/>
              <path d="M 0,6 A 6,6 0 0,1 6,0 L 304,0 A 6,6 0 0,1 310,6 L 310,24 L 0,24 Z" fill="#0f172a"/>
              <text x="10" y="16" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#ffffff">Disposisi LAP-003</text>
              <g transform="translate(10, 32)">
                <text x="0" y="10" font-family="'Segoe UI', sans-serif" font-size="7.5" fill="#475569">Pilih Regu:</text>
                ${renderInput(0, 14, 290, 24, '', 'Regu 2: Plumbing & Sanitasi')}
                <text x="0" y="52" font-family="'Segoe UI', sans-serif" font-size="7.5" fill="#475569">Pilih Teknisi:</text>
                ${renderInput(0, 56, 290, 24, '', 'Joko Widodo (Plumbing)')}
                <text x="0" y="94" font-family="'Segoe UI', sans-serif" font-size="7.5" fill="#475569">Catatan Instruksi:</text>
                ${renderInput(0, 98, 290, 30, '', 'Tutup stop kran utama lantai 2!')}
                <g transform="translate(0, 140)">
                  ${renderButton(0, 0, 70, 24, 'Batal', false)}
                  ${renderButton(180, 0, 110, 24, 'Kirim Disposisi', true)}
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>

    <!-- Screen 3: Kanban & CRUD User -->
    <g transform="translate(24, 1050)">
      <rect width="722" height="1055" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <rect width="722" height="26" rx="8" fill="#e2e8f0"/>
      <text x="14" y="17" font-family="'Segoe UI', monospace" font-size="9" fill="#475569">Papan Kanban Operasional &amp; Manajemen Pengguna (CRUD User)</text>

      <!-- Sub-screen: Kanban Global -->
      <g transform="translate(20, 40)">
        <rect width="682" height="340" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <text x="16" y="24" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">Papan Progres Kanban Multi-Regu (/dashboard/kanban)</text>
        <g transform="translate(16, 40)">
          ${[
            { title: 'Antrean (18)', cards: ['LAP-003 Pipa Meluap', 'LAP-004 Proyektor'] },
            { title: 'Diproses (42)', cards: ['LAP-001 AC Dewi Sartika', 'LAP-009 MCB'] },
            { title: 'Material (6)', cards: ['LAP-006 Plafon Gypsum'] },
            { title: 'Selesai (188)', cards: ['LAP-002 Lampu Rektorat', 'LAP-008 Kran'] }
          ].map((col, idx) => `
            <g transform="translate(${idx * 165}, 0)">
              <rect width="155" height="270" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
              <text x="8" y="18" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="700" fill="#0f172a">${col.title}</text>
              <g transform="translate(6, 28)">
                ${col.cards.map((c, i) => `
                  <g transform="translate(0, ${i * 65})">
                    <rect width="143" height="55" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="0.8"/>
                    <text x="6" y="18" font-family="'Segoe UI', monospace" font-size="8" font-weight="700" fill="#0f172a">${c}</text>
                    <text x="6" y="32" font-family="'Segoe UI', sans-serif" font-size="7" fill="#64748b">Otoritas Super Admin</text>
                  </g>
                `).join('')}
              </g>
            </g>
          `).join('')}
        </g>
      </g>

      <!-- Sub-screen: CRUD Pengguna & Tambah Teknisi -->
      <g transform="translate(20, 405)">
        <rect width="682" height="615" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <div style="display:flex; justify-content:space-between">
          <text x="16" y="24" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">Manajemen Pengguna &amp; Teknisi (/dashboard/users)</text>
        </div>
        <g transform="translate(16, 40)">
          <div style="display:flex; justify-content:space-between">
            ${renderInput(0, 0, 360, 26, '', 'Cari akun civitas, NIM, NIP, atau teknisi...')}
            ${renderButton(370, 0, 130, 26, 'Filter Role ▾', false)}
            ${renderButton(510, 0, 140, 26, '+ Tambah Teknisi', true)}
          </div>
        </g>

        <!-- User table rows -->
        <g transform="translate(16, 80)">
          <rect width="650" height="260" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
          <rect width="650" height="24" rx="5" fill="#f1f5f9"/>
          <text x="10" y="16" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="700" fill="#64748b">NAMA &amp; EMAIL</text>
          <text x="240" y="16" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="700" fill="#64748b">ROLE</text>
          <text x="360" y="16" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="700" fill="#64748b">STATUS</text>
          <text x="480" y="16" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="700" fill="#64748b">LOGIN</text>
          <text x="590" y="16" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="700" fill="#64748b">AKSI</text>

          ${[
            { n: 'Ahmad Fauzi (Mhs)', e: 'ahmad_1519625001@mhs.unj.ac.id', r: 'Pelapor', st: 'Aktif' },
            { n: 'Bambang Haryanto', e: 'bambang.h@unj.ac.id', r: 'Teknisi', st: 'Aktif' },
            { n: 'Dr. Hendra Saputra', e: 'hendra_ft@unj.ac.id', r: 'Pelapor', st: 'Aktif' },
            { n: 'Prof. Suyatno', e: 'pimpinan.bpu@unj.ac.id', r: 'Pimpinan', st: 'Aktif' }
          ].map((u, i) => `
            <g transform="translate(0, ${24 + i * 46})">
              <line x1="0" y1="0" x2="650" y2="0" stroke="#f1f5f9" stroke-width="1"/>
              <text x="10" y="22" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#0f172a">${u.n}</text>
              <text x="10" y="34" font-family="'Segoe UI', sans-serif" font-size="7.5" fill="#64748b">${u.e}</text>
              ${renderBadge(240, 10, u.r, u.r === 'Pimpinan')}
              ${renderBadge(360, 10, u.st, true)}
              <text x="480" y="24" font-family="'Segoe UI', sans-serif" font-size="8" fill="#64748b">Hari ini</text>
              <g transform="translate(590, 10)">
                <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="10" fill="#0f172a">✏️</text>
                <text x="20" y="14" font-family="'Segoe UI', sans-serif" font-size="10" fill="#dc2626">🗑️</text>
              </g>
            </g>
          `).join('')}
        </g>

        <!-- Form Tambah Teknisi Subcard -->
        <g transform="translate(16, 355)">
          <rect width="650" height="235" rx="5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
          <text x="14" y="22" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">Form Pendaftaran Akun Teknisi Baru (Admin)</text>
          <g transform="translate(14, 34)">
            ${renderInput(0, 0, 300, 24, 'NIP / NIK Pegawai', '199105182018031006')}
            ${renderInput(320, 0, 300, 24, 'Nama Lengkap Teknisi', 'M. Rizky Pratama, A.Md.')}
            <g transform="translate(0, 48)">
              ${renderInput(0, 0, 300, 24, 'Divisi / Regu', 'Regu Wilayah: Kampus B (FIK)')}
              ${renderInput(320, 0, 300, 24, 'Email Resmi UNJ', 'rizky.teknisi@unj.ac.id')}
            </g>
            <g transform="translate(0, 115)">
              ${renderButton(460, 0, 160, 28, 'Daftarkan Teknisi ➔', true)}
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>
</svg>`;

  await saveSvgAndPng('wireframe-00-all-screens-master', svgContent);
}
