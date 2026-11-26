# Esensial Global Forwarding — Rencana Implementasi Website

- **Versi:** 1.0
- **Tanggal:** 26 November 2026
- **Status:** Dalam eksekusi · fondasi, landing prototype, dan tracking demo selesai
**Acuan:** `01-brand-deck.md`, aset di `02-identity/`, prototype di `03-landing/`, dan `reference-website.mp4`

---

## 1. Tujuan

Mengubah prototype landing page Esensial menjadi website production-ready dengan:

1. Landing page responsif yang mengikuti identitas visual Esensial.
2. Hero interaktif dengan visual kapal kontainer 3D dan informasi shipment.
3. Form quote yang benar-benar menerima dan menyimpan lead.
4. Halaman tracking dengan data mock terlebih dahulu, lalu siap dihubungkan ke provider tracking nyata.
5. Fondasi teknis yang bisa berkembang menjadi aplikasi logistik tanpa membangun ulang dari nol.

### Prinsip pengerjaan

- **Mobile-first**, tetapi visual 3D tetap menjadi nilai utama pada desktop.
- **Content-first**: teks, navigasi, CTA, dan form harus tetap berfungsi tanpa WebGL.
- **Bertahap**: landing page dan quote selesai lebih dulu; dashboard kompleks menyusul.
- **Tidak menjanjikan data palsu**: seluruh klaim, testimoni, sertifikasi, dan angka operasional harus diverifikasi sebelum publish.
- **Performance bukan tambahan**: visual 3D dimuat terpisah dan memiliki fallback ringan.
- **Placeholder-first**: seluruh copy, angka, testimoni, sertifikasi, kontak, dan data shipment memakai lorem ipsum atau nilai demo yang jelas sampai konten final disetujui.

### 1.1 Aturan Konten Development

Selama tahap development, website **bukan sumber informasi resmi perusahaan**. Semua konten harus terlihat sebagai bahan pengembangan agar tidak menimbulkan kesalahpahaman.

#### Wajib digunakan

- Paragraf dan deskripsi layanan memakai **lorem ipsum**.
- Testimoni memakai nama, jabatan, perusahaan, dan kutipan fiktif berlabel **“Lorem ipsum / demo”**.
- Studi kasus memakai data dummy seperti `Lorem Shipment 001`, rute `Port A → Port B`, dan angka contoh.
- Statistik network memakai label **“Data demo — belum diverifikasi”**.
- Sertifikasi dan keanggotaan tidak memakai logo asli. Gunakan teks placeholder seperti `Certification Lorem`.
- Kontak memakai `nama@example.com`, `+62 00 0000 0000`, dan alamat dummy.
- Nomor shipment demo memakai format `DEMO-0001`.
- Nama vessel dan lokasi memakai nama dummy, misalnya `Vessel Lorem Ipsum`.
- Form quote dan tracking hanya menampilkan hasil simulasi yang diberi label development.
- Metadata halaman development menggunakan `noindex, nofollow`.

#### Banner development

Preview dan staging wajib menampilkan banner:

> **Website dalam pengembangan — seluruh konten, angka, kontak, dan data shipment bersifat placeholder/lorem ipsum.**

Banner harus terlihat tanpa mengganggu navigasi utama dan dapat ditutup sementara selama review internal.

#### Larangan

- Jangan menampilkan angka operasional yang terlihat nyata tanpa label demo.
- Jangan menggunakan logo sertifikasi atau asosiasi sebelum izin dan keabsahannya dikonfirmasi.
- Jangan memakai nomor telepon, WhatsApp, email, atau alamat perusahaan yang belum disetujui.
- Jangan menghubungkan form ke produksi sebelum alur dan penerima lead dikonfirmasi.
- Jangan mengaktifkan indexing publik pada domain development.

#### Gerbang migrasi ke konten final

Sebelum production launch, seluruh placeholder harus diganti melalui checklist:

