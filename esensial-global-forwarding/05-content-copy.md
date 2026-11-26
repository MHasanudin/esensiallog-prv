# Esensial Global Forwarding — Content Copy Deck

- **Versi:** 1.0
- **Tanggal:** 26 November 2026
- **Status:** Siap diimplementasikan ke `web/` · masih development, belum produksi
- **Acuan:** `01-brand-deck.md` (source of truth Esensial) dan pola penulisan di projek Biforst

---

## 1. Prinsip pengerjaan

1. **Brand Esensial tetap Esensial.** Nama, logo "The Essential E", palet warna, tipografi, layout, komponen, animasi, dan routing tidak diubah.
2. **Biforst hanya referensi pola.** Yang diadaptasi: cara membuka hero (eyebrow + judul dua baris + sub + dua CTA), pola deskripsi layanan satu kalimat + tiga bullet, pola angka statistik besar dengan label pendek, pola langkah "journey", dan pola penutup CTA. **Tidak ada satu pun data Biforst yang dipindahkan.**
3. **Tidak mengklaim data palsu.** Angka operasional, testimoni, studi kasus, sertifikasi, dan kontak tetap diberi label **demo / belum diverifikasi** sesuai `04-implementation-plan.md` §1.1.
4. **Bahasa Indonesia saja.** Tidak mengikuti fitur bilingual Biforst.
5. **Jumlah elemen tidak berubah.** 3 kartu layanan, 4 langkah, 4 layanan tambahan, 5 FAQ, 4 angka trust, 3 kapal demo, 4 milestone per kapal — supaya layout tidak berubah.

---

## 2. Mapping sumber konten

| Section di Esensial | Pola yang diambil dari Biforst | Isi final berasal dari |
|---|---|---|
| Hero | Eyebrow, judul dua baris, sub-paragraf, dua CTA, tiga bullet | Brand deck §8 (tagline, headline, sub-headline, CTA) |
| Trust strip | Angka besar + label pendek | Brand deck §8 angka **placeholder**, berlabel demo |
| Tiga mode layanan | Deskripsi satu kalimat + 3 bullet per kartu | Brand deck §9 (Esensial Ocean / Air / Land) |
| Control Tower | Judul dua baris + daftar fitur | Brand deck §4 janji "Status Pasti" + §7 tone of voice |
| Cara kerja | Pola "journey" langkah demi langkah | Brand deck §12 alur Quote → Booking → Transit → Delivered |
| Jaringan | Narasi singkat + angka demo | Brand deck §1 & §12 |
| Layanan tambahan | Kartu 4 kolom dengan deskripsi pendek | Brand deck §9 (Esensial Care) |
| Bukti (testimoni & studi kasus) | Kutipan besar + kartu studi kasus | Brand deck §10 contoh studi kasus, **tetap berlabel demo** |
| Sertifikasi | Deretan chip | Brand deck §10, **tetap placeholder** sampai diverifikasi |
| FAQ | Pertanyaan + jawaban | Brand deck §13 objection handling + topik §12 |
| Quote / footer / tracking | Pola penutup & struktur informatif | Brand deck §8 microcopy + kontak `example.com` |

---

## 3. Copy final per section

### Header & navigasi
- Menu: `Layanan` · `Control Tower` · `Jaringan` · `Cara Kerja` · `Lacak`
- Hotline: `Hotline (demo)` — `+62 00 0000 0000`
- CTA: `Minta Quote`

### Hero
- Eyebrow atas: `ESENSIAL // Satu titik koordinasi`
- Eyebrow: `Mitra logistik end-to-end`
- Judul: **Sampai ke Mana Pun,** / **Tetap Esensial.** (baris kedua amber)
- Sub: `Freight forwarding end-to-end dari Indonesia ke seluruh dunia. Quote all-in dalam 1×24 jam, tracking per milestone, satu PIC dari pickup sampai tiba.`
- CTA utama: `Minta Quote Gratis` · CTA sekunder: `Lacak Kiriman`
- Tiga poin: `Quote all-in, tanpa biaya kejutan` · `Tracking per milestone, update proaktif` · `Satu PIC dari pickup sampai POD`
- Rute demo: `Surabaya · demo` → `Singapura · demo` → `Jebel Ali · demo`

### Trust strip
- Label: `Esensial network / Data demo — belum diverifikasi`
- `1.200+` shipment lintas benua · `38` negara tujuan · `99,2%` on-time clearance · `11 mnt` respons rata-rata

