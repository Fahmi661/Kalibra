/**
 * KALIBRA - Frontend Security & Input Sanitization Engine
 * 
 * Modul ini menyediakan pengamanan boundary frontend:
 * 1. Sanitasi input terhadap serangan XSS (Cross-Site Scripting)
 * 2. Pembersihan karakter null-byte & injeksi skrip
 * 3. Rate-limiter sisi klien untuk pencegahan brute-force login
 * 4. Validasi format & batas keamanan input
 */

// Regex pola berbahaya yang sering digunakan untuk XSS atau injeksi
const DANGEROUS_PATTERNS = [
  /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
  /javascript:/gi,
  /vbscript:/gi,
  /data:text\/html/gi,
  /on\w+\s*=/gi, // onerror=, onclick=, onload=, dll
  /<iframe/gi,
  /<object/gi,
  /<embed/gi
];

/**
 * Membersihkan string dari karakter berbahaya dan tag HTML/XSS
 */
export function sanitizeInput(raw: unknown): string {
  if (typeof raw !== 'string') {
    if (raw === null || raw === undefined) return '';
    return String(raw);
  }

  // 1. Hapus null bytes (\0) dan control characters berbahaya
  let clean = raw.replace(/\0/g, '').trim();

  // 2. Netralkan pola skrip berbahaya
  for (const pattern of DANGEROUS_PATTERNS) {
    clean = clean.replace(pattern, '');
  }

  // 3. Encode karakter pembuka/penutup tag jika masih tersisa
  clean = clean
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');

  return clean;
}

/**
 * Deep-sanitasi untuk objek atau payload form sebelum diproses
 */
export function sanitizeObject<T>(input: T): T {
  if (input === null || input === undefined) return input;

  if (typeof input === 'string') {
    return sanitizeInput(input) as unknown as T;
  }

  if (Array.isArray(input)) {
    return input.map((item) => sanitizeObject(item)) as unknown as T;
  }

  if (typeof input === 'object') {
    const sanitizedObj: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(input)) {
      // Cegah Prototype Pollution
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
        continue;
      }
      sanitizedObj[key] = sanitizeObject(value);
    }
    return sanitizedObj as T;
  }

  return input;
}

/**
 * Rate Limiter sisi klien (Anti Brute-Force)
 * Mencegah pengiriman berulang otomatis pada formulir autentikasi.
 */
interface RateLimitState {
  attempts: number;
  lockedUntil: number; // timestamp ms
}

const STORAGE_KEY = 'unj_auth_rate_limit';
const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 30 * 1000; // 30 detik

export const authRateLimiter = {
  getState(): RateLimitState {
    if (typeof window === 'undefined') {
      return { attempts: 0, lockedUntil: 0 };
    }
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return { attempts: 0, lockedUntil: 0 };
      const parsed = JSON.parse(raw) as RateLimitState;
      // Jika waktu kunci sudah lewat, reset otomatis
      if (parsed.lockedUntil > 0 && Date.now() > parsed.lockedUntil) {
        this.reset();
        return { attempts: 0, lockedUntil: 0 };
      }
      return parsed;
    } catch {
      return { attempts: 0, lockedUntil: 0 };
    }
  },

  isLocked(): { locked: boolean; remainingSeconds: number } {
    const state = this.getState();
    const now = Date.now();
    if (state.lockedUntil > now) {
      const remainingSeconds = Math.ceil((state.lockedUntil - now) / 1000);
      return { locked: true, remainingSeconds };
    }
    return { locked: false, remainingSeconds: 0 };
  },

  recordFailedAttempt(): { locked: boolean; remainingAttempts: number; remainingSeconds: number } {
    if (typeof window === 'undefined') {
      return { locked: false, remainingAttempts: MAX_ATTEMPTS, remainingSeconds: 0 };
    }
    const state = this.getState();
    const attempts = state.attempts + 1;
    let lockedUntil = state.lockedUntil;

    if (attempts >= MAX_ATTEMPTS) {
      lockedUntil = Date.now() + LOCKOUT_DURATION_MS;
    }

    const newState: RateLimitState = { attempts, lockedUntil };
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
    } catch {
      // Ignore sessionStorage quota error
    }

    if (lockedUntil > Date.now()) {
      const remainingSeconds = Math.ceil((lockedUntil - Date.now()) / 1000);
      return { locked: true, remainingAttempts: 0, remainingSeconds };
    }

    return {
      locked: false,
      remainingAttempts: Math.max(0, MAX_ATTEMPTS - attempts),
      remainingSeconds: 0
    };
  },

  reset(): void {
    if (typeof window === 'undefined') return;
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
};