1. Copy dan headline disetujui pemilik bisnis.
2. Kontak resmi diverifikasi.
3. Statistik dan klaim memiliki sumber data.
4. Testimoni memiliki persetujuan tertulis.
5. Studi kasus disetujui untuk publikasi.
6. Sertifikasi dan keanggotaan diverifikasi.
7. Data shipment demo diganti dengan provider nyata atau fitur tracking dinonaktifkan.
8. Banner development dan `noindex` dihapus hanya setelah review final.

---

## 2. Scope

### 2.1 Termasuk dalam MVP

- Landing page lengkap berdasarkan struktur di brand deck.
- Header, navigasi mobile, dan footer.
- Hero dengan scene kapal 3D, overlay shipment, dan CTA quote.
- Section layanan udara, laut, dan darat.
- Section value proposition dan alur kerja.
- Section jaringan dan layanan tambahan.
- Testimoni, studi kasus, sertifikasi, dan FAQ.
- Form quote dengan validasi, penyimpanan lead, dan notifikasi internal.
- Halaman `/tracking` untuk pencarian shipment.
- Tracking prototype menggunakan data mock terstruktur.
- SEO dasar, analytics, halaman error, dan kebijakan privasi.
- Deployment preview dan production.

### 2.2 Belum termasuk dalam MVP

- Portal customer dengan login.
- Pembayaran online.
- Pembuatan booking dan dokumen logistik.
- Dashboard operasional internal yang lengkap.
- Integrasi AIS/tracking real-time langsung.
- Multi-bahasa.
- Admin panel kompleks.
- Fitur kalkulator tarif yang mengklaim memberikan harga akurat.

### 2.3 Target setelah MVP

- Integrasi provider tracking/AIS.
- Update shipment real-time atau near real-time.
- Portal customer.
- Lead management sederhana.
- CMS untuk konten yang sering berubah.

---

## 3. Tech Stack

| Area | Pilihan | Alasan |
|---|---|---|
| Framework | Next.js App Router + TypeScript | Routing, SEO, Server Components, API, dan fondasi aplikasi |
| Styling | Tailwind CSS | Konsisten dengan prototype dan cepat untuk responsif |
| UI components | shadcn/ui + Radix primitives | Komponen aksesibel dan mudah dikustomisasi |
| Icons | Lucide React | Ikon garis yang sesuai dengan gaya brand |
| 3D | Three.js + React Three Fiber + Drei | Scene kapal, laut, kamera, dan interaksi 3D |
| Animasi | Motion/Framer Motion | Transisi UI, popup, scroll reveal, dan perubahan state |
| Data fetching | TanStack Query | Tracking, cache, refetch, dan loading/error state |
| Client state | Zustand | State interaktif yang kecil dan sederhana |
| Validation | Zod + React Hook Form | Validasi form yang konsisten di client dan server |
| Database | Supabase PostgreSQL | Cepat untuk leads, shipment mock, dan pengembangan lanjutan |
| Backend | Next.js Server Actions/API Routes | Tidak perlu backend terpisah pada tahap awal |
| Storage aset 3D | Cloudflare R2 | Model GLB dan tekstur tidak ikut membebani bundle aplikasi |
| Email | Resend atau SMTP terkelola | Notifikasi lead internal |
| Maps | MapLibre GL + deck.gl, opsional | Peta rute dan posisi vessel pada fase berikutnya |
| Hosting | Vercel | Preview deployment dan integrasi Next.js |
| Analytics | Plausible atau GA4 | Mengukur CTA, form, dan tracking |
| Testing | Vitest + Testing Library + Playwright | Unit, komponen, dan end-to-end |

Versi paket akan dipatok saat scaffolding agar instalasi dan deployment reproducible.

---

## 4. Arsitektur

### 4.1 Struktur folder

Prototype statis dipertahankan sebagai referensi. Aplikasi baru ditempatkan di folder `web/`.

