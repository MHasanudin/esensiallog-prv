# Deploy ke Vercel

Panduan men-deploy aplikasi Next.js ini ke Vercel. Path aplikasi **bukan di root repository**, jadi **Root Directory** wajib di-set.

> Status: tampilan sudah **production-like** (toggle development dan label demo dihapus, indexing aktif). URL pendek gratis: <https://esensiallog.vercel.app>. Situs tersedia dalam **English (default)** dan **Bahasa Indonesia**; baca [Multi-bahasa](#multi-bahasa). Data shipment/reference dan form quote masih memakai data contoh; baca [Gerbang konten](#gerbang-konten).

## Prasyarat

- Akun Vercel (plan Hobby cukup).
- Vercel GitHub App sudah punya akses ke repository `MHasanudin/esensiallog-prv`.
- Branch tersedia di remote: `main` dan `dev-front-v2`.
- `package-lock.json` sudah ter-commit → `npm ci` bisa jalan di Vercel.
- **Tidak ada environment variable yang wajib untuk build saat ini.**

## Opsi A — Import dari Dashboard (disarankan)

1. Buka <https://vercel.com/new> → **Add New → Project**.
2. Pilih / authorize repository `MHasanudin/esensiallog-prv`.
3. Di halaman **Configure Project**, isi:

   | Field | Nilai |
   | --- | --- |
   | Project Name | bebas, mis. `esensial-web` |
   | Framework Preset | `Next.js` (terdeteksi otomatis) |
   | **Root Directory** | `esensial-global-forwarding/web` ← **wajib** |
   | Install Command | `npm ci` |
   | **Build Command** | `next build` ← **jangan** `npm run build` |
   | Output Directory | kosongkan (pakai default Next.js) |
   | Node.js Version | default `26.x`; opsional `22.x` untuk samakan aaPanel |

4. **Environment Variables**: kosongkan dulu, lihat tabel di bawah untuk fase berikutnya.
5. Klik **Deploy**. Vercel akan membuat Preview Deployment dengan URL `*.vercel.app`.
6. Cek route: `/` (redirect ke `/en` atau `/id`), `/en`, `/id`, `/en/tracking`, `/id/tracking`, `/en/privacy`, `/id/terms`, `/robots.txt`, `/sitemap.xml`.

> **Penting:** `output: "standalone"` dan script `postbuild` di repo ini dipakai untuk aaPanel. Builder Vercel meng-override `output`, sehingga `.next/standalone/server.js` tidak dibuat. Kalau Build Command dibiarkan `npm run build`, npm menjalankan `postbuild` dan build gagal dengan `Standalone server.js tidak ditemukan`. Pakai `next build` agar lifecycle `postbuild` tidak jalan di Vercel. Build aaPanel tetap memakai `npm run build` seperti biasa.

## Opsi B — Vercel CLI

```bash
cd esensial-global-forwarding/web
npm i -g vercel
vercel login
vercel link        # pilih team + project; root directory = folder web
vercel             # preview deployment
vercel --prod      # production deployment
```

Environment variable lewat CLI:

```bash
vercel env add NEXT_PUBLIC_SITE_URL        # contoh: https://esensial-web.vercel.app
vercel env pull                            # tarik ke .env.local (sudah ter-ignore git)
```

`.vercel/` sudah masuk `.gitignore` di folder `web`.

## Environment variables

Belum ada yang wajib untuk build. Siapkan saat fitur backend aktif:

| Variable | Environment | Catatan |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Preview + Production | URL kanonik untuk metadata hreflang, `robots.ts`, dan `sitemap.ts`. Sudah di-set ke `https://esensiallog.vercel.app`. Tanpa ini, fallback ke domain Vercel project. |
| `NEXT_PUBLIC_SUPABASE_URL` | Preview + Production | fase integrasi quote |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Preview + Production | aman di client |
| `SUPABASE_SERVICE_ROLE_KEY` | Production only | **jangan** pakai prefix `NEXT_PUBLIC_` |
| `RESEND_API_KEY` | Production only | notifikasi email |
| `QUOTE_NOTIFICATION_EMAIL` | Production only | penerima lead |

Simpan lewat **Project Settings → Environment Variables**, jangan commit. Pola `.env*` sudah di-ignore.

## Production branch

Default Vercel: `main` sebagai Production Branch; branch lain (termasuk `dev-front-v2`) jadi Preview Deployment. Ubah di **Settings → Git → Production Branch** kalau mau `dev-front-v2` yang jadi production.

## Multi-bahasa

Situs memakai dua bahasa tanpa dependency i18n tambahan:

