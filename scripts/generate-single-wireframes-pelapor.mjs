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

const pelaporMenu = [
  'Dashboard',
  'Buat Laporan',
  'Riwayat Laporan',
  'Helpdesk Layanan',
  'Feedback Layanan',
  'Notifikasi',
  'Profil Saya'
];

// Screen 05: Dashboard Pelapor
export async function generateScreen05() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Dashboard', pelaporMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Pelapor > Dashboard', 'Sivitas Pelapor', 'Ahmad Fauzi')}
      
      <g transform="translate(32, 70)">
        <!-- Welcome Banner -->
        <rect width="${CONTENT_W - 64}" height="100" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <g transform="translate(28, 24)">
          <text x="0" y="24" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
            Selamat Datang di KALIBRA, Ahmad Fauzi 👋
          </text>
          <text x="0" y="48" font-family="'Segoe UI', sans-serif" font-size="13" fill="#64748b">
            NIM: 1519625001 • S1 Pendidikan Vokasional Teknik Elektro • Fakultas Teknik (Kampus A Rawamangun)
          </text>
        </g>
        ${renderButton(CONTENT_W - 270, 30, 180, 44, '+ Buat Pengaduan', true)}

        <!-- 3 Large Metric Cards -->
        <g transform="translate(0, 120)">
          ${renderMetricCard(0, 0, (CONTENT_W - 96) / 3, 100, 'TOTAL LAPORAN SAYA', '7', 'Akumulasi seluruh semester aktif')}
          ${renderMetricCard((CONTENT_W - 96) / 3 + 16, 0, (CONTENT_W - 96) / 3, 100, 'SEDANG DITANGANI TEKNISI', '2', 'Proses perbaikan lapangan aktif')}
          ${renderMetricCard(((CONTENT_W - 96) / 3) * 2 + 32, 0, (CONTENT_W - 96) / 3, 100, 'TELAH TUNTAS SELESAI', '5', '100% Selesai diverifikasi')}
        </g>

        <!-- Active Tracker Large Widget -->
        <g transform="translate(0, 240)">
          <rect width="${CONTENT_W - 64}" height="250" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <g transform="translate(28, 24)">
            <text x="0" y="20" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="900" fill="#0f172a">
              Pantau Langsung: Laporan Terkini Anda
            </text>
            <text x="0" y="42" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#64748b">
              ID Tiket: <tspan font-family="'Segoe UI', monospace" font-weight="800">LAP-2026-001</tspan> • AC Ruang 402 Dewi Sartika Lt. 4 (Tidak Dingin &amp; Menetes)
            </text>
            ${renderBadge(CONTENT_W - 320, 14, 'STATUS: SEDANG DIKERJAKAN', true)}

            <!-- Stepper -->
            <g transform="translate(40, 75)">
              <line x1="40" y1="24" x2="${CONTENT_W - 220}" y2="24" stroke="#cbd5e1" stroke-width="3"/>
              <line x1="40" y1="24" x2="${(CONTENT_W - 220) * 0.68}" y2="24" stroke="#0f172a" stroke-width="3"/>

              ${[
                { t: 'Laporan Masuk', time: '08:30 WIB', st: '✓' },
                { t: 'Disposisi BPU', time: '09:15 WIB', st: '✓' },
                { t: 'Tindakan Lapangan', time: 'Sedang Berlangsung', st: '●' },
                { t: 'Selesai & Review', time: 'Estimasi 15:00', st: '○' }
              ].map((s, idx) => {
                const stepX = 40 + idx * (((CONTENT_W - 260) / 3));
                return `
                  <g transform="translate(${stepX}, 0)">
                    <circle cx="0" cy="24" r="16" fill="${s.st === '○' ? '#ffffff' : '#0f172a'}" stroke="#0f172a" stroke-width="2"/>
                    <text x="0" y="30" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="900" fill="${s.st === '○' ? '#0f172a' : '#ffffff'}" text-anchor="middle">${s.st}</text>
                    <text x="0" y="58" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a" text-anchor="middle">${s.t}</text>
                    <text x="0" y="74" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b" text-anchor="middle">${s.time}</text>
                  </g>
                `;
              }).join('')}
            </g>

            <!-- Tech Note -->
            <g transform="translate(0, 160)">
              <rect width="${CONTENT_W - 120}" height="44" rx="6" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
              <text x="16" y="27" font-family="'Segoe UI', sans-serif" font-size="12" fill="#334155">
                👨‍🔧 Teknisi Bertugas: <tspan font-weight="800">Bambang Haryanto (Regu 1 HVAC BPU)</tspan> • Catatan: "Pengisian freon R32 selesai, running test 30 menit."
              </text>
              ${renderButton(CONTENT_W - 270, 8, 130, 28, 'Lihat Detail Tiket', false)}
            </g>
          </g>
        </g>

        <!-- History Table Preview -->
        <g transform="translate(0, 510)">
          <text x="0" y="20" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="900" fill="#0f172a">
            Riwayat Pengaduan Fasilitas Anda
          </text>
          
          <g transform="translate(0, 34)">
            <rect width="${CONTENT_W - 64}" height="310" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
            <rect width="${CONTENT_W - 64}" height="40" rx="8" fill="#f1f5f9"/>
            <text x="24" y="25" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">ID TIKET</text>
            <text x="170" y="25" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">TANGGAL</text>
            <text x="320" y="25" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">FASILITAS &amp; LOKASI RUANG</text>
            <text x="820" y="25" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">KATEGORI</text>
            <text x="1080" y="25" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">STATUS KERJA</text>
            <text x="1350" y="25" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">AKSI</text>

            ${[
              { id: 'LAP-2026-001', tgl: '13 Nov 2026', loc: 'AC Ruang 402 Gedung Dewi Sartika Lt. 4', cat: 'HVAC / AC Split', st: 'Sedang Diproses' },
              { id: 'LAP-2026-004', tgl: '10 Nov 2026', loc: 'Port HDMI Proyektor LCD Lab 301 KHD', cat: 'Multimedia Audio Visual', st: 'Sedang Diproses' },
              { id: 'LAP-2026-008', tgl: '04 Nov 2026', loc: 'Kran Wastafel Toilet Pria Patah Lt. 1', cat: 'Plumbing & Sanitasi', st: 'Tuntas Selesai' },
              { id: 'LAP-2026-012', tgl: '28 Okt 2026', loc: 'Lampu LED Koridor Barat Padam 3 Titik', cat: 'Kelistrikan Penerangan', st: 'Tuntas Selesai' }
            ].map((r, i) => `
              <g transform="translate(0, ${40 + i * 62})">
                <line x1="0" y1="0" x2="${CONTENT_W - 64}" y2="0" stroke="#f1f5f9" stroke-width="1"/>
                <text x="24" y="34" font-family="'Segoe UI', monospace" font-size="12.5" font-weight="800" fill="#0f172a">${r.id}</text>
                <text x="170" y="34" font-family="'Segoe UI', sans-serif" font-size="12" fill="#64748b">${r.tgl}</text>
                <text x="320" y="34" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="700" fill="#0f172a">${r.loc}</text>
                <text x="820" y="34" font-family="'Segoe UI', sans-serif" font-size="12" fill="#475569">${r.cat}</text>
                ${renderBadge(1080, 18, r.st, r.st.includes('Selesai'))}
                ${renderButton(1350, 16, 120, 30, 'Rincian Tiket', false)}
              </g>
            `).join('')}
          </g>
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '05', 'Dashboard Pelapor Sivitas', 'kalibra.unj.ac.id/pelapor/dashboard')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/pelapor/dashboard', content)}
</svg>`;

  await saveScreenPng('05-pelapor-dashboard', svg);
}

// Screen 06: Form Buat Laporan Stepper
export async function generateScreen06() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Buat Laporan', pelaporMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Pelapor > Buat Laporan Fasilitas Baru', 'Sivitas Pelapor', 'Ahmad Fauzi')}
      
      <g transform="translate(32, 70)">
        <text x="0" y="24" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
          Formulir Pengaduan Kerusakan Sarana Kampus
        </text>
        <text x="0" y="48" font-family="'Segoe UI', sans-serif" font-size="13" fill="#64748b">
          Lengkapi data kerusakan fasilitas fisik secara presisi agar teknisi BPU dapat segera membawa suku cadang yang tepat.
        </text>

        <!-- Stepper Indicator Header -->
        <g transform="translate(0, 65)">
          <rect width="${CONTENT_W - 64}" height="54" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="50" y="33" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">① Titik Lokasi Gedung</text>
          <line x1="250" y1="27" x2="400" y2="27" stroke="#cbd5e1" stroke-width="2"/>
          <text x="470" y="33" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">② Kategori &amp; Urgensi</text>
          <line x1="680" y1="27" x2="830" y2="27" stroke="#cbd5e1" stroke-width="2"/>
          <text x="900" y="33" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="900" fill="#2563eb">③ Unggah Foto &amp; Gejala</text>
          <line x1="1130" y1="27" x2="1280" y2="27" stroke="#cbd5e1" stroke-width="2"/>
          <text x="1350" y="33" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="600" fill="#94a3b8">④ Review &amp; Kirim Tiket</text>
        </g>

        <!-- 2 Columns Form Area -->
        <g transform="translate(0, 140)">
          <!-- Left Column -->
          <g>
            <rect width="${(CONTENT_W - 80) / 2}" height="590" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
            <text x="24" y="34" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="800" fill="#0f172a">Lokasi &amp; Klasifikasi Kerusakan</text>

            <g transform="translate(24, 65)">
              <text x="0" y="-6" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">Wilayah Kampus *</text>
              <rect width="${(CONTENT_W - 80) / 2 - 48}" height="42" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="16" y="26" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#0f172a">Kampus A Rawamangun (Pusat Rektorat)</text>
              <text x="${(CONTENT_W - 80) / 2 - 80}" y="26" font-family="'Segoe UI', sans-serif" font-size="12" fill="#64748b">▼</text>
            </g>

            <g transform="translate(24, 145)">
              <text x="0" y="-6" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">Nama Gedung Perkuliahan / Lab *</text>
              <rect width="${(CONTENT_W - 80) / 2 - 48}" height="42" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="16" y="26" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#0f172a">Gedung Dewi Sartika (Gedung Kuliah Bersama)</text>
              <text x="${(CONTENT_W - 80) / 2 - 80}" y="26" font-family="'Segoe UI', sans-serif" font-size="12" fill="#64748b">▼</text>
            </g>

            <g transform="translate(24, 225)">
              ${renderInput(0, 0, ((CONTENT_W - 80) / 2 - 64) / 2, 42, 'Lantai Gedung *', 'Lantai 4')}
              ${renderInput(((CONTENT_W - 80) / 2 - 64) / 2 + 16, 0, ((CONTENT_W - 80) / 2 - 64) / 2, 42, 'Nomor Ruangan / Titik *', 'Ruang Kuliah 402')}
            </g>

            <g transform="translate(24, 305)">
              <text x="0" y="-6" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">Kategori Kerusakan Sarana *</text>
              <rect width="${(CONTENT_W - 80) / 2 - 48}" height="42" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="16" y="26" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#0f172a">AC &amp; Pendingin Ruangan (HVAC)</text>
              <text x="${(CONTENT_W - 80) / 2 - 80}" y="26" font-family="'Segoe UI', sans-serif" font-size="12" fill="#64748b">▼</text>
            </g>

            <g transform="translate(24, 395)">
              <text x="0" y="-6" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">Tingkat Urgensi Penanganan *</text>
              <g transform="translate(0, 8)">
                ${renderBadge(0, 0, '🟢 Rendah (Kosmetik / Ringan)', false)}
                ${renderBadge(180, 0, '🟡 Sedang (Standar)', false)}
                ${renderBadge(320, 0, '🔴 Tinggi (Mengganggu Kuliah)', true)}
                ${renderBadge(515, 0, '⚠️ Darurat (Bahaya)', false)}
              </g>
              <text x="0" y="45" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
                *Tingkat "Tinggi" akan diprioritaskan regu siaga dalam tempo &lt; 2 jam kerja.
              </text>
            </g>
          </g>

          <!-- Right Column -->
          <g transform="translate(${(CONTENT_W - 80) / 2 + 16}, 0)">
            <rect width="${(CONTENT_W - 80) / 2}" height="590" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
            <text x="24" y="34" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="800" fill="#0f172a">Foto Dokumentasi &amp; Gejala Kerusakan</text>

            <g transform="translate(24, 65)">
              ${renderInput(0, 0, (CONTENT_W - 80) / 2 - 48, 42, 'Judul Singkat Pengaduan *', 'AC R. 402 bocor dan tidak berhembus dingin')}
            </g>

            <g transform="translate(24, 145)">
              <text x="0" y="-6" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">Deskripsi Detail Gejala Fisik *</text>
              <rect width="${(CONTENT_W - 80) / 2 - 48}" height="100" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="16" y="26" font-family="'Segoe UI', sans-serif" font-size="12" fill="#0f172a">
                Unit indoor AC sebelah kiri mengeluarkan tetesan air terus-menerus ke meja mahasiswa.
              </text>
              <text x="16" y="48" font-family="'Segoe UI', sans-serif" font-size="12" fill="#0f172a">
                Hembusan kipas hanya mengeluarkan angin hangat dan timbul bunyi dengung kompresor.
              </text>
            </g>

            <!-- Large Photo Upload Box with X -->
            <g transform="translate(24, 275)">
              <text x="0" y="-6" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">Unggah Foto Bukti Kerusakan Fisik *</text>
              ${renderPlaceholderBox(0, 0, (CONTENT_W - 80) / 2 - 48, 160, 'Unggah Foto Bukti Kerusakan (JPG / PNG Maks 5MB) [X]')}
              <text x="${((CONTENT_W - 80) / 2 - 48) / 2}" y="140" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b" text-anchor="middle">
                Tarik file ke kotak di atas atau klik untuk mengambil foto langsung dari kamera ponsel.
              </text>
            </g>

            <g transform="translate(24, 465)">
              <rect width="${(CONTENT_W - 80) / 2 - 48}" height="50" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
              <text x="16" y="30" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#334155">
                🛡️ Laporan resmi Anda akan langsung tersinkronisasi ke dashboard disposisi BPU UNJ.
              </text>
            </g>
          </g>
        </g>

        <!-- Stepper Action Buttons -->
        <g transform="translate(0, 750)">
          ${renderButton(0, 0, 160, 46, 'Kembali', false)}
          ${renderButton(CONTENT_W - 274, 0, 210, 46, 'Kirim Laporan Pengaduan ➔', true)}
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '06', 'Formulir Pengaduan Sarana (Stepper 4-Langkah)', 'kalibra.unj.ac.id/pelapor/buat-laporan')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/pelapor/buat-laporan', content)}
</svg>`;

  await saveScreenPng('06-pelapor-buat-laporan', svg);
}