```text
esensial-global-forwarding/
├── 01-brand-deck.md
├── 02-identity/
├── 03-landing/                 # Prototype statis yang sudah ada
├── 04-implementation-plan.md
└── web/
    ├── app/
    │   ├── (marketing)/
    │   │   └── page.tsx
    │   ├── tracking/
    │   │   └── page.tsx
    │   ├── api/
    │   │   ├── quote/
    │   │   │   └── route.ts
    │   │   ├── tracking/
    │   │   │   └── [reference]/
    │   │   │       └── route.ts
    │   │   └── health/
    │   │       └── route.ts
    │   ├── actions/
    │   │   └── quote.ts
    │   ├── sitemap.ts
    │   ├── robots.ts
    │   └── layout.tsx
    ├── components/
    │   ├── marketing/
    │   ├── three/
    │   ├── tracking/
    │   └── ui/
    ├── content/
    │   ├── services.ts
    │   ├── faq.ts
    │   ├── network.ts
    │   └── testimonials.ts
    ├── lib/
    │   ├── supabase/
    │   ├── tracking/
    │   ├── validation/
    │   ├── analytics/
    │   └── seo/
    ├── public/
    │   ├── brand/
    │   ├── images/
    │   └── models/
    ├── supabase/
    │   └── migrations/
    └── tests/
        ├── unit/
        └── e2e/
```

### 4.2 Pola data

Aplikasi memakai konten statis bertipe TypeScript pada MVP. Data dinamis seperti quote dan shipment disimpan di Supabase.

Provider tracking dipisahkan melalui adapter agar data mock dapat diganti dengan API nyata tanpa mengubah UI:

```text
TrackingProvider
├── MockTrackingProvider
└── ExternalTrackingProvider   # Ditambahkan setelah provider dipilih
```

### 4.3 Model data awal

#### `quote_requests`

- `id`
- `reference`
- `origin`
- `destination`
- `mode`
- `weight_kg`
- `cargo_type`
- `contact_name`
- `company`
- `email`
- `phone`
- `notes`
- `status`
- `created_at`

#### `shipments`

- `id`
- `reference`
- `mode`
- `status`
- `origin`
- `destination`
- `vessel_name`
- `eta`
- `current_location`
- `progress`
- `updated_at`

#### `shipment_events`

- `id`
- `shipment_id`
- `status`
- `location`
- `description`
- `event_time`
- `created_at`

Shipment hanya dapat dibaca publik berdasarkan reference yang sulit ditebak. Lead tidak boleh dapat dibaca publik.

---

## 5. Rincian Implementasi

### 5.1 Design system

Gunakan brand deck sebagai sumber kebenaran.

- Warna utama: Deep Navy `#0B1F3A`.
- Aksen CTA: Signal Amber `#F5A524`.
- Background: Mist `#F4F6F9` dan Paper `#FFFFFF`.
- Teks sekunder: Steel `#5B6B7F`.
- Heading: Plus Jakarta Sans.
- Body: Inter atau Plus Jakarta Sans.
- Angka dan kode: JetBrains Mono.

Aset SVG dari `02-identity/` akan dioptimalkan dan disalin ke `web/public/brand/` atau diimpor sebagai komponen. Tidak menggunakan logo PNG pada ukuran besar jika SVG tersedia.

Komponen yang dibuat lebih awal:

- Button
- Input, Select, Textarea
- Card
- Badge/status pill
- Dialog
- Accordion
- Toast
- Section header
- Container
- Shipment status tracker

### 5.2 Landing page

Urutan section mengikuti prototype yang sudah ada:

1. Sticky header dan navigasi mobile.
2. Hero dengan visual kapal 3D.
3. Trust strip.
4. Tiga mode layanan.
5. Tiga janji utama.
6. Cara kerja.
7. Jaringan global.
8. Layanan tambahan.
9. Testimoni dan studi kasus.
10. Sertifikasi dan keanggotaan.
11. FAQ.
12. CTA penutup.
13. Footer dan legal.

Semua CTA utama mengarah ke form quote. Menu tracking mengarah ke `/tracking`, bukan ke FAQ.

### 5.3 Hero 3D

Scene awal hanya menampilkan elemen yang mendukung cerita produk:

