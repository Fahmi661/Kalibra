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

export async function generateBoard5() {
  const width = 2600;
  const height = 1980;

  const adminMenu = [
    'Dashboard',
    'Laporan Fasilitas',
    'Papan Progres',
    'Sivitas & Teknisi',
    'Helpdesk Layanan',
    'Notifikasi'
  ];

  // Screen 1: Dashboard Admin Overview
  const dashboardAdminSvg = `
    ${renderSidebar(200, 800, 'Dashboard', adminMenu)}
    <g transform="translate(200, 0)">
      ${renderTopbar(1040, 'Dashboard > Overview Global', 'Super Admin')}
      
      <g transform="translate(20, 50)">
        <div style="display:flex; justify-content:space-between">
          <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="18" font-weight="800" fill="#0f172a">
            Pusat Komando Operasional Fasilitas UNJ FIX
          </text>
          <text x="1000" y="18" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="600" fill="#10b981" text-anchor="end">● Seluruh Server Operasional Normal</text>
        </div>
        <text x="0" y="34" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
          Pengendalian data laporan kampus, alokasi disposisi teknisi, serta pemantauan log audit keamanan sistem.
        </text>

        <!-- 4 Global Metric Cards -->
        <g transform="translate(0, 48)">
          ${renderMetricCard(0, 0, 235, 85, 'TIKET BUTUH DISPOSISI', '18', 'Antrean baru belum ditugaskan')}
          ${renderMetricCard(255, 0, 235, 85, 'SEDANG DALAM PENGERJAAN', '42', 'Dikerjakan oleh 4 regu')}
          ${renderMetricCard(510, 0, 235, 85, 'MENUNGGU SUKU CADANG', '6', 'Koordinasi gudang logistik')}
          ${renderMetricCard(765, 0, 235, 85, 'TIKET OVERDUE (>3 HARI)', '2', 'Peringatan eskalasi darurat')}
        </g>

        <!-- Area Chart & Activity Log (2 Columns) -->
        <g transform="translate(0, 150)">
          <!-- Left: Area Chart Mockup -->
          <g>
            <rect width="580" height="280" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="16" y="24" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">
              Volume Laporan Harian Masuk vs Selesai (30 Hari Terakhir)
            </text>
            <text x="16" y="40" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">Perbandingan beban pengaduan masuk dan rasio penutupan tiket</text>

            <g transform="translate(40, 70)">
              <line x1="0" y1="0" x2="0" y2="150" stroke="#cbd5e1" stroke-width="1.5"/>
              <line x1="0" y1="150" x2="500" y2="150" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Simulated Area Fill with polygon -->
              <polygon points="0,150 50,110 100,125 150,85 200,95 250,55 300,70 350,40 400,60 450,30 500,45 500,150" fill="#f1f5f9" stroke="#0f172a" stroke-width="2"/>
              <!-- Secondary line -->
              <polyline points="0,140 50,125 100,135 150,105 200,115 250,80 300,85 350,60 400,75 450,50 500,55" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>

              <g transform="translate(20, 165)">
                <text x="0" y="0" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#0f172a" font-weight="700">― Laporan Masuk</text>
                <text x="130" y="0" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">--- Laporan Dituntaskan</text>
              </g>
            </g>
          </g>

          <!-- Right: Real-time Activity Logs Feed -->
          <g transform="translate(600, 0)">
            <rect width="400" height="280" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="16" y="24" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">
              Log Aktivitas &amp; Disposisi Terkini
            </text>
            <text x="16" y="40" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">Audit trail perubahan data sistem</text>

            <g transform="translate(16, 55)">
              ${[
                { t: '11:15', act: 'Teknisi Bambang menyelesaikan LAP-2026-001 (AC R. 402)', user: 'Bambang H.' },
                { t: '10:48', act: 'Admin mendisposisi LAP-2026-004 ke Regu 2 Audio Visual', user: 'Super Admin' },
                { t: '09:30', act: 'Sivitas Ahmad Fauzi membuat pengaduan AC bocor', user: 'Ahmad Fauzi' },
                { t: '08:45', act: 'Admin menambahkan teknisi baru: M. Rizky Pratama', user: 'Super Admin' },
                { t: '08:10', act: 'Pimpinan meninjau rekapitulasi data bulanan', user: 'Dr. Pimpinan' }
              ].map((log, i) => `
                <g transform="translate(0, ${i * 40})">
                  <circle cx="6" cy="10" r="4" fill="#0f172a"/>
                  <text x="18" y="10" font-family="'Segoe UI', monospace" font-size="9" font-weight="700" fill="#64748b">${log.t}</text>
                  <text x="54" y="10" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="600" fill="#0f172a">${log.user}</text>
                  <text x="18" y="24" font-family="'Segoe UI', sans-serif" font-size="9" fill="#475569">
                    ${log.act.slice(0, 52)}...
                  </text>
                </g>
              `).join('')}
            </g>
          </g>
        </g>

        <!-- Quick Emergency Escalation Box -->
        <g transform="translate(0, 450)">
          <rect width="1000" height="160" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="20" y="24" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#0f172a">
            Tindakan Cepat Super Admin: Disposisi Antrean Darurat
          </text>
          <g transform="translate(20, 42)">
            <rect width="960" height="95" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1"/>
            <text x="14" y="24" font-family="'Segoe UI', monospace" font-size="11" font-weight="800" fill="#0f172a">LAP-2026-003 • Prioritas Darurat</text>
            <text x="14" y="42" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#334155">
              Pipa Saluran Utama Gedung UTC Lt. 2 Meluap ke Koridor Kuliah • Pelapor: Satpam Gedung (0812345678)
            </text>
            <g transform="translate(14, 56)">
              ${renderButton(0, 0, 160, 26, '⚡ Disposisi Regu Siaga', true)}
              ${renderButton(170, 0, 150, 26, '📞 Kontak Koordinator', false)}
              ${renderButton(330, 0, 140, 26, 'Lihat Detail Tiket', false)}
            </g>
          </g>
        </g>
      </g>
    </g>
  `;

  // Screen 2: Kelola Laporan Fasilitas & Modal Disposisi
  const kelolaLaporanAdminSvg = `
    ${renderSidebar(200, 800, 'Laporan Fasilitas', adminMenu)}
    <g transform="translate(200, 0)">
      ${renderTopbar(1040, 'Admin > Kelola Laporan Fasilitas', 'Super Admin')}
      
      <g transform="translate(20, 50)">
        <div style="display:flex; justify-content:space-between">
          <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="18" font-weight="800" fill="#0f172a">
            Manajemen Seluruh Tiket Laporan Sarana UNJ
          </text>
          <g transform="translate(740, 0)">
            ${renderButton(0, 0, 120, 30, '+ Input Tiket Manual', false)}
            ${renderButton(130, 0, 110, 30, '📥 Ekspor Data', true)}
          </g>
        </div>
        <text x="0" y="34" font-family="'Segoe UI', sans-serif" font-size="11" fill="#64748b">
          Otoritas penuh CRUD tiket, verifikasi urgensi pengaduan, dan disposisi langsung ke regu teknisi.
        </text>

        <!-- Search & Multi-Filters -->
        <g transform="translate(0, 48)">
          ${renderInput(0, 0, 410, 32, '', 'Cari ID tiket, pelapor, atau fasilitas...')}
          ${renderButton(425, 0, 135, 32, 'Gedung: Semua ▾', false)}
          ${renderButton(570, 0, 135, 32, 'Kategori: Semua ▾', false)}
          ${renderButton(715, 0, 135, 32, 'Urgensi: Semua ▾', false)}
          ${renderButton(860, 0, 140, 32, 'Status: Semua ▾', false)}
        </g>

        <!-- Main Master Table with Modal Overlay -->
        <g transform="translate(0, 100)">
          <rect width="1000" height="530" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
          <rect width="1000" height="36" rx="8" fill="#f1f5f9"/>
          <text x="20" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">TIKET ID</text>
          <text x="140" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">PELAPOR &amp; IDENTITAS</text>
          <text x="360" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">FASILITAS &amp; LOKASI</text>
          <text x="610" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">URGENSI</text>
          <text x="730" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">TEKNISI DITUGASKAN</text>
          <text x="890" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">AKSI ADMIN</text>

          ${[
            { id: 'LAP-2026-001', pel: 'Ahmad Fauzi (1519625001)', loc: 'AC R. 402 Dewi Sartika', urg: 'Tinggi', tek: 'Bambang H. (Regu 1)' },
            { id: 'LAP-2026-003', pel: 'Satpam UTC (19870102)', loc: 'Pipa Air Utama R. Seminar', urg: 'Darurat', tek: 'Belum Ditugaskan' },
            { id: 'LAP-2026-004', pel: 'Dr. Hendra (19750312)', loc: 'Proyektor Lab 301 KHD', urg: 'Sedang', tek: 'Dedi K. (Regu 2)' },
            { id: 'LAP-2026-005', pel: 'Siti Sarah (1519625010)', loc: 'Pintu Ruang Sidang Macet', urg: 'Rendah', tek: 'Wawan S. (Sipil)' }
          ].map((r, i) => `
            <g transform="translate(0, ${36 + i * 55})">
              <line x1="0" y1="0" x2="1000" y2="0" stroke="#f1f5f9" stroke-width="1"/>
              <text x="20" y="32" font-family="'Segoe UI', monospace" font-size="10.5" font-weight="800" fill="#0f172a">${r.id}</text>
              <text x="140" y="32" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#0f172a">${r.pel}</text>
              <text x="360" y="32" font-family="'Segoe UI', sans-serif" font-size="10" fill="#334155">${r.loc}</text>
              ${renderBadge(610, 16, r.urg, r.urg === 'Darurat' || r.urg === 'Tinggi')}
              <text x="730" y="32" font-family="'Segoe UI', sans-serif" font-size="10" fill="${r.tek.includes('Belum') ? '#dc2626' : '#0f172a'}" font-weight="${r.tek.includes('Belum') ? '700' : '500'}">${r.tek}</text>
              ${renderButton(890, 16, 90, 26, 'Disposisi ▾', true)}
            </g>
          `).join('')}

          <!-- Floating Wireframe Modal: Form Disposisi Teknisi -->
          <g transform="translate(480, 120)">
            <rect width="490" height="360" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.5" filter="drop-shadow(0 10px 15px rgba(0,0,0,0.15))"/>
            <path d="M 0,8 A 8,8 0 0,1 8,0 L 482,0 A 8,8 0 0,1 490,8 L 490,40 L 0,40 Z" fill="#0f172a"/>
            <text x="16" y="25" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#ffffff">
              Disposisi Penugasan Teknisi: LAP-2026-003
            </text>
            <text x="470" y="25" font-family="'Segoe UI', sans-serif" font-size="14" fill="#94a3b8" text-anchor="end">✕</text>

            <g transform="translate(16, 55)">
              <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155">Pilih Regu / Divisi BPU *</text>
              <rect width="458" height="32" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
              <text x="10" y="21" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a">Regu 2: Plumbing &amp; Sanitasi (Air Bersih / Kotor)</text>
              <text x="440" y="20" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">▼</text>
            </g>

            <g transform="translate(16, 115)">
              <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155">Pilih Personel Teknisi Penanggung Jawab *</text>
              <rect width="458" height="32" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
              <text x="10" y="21" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a">Joko Widodo (Beban Kerja: 1 Aktif • Rating: 5.0)</text>
              <text x="440" y="20" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">▼</text>
            </g>

            <g transform="translate(16, 175)">
              <text x="0" y="12" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155">Catatan Instruksi Disposisi ke Teknisi *</text>
              <rect width="458" height="60" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
              <text x="10" y="20" font-family="'Segoe UI', sans-serif" font-size="10" fill="#0f172a">
                Tutup stop kran utama lantai 2 terlebih dahulu sebelum pemotongan pipa!
              </text>
            </g>

            <g transform="translate(16, 280)">
              ${renderButton(0, 0, 110, 34, 'Batal', false)}
              ${renderButton(248, 0, 210, 34, 'Kirim Disposisi Sekarang ➔', true)}
            </g>
          </g>
        </g>
      </g>
    </g>
  `;

  // Screen 3: Papan Kanban Operasional Global
  const kanbanAdminSvg = `
    ${renderSidebar(200, 880, 'Papan Progres', adminMenu)}
    <g transform="translate(200, 0)">
      ${renderTopbar(1040, 'Admin > Papan Kanban Multi-Regu', 'Super Admin')}
      
      <g transform="translate(20, 48)">
        <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="800" fill="#0f172a">
          Papan Progres Operasional Alur Kerja Sarpras (Global Kanban)
        </text>
        <text x="0" y="32" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">
          Pengawasan alur kerja lintas seluruh divisi: Regu 1 (Listrik/HVAC), Regu 2 (Multimedia/Plumbing), dan Regu Sipil.
        </text>

        <!-- Kanban Columns -->
        <g transform="translate(0, 50)">
          ${[
            { title: 'Antrean Masuk (18)', count: '18', bg: '#f8fafc', cards: ['LAP-2026-003 • Pipa Meluap (Darurat)', 'LAP-2026-004 • Port HDMI KHD (Sedang)'] },
            { title: 'Disposisi Aktif (42)', count: '42', bg: '#ffffff', cards: ['LAP-2026-001 • AC Dewi Sartika (Bambang)', 'LAP-2026-009 • Sakelar Rektorat (Asep)'] },
            { title: 'Menunggu Material (6)', count: '6', bg: '#f8fafc', cards: ['LAP-2026-006 • Plafon Gypsum UTC (Wawan)'] },
            { title: 'Selesai Diverifikasi (188)', count: '188', bg: '#f8fafc', cards: ['LAP-2026-002 • Lampu Rektorat (Asep)', 'LAP-2026-008 • Wastafel (Joko W.)'] }
          ].map((col, idx) => `
            <g transform="translate(${idx * 252}, 0)">
              <rect width="242" height="740" rx="8" fill="${col.bg}" stroke="#cbd5e1" stroke-width="1"/>
              <rect width="242" height="38" rx="8" fill="#f1f5f9"/>
              <text x="14" y="24" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">${col.title}</text>

              <g transform="translate(10, 48)">
                ${col.cards.map((text, cIdx) => `
                  <g transform="translate(0, ${cIdx * 110})">
                    <rect width="222" height="98" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>
                    <text x="10" y="22" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">
                      <tspan x="10" dy="0">${text.slice(0, 24)}</tspan>
                      <tspan x="10" dy="16">${text.slice(24)}</tspan>
                    </text>
                    <line x1="10" y1="65" x2="212" y2="65" stroke="#f1f5f9" stroke-width="1"/>
                    <text x="10" y="82" font-family="'Segoe UI', sans-serif" font-size="9" fill="#64748b">Otoritas Super Admin</text>
                    <text x="208" y="82" font-family="'Segoe UI', sans-serif" font-size="10" fill="#0f172a" text-anchor="end">⋮</text>
                  </g>
                `).join('')}
              </g>
            </g>
          `).join('')}
        </g>
      </g>
    </g>
  `;

  // Screen 4: Manajemen Pengguna (Sivitas & Teknisi)
  const usersAdminSvg = `
    ${renderSidebar(200, 880, 'Sivitas & Teknisi', adminMenu)}
    <g transform="translate(200, 0)">
      ${renderTopbar(1040, 'Admin > Manajemen Pengguna (CRUD Akun)', 'Super Admin')}
      
      <g transform="translate(20, 48)">
        <div style="display:flex; justify-content:space-between">
          <text x="0" y="18" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="800" fill="#0f172a">
            Manajemen Akun Sivitas &amp; Tim Personel Teknisi
          </text>
          <g transform="translate(760, 0)">
            ${renderButton(0, 0, 140, 30, '+ Tambah Teknisi Baru', true)}
            ${renderButton(150, 0, 90, 30, 'Ekspor User', false)}
          </g>
        </div>
        <text x="0" y="32" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b">
          Hak akses CRUD akun: pendaftaran teknisi resmi, reset kredensial, pemblokiran akun, dan sinkronisasi civitas PDDIKTI.
        </text>

        <!-- User Table -->
        <g transform="translate(0, 52)">
          <rect width="1000" height="700" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
          <rect width="1000" height="36" rx="8" fill="#f1f5f9"/>
          <text x="20" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">PENGGUNA / NAMA</text>
          <text x="240" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">EMAIL &amp; IDENTITAS</text>
          <text x="490" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">PERAN (ROLE)</text>
          <text x="640" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">STATUS AKUN</text>
          <text x="780" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">LOGIN TERAKHIR</text>
          <text x="910" y="23" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#64748b">AKSI</text>

          ${[
            { nama: 'Ahmad Fauzi', email: 'ahmad_1519625001@mhs.unj.ac.id', role: 'Pelapor (Mhs)', st: 'Aktif', log: 'Hari ini 09:30' },
            { nama: 'Bambang Haryanto', email: 'bambang.h@unj.ac.id (Teknisi)', role: 'Teknisi (HVAC)', st: 'Aktif', log: 'Hari ini 08:15' },
            { nama: 'Dr. Hendra Saputra', email: 'hendra_ft@unj.ac.id (Dosen)', role: 'Pelapor (Dosen)', st: 'Aktif', log: 'Kemarin 14:20' },
            { nama: 'Prof. Dr. Suyatno', email: 'pimpinan.bpu@unj.ac.id', role: 'Pimpinan BPU', st: 'Aktif', log: 'Hari ini 08:00' },
            { nama: 'Super Admin BPU', email: 'admin.kalibra@unj.ac.id', role: 'Super Admin', st: 'Aktif', log: 'Sekarang' },
            { nama: 'M. Rizky Pratama', email: 'rizky.teknisi@unj.ac.id', role: 'Teknisi (Baru)', st: 'Perlu Reset Sandi', log: 'Belum Pernah' }
          ].map((u, i) => `
            <g transform="translate(0, ${36 + i * 62})">
              <line x1="0" y1="0" x2="1000" y2="0" stroke="#f1f5f9" stroke-width="1"/>
              <text x="20" y="28" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a">${u.nama}</text>
              <text x="20" y="44" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">Fakultas Teknik / BPU</text>

              <text x="240" y="28" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#334155">${u.email}</text>
              <text x="240" y="44" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#64748b">SIAKAD SSO Terverifikasi</text>

              ${renderBadge(490, 16, u.role, u.role.includes('Admin') || u.role.includes('Pimpinan'))}
              ${renderBadge(640, 16, u.st, u.st === 'Aktif')}

              <text x="780" y="32" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">${u.log}</text>
              
              <g transform="translate(900, 16)">
                <text x="0" y="16" font-family="'Segoe UI', sans-serif" font-size="14" fill="#0f172a">✏️</text>
                <text x="26" y="16" font-family="'Segoe UI', sans-serif" font-size="14" fill="#dc2626">🗑️</text>
              </g>
            </g>
          `).join('')}

          <!-- Floating Wireframe Modal: Form Tambah Teknisi -->
          <g transform="translate(480, 240)">
            <rect width="490" height="380" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.5" filter="drop-shadow(0 10px 15px rgba(0,0,0,0.15))"/>
            <path d="M 0,8 A 8,8 0 0,1 8,0 L 482,0 A 8,8 0 0,1 490,8 L 490,40 L 0,40 Z" fill="#0f172a"/>
            <text x="16" y="25" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#ffffff">
              Form Registrasi Teknisi Baru (Admin Role)
            </text>
            <text x="470" y="25" font-family="'Segoe UI', sans-serif" font-size="14" fill="#94a3b8" text-anchor="end">✕</text>

            <g transform="translate(16, 55)">
              ${renderInput(0, 0, 458, 30, 'NIP / NIK Pegawai BPU *', '199105182018031006')}
            </g>
            <g transform="translate(16, 115)">
              ${renderInput(0, 0, 458, 30, 'Nama Lengkap Teknisi *', 'M. Rizky Pratama, A.Md.')}
            </g>
            <g transform="translate(16, 175)">
              <text x="0" y="-5" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155">Divisi / Regu Spesialisasi *</text>
              <rect width="458" height="30" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
              <text x="10" y="20" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a">Regu Wilayah: Kampus B (FIK Pemuda)</text>
              <text x="440" y="19" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b">▼</text>
            </g>
            <g transform="translate(16, 235)">
              ${renderInput(0, 0, 458, 30, 'Email Resmi UNJ & No WhatsApp *', 'rizky.teknisi@unj.ac.id / 0812998877')}
            </g>

            <g transform="translate(16, 310)">
              ${renderButton(0, 0, 110, 34, 'Batal', false)}
              ${renderButton(248, 0, 210, 34, 'Simpan &amp; Terbitkan Kredensial ➔', true)}
            </g>
          </g>
        </g>
      </g>
    </g>
  `;

  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <rect width="${width}" height="${height}" fill="#f1f5f9"/>

  ${renderHeaderBanner(width, 'Modul 05', 'Portal Super Admin (Tata Kelola & Operasional)', 'Dashboard Pusat Komando, Master CRUD Laporan, Modal Disposisi, Kanban Alur Kerja, & Manajemen Akun User')}

  <!-- Screen 1: Dashboard Admin Overview -->
  ${renderWindow(40, 145, 1240, 835, 'Dashboard Pusat Komando Super Admin', 'http://kalibra.unj.ac.id/dashboard/overview', dashboardAdminSvg)}

  <!-- Screen 2: Kelola Laporan & Disposisi -->
  ${renderWindow(1320, 145, 1240, 835, 'Manajemen CRUD Laporan & Modal Disposisi', 'http://kalibra.unj.ac.id/dashboard/product', kelolaLaporanAdminSvg)}

  <!-- Screen 3: Papan Kanban Global -->
  ${renderWindow(40, 1010, 1240, 920, 'Papan Progres Kanban Multi-Regu Lapangan', 'http://kalibra.unj.ac.id/dashboard/kanban', kanbanAdminSvg)}

  <!-- Screen 4: Manajemen Pengguna -->
  ${renderWindow(1320, 1010, 1240, 920, 'Manajemen Pengguna (CRUD Akun Civitas & Teknisi)', 'http://kalibra.unj.ac.id/dashboard/users', usersAdminSvg)}
</svg>`;

  await saveSvgAndPng('wireframe-05-portal-admin', svgContent);
}