### Layanan utama
- Eyebrow: `Layanan utama`
- Judul: `Tiga Jalur.` / `Satu Standar.`
- Deskripsi: `Udara, laut, dan darat dalam satu sistem. Satu titik koordinasi, harga all-in di depan, dan update yang datang sebelum kamu tanya.`
- **Esensial Ocean** — `Pengiriman laut FCL, LCL, reefer, dan heavy lift dengan jadwal yang bisa kamu laporkan ke manajemen.` · FCL & LCL · Reefer & OOG · Pre-clearance dokumen
- **Esensial Air** — `Jalur udara express, konsolidasi, dan charter untuk kargo yang tidak bisa menunggu.` · Express & same-day booking · Consolidated cargo · AOG / kargo urgent
- **Esensial Land** — `Trucking, haulage kontainer, dan pengiriman cross-border dengan satu PIC sampai tujuan.` · Trucking & haulage · Cross-border · Door-to-door
- Link kartu: `Minta Quote`

### Control Tower
- Eyebrow: `Visibilitas kiriman`
- Judul: `Satu Layar.` / `Semua Posisi.`
- Deskripsi: `Satu layar untuk setiap kiriman. Lihat status per milestone, tangkap tanda-tanda keterlambatan lebih awal, dan langsung menghubungi PIC yang bertanggung jawab.`
- Fitur: `Status per milestone` · `Early warning` · `Satu PIC per shipment`
- Panel demo: `Esensial Control Tower` · `DATA DEMO · REFRESH 60s`

### Cara kerja
- Eyebrow: `Cara kerja`
- Judul: `Empat Langkah.` / `Tanpa Drama.`
- Deskripsi: `Dari quote pertama sampai barang di gudang. Empat langkah, satu PIC, tanpa biaya kejutan.`
- 01 `Quote` — `Kirim rute, mode, dan detail kargo. Quote all-in dengan rincian biaya sampai dalam 1×24 jam kerja.`
- 02 `Booking` — `Setelah disetujui, satu PIC mengambil alih: dokumen dicek di depan, jadwal dikunci.`
- 03 `Transit` — `Pantau status per milestone — booked, departed, arrived, cleared, delivered — tanpa perlu bertanya.`
- 04 `Delivered` — `Barang tiba, POD dikirim, dan dokumen penutup diserahkan dalam satu paket.`

### Jaringan
- Eyebrow: `Jaringan global`
- Judul: `Dari Indonesia.` / `Ke Seluruh Dunia.`
- Deskripsi: `Kami menghubungkan Indonesia dengan dunia lewat udara, laut, dan darat. Rute disusun sesuai kargo, bukan kargo yang dipaksa masuk rute.`
- Label demo: `Data demo · belum diverifikasi`
- CTA: `Cek rute`
- Peta demo: `ASIA` · `EROPA` · `AMERIKA` · `38 negara tujuan · demo`

### Layanan tambahan
- Eyebrow: `Layanan tambahan`
- Judul: `Detail Kecil.` / `Dampak Besar.`
- Deskripsi: `Dokumen, asuransi, gudang, dan proyek khusus — diurus oleh tim yang sama sejak awal.`
- `Bea Cukai & PPJK` — `Dokumen dicek sebelum barang jalan, bukan saat sudah di pelabuhan.`
- `Asuransi Kargo` — `Perlindungan all-risk dengan nilai pertanggungan yang tertulis jelas di quote.`
- `Pergudangan` — `Penyimpanan dan konsolidasi dengan inventaris yang bisa kamu pantau.`
- `Project Cargo` — `Penanganan kargo besar dan kompleks dengan tim khusus dari pickup sampai POD.`

### Bukti — testimoni & studi kasus (demo)
- Kutipan: `“Barang sampai di Rotterdam sesuai jadwal, invoice sama dengan quote, dan kami tahu posisinya tanpa harus bertanya.”`
- Penulis: `Nama Demo` — `Jabatan Demo · Perusahaan Demo · Testimoni demo`
- Studi kasus: `Studi kasus demo · belum diverifikasi`
- Judul: `20ft Reefer` / `Surabaya → Jebel Ali`
- Deskripsi: `Kargo reefer dikirim dengan pre-clearance dokumen sebelum berangkat. Status dipantau per milestone dan tidak ada biaya demurrage.`
- Angka: `18` hari · `0` demurrage · `1` PIC

### Sertifikasi (placeholder)
- `Standar & kepatuhan` / `Belum diverifikasi · placeholder`
- `Sertifikasi Demo 01` … `Sertifikasi Demo 05`

