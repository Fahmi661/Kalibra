import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

export const OUT_DIR = path.resolve('public', 'wireframes');
export const ROOT_OUT_DIR = path.resolve('wireframes');
export const ARTIFACT_DIR = path.resolve('C:\\Users\\USER\\.gemini\\antigravity\\brain\\e0e99cc6-9c85-4755-8e23-8ca7ae97ff34');

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
if (!fs.existsSync(ROOT_OUT_DIR)) fs.mkdirSync(ROOT_OUT_DIR, { recursive: true });

export async function saveScreenPng(filenameBase, svgContent) {
  const svgPath = path.join(OUT_DIR, `${filenameBase}.svg`);
  const pngPath = path.join(OUT_DIR, `${filenameBase}.png`);
  const rootPngPath = path.join(ROOT_OUT_DIR, `${filenameBase}.png`);
  const artifactPngPath = path.join(ARTIFACT_DIR, `${filenameBase}.png`);

  // Sanitize ampersands and unescaped < for XML parser
  let sanitizedSvg = svgContent.replace(/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;');
  sanitizedSvg = sanitizedSvg.replace(/<(?=[^a-zA-Z\/?!_])/g, '&lt;');

  fs.writeFileSync(svgPath, sanitizedSvg, 'utf-8');

  // Convert SVG to PNG at full resolution
  const buffer = Buffer.from(sanitizedSvg);
  await sharp(buffer)
    .png({ quality: 95, compressionLevel: 8 })
    .toFile(pngPath);

  fs.copyFileSync(pngPath, rootPngPath);
  try {
    fs.copyFileSync(pngPath, artifactPngPath);
  } catch (err) {
    // Artifact copy note
  }

  console.log(`[OK] Generated: ${filenameBase}.png`);
}

export function renderStandaloneHeader(width, screenCode, screenTitle, routeUrl) {
  return `
    <g transform="translate(40, 20)">
      <rect width="${width - 80}" height="64" rx="8" fill="#0f172a"/>
      <rect x="0" y="60" width="${width - 80}" height="4" rx="2" fill="#2563eb"/>
      
      <!-- Brand & Code -->
      <g transform="translate(24, 18)">
        <rect width="28" height="28" rx="5" fill="#2563eb"/>
        <text x="14" y="19" font-family="'Segoe UI', Inter, sans-serif" font-size="14" font-weight="900" fill="#ffffff" text-anchor="middle">K</text>
        <text x="38" y="19" font-family="'Segoe UI', Inter, sans-serif" font-size="14" font-weight="900" fill="#ffffff" letter-spacing="1">KALIBRA</text>
        <text x="110" y="19" font-family="'Segoe UI', Inter, sans-serif" font-size="12" fill="#94a3b8">• LOW-FIDELITY WIREFRAME</text>
      </g>

      <!-- Screen Title -->
      <g transform="translate(360, 26)">
        <text x="0" y="12" font-family="'Segoe UI', Inter, sans-serif" font-size="14" font-weight="800" fill="#ffffff">
          ${screenCode}: ${screenTitle.toUpperCase()}
        </text>
      </g>

      <!-- URL Badge -->
      <g transform="translate(${width - 450}, 16)">
        <rect width="350" height="32" rx="6" fill="#1e293b" stroke="#334155" stroke-width="1"/>
        <text x="16" y="21" font-family="'Segoe UI', monospace" font-size="11" fill="#cbd5e1">🔗 http://${routeUrl}</text>
      </g>
    </g>
  `;
}

export function renderStandaloneWindow(x, y, w, h, routeUrl, contentSvg) {
  return `
    <g transform="translate(${x}, ${y})">
      <!-- Outer Frame -->
      <rect width="${w}" height="${h}" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5" filter="drop-shadow(0 6px 16px rgba(0,0,0,0.06))"/>
      
      <!-- Browser Chrome Bar -->
      <path d="M 0,10 A 10,10 0 0,1 10,0 L ${w - 10},0 A 10,10 0 0,1 ${w},10 L ${w},42 L 0,42 Z" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
      
      <!-- Dots -->
      <circle cx="22" cy="21" r="5" fill="#cbd5e1"/>
      <circle cx="38" cy="21" r="5" fill="#cbd5e1"/>
      <circle cx="54" cy="21" r="5" fill="#cbd5e1"/>

      <!-- URL Input Field -->
      <rect x="80" y="8" width="560" height="26" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
      <text x="96" y="25" font-family="'Segoe UI', monospace" font-size="11.5" fill="#475569">🔒 https://${routeUrl}</text>

      <text x="${w - 24}" y="26" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="end">
        KALIBRA • SISTEM PENGELOLAAN FASILITAS KAMPUS UNJ
      </text>

      <!-- Body Area -->
      <g transform="translate(0, 42)">
        <clipPath id="screen-clip-${x}-${y}">
          <rect width="${w}" height="${h - 42}" rx="0"/>
        </clipPath>
        <g clip-path="url(#screen-clip-${x}-${y})">
          ${contentSvg}
        </g>
      </g>
    </g>
  `;
}

export function renderSidebar(w, h, activeTitle, menuItems) {
  return `
    <g>
      <rect width="${w}" height="${h}" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.2"/>
      
      <!-- Brand Header -->
      <g transform="translate(20, 20)">
        <rect width="36" height="36" rx="8" fill="#0f172a"/>
        <text x="18" y="24" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="900" fill="#ffffff" text-anchor="middle">K</text>
        <text x="46" y="20" font-family="'Segoe UI', sans-serif" font-size="15" font-weight="900" fill="#0f172a" letter-spacing="0.5">KALIBRA</text>
        <text x="46" y="34" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#64748b">BPU UNJ</text>
      </g>

      <line x1="0" y1="70" x2="${w}" y2="70" stroke="#e2e8f0" stroke-width="1.2"/>

      <text x="20" y="94" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="800" fill="#94a3b8" letter-spacing="0.8">MENU UTAMA</text>

      <!-- Menu Items -->
      ${menuItems.map((item, idx) => {
        const itemY = 108 + idx * 42;
        const isActive = item === activeTitle;
        const bg = isActive ? '#0f172a' : 'transparent';
        const textColor = isActive ? '#ffffff' : '#334155';
        const fw = isActive ? '700' : '500';
        return `
          <g transform="translate(14, ${itemY})">
            <rect width="${w - 28}" height="34" rx="6" fill="${bg}"/>
            <circle cx="16" cy="17" r="4" fill="${isActive ? '#ffffff' : '#94a3b8'}"/>
            <text x="30" y="22" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="${fw}" fill="${textColor}">${item}</text>
          </g>
        `;
      }).join('')}

      <!-- Bottom System Status -->
      <g transform="translate(20, ${h - 60})">
        <rect width="${w - 40}" height="42" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
        <circle cx="16" cy="21" r="4" fill="#10b981"/>
        <text x="28" y="24" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#0f172a">Server BPU: Aktif</text>
      </g>
    </g>
  `;
}

export function renderTopbar(w, breadcrumb, roleName, userName = 'Ahmad Fauzi') {
  return `
    <g>
      <rect width="${w}" height="54" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
      
      <!-- Breadcrumb -->
      <text x="24" y="32" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="600" fill="#64748b">
        ${breadcrumb}
      </text>

      <!-- Search Box -->
      <rect x="${w - 480}" y="11" width="220" height="32" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
      <text x="${w - 465}" y="31" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#94a3b8">🔍 Cari fasilitas, tiket... (Ctrl+K)</text>

      <!-- Role Badge -->
      <rect x="${w - 240}" y="12" width="105" height="30" rx="5" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
      <text x="${w - 188}" y="31" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">${roleName}</text>

      <!-- Avatar & Name -->
      <circle cx="${w - 105}" cy="27" r="16" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="${w - 105}" y="32" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#475569" text-anchor="middle">AF</text>
      <text x="${w - 80}" y="32" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">${userName}</text>
    </g>
  `;
}

export function renderPlaceholderBox(x, y, w, h, label = 'Foto / Bukti Kerusakan') {
  return `
    <g transform="translate(${x}, ${y})">
      <rect width="${w}" height="${h}" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <!-- Diagonal X -->
      <line x1="0" y1="0" x2="${w}" y2="${h}" stroke="#e2e8f0" stroke-width="1.2"/>
      <line x1="${w}" y1="0" x2="0" y2="${h}" stroke="#e2e8f0" stroke-width="1.2"/>
      <rect x="${w / 2 - 90}" y="${h / 2 - 14}" width="180" height="28" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
      <text x="${w / 2}" y="${h / 2 + 4}" font-family="'Segoe UI', sans-serif" font-size="11.5" fill="#475569" text-anchor="middle" font-weight="700">${label}</text>
    </g>
  `;
}

export function renderButton(x, y, w, h, label, isPrimary = true) {
  const bg = isPrimary ? '#0f172a' : '#ffffff';
  const border = isPrimary ? '#0f172a' : '#94a3b8';
  const textColor = isPrimary ? '#ffffff' : '#0f172a';
  return `
    <g transform="translate(${x}, ${y})">
      <rect width="${w}" height="${h}" rx="6" fill="${bg}" stroke="${border}" stroke-width="1.2"/>
      <text x="${w / 2}" y="${h / 2 + 4.5}" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="${textColor}" text-anchor="middle">${label}</text>
    </g>
  `;
}

export function renderInput(x, y, w, h, label, placeholder = '') {
  return `
    <g transform="translate(${x}, ${y})">
      ${label ? `<text x="0" y="-6" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">${label}</text>` : ''}
      <rect width="${w}" height="${h}" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      ${placeholder ? `<text x="14" y="${h / 2 + 4.5}" font-family="'Segoe UI', sans-serif" font-size="12" fill="#94a3b8">${placeholder}</text>` : ''}
    </g>
  `;
}

export function renderBadge(x, y, label, isDark = false) {
  const w = label.length * 7.5 + 20;
  const bg = isDark ? '#0f172a' : '#f1f5f9';
  const text = isDark ? '#ffffff' : '#334155';
  const border = isDark ? '#0f172a' : '#cbd5e1';
  return `
    <g transform="translate(${x}, ${y})">
      <rect width="${w}" height="24" rx="12" fill="${bg}" stroke="${border}" stroke-width="1"/>
      <text x="${w / 2}" y="16" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="${text}" text-anchor="middle">${label}</text>
    </g>
  `;
}

export function renderMetricCard(x, y, w, h, title, val, subtext) {
  return `
    <g transform="translate(${x}, ${y})">
      <rect width="${w}" height="${h}" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="18" y="26" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="700" fill="#64748b">${title}</text>
      <text x="18" y="60" font-family="'Segoe UI', sans-serif" font-size="28" font-weight="900" fill="#0f172a">${val}</text>
      <text x="18" y="82" font-family="'Segoe UI', sans-serif" font-size="11" fill="#94a3b8">${subtext}</text>
      <circle cx="${w - 30}" cy="30" r="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
      <text x="${w - 30}" y="35" font-family="'Segoe UI', sans-serif" font-size="13" fill="#64748b" text-anchor="middle">■</text>
    </g>
  `;
}