- Satu kapal kontainer.
- Permukaan laut sederhana.
- Pencahayaan navy/amber.
- Gerakan kamera yang halus.
- Overlay informasi vessel dan shipment.
- Hotspot pada kapal.
- Alert anomaly yang dapat dibuka/tutup.
- Fallback poster jika WebGL tidak tersedia.

Detail yang belum masuk MVP:

- Puluhan kapal dalam satu scene.
- Simulasi cuaca.
- Digital twin akurat.
- Integrasi posisi kapal langsung ke model 3D.
- Render video 3D berkualitas tinggi sebagai hero utama.

Aset kapal harus memiliki lisensi yang jelas. Model akan dikompresi menggunakan Draco dan tekstur akan dioptimalkan.

Aturan fallback:

- `prefers-reduced-motion` aktif.
- WebGL tidak tersedia.
- Perangkat dengan memori terbatas.
- Koneksi lambat.
- Pengguna memilih tampilan ringan.

### 5.4 Form quote

Alur:

1. Pengguna mengisi rute, mode, berat, jenis cargo, dan kontak.
2. Validasi client berjalan.
3. Server melakukan validasi ulang.
4. Sistem mendeteksi spam dengan honeypot dan rate limit.
5. Lead disimpan ke Supabase.
6. Nomor referensi quote dibuat.
7. Email notifikasi dikirim ke tim operasional.
8. Pengguna melihat konfirmasi dan nomor referensi.

MVP tidak mengirim langsung ke WhatsApp API. WhatsApp tetap tersedia sebagai click-to-chat menggunakan nomor resmi setelah dikonfirmasi.

### 5.5 Halaman tracking

`/tracking` berisi:

- Input nomor shipment.
- Validasi format reference.
- Status shipment dan progress.
- Timeline milestone.
- Estimasi tiba.
- Lokasi terakhir.
- Detail vessel bila mode laut.
- Empty state dan error state.
- Tombol hubungi PIC.

Tahap MVP menggunakan data mock. Data real-time belum dijanjikan kepada pengguna.

---

## 6. Tahapan Pengerjaan

Estimasi berikut bersifat indikatif dan mengasumsikan konten, aset 3D, serta akses yang dibutuhkan sudah tersedia.

### Tahap 0 — Discovery dan validasi konten

**Estimasi:** 2–3 hari

- Konfirmasi domain dan tujuan website.
- Verifikasi nomor telepon, WhatsApp, email, dan alamat.
- Verifikasi klaim shipment, negara tujuan, SLA, dan sertifikasi.
- Menentukan penerima lead quote.
- Menentukan format nomor shipment.
- Menyiapkan copy placeholder berbasis lorem ipsum; copy final dikumpulkan terpisah untuk fase pre-launch.
- Menyusun daftar field dan section yang nanti harus diganti dengan konten final.
- Mengumpulkan foto operasional dan testimoni asli.
- Menentukan lisensi aset kapal 3D.

**Output:** daftar placeholder, daftar konten final yang dibutuhkan, dan open issues yang tersisa.

### Tahap 1 — Fondasi proyek

**Estimasi:** 3–5 hari

- Scaffolding Next.js + TypeScript.
- Setup Tailwind dan design tokens.
- Setup shadcn/ui dan Lucide.
- Setup ESLint, Prettier, Vitest, dan Playwright.
- Setup environment variables.
- Setup Supabase lokal dan migrasi awal.
- Setup CI untuk lint, typecheck, test, dan build.
- Setup preview deployment.

**Output:** aplikasi kosong yang bisa di-deploy dan dites.

### Tahap 2 — Landing page non-3D

**Estimasi:** 5–7 hari

- Implementasi header dan footer.
- Implementasi seluruh section dengan poster hero menggunakan lorem ipsum dan data demo berlabel jelas.
- Implementasi banner development dan indikator placeholder pada setiap section yang memuat klaim atau data.
- Implementasi navigasi mobile.
- Implementasi FAQ dan CTA.
- Integrasi logo serta design system.
- Penyesuaian responsif tablet dan mobile.
- SEO metadata, sitemap, robots, dan Open Graph.
- Halaman 404 dan error state.