// Screen 07: Riwayat Laporan Pengaduan
export async function generateScreen07() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Riwayat Laporan', pelaporMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Pelapor > Riwayat Pengaduan Saya', 'Sivitas Pelapor', 'Ahmad Fauzi')}
      
      <g transform="translate(32, 70)">
        <div style="display:flex; justify-content:space-between">
          <text x="0" y="24" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
            Riwayat Seluruh Pengaduan Fasilitas Anda
          </text>
          ${renderButton(CONTENT_W - 270, 0, 180, 40, '+ Buat Pengaduan Baru', true)}
        </div>
        <text x="0" y="48" font-family="'Segoe UI', sans-serif" font-size="13" fill="#64748b">
          Pantau progres penanganan, catatan teknisi, dan riwayat penyelesaian seluruh tiket sarpras kampus Anda.
        </text>

        <!-- Filter Bar -->
        <g transform="translate(0, 65)">
          ${renderInput(0, 0, 520, 40, '', 'Cari nomor tiket, nama fasilitas, atau gedung...')}
          ${renderButton(535, 0, 180, 40, 'Status: Semua Tiket ▾', false)}
          ${renderButton(730, 0, 180, 40, 'Kategori: Semua ▾', false)}
          ${renderButton(925, 0, 180, 40, 'Urutkan: Terkini ▾', false)}
        </g>

        <!-- Ticket Cards List -->
        <g transform="translate(0, 125)">
          ${[
            { id: 'LAP-2026-001', tgl: '13 Nov 2026, 08:30 WIB', title: 'AC Ruang 402 Tidak Dingin & Bocor Air Menetes', loc: 'Kampus A • Gedung Dewi Sartika Lt. 4, R. 402', cat: 'HVAC / AC', st: 'Sedang Diproses', tek: 'Bambang H. (Regu 1 HVAC)' },
            { id: 'LAP-2026-004', tgl: '10 Nov 2026, 13:15 WIB', title: 'Port HDMI Proyektor LCD Mati Total di Lab Komputer 301', loc: 'Kampus A • Gedung Ki Hajar Dewantara Lt. 3', cat: 'Multimedia Audio Visual', st: 'Sedang Diproses', tek: 'Dedi K. (Regu 2 Audio Visual)' },
            { id: 'LAP-2026-008', tgl: '04 Nov 2026, 09:00 WIB', title: 'Kran Wastafel Toilet Pria Patah Mengalirkan Air Deras', loc: 'Kampus A • Gedung Serbaguna Lt. 1', cat: 'Plumbing & Sanitasi', st: 'Tuntas Selesai', tek: 'Joko Widodo (Regu Plumbing)' },
            { id: 'LAP-2026-012', tgl: '28 Okt 2026, 11:20 WIB', title: 'Lampu LED Koridor Barat Padam 3 Titik Ruang Kuliah', loc: 'Kampus A • Gedung UTC Lt. 2 Koridor Barat', cat: 'Kelistrikan', st: 'Tuntas Selesai', tek: 'Asep Saepudin (Regu 1 Listrik)' },
            { id: 'LAP-2026-015', tgl: '19 Okt 2026, 14:00 WIB', title: 'Engsel Pintu Ruang Sidang Pascasarjana Macet Total', loc: 'Kampus A • Gedung Pascasarjana Lt. 3', cat: 'Mebel / Pintu', st: 'Tuntas Selesai', tek: 'Wawan S. (Regu Sipil)' }
          ].map((item, idx) => `
            <g transform="translate(0, ${idx * 125})">
              <rect width="${CONTENT_W - 64}" height="110" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="24" y="32" font-family="'Segoe UI', monospace" font-size="14" font-weight="900" fill="#0f172a">${item.id}</text>
              <text x="170" y="32" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#64748b">• Dilaporkan: ${item.tgl}</text>
              ${renderBadge(CONTENT_W - 240, 16, item.st, item.st.includes('Selesai'))}

              <text x="24" y="62" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="800" fill="#0f172a">${item.title}</text>
              <text x="24" y="86" font-family="'Segoe UI', sans-serif" font-size="12" fill="#475569">📍 ${item.loc} • Kategori: ${item.cat}</text>

              <line x1="24" y1="96" x2="${CONTENT_W - 88}" y2="96" stroke="#f1f5f9" stroke-width="1"/>
              ${renderButton(CONTENT_W - 200, 58, 120, 32, 'Rincian Tiket', false)}
            </g>
          `).join('')}
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '07', 'Riwayat Pengaduan Sivitas', 'kalibra.unj.ac.id/pelapor/riwayat')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/pelapor/riwayat', content)}
</svg>`;

  await saveScreenPng('07-pelapor-riwayat-laporan', svg);
}

// Screen 08: Feedback & Rating Layanan
export async function generateScreen08() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Feedback Layanan', pelaporMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Pelapor > Feedback & Evaluasi Layanan', 'Sivitas Pelapor', 'Ahmad Fauzi')}
      
      <g transform="translate(32, 70)">
        <text x="0" y="24" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
          Penilaian &amp; Evaluasi Mutu Layanan Sarpras
        </text>
        <text x="0" y="48" font-family="'Segoe UI', sans-serif" font-size="13" fill="#64748b">
          Beri ulasan dan rating hasil pekerjaan teknisi BPU UNJ untuk menjaga mutu sarana dan akuntabilitas universitas.
        </text>

        <!-- Tabs -->
        <g transform="translate(0, 65)">
          ${renderButton(0, 0, 180, 36, 'Form Penilaian Layanan', true)}
          ${renderButton(195, 0, 200, 36, 'Riwayat Feedback Saya (3)', false)}
        </g>

        <!-- Feedback Form Container -->
        <g transform="translate(0, 120)">
          <rect width="${CONTENT_W - 64}" height="660" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          
          <g transform="translate(32, 30)">
            <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="800" fill="#0f172a">
              Pilih Tiket Selesai yang Ingin Dievaluasi:
            </text>

            <g transform="translate(0, 30)">
              <rect width="${CONTENT_W - 128}" height="70" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
              <text x="20" y="26" font-family="'Segoe UI', monospace" font-size="13" font-weight="900" fill="#0f172a">LAP-2026-008 (Selesai pada 04 Nov 2026)</text>
              <text x="20" y="48" font-family="'Segoe UI', sans-serif" font-size="12" fill="#475569">
                Kran Wastafel Toilet Pria Patah • Lokasi: Gedung Serbaguna Lt. 1 • Teknisi: Joko Widodo (Regu Plumbing)
              </text>
              <text x="${CONTENT_W - 170}" y="40" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900" fill="#0f172a">✓ Terpilih</text>
            </g>

            <!-- Star Rating Section -->
            <g transform="translate(0, 130)">
              <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">
                Tingkat Kepuasan Hasil Perbaikan Fisik:
              </text>
              <g transform="translate(0, 32)">
                ${[1, 2, 3, 4, 5].map((s, idx) => `
                  <g transform="translate(${idx * 55}, 0)">
                    <circle cx="22" cy="22" r="20" fill="#0f172a"/>
                    <text x="22" y="29" font-family="'Segoe UI', sans-serif" font-size="20" fill="#ffffff" text-anchor="middle">★</text>
                  </g>
                `).join('')}
                <text x="310" y="30" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="900" fill="#0f172a">
                  5.0 / 5.0 (Sangat Puas &amp; Memenuhi Standar)
                </text>
              </g>
            </g>

            <!-- Aspect Chips -->
            <g transform="translate(0, 230)">
              <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">
                Aspek Positif yang Dirasakan (Pilih yang Sesuai):
              </text>
              <g transform="translate(0, 30)">
                ${renderBadge(0, 0, '✓ Respon Sangat Cepat (&lt; 2 Jam)', true)}
                ${renderBadge(230, 0, '✓ Hasil Perbaikan Rapi & Kuat', true)}
                ${renderBadge(435, 0, '✓ Teknisi Sopan & Beretika', true)}
                ${renderBadge(620, 0, '✓ Fasilitas Berfungsi Normal', true)}
                ${renderBadge(825, 0, '✓ Ruangan Dibersihkan Kembali', true)}
              </g>
            </g>

            <!-- Comment Box -->
            <g transform="translate(0, 320)">
              <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">
                Komentar, Saran, atau Catatan untuk Teknisi BPU:
              </text>
              <rect y="28" width="${CONTENT_W - 128}" height="120" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="16" y="56" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#0f172a">
                Pelayanan tim teknisi BPU sangat tanggap! Kurang dari 2 jam kran wastafel yang patah langsung diganti dengan unit baru.
              </text>
              <text x="16" y="80" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#0f172a">
                Area lantai toilet juga langsung dipel kering kembali sehingga tidak licin dan aman digunakan oleh mahasiswa lain. Sangat profesional!
              </text>
            </g>

            <!-- Submit Button -->
            <g transform="translate(0, 500)">
              ${renderButton(0, 0, 320, 48, 'Kirim Penilaian Mutu Layanan ➔', true)}
            </g>

            <!-- Footnote -->
            <g transform="translate(0, 570)">
              <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
                *Penilaian Anda tercatat resmi di pangkalan data BPU UNJ dan menjadi indikator IKM evaluasi kinerja pimpinan.
              </text>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '08', 'Form Feedback & Penilaian Mutu', 'kalibra.unj.ac.id/pelapor/feedback')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/pelapor/feedback', content)}
</svg>`;

  await saveScreenPng('08-pelapor-feedback', svg);
}

