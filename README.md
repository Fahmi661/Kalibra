# KALIBRA — Sistem Informasi Layanan Sarana dan Prasarana FT UNJ

<div align="center">

![KALIBRA Banner](public/shadcn-dashboard.png)

### **Platform Manajemen, Monitoring, dan Penanganan Sarana Prasarana Kampus Terpadu**
**Fakultas Teknik, Universitas Negeri Jakarta**

[![Next.js](https://img.shields.io/badge/Next.js-16.4_(App_Router)-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0_Strict-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma_ORM-PostgreSQL-2D3748?style=for-the-badge&logo=prisma)](https://www.prisma.io/)
[![Architecture](https://img.shields.io/badge/Architecture-Deterministic_Non--LLM-emerald?style=for-the-badge)](https://unj.ac.id)

</div>

---

## Daftar Isi
1. [Ringkasan Eksekutif](#1-ringkasan-eksekutif)
2. [Filosofi Arsitektur: Mengapa Arsitektur Deterministik (Tanpa LLM)?](#2-filosofi-arsitektur-mengapa-arsitektur-deterministik-tanpa-llm)
3. [Arsitektur Sistem Tingkat Tinggi (High-Level Architecture)](#3-arsitektur-sistem-tingkat-tinggi-high-level-architecture)
4. [Aktor Sistem & Matriks Hak Akses (Strict RBAC & CRUD Matrix)](#4-aktor-sistem--matriks-hak-akses-strict-rbac--crud-matrix)
5. [State Machine & Siklus Hidup Penanganan Laporan](#5-state-machine--siklus-hidup-penanganan-laporan)
6. [Subsistem Otentikasi & Integrasi PDDikti Kemdiktisaintek](#6-subsistem-otentikasi--integrasi-pddikti-kemdiktisaintek)
7. [Keamanan & Hardening Sistem (Security Architecture)](#7-keamanan--hardening-sistem-security-architecture)
8. [Standar Desain UI & Prinsip Anti-Slop](#8-standar-desain-ui--prinsip-anti-slop)
9. [Struktur Direktori Proyek](#9-struktur-direktori-proyek)
10. [Panduan Instalasi & Menjalankan Proyek](#10-panduan-instalasi--menjalankan-proyek)

---

## 1. Ringkasan Eksekutif

**KALIBRA** (*Kanal Layanan & Informasi Beban Kerusakan Sarana Prasarana*) adalah aplikasi web terintegrasi yang dirancang khusus untuk mengelola seluruh rantai siklus hidup pelaporan, disposisi penanganan, perbaikan fisik, hingga evaluasi kualitas sarana dan prasarana di lingkungan **Fakultas Teknik, Universitas Negeri Jakarta (FT UNJ)**.

Sistem ini menghubungkan empat pemangku kepentingan (*stakeholders*) dalam satu ekosistem:
- **Pelapor (Mahasiswa, Dosen, dan Tenaga Kependidikan)**: Melaporkan kerusakan sarana perkuliahan/laboratorium secara instan dengan bukti foto dan melacak progres tiket secara transparan.
- **Teknisi Sarpras**: Menerima tugas perbaikan terdisposisi, mengelola progres di lapangan (Kanban board / daftar tugas), dan mengunggah dokumentasi hasil perbaikan.
- **Pimpinan (Dekanat, Koordinator Program Studi, dan Kepala Laboratorium)**: Memantau dasbor analitik eksekutif, kepatuhan *Service Level Agreement* (SLA), performa teknisi, serta kondisi fasilitas kritis kampus.
- **Super Admin (Pengelola Sarpras BPU / Subbag Umum FT UNJ)**: Mengelola master data, menugaskan tiket ke teknisi spesialis, memvalidasi inventaris, dan mengontrol hak akses pengguna.

---

## 2. Filosofi Arsitektur: Mengapa Arsitektur Deterministik (Tanpa LLM)?

> [!IMPORTANT]
> **Keputusan Arsitektur Inti**: KALIBRA dirancang dan dibangun secara murni menggunakan **arsitektur deterministik berbasis aturan (*Deterministic Rule-Based Architecture*)**, **VALIDASI ALGORITMIK**, dan **INTEGRASI API RESMI**, **TANPA KETERGANTUNGAN PADA LARGE LANGUAGE MODEL (LLM) / GENERATIVE AI**.

Keputusan strategis ini diambil berdasarkan analisis risiko teknis, kebutuhan operasional kampus, dan integritas data institusi:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        KENAPA KALIBRA TIDAK MENGGUNAKAN LLM?                          │
├──────────────────────────┬─────────────────────────────────────────────────────────────┤
│ 1. Zero Hallucination    │ Data sarana kampus adalah entitas fisik riil (nama gedung,   │
│    & Data Integrity      │ lantai, ruang lab, nomor inventaris). LLM bersifat          │
│                          │ probabilistik dan rentan berhalusinasi. KALIBRA butuh       │
│                          │ kepastian 100% tanpa kompromi.                              │
├──────────────────────────┼─────────────────────────────────────────────────────────────┤
│ 2. Validasi Eksak        │ Data civitas dicocokkan secara eksak (exact match) ke       │
│    PDDikti Resmi         │ PDDikti Kemdiktisaintek via tunnel API resmi & parser        │
│                          │ deterministik, bukan tebakan model bahasa.                   │
├──────────────────────────┼─────────────────────────────────────────────────────────────┤
│ 3. RBAC Strict Isolation │ Hak akses diatur oleh kernel middleware (Edge Proxy) kaku,   │
│    & Zero Jailbreak      │ kebal terhadap serangan Prompt Injection atau bypass filter │
│                          │ yang jamak terjadi pada sistem berbasis LLM Agent.          │
├──────────────────────────┼─────────────────────────────────────────────────────────────┤
│ 4. Performa Sub-Milidetik│ Menghilangkan latensi inferensi LLM (yang berkisar 2-8 detik)│
│    & Zero API Cost       │ menjadi respons server sub-milidetik (<50ms), tanpa beban   │
│                          │ biaya token komersial bulanan yang membengkak.              │
├──────────────────────────┼─────────────────────────────────────────────────────────────┤
│ 5. Kedaulatan &          │ Data privasi sivitas (NIM, NIDN, email, nomor HP) tidak     │
│    Keamanan Data Kampus  │ pernah dikirimkan atau dipelajari oleh pihak ketiga (seperti│
│                          │ OpenAI, Anthropic, atau penyedia AI eksternal lainnya).     │
└──────────────────────────┴─────────────────────────────────────────────────────────────┘
```

### Rincian Alasan Arsitektural:
1. **Ketepatan Lokasi dan Aset Fisik**: Kerusakan AC di *Ruang Teori 402 Gedung Dewi Sartika Lantai 4* tidak boleh diklasifikasikan secara ambigu oleh model bahasa. KALIBRA menggunakan master data gedung dan ruang terindeks ketat.
2. **Keterlacakan Hukum dan Audit Birokrasi**: Setiap perubahan status laporan memiliki *timestamp*, pencatat ID teknisi yang bertanggung jawab, serta catatan penanganan yang dapat diaudit secara hukum (*forensic audit trail*). Model generatif tidak memiliki sifat *auditability* yang mutlak.
3. **Efisiensi Sumber Daya Server**: Dengan meniadakan inferensi model berbobot giga-parameter, aplikasi dapat di-deploy dengan footprint memori sangat ringan di server lokal universitas (*on-premise*) maupun *container* Docker standar.

---

## 3. Arsitektur Sistem Tingkat Tinggi (High-Level Architecture)

Arsitektur KALIBRA mengadopsi pola modern **Next.js 16 App Router** dengan pemisahan tegas antara Server Components (RSC), Client Boundary, Edge Routing Proxy, dan Service Layer.

```mermaid
flowchart TD
    subgraph Klien["Lapisan Klien (Frontend & Presentation)"]
        Browser["Desktop & Mobile Browser"]
        PWA["Responsive UI (Tailwind CSS v4 + shadcn/ui)"]
    end

    subgraph Gerbang["Lapisan Gerbang & Keamanan (Edge Proxy)"]
        Proxy["src/proxy.ts\n(Next.js 16 Proxy Middleware)"]
        RBAC["Strict RBAC Guard\n(Role & Session Cookie Validation)"]
        Sanitizer["XSS & Null-Byte Sanitizer Engine"]
    end

    subgraph Portal["Lapisan Domain Portal Aplikasi"]
        PortalPelapor["Portal Pelapor\n/pelapor/*"]
        PortalTeknisi["Portal Teknisi\n/teknisi/*"]
        PortalPimpinan["Portal Pimpinan\n/pimpinan/*"]
        PortalAdmin["Portal Super Admin\n/dashboard/* & /admin/*"]
    end

    subgraph Layanan["Lapisan Logika Bisnis (Service Layer)"]
        AuthService["Auth & Session Manager\n(HMAC Token & Password Lockout)"]
        PDDiktiResolver["PDDikti Exact Synchronizer\n(Tunnel Proxy & Local Cache)"]
        LaporanService["Ticketing & State Engine\n(Lifecycle, Prioritas & Feedback)"]
        NotificationEngine["Notification & Status Broadcaster"]
    end

    subgraph DataStore["Lapisan Penyimpanan Data (Persistence)"]
        Prisma["Prisma ORM Engine"]
        Postgres[(PostgreSQL Database)]
        PDDiktiTunnel["Kemdiktisaintek PDDikti API\n(Live Gateway External)"]
    end

    Browser --> Proxy
    PWA --> Proxy
    Proxy --> RBAC
    RBAC --> Sanitizer

    Sanitizer -->|Role: pelapor| PortalPelapor
    Sanitizer -->|Role: teknisi| PortalTeknisi
    Sanitizer -->|Role: pimpinan| PortalPimpinan
    Sanitizer -->|Role: super_admin| PortalAdmin

    PortalPelapor --> LaporanService
    PortalTeknisi --> LaporanService
    PortalPimpinan --> LaporanService
    PortalAdmin --> LaporanService

    PortalPelapor --> AuthService
    PortalAdmin --> AuthService

    AuthService --> PDDiktiResolver
    PDDiktiResolver --> PDDiktiTunnel
    PDDiktiResolver -.->|Cache Fallback| Postgres

    LaporanService --> Prisma
    AuthService --> Prisma
    Prisma --> Postgres
```

---

## 4. Aktor Sistem & Matriks Hak Akses (Strict RBAC & CRUD Matrix)

KALIBRA menerapkan isolasi peran mutlak (*Role-Based Access Control*). Seorang pengguna yang masuk sebagai `pelapor` tidak akan pernah dapat mengakses rute `/teknisi/*`, `/pimpinan/*`, atau `/admin/*`, begitu pula sebaliknya.

### Matriks CRUD (Berdasarkan Aktor vs Entitas Data)

Sesuai dokumen spesifikasi resmi tata kelola data sistem:

| Aktor / Role | Data Laporan | Data Feedback | Data Akun Pelapor | Data Akun Pegawai (Teknisi / Pimpinan / Admin) | Data FAQ | Log Sesi (Login / Logout) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Pelapor** *(Mhs/Dosen/Tendik)* | **CR** *(Create & Read Laporan Sendiri)* | **C** *(Create)* | **RU** *(Read & Update Profil Sendiri)* | — *(Tidak Ada Akses)* | **R** *(Read Only)* | **CD** *(Create Sesi & Destroy Logout)* |
| **Super Admin** | **CRUD** *(Full Access)* | **R** *(Read)* | **CRUD** *(Full Access)* | **RU** *(Read & Update)* | **R** *(Read Only)* | **CD** *(Create & Destroy)* |
| **Teknisi Sarpras** | **RU** *(Read & Update Status Tugas)* | — *(Tidak Ada Akses)* | — *(Tidak Ada Akses)* | **RU** *(Read & Update Profil Sendiri)* | **R** *(Read Only)* | **CD** *(Create & Destroy)* |
| **Pimpinan** | **R** *(Read & Monitor Monitoring)* | — *(Tidak Ada Akses)* | — *(Tidak Ada Akses)* | **RU** *(Read & Update Profil Sendiri)* | **R** *(Read Only)* | **CD** *(Create & Destroy)* |

*Keterangan Singkatan:*
- **C** = *Create* (Membuat data baru)
- **R** = *Read* (Melihat data terdistribusi sesuai hak otorisasi)
- **U** = *Update* (Memperbarui status atau data profil)
- **D** = *Delete / Destroy* (Menghapus data atau mengakhiri sesi)
- **—** = *Blocked / Forbidden* (Akses dicegat oleh Middleware Proxy dengan status HTTP 403/Redirect)

---

## 5. State Machine & Siklus Hidup Penanganan Laporan

Setiap tiket kerusakan sarana prasarana melalui alur status deterministik (*State Machine*) yang terjamin konsistensinya:

```mermaid
stateDiagram-v2
    [*] --> Menunggu: Pelapor Submit Laporan Baru (CR)
    
    state Menunggu {
        [*] --> VerifikasiAdministrasi
        VerifikasiAdministrasi --> DisposisiTeknisi: Admin Pilih Teknisi Penanggung Jawab
    }

    Menunggu --> Diproses: Teknisi Menerima Tugas & Mulai Investigasi Lapangan (RU)
    
    state Diproses {
        [*] --> TindakanPerbaikanFisik
        TindakanPerbaikanFisik --> UjiFungsiAlat
        UjiFungsiAlat --> UploadDokumentasiBukti
    }

    Diproses --> Selesai: Teknisi Tandai Selesai + Catatan Teknis (RU)
    
    state Selesai {
        [*] --> NotifikasiTerkirimKePelapor
        NotifikasiTerkirimKePelapor --> PelaporBeriRatingFeedback: Pelapor Isi Rating & Ulasan (C)
    }

    Selesai --> [*]: Tiket Selesai & Terarsipkan
```

### Aturan Bisnis Siklus Laporan:
1. **Kategori Laporan (16 Sektor Baku)**: Listrik, AC/Pendingin, Plumbing, Furniture, Multimedia/AV, Struktur Bangunan, Lift/Elevator, Kebakaran/APAR, Jaringan/Internet, Pintu/Jendela, Sanitasi, Parkir, Taman, CCTV, Signage, dan Aksesibilitas Difabel.
2. **Master Gedung Kampus FT UNJ**: Dewi Sartika, Bung Hatta, Ki Hajar Dewantara, RA Kartini, Sertifikasi Guru, Daksinapati, Hasyim Ashari, Perpustakaan Pusat, Gedung Rektorat, Student Center, Masjid Nurul Irfan, dan GOR Olahraga.
3. **Penilaian Kualitas (*Closed-Loop Feedback*)**: Laporan yang telah berstatus `Selesai` mewajibkan pelapor memberikan konfirmasi fungsi serta rating 1-5 bintang untuk mengukur performa teknisi secara objektif.

---

## 6. Subsistem Otentikasi & Integrasi PDDikti Kemdiktisaintek

Salah satu keunggulan teknis KALIBRA adalah **integrasi deterministik dengan pangkalan data mahasiswa PDDikti Kemdiktisaintek** secara *real-time* tanpa perlu impor data CSV manual yang usang:

```mermaid
sequenceDiagram
    autonumber
    actor User as Mahasiswa UNJ
    participant Form as user-auth-form.tsx
    participant API as /api/auth/cek-identitas
    participant Cache as PostgreSQL (pddikti_cache)
    participant Gateway as PDDikti Kemdiktisaintek Proxy

    User->>Form: Masukkan 10 digit NIM (cth: 1519625001)
    Form->>API: GET /api/auth/cek-identitas?nomor=1519625001
    
    alt Kasus 1: Nomor Terdaftar di Database Lokal
        API-->>Form: { terdaftar: true, nama: "Ahmad Fahmi Fadillah", prodi: "Sistem dan Teknologi Informasi" }
        Form->>User: Tampilkan Kartu Akun Aktif (Hijau) + Buka Kolom Password
    else Kasus 2: Nomor Belum di Database Lokal
        API->>Cache: Cek tabel pddikti_cache (exact match)
        alt Cache Miss
            API->>Gateway: Query Tunnel PDDikti Kemdiktisaintek
            Gateway-->>API: Data Mentah Mahasiswa (Nama, Prodi, PT, Jenjang)
            API->>Cache: Simpan ke tabel pddikti_cache (TTL 7 hari)
        else Cache Hit
            Cache-->>API: Data Ter-cache
        end
        API-->>Form: { terdaftar: false, pddikti_found: true, nama: "Mukgot Ega Sahputra", prodi: "Sistem dan Teknologi Informasi", fakultas: "Fakultas Teknik" }
        Form->>User: Adaptive Form Switch: Tampilkan Kartu PDDikti + Tombol "Daftar Akun Sekarang" (Sembunyikan Password)
    else Kasus 3: Tidak Ditemukan
        API-->>Form: { terdaftar: false, pddikti_found: false }
        Form->>User: Tampilkan Notifikasi Belum Terdaftar + Opsi Daftar Akun Baru
    end
```

### Mekanisme *Adaptive Form State*:
- **Pencegahan Pergeseran Tata Letak (*Zero Cumulative Layout Shift*)**:
  Ketika nomor identitas diverifikasi sebagai mahasiswa PDDikti yang belum memiliki akun, form login secara cerdas menukar kolom kata sandi & tombol masuk menjadi kartu pendaftaran satu klik (`Daftar Akun Sekarang`).
- **Eliminasi Tombol Ganda**: Menghilangkan kebingungan adanya dua tombol aksi bertumpuk. Pengguna baru langsung diarahkan ke form pendaftaran dengan parameter `nomor` dan `nama` terisi otomatis.

---

## 7. Keamanan & Hardening Sistem (Security Architecture)

Aplikasi diproteksi dengan lapisan pertahanan mendalam (*Defense-in-Depth*):

```
┌────────────────────────────────────────────────────────────────────────┐
│                        SECURITY HARDENING LAYERS                       │
├─────────────────────────┬──────────────────────────────────────────────┤
│ XSS & Null-Byte         │ Setiap masukan form (NIM, teks laporan, nama)│
│ Sanitization            │ dibersihkan dari tag script berbahaya dan    │
│                         │ karakter null-byte (\0).                     │
├─────────────────────────┼──────────────────────────────────────────────┤
│ Brute-Force Rate        │ Pembatasan ketat percobaan login pada level  │
│ Limiting                │ IP dan Identitas. Akun dikunci otomatis      │
│                         │ selama 15 menit setelah 5x percobaan gagal. │
├─────────────────────────┼──────────────────────────────────────────────┤
│ HTTP-Only Secure        │ Token otentikasi disimpan di cookie          │
│ Sessions                │ berbendera HttpOnly, Secure, SameSite=Lax.   │
│                         │ Script client tidak dapat membaca token ini. │
├─────────────────────────┼──────────────────────────────────────────────┤
│ Strict Edge Proxy       │ Setiap request rute diperiksa di edge        │
│ Isolation               │ sebelum Server Component dirender.           │
├─────────────────────────┼──────────────────────────────────────────────┤
│ Cryptographic Password  │ Password disimpan dalam format hash kriptografi│
│ Hashing                 │ yang tidak dapat didekripsi balik.           │
└─────────────────────────┴──────────────────────────────────────────────┘
```

---

## 8. Standar Desain UI & Prinsip Anti-Slop

KALIBRA mematuhi standar desain **Anti-Slop** (*Human-Crafted Interface Guidelines*):

1. **Anti-Truncate pada Entitas Krusial**: Nama mahasiswa dan program studi tidak dipotong elipsis canggung (`...`), melainkan dibungkus secara proporsional (`break-words leading-snug`) agar pengguna yakin terhadap validitas datanya.
2. **Kesesuaian Tata Letak Kontainer**: Tidak memaksakan breakpoint layar lebar (`sm:flex-row`) di dalam kontainer sempit form login (~360px) yang berisiko menghimpit teks menjadi kolom mini.
3. **Harmonisasi Palet Warna**: Menggunakan palet tenang berbasis warna tema institusi (`bg-card`, `border-border`, aksen hijau emerald untuk status aktif, aksen amber terkalibrasi untuk peringatan), tanpa tabrakan warna jenuh ala template AI generik.
4. **Zero Dead Controls**: Seluruh tombol, tautan, dan dialog memiliki fungsi logis riil—tidak ada tombol palsu atau dekorasi kosong.

---

## 9. Struktur Direktori Proyek

```plaintext
KALIBRA_ADBOADRD/
├── prisma/
│   └── schema.prisma            # Schema database PostgreSQL (Users, Sessions, RateLimits, PddiktiCache)
│
├── src/
│   ├── app/                     # Next.js 16 App Router
│   │   ├── (auth)/              # Halaman publik autentikasi (login, register, lupa-kata-sandi)
│   │   ├── (pelapor)/pelapor/   # Portal khusus Pelapor (buat laporan, riwayat, profil, feedback)
│   │   ├── (teknisi)/teknisi/   # Portal khusus Teknisi (kanban, daftar tugas, update pengerjaan)
│   │   ├── (pimpinan)/pimpinan/ # Portal khusus Pimpinan (executive dashboard, analitik, monitoring)
│   │   ├── admin/ & dashboard/  # Portal Super Admin (kelola user, master data, konfigurasi)
│   │   ├── api/                 # Endpoint RESTful API & Server-side Handlers
│   │   │   ├── auth/            # API login, register, cek-identitas, reset-password, OTP
│   │   │   └── search/          # Proxy tunnel pencarian PDDikti Kemdiktisaintek
│   │   ├── layout.tsx           # Root application layout
│   │   └── page.tsx             # Landing Page publik KALIBRA FT UNJ
│   │
│   ├── components/              # Pustaka komponen reusable (shadcn/ui & layout)
│   │   ├── ui/                  # Primitif UI (Button, Input, Dialog, Badge, Table, dll.)
│   │   ├── layout/              # Header, Sidebar, Navigasi
│   │   └── icons.tsx            # Pendaftaran ikon sentral terisolasi (@tabler/icons-react)
│   │
│   ├── config/                  # Konfigurasi navigasi per-role & RBAC definitions
│   │   ├── nav-pelapor.ts       # Menu navigasi Pelapor
│   │   ├── nav-teknisi.ts       # Menu navigasi Teknisi
│   │   ├── nav-pimpinan.ts      # Menu navigasi Pimpinan
│   │   └── nav-config.ts        # Menu navigasi Super Admin
│   │
│   ├── features/                # Modul berbasis fitur (Clean Architecture)
│   │   ├── auth/                # Formulir autentikasi cerdas & handler login/register
│   │   ├── overview/            # Grafik metrik dan kartu analitik (Recharts)
│   │   ├── users/               # Manajemen pengguna terintegrasi React Query
│   │   └── role-common/         # Komponen bersama lintas portal
│   │
│   ├── lib/                     # Utilitas inti dan helper logika bisnis
│   │   ├── pddikti.ts           # Integrasi & resolver data mahasiswa PDDikti
│   │   ├── security.ts          # Sanitasi input, rate limiting, hashing
│   │   ├── validasi-identitas.ts# Validator format resmi NIM, NIDN, NUPTK
│   │   ├── validasi-email-unj.ts# Validator domain email resmi civitas UNJ
│   │   ├── brand.ts             # Single source of truth identitas KALIBRA
│   │   └── query-client.ts      # Konfigurasi singleton TanStack Query
│   │
│   └── proxy.ts                 # Next.js 16 Edge Proxy & Strict RBAC Enforcement
│
├── public/                      # Aset statis, ikon, dan logo universitas
├── README.md                    # Dokumentasi arsitektur sistem (file ini)
└── package.json                 # Dependensi dan skrip proyek
```

---

## 10. Panduan Instalasi & Menjalankan Proyek

### Prasyarat Sistem
- **Node.js**: Versi `20.x` atau lebih baru (direkomendasikan v22+)
- **Package Manager**: [Bun](https://bun.sh/) (sangat disarankan) atau `npm` / `pnpm`
- **Database**: PostgreSQL (versi 14+)

### 1. Kloning Repositori & Instalasi Dependensi
```bash
# Menggunakan Bun (Direkomendasikan)
bun install

# Atau menggunakan npm
npm install
```

### 2. Konfigurasi Variabel Lingkungan
Salin berkas konfigurasi template ke `.env.local`:
```bash
cp env.example.txt .env.local
```
Sesuaikan konfigurasi koneksi PostgreSQL Anda:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/kalibra_db?schema=public"
DIRECT_URL="postgresql://postgres:password@localhost:5432/kalibra_db?schema=public"
```

### 3. Sinkronisasi Skema Database (Prisma)
```bash
# Sinkronkan skema ke database PostgreSQL
bunx prisma db push

# Generate Prisma Client
bunx prisma generate
```

### 4. Menjalankan Server Pengembangan (*Development Server*)
```bash
bun run dev
# Atau: npm run dev
```
Buka peramban Anda di [http://localhost:3000](http://localhost:3000).

### 5. Verifikasi Kualitas Kode & Pengujian Otomatis (*Testing*)
```bash
# Jalankan Typecheck TypeScript komprehensif (Strict Mode)
bun run typecheck
# Output: 0 errors

# Jalankan Suite Pengujian Unit & Integrasi (Vitest)
bun test
# Output: 86 passed across 4 test files
```

---

<div align="center">

**Fakultas Teknik, Universitas Negeri Jakarta**  
*Mewujudkan Tata Kelola Fasilitas Kampus yang Modern, Responsif, dan Akuntabel.*

</div>