**Output:** landing page lengkap yang sudah berfungsi tanpa scene 3D.

### Tahap 3 — Hero 3D

**Estimasi:** 5–8 hari

- Integrasi React Three Fiber dan Drei.
- Optimasi model kapal.
- Pembuatan scene laut dan pencahayaan.
- Animasi kamera.
- Overlay shipment dan hotspot.
- Alert anomaly.
- Loading state dan fallback.
- Optimasi mobile dan reduced motion.
- Pemisahan bundle 3D dari konten utama.

**Output:** hero interaktif sesuai arah visual video referensi.

### Tahap 4 — Quote flow

**Estimasi:** 3–5 hari

- Implementasi form dan validasi.
- Server action/API quote.
- Migrasi tabel `quote_requests`.
- Rate limiting dan honeypot.
- Penyimpanan lead.
- Email notifikasi.
- Halaman sukses dan error.
- E2E test form.

**Output:** quote dapat diterima, tersimpan, dan diteruskan ke tim.

### Tahap 5 — Tracking prototype

**Estimasi:** 3–5 hari

- Implementasi halaman `/tracking`.
- Adapter `MockTrackingProvider`.
- Timeline dan status shipment.
- Loading, empty, dan error state.
- Data mock minimal 3–5 skenario shipment.
- E2E test pencarian tracking.

**Output:** tracking page siap didemokan tanpa bergantung pada API eksternal.

### Tahap 6 — Quality assurance

**Estimasi:** 3–5 hari

- Audit tampilan desktop, tablet, dan mobile.
- Audit aksesibilitas.
- Audit performa hero dan halaman non-3D.
- Test form spam dan input tidak valid.
- Test tracking dengan reference tidak ditemukan.
- Test fallback WebGL dan reduced motion.
- Test metadata sosial dan SEO.
- Audit placeholder: semua kontak, statistik, testimoni, sertifikasi, dan data shipment memiliki label demo/lorem.
- Pastikan preview development memakai `noindex, nofollow`.
- Security review untuk endpoint publik.

**Output:** website lolos definition of done.

### Tahap 7 — Production launch

**Estimasi:** 1–2 hari setelah konten final disetujui

- Migrasi database production.
- Konfigurasi domain dan DNS.
- Konfigurasi environment production.
- Upload aset 3D final.
- Mengganti seluruh lorem ipsum, data dummy, kontak demo, dan klaim belum terverifikasi.
- Menghapus banner development dan `noindex` setelah review final.
- Setup analytics.
- Setup monitoring error.
- Redirect dari prototype lama bila ada.
- Uji smoke test setelah deploy.
- Serah terima dokumentasi operasional.

### Tahap 8 — Integrasi tracking nyata

**Estimasi:** 2–4 minggu, tergantung provider

- Pemilihan dan kontrak provider AIS/tracking.
- Implementasi adapter provider.
- Pemetaan status provider ke status Esensial.
- Sinkronisasi shipment.
- Kebijakan refresh data.
- Near real-time update dengan SSE atau Supabase Realtime.
- Monitoring kegagalan provider.
- Dokumentasi biaya dan batas penggunaan API.

Tahap ini dikerjakan terpisah agar ketergantungan vendor tidak menghambat launch landing page.

---

## 7. SEO dan Analytics

### SEO

- Metadata per halaman.
- Sitemap XML.
- Robots.txt.
- Canonical URL.
- Open Graph dan Twitter Card.
- Structured data `Organization`, `Service`, dan `FAQPage`.
- Heading hierarchy yang benar.
- Alt text untuk gambar operasional.
- Konten yang dapat diindeks tanpa bergantung pada JavaScript atau WebGL.

### Analytics event

- `cta_quote_click`
- `quote_form_start`
- `quote_form_submit`
- `quote_form_success`
- `quote_form_error`
- `tracking_search`
- `tracking_result_found`
- `tracking_result_not_found`
- `whatsapp_click`
- `phone_click`

Hindan mengirim email, nomor telepon, atau detail shipment ke tools analytics.

---

## 8. Performance dan Aksesibilitas

