<div align="center">

# KALIBRA

**Sistem Informasi Layanan Sarana dan Prasarana**
Fakultas Teknik, Universitas Negeri Jakarta

Platform terpadu untuk pelaporan, monitoring, dan penanganan sarana prasarana kampus.

[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0_Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-PostgreSQL-2D3748?style=flat-square&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Architecture](https://img.shields.io/badge/Architecture-Deterministic_Non--LLM-10b981?style=flat-square)](#2-filosofi-arsitektur-tanpa-llm)

</div>

---

## Daftar Isi

1. [Ringkasan](#1-ringkasan)
2. [Filosofi Arsitektur: Tanpa LLM](#2-filosofi-arsitektur-tanpa-llm)
3. [Arsitektur Sistem](#3-arsitektur-sistem)
4. [Aktor dan Hak Akses (RBAC)](#4-aktor-dan-hak-akses-rbac)
5. [Siklus Hidup Laporan](#5-siklus-hidup-laporan)
6. [Autentikasi dan Integrasi PDDikti](#6-autentikasi-dan-integrasi-pddikti)
7. [Keamanan](#7-keamanan)
8. [Standar Desain UI](#8-standar-desain-ui)
9. [Struktur Direktori](#9-struktur-direktori)
10. [Instalasi dan Menjalankan](#10-instalasi-dan-menjalankan)

---

## 1. Ringkasan

**KALIBRA** (*Kanal Layanan & Informasi Beban Kerusakan Sarana Prasarana*) adalah aplikasi web yang mengelola seluruh siklus pelaporan kerusakan, disposisi, perbaikan fisik, hingga evaluasi kualitas sarana dan prasarana di **Fakultas Teknik, Universitas Negeri Jakarta (FT UNJ)**.

Sistem ini menghubungkan empat pemangku kepentingan dalam satu ekosistem:

| Aktor | Peran |
| :--- | :--- |
| **Pelapor** (Mahasiswa, Dosen, Tendik) | Melaporkan kerusakan dengan bukti foto dan melacak progres tiket secara transparan. |
| **Teknisi Sarpras** | Menerima tugas terdisposisi, mengelola progres di lapangan, dan mengunggah dokumentasi perbaikan. |
| **Pimpinan** (Dekanat, Koordinator Prodi, Kepala Lab) | Memantau dasbor analitik, kepatuhan SLA, performa teknisi, dan kondisi fasilitas kritis. |
| **Super Admin** (Pengelola Sarpras BPU / Subbag Umum) | Mengelola master data, menugaskan tiket ke teknisi, memvalidasi inventaris, dan mengontrol hak akses. |

---

## 2. Filosofi Arsitektur: Tanpa LLM

> [!IMPORTANT]
> KALIBRA dibangun murni dengan **arsitektur deterministik berbasis aturan**, **validasi algoritmik**, dan **integrasi API resmi**, **tanpa ketergantungan pada Large Language Model (LLM) atau Generative AI**.

| Alasan | Penjelasan |
| :--- | :--- |
| **Zero hallucination dan integritas data** | Data sarana adalah entitas fisik riil (gedung, lantai, ruang, nomor inventaris). LLM bersifat probabilistik dan rentan berhalusinasi, sedangkan KALIBRA membutuhkan kepastian penuh. |
| **Validasi eksak ke PDDikti** | Data civitas dicocokkan secara *exact match* ke PDDikti Kemdiktisaintek lewat tunnel API resmi dan parser deterministik, bukan tebakan model bahasa. |
| **RBAC ketat, kebal prompt injection** | Hak akses ditegakkan oleh middleware (Edge Proxy) yang kaku, sehingga tidak terkena celah bypass seperti pada sistem berbasis LLM agent. |
| **Performa tinggi, tanpa biaya API** | Tanpa latensi inferensi (2-8 detik), respons server di bawah 50 ms, dan tanpa biaya token bulanan. |
| **Kedaulatan data kampus** | Data privasi sivitas (NIM, NIDN, email, nomor HP) tidak pernah dikirim ke penyedia AI pihak ketiga. |

### Rincian Pertimbangan

1. **Ketepatan lokasi dan aset fisik.** Kerusakan AC di *Ruang Teori 402, Gedung Dewi Sartika, Lantai 4* tidak boleh diklasifikasikan secara ambigu. KALIBRA memakai master data gedung dan ruang yang terindeks ketat.
2. **Keterlacakan dan audit birokrasi.** Setiap perubahan status mencatat *timestamp*, ID teknisi penanggung jawab, dan catatan penanganan yang dapat diaudit (*forensic audit trail*).
3. **Efisiensi sumber daya.** Tanpa model berukuran besar, aplikasi ringan untuk di-deploy di server lokal (*on-premise*) maupun container Docker standar.

---

## 3. Arsitektur Sistem

KALIBRA memakai pola **Next.js 16 App Router** dengan pemisahan tegas antara Server Components, Client Boundary, Edge Proxy, dan Service Layer.

```mermaid
flowchart TD
    subgraph Klien["Lapisan Klien"]
        Browser["Desktop & Mobile Browser"]
        UI["Responsive UI<br/>Tailwind CSS v4 + shadcn/ui"]
    end

    subgraph Gerbang["Gerbang & Keamanan (Edge Proxy)"]
        Proxy["src/proxy.ts<br/>Next.js 16 Proxy"]
        RBAC["Strict RBAC Guard<br/>Role & Session Cookie"]
        Sanitizer["XSS & Null-Byte Sanitizer"]
    end

    subgraph Portal["Portal Aplikasi"]
        PPelapor["Portal Pelapor<br/>/pelapor/*"]
        PTeknisi["Portal Teknisi<br/>/teknisi/*"]
        PPimpinan["Portal Pimpinan<br/>/pimpinan/*"]
        PAdmin["Portal Super Admin<br/>/dashboard/* dan /admin/*"]
    end

    subgraph Layanan["Service Layer"]
        Auth["Auth & Session Manager<br/>HMAC Token, Password Lockout"]
        PDDikti["PDDikti Resolver<br/>Tunnel Proxy & Local Cache"]
        Laporan["Ticketing & State Engine<br/>Lifecycle, Prioritas, Feedback"]
        Notif["Notification Engine"]
    end

    subgraph Data["Persistence"]
        Prisma["Prisma ORM"]
        DB[("PostgreSQL")]
        Ext["PDDikti Kemdiktisaintek API<br/>(Gateway Eksternal)"]
    end

    Browser --> Proxy
    UI --> Proxy
    Proxy --> RBAC --> Sanitizer

    Sanitizer -->|pelapor| PPelapor
    Sanitizer -->|teknisi| PTeknisi
    Sanitizer -->|pimpinan| PPimpinan
    Sanitizer -->|super_admin| PAdmin

    PPelapor --> Laporan
    PTeknisi --> Laporan
    PPimpinan --> Laporan
    PAdmin --> Laporan

    PPelapor --> Auth
    PAdmin --> Auth

    Laporan --> Notif
    Auth --> PDDikti
    PDDikti --> Ext
    PDDikti -.->|Cache fallback| DB

    Laporan --> Prisma
    Auth --> Prisma
    Prisma --> DB
```

---

## 4. Aktor dan Hak Akses (RBAC)

KALIBRA menerapkan isolasi peran mutlak. Pengguna dengan peran `pelapor` tidak dapat mengakses rute `/teknisi/*`, `/pimpinan/*`, atau `/admin/*`, dan sebaliknya.

### Matriks CRUD

| Aktor | Data Laporan | Feedback | Akun Pelapor | Akun Pegawai | FAQ | Log Sesi |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pelapor** | CR (milik sendiri) | C | RU (profil sendiri) | - | R | CD |
| **Super Admin** | CRUD | R | CRUD | RU | R | CD |
| **Teknisi Sarpras** | RU (status tugas) | - | - | RU (profil sendiri) | R | CD |
| **Pimpinan** | R (monitoring) | - | - | RU (profil sendiri) | R | CD |

**Keterangan:**

- **C** = Create (membuat data baru)
- **R** = Read (melihat data sesuai hak otorisasi)
- **U** = Update (memperbarui status atau profil)
- **D** = Delete / Destroy (menghapus data atau mengakhiri sesi)
- **-** = Terblokir. Akses dicegat Edge Proxy dengan HTTP 403 atau redirect.

---

## 5. Siklus Hidup Laporan

Setiap tiket kerusakan melewati state machine deterministik:

```mermaid
stateDiagram-v2
    [*] --> Menunggu: Pelapor submit laporan baru

    state Menunggu {
        [*] --> VerifikasiAdministrasi
        VerifikasiAdministrasi --> DisposisiTeknisi: Admin pilih teknisi
    }

    Menunggu --> Diproses: Teknisi menerima tugas dan mulai investigasi

    state Diproses {
        [*] --> PerbaikanFisik
        PerbaikanFisik --> UjiFungsi
        UjiFungsi --> UploadDokumentasi
    }

    Diproses --> Selesai: Teknisi tandai selesai dengan catatan teknis

    state Selesai {
        [*] --> NotifikasiKePelapor
        NotifikasiKePelapor --> RatingFeedback: Pelapor isi rating dan ulasan
    }

    Selesai --> [*]: Tiket terarsipkan
```

### Aturan Bisnis

1. **16 kategori laporan baku:** Listrik, AC/Pendingin, Plumbing, Furniture, Multimedia/AV, Struktur Bangunan, Lift/Elevator, Kebakaran/APAR, Jaringan/Internet, Pintu/Jendela, Sanitasi, Parkir, Taman, CCTV, Signage, dan Aksesibilitas Difabel.
2. **Master gedung kampus FT UNJ:** Dewi Sartika, Bung Hatta, Ki Hajar Dewantara, RA Kartini, Sertifikasi Guru, Daksinapati, Hasyim Ashari, Perpustakaan Pusat, Gedung Rektorat, Student Center, Masjid Nurul Irfan, dan GOR Olahraga.
3. **Closed-loop feedback:** Laporan berstatus `Selesai` mewajibkan pelapor memberi konfirmasi fungsi dan rating 1-5 bintang untuk mengukur performa teknisi secara objektif.

---

## 6. Autentikasi dan Integrasi PDDikti

KALIBRA terintegrasi secara deterministik dengan pangkalan data mahasiswa PDDikti Kemdiktisaintek secara *real-time*, tanpa impor CSV manual yang cepat usang.

```mermaid
sequenceDiagram
    autonumber
    actor User as Mahasiswa UNJ
    participant Form as user-auth-form.tsx
    participant API as /api/auth/cek-identitas
    participant Cache as PostgreSQL (pddikti_cache)
    participant Gateway as PDDikti Kemdiktisaintek

    User->>Form: Masukkan 10 digit NIM
    Form->>API: GET /api/auth/cek-identitas?nomor=...

    alt Kasus 1: Terdaftar di database lokal
        API-->>Form: { terdaftar: true, nama, prodi }
        Form->>User: Tampilkan kartu akun aktif + kolom password
    else Kasus 2: Belum ada di database lokal
        API->>Cache: Cek pddikti_cache (exact match)
        alt Cache miss
            API->>Gateway: Query PDDikti
            Gateway-->>API: Data mahasiswa (nama, prodi, PT, jenjang)
            API->>Cache: Simpan (TTL 7 hari)
        else Cache hit
            Cache-->>API: Data ter-cache
        end
        API-->>Form: { terdaftar: false, pddikti_found: true, nama, prodi, fakultas }
        Form->>User: Tampilkan kartu PDDikti + tombol "Daftar Akun Sekarang"
    else Kasus 3: Tidak ditemukan
        API-->>Form: { terdaftar: false, pddikti_found: false }
        Form->>User: Tampilkan notifikasi belum terdaftar + opsi daftar akun baru
    end
```

### Adaptive Form State

- **Zero layout shift.** Saat NIM terverifikasi sebagai mahasiswa PDDikti yang belum punya akun, kolom password dan tombol masuk digantikan kartu pendaftaran satu klik (`Daftar Akun Sekarang`).
- **Tanpa tombol ganda.** Pengguna baru langsung diarahkan ke form pendaftaran dengan parameter `nomor` dan `nama` terisi otomatis.

---

## 7. Keamanan

Aplikasi dilindungi dengan pendekatan *defense-in-depth*:

| Lapisan | Deskripsi |
| :--- | :--- |
| **Sanitasi XSS dan null-byte** | Setiap masukan form (NIM, teks laporan, nama) dibersihkan dari tag script berbahaya dan karakter null-byte (`\0`). |
| **Rate limiting brute-force** | Pembatasan percobaan login pada level IP dan identitas. Akun dikunci 15 menit setelah 5 kali gagal. |
| **Sesi HTTP-only** | Token disimpan di cookie `HttpOnly`, `Secure`, `SameSite=Lax`, sehingga tidak dapat dibaca script klien. |
| **Strict edge proxy** | Setiap request rute diperiksa di edge sebelum Server Component dirender. |
| **Password hashing** | Password disimpan sebagai hash kriptografi yang tidak dapat didekripsi balik. |

---

## 8. Standar Desain UI

KALIBRA mengikuti prinsip desain **Anti-Slop** (antarmuka yang dibuat dengan sengaja, bukan template generik):

1. **Tanpa truncate pada data krusial.** Nama mahasiswa dan program studi tidak dipotong elipsis (`...`), melainkan dibungkus proporsional (`break-words leading-snug`) agar validitas data terlihat jelas.
2. **Tata letak sesuai kontainer.** Tidak memaksakan breakpoint lebar (`sm:flex-row`) di kontainer sempit seperti form login (~360px).
3. **Palet warna selaras.** Memakai palet tenang berbasis tema institusi (`bg-card`, `border-border`), aksen hijau emerald untuk status aktif, dan amber untuk peringatan.
4. **Zero dead controls.** Seluruh tombol, tautan, dan dialog punya fungsi nyata, tanpa elemen dekoratif palsu.

---

## 9. Struktur Direktori

```plaintext
KALIBRA/
├── prisma/
│   └── schema.prisma            # Skema PostgreSQL (Users, Sessions, RateLimits, PddiktiCache)
│
├── src/
│   ├── app/                     # Next.js 16 App Router
│   │   ├── (auth)/              # Halaman publik: login, register, lupa-kata-sandi
│   │   ├── (pelapor)/pelapor/   # Portal Pelapor: buat laporan, riwayat, profil, feedback
│   │   ├── (teknisi)/teknisi/   # Portal Teknisi: kanban, daftar tugas, update pengerjaan
│   │   ├── (pimpinan)/pimpinan/ # Portal Pimpinan: dashboard eksekutif, analitik, monitoring
│   │   ├── admin/ & dashboard/  # Portal Super Admin: kelola user, master data, konfigurasi
│   │   ├── api/
│   │   │   ├── auth/            # Login, register, cek-identitas, reset-password, OTP
│   │   │   └── search/          # Proxy tunnel pencarian PDDikti
│   │   ├── layout.tsx           # Root layout
│   │   └── page.tsx             # Landing page publik
│   │
│   ├── components/
│   │   ├── ui/                  # Primitif UI (Button, Input, Dialog, Badge, Table, dll.)
│   │   ├── layout/              # Header, Sidebar, Navigasi
│   │   └── icons.tsx            # Registrasi ikon terpusat (@tabler/icons-react)
│   │
│   ├── config/                  # Navigasi per-role dan definisi RBAC
│   │   ├── nav-pelapor.ts
│   │   ├── nav-teknisi.ts
│   │   ├── nav-pimpinan.ts
│   │   └── nav-config.ts        # Navigasi Super Admin
│   │
│   ├── features/                # Modul berbasis fitur
│   │   ├── auth/                # Form autentikasi dan handler login/register
│   │   ├── overview/            # Grafik metrik dan kartu analitik (Recharts)
│   │   ├── users/               # Manajemen pengguna (React Query)
│   │   └── role-common/         # Komponen bersama lintas portal
│   │
│   ├── lib/
│   │   ├── pddikti.ts           # Resolver data mahasiswa PDDikti
│   │   ├── security.ts          # Sanitasi input, rate limiting, hashing
│   │   ├── validasi-identitas.ts # Validator format NIM, NIDN, NUPTK
│   │   ├── validasi-email-unj.ts # Validator domain email civitas UNJ
│   │   ├── brand.ts             # Single source of truth identitas KALIBRA
│   │   └── query-client.ts      # Singleton TanStack Query
│   │
│   └── proxy.ts                 # Edge Proxy dan penegakan RBAC
│
├── public/                      # Aset statis, ikon, logo
├── README.md
└── package.json
```

---

## 10. Instalasi dan Menjalankan

### Prasyarat

- **Node.js** 20.x atau lebih baru (disarankan v22+)
- **Package manager:** [Bun](https://bun.sh/) (disarankan), atau `npm` / `pnpm`
- **Database:** PostgreSQL 14+

### 1. Instal dependensi

```bash
# Bun (disarankan)
bun install

# atau npm
npm install
```

### 2. Konfigurasi environment

```bash
cp env.example.txt .env.local
```

Sesuaikan koneksi PostgreSQL di `.env.local`:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/kalibra_db?schema=public"
DIRECT_URL="postgresql://postgres:password@localhost:5432/kalibra_db?schema=public"
```

### 3. Sinkronisasi skema database

```bash
bunx prisma db push
bunx prisma generate
```

### 4. Jalankan development server

```bash
bun run dev
# atau: npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

### 5. Typecheck dan pengujian

```bash
# Typecheck (strict mode)
bun run typecheck

# Unit dan integration test (Vitest)
bun test
```

---

<div align="center">

**Fakultas Teknik, Universitas Negeri Jakarta**
*Tata kelola fasilitas kampus yang modern, responsif, dan akuntabel.*

</div>
