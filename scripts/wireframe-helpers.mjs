import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

export const OUT_DIR = path.resolve('public', 'wireframes');
export const ROOT_OUT_DIR = path.resolve('wireframes');
export const ARTIFACT_DIR = path.resolve('C:\\Users\\USER\\.gemini\\antigravity\\brain\\e0e99cc6-9c85-4755-8e23-8ca7ae97ff34');

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
if (!fs.existsSync(ROOT_OUT_DIR)) fs.mkdirSync(ROOT_OUT_DIR, { recursive: true });

export async function saveSvgAndPng(filenameBase, svgContent) {
  const svgPath = path.join(OUT_DIR, `${filenameBase}.svg`);
  const pngPath = path.join(OUT_DIR, `${filenameBase}.png`);
  const rootPngPath = path.join(ROOT_OUT_DIR, `${filenameBase}.png`);
  const artifactPngPath = path.join(ARTIFACT_DIR, `${filenameBase}.png`);

  // Sanitize unescaped ampersands for strict XML parser
  const sanitizedSvg = svgContent.replace(/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;');

  fs.writeFileSync(svgPath, sanitizedSvg, 'utf-8');

  // Convert SVG to PNG using sharp
  const buffer = Buffer.from(sanitizedSvg);
  await sharp(buffer)
    .png({ quality: 95, compressionLevel: 8 })
    .toFile(pngPath);

  // Copy to root wireframes/ and artifact dir
  fs.copyFileSync(pngPath, rootPngPath);
  try {
    fs.copyFileSync(pngPath, artifactPngPath);
  } catch (err) {
    console.warn(`Artifact copy notice: ${err.message}`);
  }

  console.log(`[SUCCESS] Generated: ${filenameBase}.png (${pngPath})`);
}

export function renderHeaderBanner(width, moduleNum, title, subtitle) {
  return `
    <g transform="translate(40, 24)">
      <rect width="${width - 80}" height="96" rx="12" fill="#0f172a"/>
      <rect x="0" y="90" width="${width - 80}" height="6" rx="3" fill="#2563eb"/>
      <text x="36" y="42" font-family="'Segoe UI', Inter, sans-serif" font-size="22" font-weight="800" fill="#ffffff" letter-spacing="0.5">
        LOW-FIDELITY WIREFRAME • ${moduleNum.toUpperCase()}: ${title.toUpperCase()}
      </text>
      <text x="36" y="70" font-family="'Segoe UI', Inter, sans-serif" font-size="13" font-weight="500" fill="#94a3b8">
        ${subtitle} • SISTEM KALIBRA (UNJ FIX) • BIRO PENGELOLAAN UMUM
      </text>
      
      <!-- Legend Badge -->
      <g transform="translate(${width - 450}, 26)">
        <rect width="340" height="42" rx="8" fill="#1e293b" stroke="#334155" stroke-width="1"/>
        <text x="20" y="26" font-family="'Segoe UI', Inter, sans-serif" font-size="11" font-weight="600" fill="#cbd5e1">
          📐 SPEC: 1:1 UI/UX LO-FI BLUEPRINT
        </text>
      </g>
    </g>
  `;
}

export function renderWindow(x, y, w, h, title, url, contentSvg) {
  return `
    <g transform="translate(${x}, ${y})">
      <!-- Window Shadow & Frame -->
      <rect width="${w}" height="${h}" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
      
      <!-- Chrome Titlebar -->
      <path d="M 0,10 A 10,10 0 0,1 10,0 L ${w - 10},0 A 10,10 0 0,1 ${w},10 L ${w},36 L 0,36 Z" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
      
      <!-- Window Control Dots -->
      <circle cx="18" cy="18" r="4.5" fill="#cbd5e1"/>
      <circle cx="32" cy="18" r="4.5" fill="#cbd5e1"/>
      <circle cx="46" cy="18" r="4.5" fill="#cbd5e1"/>
      
      <!-- URL Bar -->
      <rect x="68" y="7" width="${Math.min(w - 240, 420)}" height="22" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
      <text x="80" y="22" font-family="'Segoe UI', Inter, monospace" font-size="10.5" fill="#64748b">${url}</text>
      
      <!-- Window Title -->
      <text x="${w - 18}" y="22" font-family="'Segoe UI', Inter, sans-serif" font-size="11.5" font-weight="700" fill="#334155" text-anchor="end">${title}</text>
      
      <!-- Window Content Body -->
      <g transform="translate(0, 36)">
        <clipPath id="clip-${x}-${y}">
          <rect width="${w}" height="${h - 36}" rx="0"/>
        </clipPath>
        <g clip-path="url(#clip-${x}-${y})">
          ${contentSvg}
        </g>
      </g>
    </g>
  `;
}

export function renderPlaceholderBox(x, y, w, h, label = 'Image Placeholder') {
  return `
    <g transform="translate(${x}, ${y})">
      <rect width="${w}" height="${h}" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
      <!-- Diagonal X -->
      <line x1="0" y1="0" x2="${w}" y2="${h}" stroke="#e2e8f0" stroke-width="1"/>
      <line x1="${w}" y1="0" x2="0" y2="${h}" stroke="#e2e8f0" stroke-width="1"/>
      <rect x="${Math.max(10, w / 2 - 60)}" y="${h / 2 - 12}" width="${Math.min(120, w - 20)}" height="24" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
      <text x="${w / 2}" y="${h / 2 + 4}" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b" text-anchor="middle" font-weight="600">${label}</text>
    </g>
  `;
}

export function renderButton(x, y, w, h, label, isPrimary = true) {
  const bg = isPrimary ? '#0f172a' : '#ffffff';
  const border = isPrimary ? '#0f172a' : '#94a3b8';
  const textColor = isPrimary ? '#ffffff' : '#1e293b';
  return `
    <g transform="translate(${x}, ${y})">
      <rect width="${w}" height="${h}" rx="5" fill="${bg}" stroke="${border}" stroke-width="1"/>
      <text x="${w / 2}" y="${h / 2 + 4}" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="600" fill="${textColor}" text-anchor="middle">${label}</text>
    </g>
  `;
}

export function renderInput(x, y, w, h, label, placeholder = '') {
  return `
    <g transform="translate(${x}, ${y})">
      ${label ? `<text x="0" y="-5" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155">${label}</text>` : ''}
      <rect width="${w}" height="${h}" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
      ${placeholder ? `<text x="10" y="${h / 2 + 4}" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#94a3b8">${placeholder}</text>` : ''}
    </g>
  `;
}

export function renderBadge(x, y, label, isDark = false) {
  const w = label.length * 6.5 + 14;
  const bg = isDark ? '#1e293b' : '#f1f5f9';
  const text = isDark ? '#ffffff' : '#475569';
  const border = isDark ? '#1e293b' : '#cbd5e1';
  return `
    <g transform="translate(${x}, ${y})">
      <rect width="${w}" height="18" rx="9" fill="${bg}" stroke="${border}" stroke-width="0.8"/>
      <text x="${w / 2}" y="12.5" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="600" fill="${text}" text-anchor="middle">${label}</text>
    </g>
  `;
}

export function renderSidebar(w, h, activeTitle, menuItems) {
  return `
    <g>
      <rect width="${w}" height="${h}" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
      <!-- Brand in Sidebar -->
      <g transform="translate(14, 14)">
        <rect width="24" height="24" rx="5" fill="#0f172a"/>
        <text x="12" y="16.5" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="900" fill="#ffffff" text-anchor="middle">U</text>
        <text x="32" y="14" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#0f172a">UNJ FIX</text>
        <text x="32" y="24" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="500" fill="#64748b">BPU Kampus</text>
      </g>
      
      <line x1="0" y1="48" x2="${w}" y2="48" stroke="#e2e8f0" stroke-width="1"/>
      
      <!-- Menu Items -->
      ${menuItems.map((item, idx) => {
        const itemY = 58 + idx * 30;
        const isActive = item === activeTitle;
        const bg = isActive ? '#0f172a' : 'transparent';
        const textColor = isActive ? '#ffffff' : '#475569';
        const fw = isActive ? '700' : '500';
        return `
          <g transform="translate(8, ${itemY})">
            <rect width="${w - 16}" height="25" rx="5" fill="${bg}"/>
            <circle cx="12" cy="12.5" r="3" fill="${isActive ? '#ffffff' : '#94a3b8'}"/>
            <text x="22" y="16" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="${fw}" fill="${textColor}">${item}</text>
          </g>
        `;
      }).join('')}
    </g>
  `;
}

export function renderTopbar(w, breadcrumb, roleName) {
  return `
    <g>
      <rect width="${w}" height="38" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
      <!-- Breadcrumb -->
      <text x="14" y="23" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#64748b">
        ${breadcrumb}
      </text>
      
      <!-- Quick search mockup -->
      <rect x="${w - 320}" y="7" width="130" height="24" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
      <text x="${w - 310}" y="22" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#94a3b8">🔍 Cari... (Ctrl+K)</text>
      
      <!-- Role Badge -->
      <rect x="${w - 175}" y="8" width="75" height="22" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.8"/>
      <text x="${w - 137}" y="22" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="600" fill="#334155" text-anchor="middle">${roleName}</text>
      
      <!-- Avatar -->
      <circle cx="${w - 45}" cy="19" r="11" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1"/>
      <text x="${w - 45}" y="23" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="700" fill="#475569" text-anchor="middle">AF</text>
    </g>
  `;
}

export function renderMetricCard(x, y, w, h, title, val, subtext) {
  return `
    <g transform="translate(${x}, ${y})">
      <rect width="${w}" height="${h}" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
      <text x="14" y="22" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#64748b">${title}</text>
      <text x="14" y="52" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="800" fill="#0f172a">${val}</text>
      <text x="14" y="70" font-family="'Segoe UI', sans-serif" font-size="9.5" fill="#94a3b8">${subtext}</text>
      <circle cx="${w - 24}" cy="24" r="12" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.8"/>
      <text x="${w - 24}" y="28" font-family="'Segoe UI', sans-serif" font-size="10" fill="#64748b" text-anchor="middle">■</text>
    </g>
  `;
}