// Screen 09: Helpdesk Layanan Sivitas AI Chat
export async function generateScreen09() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Helpdesk Layanan', pelaporMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Pelapor > Helpdesk Layanan Sivitas', 'Sivitas Pelapor', 'Ahmad Fauzi')}
      
      <g transform="translate(32, 70)">
        <!-- Chat Outer Frame -->
        <rect width="${CONTENT_W - 64}" height="760" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
        
        <!-- Assistant Top Bar -->
        <g transform="translate(24, 20)">
          <circle cx="20" cy="20" r="18" fill="#0f172a"/>
          <text x="20" y="26" font-family="'Segoe UI', sans-serif" font-size="15" fill="#ffffff" text-anchor="middle">💬</text>
          <text x="50" y="18" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="900" fill="#0f172a">
            Helpdesk Layanan Sivitas KALIBRA BPU UNJ
          </text>
          <text x="50" y="34" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#64748b">
            Asisten Cerdas Layanan Sarana Prasarana Kampus • Siaga 24 Jam
          </text>
          ${renderButton(CONTENT_W - 220, 6, 120, 32, 'Reset Percakapan', false)}
        </g>

        <line x1="0" y1="68" x2="${CONTENT_W - 64}" y2="68" stroke="#e2e8f0" stroke-width="1.2"/>

        <!-- Conversation Stream -->
        <g transform="translate(32, 90)">
          <!-- Bot Msg 1 -->
          <g>
            <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">Helpdesk Layanan BPU • 09:00 WIB</text>
            <rect y="22" width="780" height="95" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
            <text x="20" y="46" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#0f172a">
              Halo Sivitas UNJ! Selamat datang di Helpdesk Layanan Fasilitas KALIBRA BPU UNJ.
            </text>
            <text x="20" y="68" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#0f172a">
              Temukan solusi cepat seputar kendala sarana kampus, panduan pemilihan kategori kerusakan, estimasi waktu penanganan, dan SOP perbaikan sarpras.
            </text>
            <text x="20" y="90" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">
              Ada kendala fasilitas kampus yang ingin Anda konsultasikan hari ini?
            </text>
          </g>

          <!-- User Prompt -->
          <g transform="translate(${CONTENT_W - 750}, 140)">
            <text x="620" y="14" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b" text-anchor="end">Anda (Ahmad Fauzi) • 09:02 WIB</text>
            <rect y="22" width="620" height="52" rx="8" fill="#0f172a"/>
            <text x="20" y="46" font-family="'Segoe UI', sans-serif" font-size="13" fill="#ffffff">
              Bagaimana cara melaporkan AC yang bocor dan tidak dingin di ruang kuliah 402?
            </text>
          </g>

          <!-- Bot Response -->
          <g transform="translate(0, 240)">
            <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">Helpdesk Layanan BPU • 09:02 WIB</text>
            <rect y="22" width="880" height="200" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
            <text x="20" y="48" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="900" fill="#0f172a">
              Panduan Pelaporan Kendala AC Ruang Kuliah di KALIBRA:
            </text>
            <text x="20" y="74" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#334155">
              1. Kategori Sarana: Pilih "AC &amp; Pendingin Ruangan (HVAC)".
            </text>
            <text x="20" y="98" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#334155">
              2. Tingkat Urgensi: Pilih "Tinggi" jika tetesan air menetes ke meja kuliah atau dekat instalasi stop kontak.
            </text>
            <text x="20" y="122" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#334155">
              3. Titik Lokasi: Pastikan memilih Kampus A, Gedung Dewi Sartika, Lantai 4, Ruang 402.
            </text>
            <text x="20" y="146" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#334155">
              4. Foto Pendukung: Sangat dianjurkan memotret titik tetesan dan unit indoor agar teknisi menyiapkan tangga dan freon yang sesuai.
            </text>
            <text x="20" y="174" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">
              Laporan Anda akan otomatis diteruskan ke antrean kerja teknisi Regu 1 HVAC BPU UNJ.
            </text>
          </g>
        </g>

        <!-- Quick Pills -->
        <g transform="translate(32, 570)">
          <text x="0" y="14" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800" fill="#64748b">Saran Topik Pertanyaan Cepat:</text>
          <g transform="translate(0, 24)">
            ${renderBadge(0, 0, 'Berapa lama laporan diproses?', false)}
            ${renderBadge(210, 0, 'Lampu padam pilih urgensi apa?', false)}
            ${renderBadge(425, 0, 'Di mana letak kantor BPU UNJ?', false)}
            ${renderBadge(620, 0, 'Apakah wajib melampirkan foto?', false)}
          </g>
        </g>

        <!-- Composer Box -->
        <g transform="translate(32, 650)">
          ${renderInput(0, 0, CONTENT_W - 250, 48, '', 'Tanyakan kendala fasilitas kampus atau cari solusi panduan laporan...')}
          ${renderButton(CONTENT_W - 230, 0, 134, 48, 'Kirim Pesan ➔', true)}
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '09', 'Helpdesk Layanan Sivitas (Panduan Interaktif)', 'kalibra.unj.ac.id/pelapor/ai-chat')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/pelapor/ai-chat', content)}
</svg>`;

  await saveScreenPng('09-pelapor-helpdesk', svg);
}

// Screen 10: Profil Pelapor & Pengaturan
export async function generateScreen10() {
  const content = `
    ${renderSidebar(SIDE_W, WIN_H, 'Profil Saya', pelaporMenu)}
    <g transform="translate(${SIDE_W}, 0)">
      ${renderTopbar(CONTENT_W, 'Pelapor > Profil Pengguna', 'Sivitas Pelapor', 'Ahmad Fauzi')}
      
      <g transform="translate(32, 70)">
        <text x="0" y="24" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#0f172a">
          Profil Sivitas &amp; Pengaturan Notifikasi
        </text>
        <text x="0" y="48" font-family="'Segoe UI', sans-serif" font-size="13" fill="#64748b">
          Kelola kontak verifikasi WhatsApp, preferensi notifikasi progres tiket, dan keamanan kata sandi Anda.
        </text>

        <!-- 2 Columns Profile -->
        <g transform="translate(0, 75)">
          <!-- Left: Identity Card -->
          <g>
            <rect width="450" height="660" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
            <g transform="translate(32, 36)">
              <circle cx="50" cy="50" r="44" fill="#0f172a"/>
              <text x="50" y="58" font-family="'Segoe UI', sans-serif" font-size="26" font-weight="900" fill="#ffffff" text-anchor="middle">AF</text>
              <g transform="translate(115, 24)">
                <text x="0" y="20" font-family="'Segoe UI', sans-serif" font-size="18" font-weight="900" fill="#0f172a">Ahmad Fauzi</text>
                <text x="0" y="40" font-family="'Segoe UI', sans-serif" font-size="12" fill="#64748b">Mahasiswa Aktif UNJ</text>
                ${renderBadge(0, 48, 'STATUS: CIVITAS AKTIF', true)}
              </g>

              <line x1="0" y1="125" x2="386" y2="125" stroke="#f1f5f9" stroke-width="1.5"/>

              <!-- Details -->
              <g transform="translate(0, 145)">
                <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">NOMOR IDENTITAS MAHASISWA (NIM)</text>
                <text x="0" y="38" font-family="'Segoe UI', monospace" font-size="14" font-weight="800" fill="#0f172a">1519625001</text>

                <text x="0" y="78" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">FAKULTAS &amp; PROGRAM STUDI</text>
                <text x="0" y="100" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#0f172a">Fakultas Teknik (FT)</text>
                <text x="0" y="118" font-family="'Segoe UI', sans-serif" font-size="12" fill="#475569">S1 Pendidikan Vokasional Teknik Elektro</text>

                <text x="0" y="158" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">EMAIL RESMI MAHASISWA</text>
                <text x="0" y="180" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#0f172a">ahmad_1519625001@mhs.unj.ac.id</text>

                <text x="0" y="220" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#64748b">TERDAFTAR SEJAK</text>
                <text x="0" y="242" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#0f172a">Semester Ganjil 2026/2027</text>
              </g>
            </g>
          </g>

          <!-- Right: Edit Form & Preferences -->
          <g transform="translate(480, 0)">
            <rect width="${CONTENT_W - 544}" height="660" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
            
            <g transform="translate(36, 36)">
              <text x="0" y="20" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="900" fill="#0f172a">
                Kontak Notifikasi &amp; Pengaturan Akun
              </text>
              <text x="0" y="40" font-family="'Segoe UI', sans-serif" font-size="12" fill="#64748b">
                Informasi ini digunakan sistem KALIBRA untuk mengirimkan notifikasi perbaikan fasilitas secara langsung.
              </text>

              <g transform="translate(0, 65)">
                ${renderInput(0, 0, CONTENT_W - 616, 42, 'Nomor WhatsApp Aktif *', '081298765432')}
              </g>

              <g transform="translate(0, 145)">
                ${renderInput(0, 0, CONTENT_W - 616, 42, 'Lokasi Rutin Aktivitas Kuliah', 'Gedung Dewi Sartika Lt. 4 (Ruang Kuliah & Lab Komputer)')}
              </g>

              <g transform="translate(0, 225)">
                <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#0f172a">Preferensi Notifikasi Sistem:</text>
                ${[
                  { label: 'Kirim notifikasi status tiket via WhatsApp', checked: true },
                  { label: 'Kirim ringkasan perbaikan tuntas via Email resmi UNJ', checked: true },
                  { label: 'Kirim reminder pengisian survei IKM / Feedback penanganan', checked: true }
                ].map((p, i) => `
                  <g transform="translate(0, ${36 + i * 36})">
                    <rect width="18" height="18" rx="4" fill="#0f172a"/>
                    <text x="9" y="13" font-family="'Segoe UI', sans-serif" font-size="11" fill="#ffffff" text-anchor="middle">✓</text>
                    <text x="28" y="14" font-family="'Segoe UI', sans-serif" font-size="12.5" fill="#334155">${p.label}</text>
                  </g>
                `).join('')}
              </g>

              <!-- Password change -->
              <g transform="translate(0, 390)">
                <line x1="0" y1="0" x2="${CONTENT_W - 616}" y2="0" stroke="#f1f5f9" stroke-width="1.5"/>
                <text x="0" y="24" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="800" fill="#0f172a">Keamanan Kata Sandi</text>
                <g transform="translate(0, 40)">
                  ${renderInput(0, 0, (CONTENT_W - 640) / 2, 42, 'Kata Sandi Saat Ini', '••••••••••••••••')}
                  ${renderInput((CONTENT_W - 640) / 2 + 20, 0, (CONTENT_W - 640) / 2, 42, 'Kata Sandi Baru', '••••••••••••••••')}
                </g>
              </g>

              <g transform="translate(0, 520)">
                ${renderButton(0, 0, 240, 46, 'Simpan Perubahan Kontak', true)}
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#f1f5f9"/>
  ${renderStandaloneHeader(WIDTH, '10', 'Profil Pelapor & Pengaturan', 'kalibra.unj.ac.id/pelapor/profil')}
  ${renderStandaloneWindow(40, 95, WIN_W, WIN_H, 'kalibra.unj.ac.id/pelapor/profil', content)}
</svg>`;

  await saveScreenPng('10-pelapor-profil', svg);
}