### Target performa

- LCP kurang dari 2,5 detik pada koneksi mobile representatif.
- CLS kurang dari 0,1.
- INP kurang dari 200 ms.
- Konten dan CTA utama tampil sebelum scene 3D selesai dimuat.
- Model 3D dimuat secara lazy.
- Resolusi tekstur dan model dibatasi sesuai kebutuhan tampilan.
- Gambar menggunakan format modern dan ukuran responsif.

### Aksesibilitas

- Target WCAG 2.2 AA.
- Navigasi keyboard lengkap.
- Focus state terlihat.
- Kontras warna memadai.
- Form memiliki label dan pesan error yang jelas.
- Dialog dan accordion dapat digunakan dengan keyboard.
- Animasi dapat dikurangi melalui `prefers-reduced-motion`.
- Informasi penting tidak hanya disampaikan melalui warna atau visual 3D.

---

## 9. Testing

### Unit test

- Validasi quote.
- Mapping status tracking.
- Format nomor shipment.
- Perhitungan progress.
- Helper format tanggal dan estimasi tiba.

### Component test

- Form quote.
- Timeline shipment.
- Empty/error state tracking.
- Accordion FAQ.
- Navigasi mobile.

### End-to-end test

- Mengirim quote valid.
- Menolak quote tidak valid.
- Mencari shipment mock yang ada.
- Menangani shipment yang tidak ditemukan.
- Membuka CTA WhatsApp.
- Navigasi utama pada mobile.

### Browser target

- Chrome dan Edge versi terbaru.
- Firefox versi terbaru.
- Safari versi terbaru.
- Safari iOS dan Chrome Android.

---

## 10. Keamanan dan Privasi

- Validasi ulang seluruh input di server.
- Rate limiting pada endpoint quote dan tracking.
- Honeypot atau challenge ringan pada form.
- Supabase Row Level Security aktif.
- Service role key hanya digunakan di server.
- Tidak menyimpan data sensitif yang tidak diperlukan.
- Tidak mencatat PII pada log aplikasi.
- Kebijakan retensi lead ditetapkan sebelum launch.
- HTTPS wajib.
- Secret tidak masuk ke repository atau bundle client.

---

## 11. Deployment

### Environment

- Local
- Preview
- Production

### Environment variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`
- `QUOTE_NOTIFICATION_EMAIL`
- `NEXT_PUBLIC_SITE_URL`
- `ANALYTICS_SITE_ID`
- `R2_PUBLIC_BASE_URL`

Nilai aktual tidak dimasukkan ke repository.

### Workflow

- Setiap perubahan dibuat pada branch.
- Preview deployment dibuat otomatis.
- CI wajib lulus sebelum merge.
- Production deploy dilakukan dari branch utama.
- Migrasi database dijalankan sebelum deploy yang membutuhkan skema baru.
- Rollback aplikasi dan migrasi didokumentasikan.

---

## 12. Open Decisions

Keputusan berikut perlu dikonfirmasi sebelum implementasi final:

1. Domain production yang akan digunakan.
2. Nomor telepon, WhatsApp, email, dan alamat resmi.
3. Apakah angka `1.200+`, `38 negara`, `99,2%`, dan respons `11 menit` valid.
4. Apakah klaim “sejak 2019”, PPJK, AEO, ALFI/ILFA, FIATA, dan IATA CASS dapat dibuktikan.
5. Testimoni dan studi kasus yang boleh dipublikasikan.
6. Penerima notifikasi lead quote.
7. Format nomor shipment.
8. Provider tracking/AIS yang akan dipakai.
9. Lisensi model kapal 3D.
10. Apakah website hanya berbahasa Indonesia atau perlu versi Inggris.
11. Apakah konten akan sering diubah oleh non-developer; jika ya, CMS perlu dipertimbangkan.
12. Apakah tracking real-time merupakan kebutuhan saat launch atau boleh menyusul.

---

## 13. Risiko Utama

