# Esensial Global Forwarding — Web Development

Implementasi Next.js dari landing page Esensial Global Forwarding. Saat ini berada pada tahap **development prototype**.

## Aturan konten

- Seluruh copy, angka, testimoni, sertifikasi, kontak, dan shipment menggunakan lorem ipsum atau data demo.
- Preview menggunakan `noindex, nofollow`.
- Jangan menghubungkan form ke produksi sebelum penerima lead dan alurnya dikonfirmasi.
- Jangan mengganti placeholder dengan klaim bisnis yang belum diverifikasi.

## Tech stack

- Next.js App Router + TypeScript
- Tailwind CSS v4
- shadcn-style UI dengan Radix
- React Hook Form + Zod
- Motion
- Vitest + Testing Library

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Script

```bash
npm run dev          # development server
npm run build        # production build
npm run start        # jalankan build produksi
npm run lint         # ESLint
npm run typecheck    # TypeScript
npm run test         # Vitest
npm run check        # typecheck + lint + test
```

## Route

- `/` — landing page development
- `/tracking` — pencarian shipment demo

Nomor shipment demo:

- `DEMO-0001`
- `DEMO-0002`
- `DEMO-0003`

## Struktur

```text
src/
├── app/
│   ├── tracking/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── brand/
│   ├── ui/
│   ├── dashboard-tabs.tsx
│   ├── development-banner.tsx
│   ├── quote-form.tsx
│   ├── reveal.tsx
│   ├── ship-scene.tsx
│   ├── site-footer.tsx
│   ├── site-header.tsx
│   ├── tracking-dialog.tsx
│   └── tracking-search.tsx
├── content/
│   └── site.ts
└── lib/
    ├── quote-schema.ts
    ├── tracking.ts
    └── utils.ts
```

## Build untuk aaPanel

```bash
npm ci
npm run build
```

Build menghasilkan standalone package di:

```text
.next/standalone/server.js
.next/standalone/public/
.next/standalone/.next/static/
```

Jalankan melalui PM2/aaPanel:

```bash
PORT=3000 HOSTNAME=127.0.0.1 node .next/standalone/server.js
```

Panduan Nginx reverse proxy dan konfigurasi aaPanel tersedia di [`DEPLOY-AAPANEL.md`](./DEPLOY-AAPANEL.md).

## Deploy ke Vercel

Panduan import repository, Root Directory, environment variable, dan gerbang konten tersedia di [`DEPLOY-VERCEL.md`](./DEPLOY-VERCEL.md). Root Directory wajib di-set ke `esensial-global-forwarding/web`.

## Tahap berikutnya

1. Integrasi Supabase untuk quote requests.
2. Provider tracking eksternal melalui adapter.
3. Hero 3D menggunakan React Three Fiber.
4. Migrasi konten final setelah verifikasi bisnis.
5. Production deployment setelah gerbang konten terpenuhi.
