import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const OUT_DIR = path.resolve('public', 'wireframes');
const ROOT_OUT_DIR = path.resolve('wireframes');
const ARTIFACT_DIR = path.resolve('C:\\Users\\USER\\.gemini\\antigravity\\brain\\e0e99cc6-9c85-4755-8e23-8ca7ae97ff34');

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
if (!fs.existsSync(ROOT_OUT_DIR)) fs.mkdirSync(ROOT_OUT_DIR, { recursive: true });

// Shared Wireframe SVG Helpers
export function renderHeaderBanner(width, moduleNum, title, subtitle) {
  return `
    <g transform="translate(40, 24)">
      <rect width="${width - 80}" height="100" rx="12" fill="#0f172a"/>
      <rect x="0" y="94" width="${width - 80}" height="6" rx="3" fill="#3b82f6"/>
      <text x="36" y="44" font-family="'Segoe UI', Inter, sans-serif" font-size="22" font-weight="800" fill="#ffffff" letter-spacing="0.5">
        LOW-FIDELITY WIREFRAME • ${moduleNum.toUpperCase()}: ${title.toUpperCase()}
      </text>
      <text x="36" y="74" font-family="'Segoe UI', Inter, sans-serif" font-size="13" font-weight="500" fill="#94a3b8">
        ${subtitle} • UNIVERSITAS NEGERI JAKARTA (UNJ FIX / KALIBRA)
      </text>
      
      <!-- Legend Badge -->
      <g transform="translate(${width - 430}, 28)">
        <rect width="320" height="42" rx="8" fill="#1e293b" stroke="#475569" stroke-width="1"/>
        <text x="20" y="26" font-family="'Segoe UI', Inter, sans-serif" font-size="11" font-weight="600" fill="#cbd5e1">
          STATUS: VERIFIED SPECIFICATION • LO-FI 1:1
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
      <path d="M 0,10 A 10,10 0 0,1 10,0 L ${w - 10},0 A 10,10 0 0,1 ${w},10 L ${w},38 L 0,38 Z" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
      
      <!-- Window Control Dots -->
      <circle cx="18" cy="19" r="5" fill="#cbd5e1"/>
      <circle cx="34" cy="19" r="5" fill="#cbd5e1"/>
      <circle cx="50" cy="19" r="5" fill="#cbd5e1"/>
      
      <!-- URL Bar -->
      <rect x="75" y="8" width="${Math.min(w - 280, 500)}" height="22" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
      <text x="90" y="23" font-family="'Segoe UI', Inter, monospace" font-size="11" fill="#64748b">${url}</text>
      
      <!-- Window Title -->
      <text x="${w - 20}" y="24" font-family="'Segoe UI', Inter, sans-serif" font-size="12" font-weight="700" fill="#475569" text-anchor="end">${title}</text>
      
      <!-- Window Content Body -->
      <g transform="translate(0, 38)">
        <clipPath id="clip-${x}-${y}">
          <rect width="${w}" height="${h - 38}" rx="0"/>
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
      <rect x="${w / 2 - 60}" y="${h / 2 - 12}" width="120" height="24" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
      <text x="${w / 2}" y="${h / 2 + 4}" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#64748b" text-anchor="middle" font-weight="600">${label}</text>
    </g>
  `;
}

export function renderButton(x, y, w, h, label, isPrimary = true) {
  const bg = isPrimary ? '#0f172a' : '#ffffff';
  const border = isPrimary ? '#0f172a' : '#94a3b8';
  const textColor = isPrimary ? '#ffffff' : '#1e293b';
  return `
    <g transform="translate(${x}, ${y})">
      <rect width="${w}" height="${h}" rx="6" fill="${bg}" stroke="${border}" stroke-width="1"/>
      <text x="${w / 2}" y="${h / 2 + 4}" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="600" fill="${textColor}" text-anchor="middle">${label}</text>
    </g>
  `;
}

export function renderInput(x, y, w, h, label, placeholder = '') {
  return `
    <g transform="translate(${x}, ${y})">
      ${label ? `<text x="0" y="-5" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="600" fill="#334155">${label}</text>` : ''}
      <rect width="${w}" height="${h}" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
      ${placeholder ? `<text x="12" y="${h / 2 + 4}" font-family="'Segoe UI', sans-serif" font-size="11" fill="#94a3b8">${placeholder}</text>` : ''}
    </g>
  `;
}

export function renderBadge(x, y, label, isDark = false) {
  const w = label.length * 7 + 16;
  const bg = isDark ? '#1e293b' : '#f1f5f9';
  const text = isDark ? '#ffffff' : '#475569';
  const border = isDark ? '#1e293b' : '#cbd5e1';
  return `
    <g transform="translate(${x}, ${y})">
      <rect width="${w}" height="20" rx="10" fill="${bg}" stroke="${border}" stroke-width="0.8"/>
      <text x="${w / 2}" y="14" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="600" fill="${text}" text-anchor="middle">${label}</text>
    </g>
  `;
}

export function renderSidebar(w, h, activeTitle, menuItems) {
  return `
    <g>
      <rect width="${w}" height="${h}" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
      <!-- Brand in Sidebar -->
      <g transform="translate(16, 16)">
        <rect width="28" height="28" rx="6" fill="#0f172a"/>
        <text x="14" y="19" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">U</text>
        <text x="36" y="16" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" fill="#0f172a">UNJ FIX</text>
        <text x="36" y="27" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="500" fill="#64748b">BPU Kampus</text>
      </g>
      
      <line x1="0" y1="56" x2="${w}" y2="56" stroke="#e2e8f0" stroke-width="1"/>
      
      <!-- Menu Items -->
      ${menuItems.map((item, idx) => {
        const itemY = 70 + idx * 34;
        const isActive = item === activeTitle;
        const bg = isActive ? '#0f172a' : 'transparent';
        const textColor = isActive ? '#ffffff' : '#475569';
        const fw = isActive ? '700' : '500';
        return `
          <g transform="translate(10, ${itemY})">
            <rect width="${w - 20}" height="28" rx="6" fill="${bg}"/>
            <circle cx="14" cy="14" r="3.5" fill="${isActive ? '#ffffff' : '#94a3b8'}"/>
            <text x="26" y="18" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="${fw}" fill="${textColor}">${item}</text>
          </g>
        `;
      }).join('')}
    </g>
  `;
}

export function renderTopbar(w, breadcrumb, roleName) {
  return `
    <g>
      <rect width="${w}" height="42" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
      <!-- Breadcrumb -->
      <text x="16" y="25" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="600" fill="#64748b">
        ${breadcrumb}
      </text>
      
      <!-- Quick search mockup -->
      <rect x="${w - 380}" y="8" width="160" height="26" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
      <text x="${w - 370}" y="24" font-family="'Segoe UI', sans-serif" font-size="10.5" fill="#94a3b8">🔍 Cari... (Ctrl+K)</text>
      
      <!-- Role Badge -->
      <rect x="${w - 200}" y="10" width="85" height="22" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.8"/>
      <text x="${w - 157}" y="25" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#334155" text-anchor="middle">${roleName}</text>
      
      <!-- Avatar -->
      <circle cx="${w - 85}" cy="21" r="13" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1"/>
      <text x="${w - 85}" y="25" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="700" fill="#475569" text-anchor="middle">AF</text>
    </g>
  `;
}