| Risiko | Mitigasi |
|---|---|
| Aset kapal 3D terlalu berat | Kompresi, lazy load, fallback gambar, batasan kualitas mobile |
| Model 3D tidak berlisensi jelas | Pilih aset berlisensi atau buat model sendiri |
| Klaim bisnis belum terverifikasi | Blok publish bagian terkait sampai data disetujui |
| Scope berkembang menjadi dashboard penuh | Kunci scope MVP dan pisahkan fase tracking nyata |
| Provider AIS mahal atau tidak akurat | Gunakan adapter dan evaluasi provider sebelum integrasi |
| Form quote menerima spam | Validasi server, rate limit, honeypot, monitoring |
| Hero 3D menurunkan performa | Poster sebagai LCP, dynamic import, pengujian perangkat nyata |
| Konten berubah sering | Simpan konten terstruktur dan pertimbangkan CMS setelah MVP |

---

## 14. Definition of Done

### 14.1 Development / Preview

Website development dinyatakan selesai apabila:

- Semua section landing page tersedia dan responsif menggunakan lorem ipsum atau data demo.
- Banner development terlihat dan setiap data dummy memiliki label yang jelas.
- Semua kontak menggunakan `example.com` atau nomor dummy.
- Semua navigasi mengarah ke tujuan yang benar.
- Form quote berhasil divalidasi dan menghasilkan respons simulasi berlabel development.
- Tracking mock dapat mencari dan menampilkan shipment dummy.
- Hero 3D berjalan pada perangkat target.
- Fallback tersedia untuk perangkat tanpa WebGL.
- Preview development memakai `noindex, nofollow`.
- Target performa dan aksesibilitas terpenuhi.
- Test otomatis lulus.
- Preview deployment berhasil.
- Dokumentasi environment, migrasi, dan operasional tersedia.

### 14.2 Production Launch

Website boleh diarahkan sebagai production apabila:

- Seluruh lorem ipsum dan data demo sudah diganti.
- Kontak resmi, statistik, klaim, testimoni, studi kasus, dan sertifikasi telah diverifikasi.
- Form quote terhubung ke backend dan penerima lead yang benar.
- Tracking real-time aktif atau fitur tracking dinonaktifkan dengan jelas.
- Banner development dihapus.
- `noindex, nofollow` dihapus setelah review final.
- Deployment production dan smoke test berhasil.

---

## 15. Status Implementasi

Update per 26 November 2026:

| Tahap | Status | Catatan |
|---|---|---|
| Tahap 0 — Discovery dan validasi konten | Sebagian selesai | Placeholder policy aktif; konten final ditunda |
| Tahap 1 — Fondasi proyek | Selesai | Next.js, TypeScript, Tailwind, ESLint, Vitest, CI script lokal, dan standalone output untuk aaPanel |
| Tahap 2 — Landing page non-3D | Selesai untuk development | Seluruh section tersedia dengan lorem ipsum dan banner development |
| Tahap 3 — Hero 3D | Belum | Saat ini memakai ilustrasi SVG 2.5D sebagai fallback |
| Tahap 4 — Quote flow | Sebagian selesai | Validasi client dan simulasi sukses selesai; backend belum |
| Tahap 5 — Tracking prototype | Selesai | Route `/tracking` dan nomor demo `DEMO-0001` sampai `DEMO-0003` |
| Tahap 6 — Quality assurance | Sebagian selesai | Typecheck, lint, 8 test, build, serta smoke test desktop/mobile lulus |
| Tahap 7 — Production launch | Belum | Menunggu konten final dan backend |
| Tahap 8 — Integrasi tracking nyata | Belum | Menunggu pemilihan provider |

---

## 16. Langkah Berikutnya

1. Scaffolding aplikasi di `esensial-global-forwarding/web/`.
2. Implementasi design system dan banner development.
3. Implementasi landing page non-3D dengan lorem ipsum.
4. Tambahkan hero 3D setelah layout dan struktur konten stabil.
5. Implementasi quote flow dan tracking mock.
6. QA preview development.
7. Kumpulkan dan verifikasi konten final.
8. Production launch setelah gerbang migrasi konten terpenuhi.
