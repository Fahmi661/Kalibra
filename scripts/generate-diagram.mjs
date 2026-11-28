import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const width = 1400;
const height = 1850;

// Beautiful, academic and modern flowchart SVG
const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <!-- Gradients -->
    <linearGradient id="headerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#047857"/>
      <stop offset="100%" stop-color="#065f46"/>
    </linearGradient>

    <linearGradient id="cardGradPelapor" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#f0fdf4"/>
    </linearGradient>

    <linearGradient id="cardGradEngine" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#ecfdf5"/>
    </linearGradient>

    <linearGradient id="cardGradKanban" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#eff6ff"/>
    </linearGradient>

    <linearGradient id="cardGradDecision" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#fefce8"/>
    </linearGradient>

    <!-- Drop Shadows -->
    <filter id="dropShadow" x="-10%" y="-10%" width="125%" height="125%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#0f172a" flood-opacity="0.08"/>
    </filter>
    <filter id="dropShadowHover" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#0f172a" flood-opacity="0.12"/>
    </filter>

    <!-- Arrow Markers -->
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857"/>
    </marker>
    <marker id="arrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0284c7"/>
    </marker>
    <marker id="arrowAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#d97706"/>
    </marker>
    <marker id="arrowRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#dc2626"/>
    </marker>
  </defs>

  <!-- Background -->
  <rect width="${width}" height="${height}" fill="#f8fafc"/>
  
  <!-- Subtle Grid Pattern -->
  <g opacity="0.4">
    <line x1="0" y1="100" x2="${width}" y2="100" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="6 6"/>
    <line x1="0" y1="300" x2="${width}" y2="300" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="6 6"/>
    <line x1="0" y1="600" x2="${width}" y2="600" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="6 6"/>
    <line x1="0" y1="900" x2="${width}" y2="900" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="6 6"/>
    <line x1="0" y1="1200" x2="${width}" y2="1200" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="6 6"/>
    <line x1="0" y1="1500" x2="${width}" y2="1500" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="6 6"/>
  </g>

  <!-- ==================== HEADER SECTION ==================== -->
  <g transform="translate(60, 40)">
    <!-- Header Container -->
    <rect width="1280" height="120" rx="16" fill="url(#headerGrad)" filter="url(#dropShadowHover)"/>
    
    <!-- Accent Line -->
    <rect x="0" y="114" width="1280" height="6" rx="3" fill="#10b981"/>
    
    <!-- Header Text -->
    <text x="50" y="52" font-family="'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="28" font-weight="800" fill="#ffffff" letter-spacing="0.5">
      DIAGRAM ALUR PENGELOLAAN &amp; DISTRIBUSI TUGAS
    </text>
    <text x="50" y="85" font-family="'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="16" font-weight="500" fill="#a7f3d0">
      SISTEM KALIBRA (Kanal Lapor &amp; Informasi Sarana Prasarana) • UNIVERSITAS NEGERI JAKARTA
    </text>

    <!-- Badge Tag -->
    <rect x="1080" y="42" width="150" height="36" rx="18" fill="#064e3b" stroke="#34d399" stroke-width="1.5"/>
    <text x="1155" y="65" font-family="'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle">
      RULE-BASED FLOW
    </text>
  </g>

  <!-- ==================== TAHAP 1: INPUT PELAPOR ==================== -->
  <g transform="translate(350, 200)" filter="url(#dropShadow)">
    <rect width="700" height="150" rx="14" fill="url(#cardGradPelapor)" stroke="#10b981" stroke-width="2"/>
    <!-- Stage Pill -->
    <rect x="25" y="-14" width="180" height="28" rx="14" fill="#047857"/>
    <text x="115" y="5" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">
      TAHAP 1: INPUT PELAPORAN
    </text>
    
    <!-- Title & Description -->
    <text x="40" y="48" font-family="'Segoe UI', Roboto, sans-serif" font-size="20" font-weight="700" fill="#0f172a">
      1. Pelapor Mengisi Formulir Terstruktur KALIBRA
    </text>
    <text x="40" y="78" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="400" fill="#334155">
      Civitas akademika (Mahasiswa/Dosen terotentikasi) menginput data laporan kerusakan fasilitas.
    </text>

    <!-- Input Chips -->
    <g transform="translate(40, 95)">
      <!-- Chip 1 -->
      <rect x="0" y="0" width="140" height="32" rx="6" fill="#dcfce7" stroke="#86efac" stroke-width="1"/>
      <text x="70" y="21" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#166534" text-anchor="middle">📍 Lokasi (Gedung/Ruang)</text>
      <!-- Chip 2 -->
      <rect x="150" y="0" width="140" height="32" rx="6" fill="#dcfce7" stroke="#86efac" stroke-width="1"/>
      <text x="220" y="21" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#166534" text-anchor="middle">🏷️ Kategori Kerusakan</text>
      <!-- Chip 3 -->
      <rect x="300" y="0" width="130" height="32" rx="6" fill="#dcfce7" stroke="#86efac" stroke-width="1"/>
      <text x="365" y="21" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#166534" text-anchor="middle">⚡ Tingkat Urgensi</text>
      <!-- Chip 4 -->
      <rect x="440" y="0" width="170" height="32" rx="6" fill="#dcfce7" stroke="#86efac" stroke-width="1"/>
      <text x="525" y="21" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#166534" text-anchor="middle">📷 Bukti Foto / Video</text>
    </g>
  </g>

  <!-- Connector Line 1 to 2 -->
  <line x1="700" y1="350" x2="700" y2="400" stroke="#047857" stroke-width="2.5" marker-end="url(#arrow)"/>

  <!-- ==================== TAHAP 2: MESIN ROUTING ==================== -->
  <g transform="translate(380, 400)" filter="url(#dropShadow)">
    <rect width="640" height="110" rx="14" fill="url(#cardGradEngine)" stroke="#059669" stroke-width="2"/>
    <!-- Stage Pill -->
    <rect x="25" y="-14" width="200" height="28" rx="14" fill="#059669"/>
    <text x="125" y="5" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">
      TAHAP 2: MESIN ROUTING
    </text>

    <text x="40" y="44" font-family="'Segoe UI', Roboto, sans-serif" font-size="18" font-weight="700" fill="#0f172a">
      2. Mesin Distribusi Berbasis Aturan (Rule-Based Engine)
    </text>
    <text x="40" y="74" font-family="'Segoe UI', Roboto, sans-serif" font-size="13.5" font-weight="400" fill="#334155">
      Sistem memvalidasi kelengkapan berkas, meng-generate ID Tiket resmi, dan memetakan unit kerja teknisi.
    </text>
  </g>

  <!-- Branching Lines from Stage 2 to 4 Units -->
  <!-- Center Main Drop -->
  <line x1="700" y1="510" x2="700" y2="550" stroke="#047857" stroke-width="2"/>
  <!-- Horizontal Bus -->
  <line x1="200" y1="550" x2="1200" y2="550" stroke="#047857" stroke-width="2"/>
  <!-- 4 Drop Lines with Arrows -->
  <line x1="200" y1="550" x2="200" y2="585" stroke="#047857" stroke-width="2" marker-end="url(#arrow)"/>
  <line x1="533" y1="550" x2="533" y2="585" stroke="#047857" stroke-width="2" marker-end="url(#arrow)"/>
  <line x1="866" y1="550" x2="866" y2="585" stroke="#047857" stroke-width="2" marker-end="url(#arrow)"/>
  <line x1="1200" y1="550" x2="1200" y2="585" stroke="#047857" stroke-width="2" marker-end="url(#arrow)"/>

  <!-- ==================== 4 SUB-UNIT TEKNISI ==================== -->
  <!-- Unit 1: Elektrikal -->
  <g transform="translate(60, 585)" filter="url(#dropShadow)">
    <rect width="280" height="150" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
    <rect x="0" y="0" width="280" height="38" rx="10" fill="#e0f2fe"/>
    <rect x="0" y="28" width="280" height="10" fill="#e0f2fe"/>
    <text x="140" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700" fill="#0369a1" text-anchor="middle">
      ⚡ Kategori: Elektrikal
    </text>
    <text x="15" y="65" font-family="'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="700" fill="#0f172a">Unit Listrik &amp; HVAC (AC)</text>
    <text x="15" y="90" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#64748b">• Perbaikan AC bocor / mati</text>
    <text x="15" y="110" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#64748b">• Lampu kelas &amp; saklar mati</text>
    <text x="15" y="130" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#64748b">• Stopkontak korsleting &amp; MCB</text>
  </g>

  <!-- Unit 2: Plumbing -->
  <g transform="translate(393, 585)" filter="url(#dropShadow)">
    <rect width="280" height="150" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="1.8"/>
    <rect x="0" y="0" width="280" height="38" rx="10" fill="#ccfbf1"/>
    <rect x="0" y="28" width="280" height="10" fill="#ccfbf1"/>
    <text x="140" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700" fill="#0f766e" text-anchor="middle">
      💧 Kategori: Plumbing / Air
    </text>
    <text x="15" y="65" font-family="'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="700" fill="#0f172a">Unit Plumbing &amp; Sanitasi</text>
    <text x="15" y="90" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#64748b">• Kebocoran pipa air gedung</text>
    <text x="15" y="110" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#64748b">• Kran patah &amp; air toilet mati</text>
    <text x="15" y="130" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#64748b">• Wastafel / kloset tersumbat</text>
  </g>

  <!-- Unit 3: Bangunan & Sarpras -->
  <g transform="translate(726, 585)" filter="url(#dropShadow)">
    <rect width="280" height="150" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
    <rect x="0" y="0" width="280" height="38" rx="10" fill="#fef3c7"/>
    <rect x="0" y="28" width="280" height="10" fill="#fef3c7"/>
    <text x="140" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700" fill="#b45309" text-anchor="middle">
      🏢 Kategori: Bangunan/Sarpras
    </text>
    <text x="15" y="65" font-family="'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="700" fill="#0f172a">Unit Konstruksi Sipil &amp; Mebel</text>
    <text x="15" y="90" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#64748b">• Plafon retak / atap bocor</text>
    <text x="15" y="110" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#64748b">• Engsel pintu &amp; kunci kelas</text>
    <text x="15" y="130" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#64748b">• Kursi kuliah &amp; proyektor kelas</text>
  </g>

  <!-- Unit 4: Lingkungan & K3 -->
  <g transform="translate(1060, 585)" filter="url(#dropShadow)">
    <rect width="280" height="150" rx="10" fill="#ffffff" stroke="#16a34a" stroke-width="1.8"/>
    <rect x="0" y="0" width="280" height="38" rx="10" fill="#dcfce7"/>
    <rect x="0" y="28" width="280" height="10" fill="#dcfce7"/>
    <text x="140" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700" fill="#15803d" text-anchor="middle">
      🌿 Kategori: Lingkungan &amp; K3
    </text>
    <text x="15" y="65" font-family="'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="700" fill="#0f172a">Bagian Kebersihan &amp; K3 UNJ</text>
    <text x="15" y="90" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#64748b">• Penanganan pohon tumbang</text>
    <text x="15" y="110" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#64748b">• Genangan air &amp; lantai licin</text>
    <text x="15" y="130" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#64748b">• Tumpukan sampah &amp; bau limbah</text>
  </g>

  <!-- Re-converge 4 Units to Stage 3 -->
  <line x1="200" y1="735" x2="200" y2="770" stroke="#64748b" stroke-width="1.5"/>
  <line x1="533" y1="735" x2="533" y2="770" stroke="#64748b" stroke-width="1.5"/>
  <line x1="866" y1="735" x2="866" y2="770" stroke="#64748b" stroke-width="1.5"/>
  <line x1="1200" y1="735" x2="1200" y2="770" stroke="#64748b" stroke-width="1.5"/>
  
  <line x1="200" y1="770" x2="1200" y2="770" stroke="#64748b" stroke-width="1.5"/>
  <line x1="700" y1="770" x2="700" y2="815" stroke="#047857" stroke-width="2.5" marker-end="url(#arrow)"/>

  <!-- ==================== TAHAP 3: PAPAN KANBAN & PIC ==================== -->
  <g transform="translate(300, 815)" filter="url(#dropShadow)">
    <rect width="800" height="150" rx="14" fill="url(#cardGradKanban)" stroke="#0284c7" stroke-width="2"/>
    <!-- Stage Pill -->
    <rect x="25" y="-14" width="220" height="28" rx="14" fill="#0284c7"/>
    <text x="135" y="5" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">
      TAHAP 3: PAPAN KERJA KANBAN
    </text>

    <text x="40" y="48" font-family="'Segoe UI', Roboto, sans-serif" font-size="19" font-weight="700" fill="#0f172a">
      3. Penugasan PIC &amp; Antrean Kerja Lapangan
    </text>
    <text x="40" y="78" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="400" fill="#334155">
      Tiket masuk ke kolom "Menunggu (Backlog)". Teknisi mengklaim tiket atau ditugaskan oleh koordinator BPU.
    </text>

    <!-- Mini Kanban Simulation -->
    <g transform="translate(40, 95)">
      <rect x="0" y="0" width="225" height="34" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1"/>
      <text x="112" y="22" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#0284c7" text-anchor="middle">1. Menunggu (Backlog)</text>
      
      <text x="240" y="23" font-family="'Segoe UI', Roboto, sans-serif" font-size="16" fill="#64748b">➔</text>
      
      <rect x="260" y="0" width="235" height="34" rx="6" fill="#fef3c7" stroke="#fbbf24" stroke-width="1"/>
      <text x="377" y="22" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#b45309" text-anchor="middle">2. Dikerjakan (In Progress)</text>
      
      <text x="510" y="23" font-family="'Segoe UI', Roboto, sans-serif" font-size="16" fill="#64748b">➔</text>
      
      <rect x="530" y="0" width="190" height="34" rx="6" fill="#dcfce7" stroke="#4ade80" stroke-width="1"/>
      <text x="625" y="22" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#15803d" text-anchor="middle">3. Selesai (Done)</text>
    </g>
  </g>

  <!-- Connector Line 3 to 4 -->
  <line x1="700" y1="965" x2="700" y2="1020" stroke="#047857" stroke-width="2.5" marker-end="url(#arrow)"/>

  <!-- ==================== TAHAP 4: KONDISI LAPANGAN (DECISION) ==================== -->
  <g transform="translate(420, 1020)" filter="url(#dropShadow)">
    <polygon points="280,0 560,70 280,140 0,70" fill="url(#cardGradDecision)" stroke="#d97706" stroke-width="2"/>
    <text x="280" y="60" font-family="'Segoe UI', Roboto, sans-serif" font-size="17" font-weight="800" fill="#92400e" text-anchor="middle">
      KONDISI DI LAPANGAN
    </text>
    <text x="280" y="85" font-family="'Segoe UI', Roboto, sans-serif" font-size="13.5" font-weight="500" fill="#78350f" text-anchor="middle">
      Bagaimana status proses pengerjaan teknisi?
    </text>
  </g>

  <!-- 3 Decision Branches -->
  <!-- Left Branch: Reassignment -->
  <line x1="420" y1="1090" x2="250" y2="1090" stroke="#d97706" stroke-width="2"/>
  <line x1="250" y1="1090" x2="250" y2="1220" stroke="#d97706" stroke-width="2" marker-end="url(#arrowAmber)"/>
  <text x="290" y="1080" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#b45309">Kendala / Berhalangan</text>

  <!-- Center Branch: Selesai Tepat Waktu -->
  <line x1="700" y1="1160" x2="700" y2="1220" stroke="#047857" stroke-width="2.5" marker-end="url(#arrow)"/>
  <text x="715" y="1195" font-family="'Segoe UI', Roboto, sans-serif" font-size="12.5" font-weight="700" fill="#047857">Normal Selesai</text>

  <!-- Right Branch: Melewati SLA (Overdue) -->
  <line x1="980" y1="1090" x2="1150" y2="1090" stroke="#dc2626" stroke-width="2"/>
  <line x1="1150" y1="1090" x2="1150" y2="1220" stroke="#dc2626" stroke-width="2" marker-end="url(#arrowRed)"/>
  <text x="1000" y="1080" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">Lewat Batas SLA</text>

  <!-- ==================== TIGA HASIL KONDISI LAPANGAN ==================== -->
  
  <!-- KIRI: Pengalihan Tugas (Reassignment) -->
  <g transform="translate(80, 1220)" filter="url(#dropShadow)">
    <rect width="340" height="210" rx="12" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
    <rect x="0" y="0" width="340" height="38" rx="12" fill="#fef3c7"/>
    <rect x="0" y="28" width="340" height="10" fill="#fef3c7"/>
    <text x="170" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700" fill="#92400e" text-anchor="middle">
      🔄 Pengalihan Tugas (Reassignment)
    </text>
    
    <text x="20" y="65" font-family="'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="700" fill="#0f172a">Jika Teknisi Berhalangan:</text>
    <text x="20" y="90" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#475569">• Sakit, izin, atau penugasan ganda</text>
    <text x="20" y="112" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#475569">• Butuh personel dengan kualifikasi khusus</text>
    
    <rect x="20" y="130" width="300" height="60" rx="8" fill="#fffbeb" stroke="#fde68a" stroke-width="1"/>
    <text x="35" y="152" font-family="'Segoe UI', Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#92400e">Tindakan Sistem:</text>
    <text x="35" y="172" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="400" fill="#78350f">Tiket dialihkan ke PIC baru + catatan serah terima.</text>
  </g>

  <!-- TENGAH: Selesai & Unggah Bukti -->
  <g transform="translate(530, 1220)" filter="url(#dropShadow)">
    <rect width="340" height="210" rx="12" fill="#ffffff" stroke="#10b981" stroke-width="2"/>
    <rect x="0" y="0" width="340" height="38" rx="12" fill="#d1fae5"/>
    <rect x="0" y="28" width="340" height="10" fill="#d1fae5"/>
    <text x="170" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700" fill="#065f46" text-anchor="middle">
      ✅ Penyelesaian Normal (Resolved)
    </text>
    
    <text x="20" y="65" font-family="'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="700" fill="#0f172a">Perbaikan Selesai di Lokasi:</text>
    <text x="20" y="90" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#475569">• Teknisi menyelesaikan fisik fasilitas</text>
    <text x="20" y="112" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#475569">• Wajib unggah foto hasil kerja (After)</text>
    
    <rect x="20" y="130" width="300" height="60" rx="8" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>
    <text x="35" y="152" font-family="'Segoe UI', Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#065f46">Tindakan Sistem:</text>
    <text x="35" y="172" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="400" fill="#047857">Tiket 'Done', notifikasi &amp; rating ke pelapor.</text>
  </g>

  <!-- KANAN: Peringatan Keterlambatan (Overdue SLA) -->
  <g transform="translate(980, 1220)" filter="url(#dropShadow)">
    <rect width="340" height="210" rx="12" fill="#ffffff" stroke="#ef4444" stroke-width="1.8"/>
    <rect x="0" y="0" width="340" height="38" rx="12" fill="#fee2e2"/>
    <rect x="0" y="28" width="340" height="10" fill="#fee2e2"/>
    <text x="170" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700" fill="#991b1b" text-anchor="middle">
      ⏱️ Keterlambatan Batas Waktu (SLA)
    </text>
    
    <text x="20" y="65" font-family="'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="700" fill="#0f172a">Jika Melewati Target Waktu:</text>
    <text x="20" y="90" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#475569">• Darurat (&gt; 2 Jam) atau Tinggi (&gt; 24 Jam)</text>
    <text x="20" y="112" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="400" fill="#475569">• Belum selesai dikerjakan teknisi</text>
    
    <rect x="20" y="130" width="300" height="60" rx="8" fill="#fef2f2" stroke="#fecaca" stroke-width="1"/>
    <text x="35" y="152" font-family="'Segoe UI', Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#991b1b">Tindakan Sistem:</text>
    <text x="35" y="172" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="400" fill="#b91c1c">Kartu merah + atensi di Dashboard Pimpinan.</text>
  </g>

  <!-- Loopback arrow from Reassignment back to Kanban -->
  <path d="M 250 1430 L 250 1500 L 150 1500 L 150 890 L 300 890" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#arrowAmber)"/>
  <text x="160" y="1525" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="600" fill="#d97706">Masuk kembali ke antrean PIC baru</text>

  <!-- Final Status to Pelapor & Pimpinan -->
  <line x1="700" y1="1430" x2="700" y2="1520" stroke="#047857" stroke-width="2.5" marker-end="url(#arrow)"/>
  <line x1="1150" y1="1430" x2="1150" y2="1520" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrowRed)"/>

  <!-- ==================== TAHAP 5: TRANSPARANSI & EVALUASI ==================== -->
  <g transform="translate(420, 1520)" filter="url(#dropShadow)">
    <rect width="560" height="120" rx="14" fill="#ffffff" stroke="#047857" stroke-width="2"/>
    <rect x="25" y="-14" width="230" height="28" rx="14" fill="#047857"/>
    <text x="140" y="5" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">
      TAHAP 5: EVALUASI &amp; ULASAN
    </text>
    <text x="35" y="45" font-family="'Segoe UI', Roboto, sans-serif" font-size="17" font-weight="700" fill="#0f172a">
      Transparansi Pelapor &amp; Monitoring Pimpinan
    </text>
    <text x="35" y="75" font-family="'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="400" fill="#334155">
      • Pelapor: Memberikan rating bintang (1–5) &amp; konfirmasi kepuasan fasilitas.
    </text>
    <text x="35" y="98" font-family="'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="400" fill="#334155">
      • Pimpinan: Menerima rekapitulasi KPI durasi kerja teknisi &amp; evaluasi sarpras.
    </text>
  </g>

  <!-- ==================== FOOTER ==================== -->
  <g transform="translate(60, 1720)">
    <rect width="1280" height="70" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <text x="30" y="42" font-family="'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="600" fill="#475569">
      Dokumentasi Sistem Informasi Sarana Prasarana KALIBRA • Universitas Negeri Jakarta
    </text>
    <text x="1250" y="42" font-family="'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="600" fill="#047857" text-anchor="end">
      Versi 2.0 (Arsitektur Terkalibrasi &amp; Terverifikasi)
    </text>
  </g>
</svg>
`;

async function main() {
  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const svgPath = path.join(publicDir, 'diagram-alur-distribusi-tugas.svg');
  const pngPath = path.join(publicDir, 'diagram-alur-distribusi-tugas.png');

  // Save SVG
  fs.writeFileSync(svgPath, svgContent, 'utf-8');
  console.log('✓ SVG saved to:', svgPath);

  // Convert SVG to high-res PNG (2x density)
  await sharp(Buffer.from(svgContent), { density: 150 })
    .png({ quality: 100 })
    .toFile(pngPath);
  console.log('✓ PNG saved to:', pngPath);
}

main().catch(console.error);

