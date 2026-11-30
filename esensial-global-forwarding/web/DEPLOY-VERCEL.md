# Deploy ke Vercel

Panduan men-deploy aplikasi Next.js ini ke Vercel. Path aplikasi **bukan di root repository**, jadi **Root Directory** wajib di-set.

> Status: tampilan sudah **production-like** (toggle development dan label demo dihapus, indexing aktif). URL pendek gratis: <https://esensiallog.vercel.app>. Data shipment/reference dan form quote masih memakai data contoh; baca [Gerbang konten](#gerbang-konten).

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
6. Cek route: `/`, `/tracking`, `/privacy`, `/terms`, `/robots.txt`, `/sitemap.xml`.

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
| `NEXT_PUBLIC_SITE_URL` | Preview + Production | URL kanonik untuk `robots.ts` dan `sitemap.ts`. Sudah di-set ke `https://esensiallog.vercel.app`. Tanpa ini, fallback ke domain Vercel project. |
| `NEXT_PUBLIC_SUPABASE_URL` | Preview + Production | fase integrasi quote |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Preview + Production | aman di client |
| `SUPABASE_SERVICE_ROLE_KEY` | Production only | **jangan** pakai prefix `NEXT_PUBLIC_` |
| `RESEND_API_KEY` | Production only | notifikasi email |
| `QUOTE_NOTIFICATION_EMAIL` | Production only | penerima lead |

Simpan lewat **Project Settings → Environment Variables**, jangan commit. Pola `.env*` sudah di-ignore.

## Production branch

Default Vercel: `main` sebagai Production Branch; branch lain (termasuk `dev-front-v2`) jadi Preview Deployment. Ubah di **Settings → Git → Production Branch** kalau mau `dev-front-v2` yang jadi production.

## Gerbang konten

Sudah berubah dari setup awal:

- Toggle `Development / Produksi`, banner development, dan semua label demo sudah dihapus dari UI dan kode.
- `robots.ts` kini `Allow: /` dan `sitemap.ts` berisi `/`, `/tracking`, `/privacy`, `/terms`; metadata `noindex` sudah dicabut.
- Domain `esensiallog.vercel.app` (gratis) sudah terpasang ke project dan diarahkan ke branch `dev-front-v2`. `NEXT_PUBLIC_SITE_URL` sudah memakai domain tersebut supaya sitemap/robots kanonik. Kalau pindah ke domain berbayar, update env var dan arahkan domain ke branch/env yang sesuai.

Masih perlu diselesaikan sebelum benar-benar go-live:

- `src/components/quote-form.tsx` hanya validasi client; **tidak mengirim/menyimpan data**.
- Data `ESG-0001` … `ESG-0003` di `src/lib/tracking.ts` adalah data contoh, bukan feed operasional.
- Nomor telepon/email resmi dan penerima lead belum tersedia, sehingga kontak di UI diarahkan ke form quote.
- Copy, angka, testimoni, dan proyek perlu diverifikasi oleh pemilik bisnis.

## Verifikasi lokal (sudah dijalankan)

```text
npm ci        # 0 vulnerabilities
npm run build # sukses — Next.js 16.4.6 (Turbopack)
npm run check # typecheck + lint + 9 test lulus (3 file test)
```

Catatan: `npm ci` memberi peringatan `EBADENGINE` untuk `jsdom@31` pada Node lokal v24.8.0 (butuh `^22.22.2 || ^24.15.0 || >=26.0.0`). Test tetap lulus. Di Vercel, default `26.x` maupun `22.x` / `24.x` memakai patch terbaru sehingga memenuhi syarat tersebut.

Deployment terbaru (Preview, branch `dev-front-v2`, commit `684d1f8`) sudah **READY** dan bisa dibuka lewat <https://esensiallog.vercel.app> tanpa login Vercel. URL deployment unik tetap tersedia dengan format panjang; project memakai Vercel Authentication (`all_except_custom_domains`) hanya untuk URL `*.vercel.app` bawaan, bukan custom domain.

## Troubleshooting

| Gejala | Penyebab / solusi |
| --- | --- |
| `No package.json found` / build dari root repo | Root Directory belum di-set ke `esensial-global-forwarding/web` |
| `Standalone server.js tidak ditemukan` | Build Command masih `npm run build`; ganti ke `next build` |
| Asset 404 | Jangan isi Output Directory manual; biarkan default Next.js |
| Env var tidak terbaca | Set di environment yang benar (Preview vs Production), lalu redeploy |
| Form "berhasil" tapi tidak ada data masuk | Backend quote belum diintegrasikan |
| Sitemap memakai domain deployment lama | Set `NEXT_PUBLIC_SITE_URL` ke domain yang diinginkan, lalu redeploy |

## Referensi

- <https://vercel.com/docs/frameworks/full-stack/nextjs>
- <https://vercel.com/docs/getting-started-with-vercel>
- <https://vercel.com/docs/functions/runtimes/node-js/node-js-versions>
- <https://vercel.com/docs/monorepos>
- `node_modules/next/dist/docs/01-app/01-getting-started/17-deploying.md`