- **English adalah default** dan lives di `/en`; Bahasa Indonesia lives di `/id`.
- `/` di-redirect (307) oleh `src/proxy.ts` berdasarkan `Accept-Language`; tanpa header yang cocok, fallback ke `/en`. Contoh: `/tracking` → `/en/tracking`.
- `robots.txt` dan `sitemap.xml` tetap di root dan tidak di-redirect. Sitemap memuat keempat halaman (`/`, `/tracking`, `/privacy`, `/terms`) untuk kedua locale, lengkap dengan `xhtml:link hreflang="en"|"id"`.
- Tiap halaman punya `<html lang="...">`, canonical URL, dan tag `hreflang` (`en`, `id`, `x-default` → English).
- Switcher EN/ID di header dan footer mengganti segmen locale di path saat ini, sehingga pengguna tetap di halaman yang sama.
- URL yang tidak cocok dengan route memakai `src/app/global-not-found.tsx` (404 berbahasa sesuai path, `noindex`). File ini diperlukan karena root layout berada di segmen dinamis `[lang]`; `src/proxy.ts` meneruskan header `x-locale` agar halaman 404 bisa membaca bahasanya.
- Copy antarmuka pendek ada di `src/i18n/ui.ts`; konten marketing/legal ada di `src/content/site.en.ts` dan `src/content/site.id.ts` lewat barrel `src/content/site.ts`. Data contoh pelacakan di `src/lib/tracking.ts` dan pesan validasi quote di `src/lib/quote-schema.ts` juga mengikuti locale.

## Gerbang konten

Sudah berubah dari setup awal:

- Toggle `Development / Produksi`, banner development, dan semua label demo sudah dihapus dari UI dan kode.
- `robots.ts` kini `Allow: /` dan `sitemap.ts` berisi versi `/en` dan `/id` untuk `/`, `/tracking`, `/privacy`, `/terms`; metadata `noindex` sudah dicabut.
- Domain `esensiallog.vercel.app` (gratis) sudah terpasang ke project dan diarahkan ke branch `dev-front-v2`. `NEXT_PUBLIC_SITE_URL` sudah memakai domain tersebut supaya canonical/sitemap/robots konsisten. Kalau pindah ke domain berbayar, update env var dan arahkan domain ke branch/env yang sesuai.

Masih perlu diselesaikan sebelum benar-benar go-live:

- `src/components/quote-form.tsx` hanya validasi client; **tidak mengirim/menyimpan data**.
- Data `ESG-0001` … `ESG-0003` di `src/lib/tracking.ts` adalah data contoh, bukan feed operasional.
- Nomor telepon/email resmi dan penerima lead belum tersedia, sehingga kontak di UI diarahkan ke form quote.
- Copy, angka, testimoni, dan proyek perlu diverifikasi oleh pemilik bisnis.

## Verifikasi lokal (sudah dijalankan)

```text
npm ci        # 0 vulnerabilities
npm run build # sukses — Next.js 16.4.6 (Turbopack), Proxy (Middleware) terdeteksi
npm run check # typecheck + lint + 12 test lulus (4 file test)
```

Catatan: `npm ci` memberi peringatan `EBADENGINE` untuk `jsdom@31` pada Node lokal v24.8.0 (butuh `^22.22.2 || ^24.15.0 || >=26.0.0`). Test tetap lulus. Di Vercel, default `26.x` maupun `22.x` / `24.x` memakai patch terbaru sehingga memenuhi syarat tersebut.

Deployment terbaru (Preview, branch `dev-front-v2`) sudah **READY** dan bisa dibuka lewat <https://esensiallog.vercel.app> tanpa login Vercel. URL deployment unik tetap tersedia dengan format panjang. Vercel Authentication sudah dimatikan di project supaya domain bisa diakses publik dan crawler bisa mengindeks halaman.

## Troubleshooting

| Gejala | Penyebab / solusi |
| --- | --- |
| `No package.json found` / build dari root repo | Root Directory belum di-set ke `esensial-global-forwarding/web` |
| `Standalone server.js tidak ditemukan` | Build Command masih `npm run build`; ganti ke `next build` |
| Asset 404 | Jangan isi Output Directory manual; biarkan default Next.js |
| Env var tidak terbaca | Set di environment yang benar (Preview vs Production), lalu redeploy |
| Form "berhasil" tapi tidak ada data masuk | Backend quote belum diintegrasikan |
| Sitemap memakai domain deployment lama | Set `NEXT_PUBLIC_SITE_URL` ke domain yang diinginkan, lalu redeploy |
| `/` atau `/tracking` 404, tidak redirect ke `/en` | `proxy.ts` harus berada di `src/` (satu level dengan `app/`), bukan di root folder `web` saat memakai `src/` |
| Halaman `/en` masih berbahasa Indonesia | Pastikan halaman mengambil dictionary dari `src/i18n/ui.ts` dan konten dari `getSiteContent(locale)` |
| 404 masih memakai UI default Next.js | `experimental.globalNotFound` harus aktif dan `src/app/global-not-found.tsx` harus mengembalikan dokumen `<html>` lengkap |

## Referensi

- <https://vercel.com/docs/frameworks/full-stack/nextjs>
- <https://vercel.com/docs/getting-started-with-vercel>
- <https://vercel.com/docs/functions/runtimes/node-js/node-js-versions>
- <https://vercel.com/docs/monorepos>
- `node_modules/next/dist/docs/01-app/01-getting-started/17-deploying.md`
