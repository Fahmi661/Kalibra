import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const width = 1600;
const height = 2400;

// High-grade ANSI/ISO standard Cross-Functional Swimlane Flowchart
const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <!-- Gradients -->
    <linearGradient id="headerBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#064e3b"/>
      <stop offset="50%" stop-color="#047857"/>
      <stop offset="100%" stop-color="#0f766e"/>
    </linearGradient>

    <!-- Filters -->
    <filter id="softShadow" x="-5%" y="-5%" width="115%" height="115%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#0f172a" flood-opacity="0.06"/>
    </filter>
    <filter id="cardShadow" x="-5%" y="-5%" width="115%" height="115%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#0f172a" flood-opacity="0.10"/>
    </filter>

    <!-- Markers -->
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#334155"/>
    </marker>
    <marker id="arrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857"/>
    </marker>
    <marker id="arrowRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#dc2626"/>
    </marker>
    <marker id="arrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0284c7"/>
    </marker>
  </defs>

  <!-- Background Base -->
  <rect width="${width}" height="${height}" fill="#f1f5f9"/>

  <!-- ==================== HEADER BANNER ==================== -->
  <g transform="translate(40, 30)">
    <rect width="1520" height="110" rx="14" fill="url(#headerBg)" filter="url(#cardShadow)"/>
    <rect x="0" y="104" width="1520" height="6" rx="3" fill="#10b981"/>
    
    <text x="45" y="48" font-family="'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif" font-size="26" font-weight="800" fill="#ffffff" letter-spacing="0.5">
      FLOWCHART STANDAR: PENGELOLAAN &amp; DISTRIBUSI TUGAS SARPRAS
    </text>
    <text x="45" y="80" font-family="'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif" font-size="14.5" font-weight="500" fill="#a7f3d0">
      SISTEM KALIBRA • UNIVERSITAS NEGERI JAKARTA (STANDAR CROSS-FUNCTIONAL SWIMLANE)
    </text>

    <!-- Legend Pill -->
    <rect x="1270" y="38" width="210" height="36" rx="8" fill="#065f46" stroke="#34d399" stroke-width="1.2"/>
    <text x="1375" y="61" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">
      ANSI / ISO 5807 STANDARD
    </text>
  </g>

  <!-- ==================== SWIMLANES BACKGROUND ==================== -->
  <!-- Total Width: 1520, Start X: 40, End X: 1560 -->
  <!-- Lane 1: Pelapor (width 360) => 40 to 400 -->
  <!-- Lane 2: Sistem KALIBRA (width 400) => 400 to 800 -->
  <!-- Lane 3: Teknisi Lapangan (width 400) => 800 to 1200 -->
  <!-- Lane 4: Pimpinan &amp; Koordinator BPU (width 360) => 1200 to 1560 -->

  <g transform="translate(40, 160)">
    <!-- Lane 1: Pelapor -->
    <rect x="0" y="0" width="360" height="2120" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <rect x="0" y="0" width="360" height="50" fill="#ecfdf5" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="180" y="32" font-family="'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="800" fill="#065f46" text-anchor="middle">
      1. PELAPOR (CIVITAS UNJ)
    </text>

    <!-- Lane 2: Sistem KALIBRA -->
    <rect x="360" y="0" width="400" height="2120" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <rect x="360" y="0" width="400" height="50" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="560" y="32" font-family="'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="800" fill="#1e293b" text-anchor="middle">
      2. SISTEM KALIBRA (BACKEND)
    </text>

    <!-- Lane 3: Teknisi Lapangan -->
    <rect x="760" y="0" width="400" height="2120" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <rect x="760" y="0" width="400" height="50" fill="#f0f9ff" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="960" y="32" font-family="'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="800" fill="#0369a1" text-anchor="middle">
      3. TEKNISI LAPANGAN (BPU)
    </text>

    <!-- Lane 4: Pimpinan &amp; Koordinator -->
    <rect x="1160" y="0" width="360" height="2120" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <rect x="1160" y="0" width="360" height="50" fill="#fef3c7" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="1340" y="32" font-family="'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="800" fill="#92400e" text-anchor="middle">
      4. PIMPINAN &amp; KOORDINATOR
    </text>
  </g>

  <!-- ==================== FLOWCHART NODES &amp; CONNECTIONS ==================== -->
  <!-- Global Offset: X+40, Y+160 -->
  <g transform="translate(40, 160)">

    <!-- ========== STEP 1: START (Terminator) ========== -->
    <g transform="translate(110, 80)">
      <rect width="140" height="46" rx="23" fill="#047857" filter="url(#softShadow)"/>
      <text x="70" y="28" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="800" fill="#ffffff" text-anchor="middle">
        MULAI
      </text>
    </g>

    <line x1="180" y1="126" x2="180" y2="160" stroke="#334155" stroke-width="2" marker-end="url(#arrow)"/>

    <!-- ========== STEP 2: SCAN QR / BUKA WEB (I/O Parallelogram) ========== -->
    <!-- Custom Parallelogram Path -->
    <g transform="translate(50, 160)">
      <polygon points="25,0 260,0 235,54 0,54" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8" filter="url(#softShadow)"/>
      <text x="130" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#15803d" text-anchor="middle">
        Pindai QR / Buka Form
      </text>
      <text x="130" y="42" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="500" fill="#166534" text-anchor="middle">
        Akses via https://kalibra.unj.ac.id
      </text>
    </g>

    <line x1="180" y1="214" x2="180" y2="250" stroke="#334155" stroke-width="2" marker-end="url(#arrow)"/>

    <!-- ========== STEP 3: INPUT FORM TERSTRUKTUR (I/O Parallelogram) ========== -->
    <g transform="translate(40, 250)">
      <polygon points="25,0 280,0 255,80 0,80" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8" filter="url(#softShadow)"/>
      <text x="140" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="12.5" font-weight="700" fill="#15803d" text-anchor="middle">
        Input Formulir Pelaporan
      </text>
      <text x="140" y="44" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="500" fill="#334155" text-anchor="middle">
        • Pilih Gedung, Lantai, &amp; Ruangan
      </text>
      <text x="140" y="60" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="500" fill="#334155" text-anchor="middle">
        • Kategori Kerusakan &amp; Urgensi
      </text>
      <text x="140" y="74" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="500" fill="#334155" text-anchor="middle">
        • Unggah Foto / Video Bukti
      </text>
    </g>

    <line x1="180" y1="330" x2="180" y2="365" stroke="#334155" stroke-width="2" marker-end="url(#arrow)"/>

    <!-- ========== STEP 4: SUBMIT LAPORAN (Process) ========== -->
    <g transform="translate(70, 365)">
      <rect width="220" height="50" rx="8" fill="#ffffff" stroke="#047857" stroke-width="1.8" filter="url(#softShadow)"/>
      <text x="110" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">
        Kirim Laporan Kerusakan
      </text>
      <text x="110" y="40" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#64748b" text-anchor="middle">
        Klik tombol "Kirim Laporan"
      </text>
    </g>

    <!-- Cross Lane Connection from Lane 1 to Lane 2 -->
    <path d="M 290 390 L 450 390 L 450 435" fill="none" stroke="#047857" stroke-width="2" marker-end="url(#arrowGreen)"/>

    <!-- ========== STEP 5: VALIDASI SISTEM (Process Lane 2) ========== -->
    <g transform="translate(450, 435)">
      <rect width="220" height="56" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.8" filter="url(#softShadow)"/>
      <text x="110" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">
        Validasi Kelengkapan Berkas
      </text>
      <text x="110" y="42" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#64748b" text-anchor="middle">
        Cek MIME type, ukuran foto, sanitasi input
      </text>
    </g>

    <line x1="560" y1="491" x2="560" y2="525" stroke="#334155" stroke-width="2" marker-end="url(#arrow)"/>

    <!-- ========== STEP 6: DECISION VALIDASI DATA (Diamond Lane 2) ========== -->
    <g transform="translate(480, 525)">
      <polygon points="80,0 160,40 80,80 0,40" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8" filter="url(#softShadow)"/>
      <text x="80" y="38" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#854d0e" text-anchor="middle">
        Data Valid?
      </text>
      <text x="80" y="52" font-family="'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="600" fill="#a16207" text-anchor="middle">
        (Foto &amp; Lokasi)
      </text>
    </g>

    <!-- Branch: TIDAK VALID -> Balik ke Pelapor -->
    <path d="M 480 565 L 180 565 L 180 435 L 180 420" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arrowRed)"/>
    <text x="320" y="555" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="700" fill="#dc2626" text-anchor="middle">
      [Tidak] Tampilkan Error Validasi
    </text>

    <!-- Branch: YA VALID -> Lanjut ke Generate Tiket -->
    <line x1="560" y1="605" x2="560" y2="650" stroke="#047857" stroke-width="2" marker-end="url(#arrowGreen)"/>
    <text x="580" y="630" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="700" fill="#047857">
      [Ya]
    </text>

    <!-- ========== STEP 7: GENERATE TIKET &amp; LOG (Process Lane 2) ========== -->
    <g transform="translate(440, 650)">
      <rect width="240" height="54" rx="8" fill="#ffffff" stroke="#047857" stroke-width="1.8" filter="url(#softShadow)"/>
      <text x="120" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">
        Registrasi Tiket Laporan Baru
      </text>
      <text x="120" y="42" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#64748b" text-anchor="middle">
        Buat ID Tiket (KLB-YYYYMM-XXXX) &amp; Status 'Submitted'
      </text>
    </g>

    <line x1="560" y1="704" x2="560" y2="745" stroke="#334155" stroke-width="2" marker-end="url(#arrow)"/>

    <!-- ========== STEP 8: EVALUASI KATEGORI (Diamond Lane 2) ========== -->
    <g transform="translate(460, 745)">
      <polygon points="100,0 200,45 100,90 0,45" fill="#f8fafc" stroke="#0284c7" stroke-width="2" filter="url(#softShadow)"/>
      <text x="100" y="38" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#0369a1" text-anchor="middle">
        Pemetaan Kategori
      </text>
      <text x="100" y="55" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="600" fill="#0284c7" text-anchor="middle">
        (Rule-Based Routing)
      </text>
    </g>

    <!-- Branch out to 4 sub-destinations (mini block in Lane 2) -->
    <g transform="translate(420, 865)">
      <!-- Box Elektrikal -->
      <rect x="0" y="0" width="135" height="42" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.2"/>
      <text x="67" y="18" font-family="'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="700" fill="#0369a1" text-anchor="middle">⚡ Elektrikal</text>
      <text x="67" y="32" font-family="'Segoe UI', Roboto, sans-serif" font-size="9" font-weight="500" fill="#0284c7" text-anchor="middle">➔ Unit Listrik &amp; HVAC</text>

      <!-- Box Plumbing -->
      <rect x="145" y="0" width="135" height="42" rx="6" fill="#ccfbf1" stroke="#2dd4bf" stroke-width="1.2"/>
      <text x="212" y="18" font-family="'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="700" fill="#0f766e" text-anchor="middle">💧 Plumbing / Air</text>
      <text x="212" y="32" font-family="'Segoe UI', Roboto, sans-serif" font-size="9" font-weight="500" fill="#0f766e" text-anchor="middle">➔ Unit Sanitasi</text>

      <!-- Box Bangunan/Sarpras -->
      <rect x="0" y="48" width="135" height="42" rx="6" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.2"/>
      <text x="67" y="66" font-family="'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="700" fill="#b45309" text-anchor="middle">🏢 Bangunan/Sarpras</text>
      <text x="67" y="80" font-family="'Segoe UI', Roboto, sans-serif" font-size="9" font-weight="500" fill="#92400e" text-anchor="middle">➔ Unit Sipil &amp; Mebel</text>

      <!-- Box K3/Lingkungan -->
      <rect x="145" y="48" width="135" height="42" rx="6" fill="#dcfce7" stroke="#86efac" stroke-width="1.2"/>
      <text x="212" y="66" font-family="'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="700" fill="#15803d" text-anchor="middle">🌿 Lingkungan &amp; K3</text>
      <text x="212" y="80" font-family="'Segoe UI', Roboto, sans-serif" font-size="9" font-weight="500" fill="#166534" text-anchor="middle">➔ Bagian K3 UNJ</text>
    </g>

    <line x1="560" y1="835" x2="560" y2="865" stroke="#0284c7" stroke-width="1.8" marker-end="url(#arrowBlue)"/>
    <line x1="560" y1="955" x2="560" y2="995" stroke="#334155" stroke-width="2" marker-end="url(#arrow)"/>

    <!-- ========== STEP 9: MASUKKAN KE KANBAN BACKLOG &amp; HITUNG SLA (Process Lane 2) ========== -->
    <g transform="translate(425, 995)">
      <rect width="270" height="66" rx="8" fill="#ffffff" stroke="#047857" stroke-width="1.8" filter="url(#softShadow)"/>
      <text x="135" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">
        Publikasi ke Antrean Kanban
      </text>
      <text x="135" y="42" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#334155" text-anchor="middle">
        • Masuk Kolom 'Menunggu' (Backlog)
      </text>
      <text x="135" y="56" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#334155" text-anchor="middle">
        • Tetapkan Timer Batas Waktu SLA (Due Date)
      </text>
    </g>

    <!-- Panah dari Lane 2 ke Lane 3 (Teknisi) -->
    <path d="M 695 1028 L 860 1028 L 860 1080" fill="none" stroke="#0284c7" stroke-width="2" marker-end="url(#arrowBlue)"/>

    <!-- ========== STEP 10: PENUNJUKAN / KLAIM PIC (Process Lane 3) ========== -->
    <g transform="translate(840, 1080)">
      <rect width="240" height="60" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.8" filter="url(#softShadow)"/>
      <text x="120" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">
        Klaim Tugas / Penunjukan PIC
      </text>
      <text x="120" y="42" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#334155" text-anchor="middle">
        Teknisi mengklaim tiket mandiri / ditunjuk Koordinator
      </text>
    </g>

    <line x1="960" y1="1140" x2="960" y2="1175" stroke="#334155" stroke-width="2" marker-end="url(#arrow)"/>

    <!-- ========== STEP 11: STATUS IN PROGRESS (Process Lane 3) ========== -->
    <g transform="translate(840, 1175)">
      <rect width="240" height="62" rx="8" fill="#ffffff" stroke="#047857" stroke-width="1.8" filter="url(#softShadow)"/>
      <text x="120" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">
        Pindah ke Kolom "Dikerjakan"
      </text>
      <text x="120" y="42" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#64748b" text-anchor="middle">
        Status 'In Progress' • Teknisi menuju lokasi fisik
      </text>
      <text x="120" y="55" font-family="'Segoe UI', Roboto, sans-serif" font-size="9.5" font-weight="600" fill="#047857" text-anchor="middle">
        (Pelapor menerima notifikasi mulai pengerjaan)
      </text>
    </g>

    <line x1="960" y1="1237" x2="960" y2="1275" stroke="#334155" stroke-width="2" marker-end="url(#arrow)"/>

    <!-- ========== STEP 12: DECISION KENDALA LAPANGAN (Diamond Lane 3) ========== -->
    <g transform="translate(860, 1275)">
      <polygon points="100,0 200,45 100,90 0,45" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8" filter="url(#softShadow)"/>
      <text x="100" y="38" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#854d0e" text-anchor="middle">
        Petugas Berhalangan
      </text>
      <text x="100" y="55" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="600" fill="#a16207" text-anchor="middle">
        / Butuh Alat Khusus?
      </text>
    </g>

    <!-- Branch: YA -> REASSIGNMENT -->
    <path d="M 1060 1320 L 1120 1320 L 1120 1380" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#arrowAmber)"/>
    <text x="1080" y="1310" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="700" fill="#d97706">
      [Ya]
    </text>

    <!-- Sub-proses Reassignment -->
    <g transform="translate(980, 1380)">
      <rect width="210" height="66" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5" filter="url(#softShadow)"/>
      <text x="105" y="22" font-family="'Segoe UI', Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#b45309" text-anchor="middle">
        Pengalihan Tugas (Reassign)
      </text>
      <text x="105" y="40" font-family="'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="500" fill="#78350f" text-anchor="middle">
        • Input alasan serah terima
      </text>
      <text x="105" y="54" font-family="'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="500" fill="#78350f" text-anchor="middle">
        • Alihkan ke PIC baru yang bertugas
      </text>
    </g>

    <!-- Loopback arrow from Reassign back to Step 10 -->
    <path d="M 1085 1446 L 1085 1475 L 1145 1475 L 1145 1110 L 1080 1110" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arrowAmber)"/>

    <!-- Branch: TIDAK -> Lanjut Cek Batas SLA -->
    <line x1="960" y1="1365" x2="960" y2="1510" stroke="#334155" stroke-width="2" marker-end="url(#arrow)"/>
    <text x="940" y="1420" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="700" fill="#047857">
      [Tidak]
    </text>

    <!-- ========== STEP 13: DECISION STATUS SLA (Diamond Lane 3) ========== -->
    <g transform="translate(860, 1510)">
      <polygon points="100,0 200,45 100,90 0,45" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8" filter="url(#softShadow)"/>
      <text x="100" y="38" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#991b1b" text-anchor="middle">
        Pengerjaan Melewati
      </text>
      <text x="100" y="55" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="600" fill="#dc2626" text-anchor="middle">
        Batas Waktu (SLA)?
      </text>
    </g>

    <!-- Branch: YA -> ESKALASI KE PIMPINAN (Lane 4) -->
    <path d="M 1060 1555 L 1230 1555" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arrowRed)"/>
    <text x="1130" y="1545" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="700" fill="#dc2626">
      [Ya / Overdue]
    </text>

    <!-- Node Eskalasi di Lane 4 -->
    <g transform="translate(1230, 1520)">
      <rect width="260" height="70" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8" filter="url(#softShadow)"/>
      <text x="130" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#991b1b" text-anchor="middle">
        ⚠️ Peringatan Keterlambatan
      </text>
      <text x="130" y="44" font-family="'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="500" fill="#7f1d1d" text-anchor="middle">
        Tiket masuk daftar evaluasi di Dashboard Pimpinan.
      </text>
      <text x="130" y="58" font-family="'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="500" fill="#7f1d1d" text-anchor="middle">
        Pimpinan beri atensi &amp; instruksi percepatan.
      </text>
    </g>

    <!-- Branch: TIDAK OVERDUE / NORMAL -> Selesaikan Pekerjaan -->
    <line x1="960" y1="1600" x2="960" y2="1650" stroke="#047857" stroke-width="2" marker-end="url(#arrowGreen)"/>
    <text x="940" y="1625" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="700" fill="#047857">
      [Tidak]
    </text>

    <!-- ========== STEP 14: SELESAIKAN &amp; UNGGAH BUKTI AFTER (Process Lane 3) ========== -->
    <g transform="translate(840, 1650)">
      <rect width="240" height="66" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="2" filter="url(#softShadow)"/>
      <text x="120" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="12.5" font-weight="700" fill="#15803d" text-anchor="middle">
        Selesaikan Pekerjaan Fisik
      </text>
      <text x="120" y="42" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#334155" text-anchor="middle">
        • Ambil foto bukti hasil perbaikan (After)
      </text>
      <text x="120" y="56" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#334155" text-anchor="middle">
        • Pindahkan kartu ke kolom 'Selesai' (Done)
      </text>
    </g>

    <!-- Panah dari Lane 3 balik ke Lane 2 (Update Status Selesai) -->
    <path d="M 840 1683 L 695 1683" fill="none" stroke="#16a34a" stroke-width="2" marker-end="url(#arrowGreen)"/>

    <!-- ========== STEP 15: UPDATE STATUS RESOLVED &amp; AUDIT (Process Lane 2) ========== -->
    <g transform="translate(455, 1650)">
      <rect width="240" height="66" rx="8" fill="#ffffff" stroke="#047857" stroke-width="1.8" filter="url(#softShadow)"/>
      <text x="120" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">
        Pembaruan Status Basis Data
      </text>
      <text x="120" y="42" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#334155" text-anchor="middle">
        • Ubah status tiket: 'Resolved'
      </text>
      <text x="120" y="56" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#334155" text-anchor="middle">
        • Catat durasi pengerjaan ke log KPI
      </text>
    </g>

    <!-- Panah dari Lane 2 balik ke Lane 1 (Pelapor) -->
    <path d="M 455 1683 L 300 1683 L 300 1780" fill="none" stroke="#047857" stroke-width="2" marker-end="url(#arrowGreen)"/>

    <!-- ========== STEP 16: VERIFIKASI &amp; RATING PELAPOR (I/O Lane 1) ========== -->
    <g transform="translate(50, 1780)">
      <polygon points="25,0 260,0 235,70 0,70" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8" filter="url(#softShadow)"/>
      <text x="130" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="12.5" font-weight="700" fill="#15803d" text-anchor="middle">
        Terima Notifikasi Selesai
      </text>
      <text x="130" y="44" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="500" fill="#334155" text-anchor="middle">
        • Cek foto hasil perbaikan di dashboard
      </text>
      <text x="130" y="60" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="500" fill="#334155" text-anchor="middle">
        • Berikan rating bintang (1–5) &amp; ulasan
      </text>
    </g>

    <line x1="180" y1="1850" x2="180" y2="1890" stroke="#334155" stroke-width="2" marker-end="url(#arrow)"/>

    <!-- ========== STEP 17: FINISH (Terminator Lane 1) ========== -->
    <g transform="translate(110, 1890)">
      <rect width="140" height="46" rx="23" fill="#047857" filter="url(#softShadow)"/>
      <text x="70" y="28" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="800" fill="#ffffff" text-anchor="middle">
        SELESAI
      </text>
    </g>

    <!-- Sync to Lane 4 (KPI Analytics Storage) -->
    <path d="M 575 1716 L 575 1800 L 1360 1800 L 1360 1860" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#arrow)"/>
    
    <g transform="translate(1220, 1860)">
      <rect width="280" height="76" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" filter="url(#softShadow)"/>
      <text x="140" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">
        📊 Rekapitulasi KPI &amp; Analitik BPU
      </text>
      <text x="140" y="44" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#475569" text-anchor="middle">
        Data waktu penyelesaian &amp; rating kepuasan
      </text>
      <text x="140" y="60" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#475569" text-anchor="middle">
        diakumulasi untuk evaluasi pimpinan.
      </text>
    </g>

    <!-- ==================== FLOWCHART CONVENTION LEGEND (FOOTER) ==================== -->
    <g transform="translate(30, 2010)">
      <rect width="1460" height="80" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="25" y="28" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="800" fill="#334155">
        KETERANGAN STANDAR SIMBOL ANSI/ISO 5807:
      </text>

      <!-- Terminator Legend -->
      <rect x="25" y="40" width="80" height="26" rx="13" fill="#047857"/>
      <text x="65" y="57" font-family="'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="700" fill="#ffffff" text-anchor="middle">Terminator</text>
      <text x="115" y="57" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="500" fill="#475569">= Awal / Akhir Alur</text>

      <!-- Process Legend -->
      <rect x="270" y="40" width="80" height="26" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
      <text x="310" y="57" font-family="'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">Process</text>
      <text x="360" y="57" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="500" fill="#475569">= Proses Sistem / Tindakan</text>

      <!-- I/O Parallelogram Legend -->
      <polygon points="12,0 92,0 80,26 0,26" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5" transform="translate(540, 40)"/>
      <text x="586" y="57" font-family="'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="700" fill="#15803d" text-anchor="middle">Input / Output</text>
      <text x="645" y="57" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="500" fill="#475569">= Masukan Data Pengguna / Notifikasi</text>

      <!-- Decision Diamond Legend -->
      <polygon points="35,0 70,13 35,26 0,13" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5" transform="translate(890, 40)"/>
      <text x="925" y="57" font-family="'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="700" fill="#854d0e" text-anchor="middle">Decision</text>
      <text x="975" y="57" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="500" fill="#475569">= Percabangan Kondisi (Ya / Tidak)</text>

      <!-- Swimlane Legend -->
      <text x="1210" y="57" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="700" fill="#0369a1">
        Kolom Vertikal = Pemisahan Tanggung Jawab Aktor (Swimlane)
      </text>
    </g>

  </g>
</svg>
`;

async function main() {
  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const svgPath = path.join(publicDir, 'flowchart-distribusi-tugas-pro.svg');
  const pngPath = path.join(publicDir, 'flowchart-distribusi-tugas-pro.png');
  const rootPngPath = path.join(process.cwd(), 'flowchart-distribusi-tugas-pro.png');
  const rootSvgPath = path.join(process.cwd(), 'flowchart-distribusi-tugas-pro.svg');
  const brainPngPath = 'C:\\Users\\USER\\.gemini\\antigravity\\brain\\e0e99cc6-9c85-4755-8e23-8ca7ae97ff34\\flowchart-distribusi-tugas-pro.png';

  fs.writeFileSync(svgPath, svg, 'utf-8');
  fs.writeFileSync(rootSvgPath, svg, 'utf-8');
  console.log('✓ SVG saved to public and root');

  await sharp(Buffer.from(svg), { density: 150 })
    .png({ quality: 100 })
    .toFile(pngPath);

  fs.copyFileSync(pngPath, rootPngPath);
  fs.copyFileSync(pngPath, brainPngPath);
  console.log('✓ High-res PNG saved to public, root, and brain directory');
}

main().catch(console.error);