### FAQ
- Eyebrow: `FAQ`
- Judul: `Sebelum` / `Mulai Kirim.`
- Deskripsi: `Pertanyaan yang paling sering muncul sebelum kirim. Kalau belum ada jawabannya, tanya PIC kami langsung.`
- Link: `Halaman tracking`
- 1. `Apa bedanya FOB dan CIF?` — FOB membuat kamu bertanggung jawab atas biaya setelah barang di atas kapal; CIF mencakup freight dan asuransi sampai pelabuhan tujuan. Kami bantu perjelas mana yang masuk quote sebelum kamu memilih — konsultasi incoterms gratis.
- 2. `Berapa lama quote all-in sampai?` — Maksimal 1×24 jam kerja sejak detail kargo lengkap diterima. Quote sudah memuat rincian clearance, trucking, dan handling.
- 3. `Dokumen apa yang perlu disiapkan?` — Untuk ekspor: invoice, packing list, dan dokumen pendukung sesuai komoditas. PIC kami kirim daftar lengkapnya sejak booking, lalu memeriksanya sebelum barang berangkat.
- 4. `Apakah asuransi kargo wajib?` — Tidak wajib, tapi kami menyarankannya untuk hampir semua kiriman. Opsi all-risk bisa dimasukkan ke quote sejak awal.
- 5. `Bagaimana kalau kiriman terlambat?` — Kami kabari lebih awal begitu ada tanda keterlambatan, lengkap dengan penyebab dan opsi penanganannya.

### Quote & kontak
- Eyebrow: `Mulai rute`
- Judul: `Siap Kirim?` / `Quote dalam 1×24 Jam.`
- Deskripsi: `Kirim detail kargo sekarang. Quote all-in kami kirim dalam 1×24 jam kerja, dengan rincian setiap komponen biaya.`
- Kontak: `+62 00 0000 0000 · nomor demo` · `nama@example.com · email demo`
- Form: `Asal`, `Tujuan`, `Mode` (Pilih mode / Laut / Udara / Darat / Multimodal), `Berat / volume`, `Jenis cargo`, `Nama`, `Email / WhatsApp`, `Catatan`
- Tombol: `Minta Quote Gratis`
- Sukses: `Masuk. Tim kami balas dengan quote lengkap dalam 1×24 jam kerja. Referensi demo: DEMO-Q-0001. Data tidak dikirim ke server pada prototype ini.`

### Tracking
- Eyebrow: `Lacak kiriman / Demo`
- Judul: `Lacak Kiriman` / `Demo.`
- Deskripsi: `Masukkan nomor kiriman untuk melihat posisi terakhir, milestone, dan estimasi tiba. Data di halaman ini adalah data demonstrasi.`
- Tombol: `Lacak Kiriman`
- Empty state: `Nomor belum ketemu. Cek lagi, atau gunakan salah satu nomor demo di atas.`

### Footer & halaman sistem
- Footer about: `Esensial Global Forwarding menghubungkan Indonesia dengan dunia lewat udara, laut, dan darat. Satu PIC, harga pasti, dan status kiriman yang bisa kamu pantau.`
- Kolom: `Layanan` · `Perusahaan` · `Kontak`
- Legal: `© 2026 Esensial Global Forwarding. Development prototype.` · `Privasi` · `Syarat` · `Legal`
- Metadata: `Esensial Global Forwarding — Development` / deskripsi hero + keterangan prototype
- 404: `404` / `Halaman tidak ditemukan.` / `Kembali ke beranda`
- Banner development: tetap tampil, teks diperjelas menjadi "data demo dan konten placeholder, bukan untuk publikasi"

---

## 4. Toggle preview development / production

Banner development dilengkapi toggle **Development ↔ Produksi**:
- **Development (default):** seluruh label demo/placeholder tampil seperti daftar di atas.
- **Produksi:** semua elemen bertanda `data-demo` disembunyikan oleh CSS, elemen `data-production` ditampilkan sebagai penggantinya. Banner menyusut menjadi satu baris "Tampilan produksi aktif" dan tombol toggle tetap tersedia untuk kembali.
- Pilihan disimpan di `localStorage` (`esensial-preview-mode`) dan diterapkan lewat `data-preview` pada `<html>`.
- Toggle ini **hanya mengubah tampilan label**, bukan data. Data shipment demo tetap berfungsi dengan nomor `DEMO-000x` (di tampilan produksi hanya label teksnya yang diganti).

## 5. Gerbang publikasi

Copy di atas **belum boleh dipublish** sampai: kontak resmi diverifikasi, angka di trust strip memiliki sumber, testimoni & studi kasus mendapat persetujuan, sertifikasi dikonfirmasi, dan banner development + `noindex` dihapus.
