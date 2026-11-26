# Deploy ke aaPanel

Panduan singkat untuk menjalankan aplikasi Next.js ini di server aaPanel dengan Nginx sebagai reverse proxy.

## Arsitektur

```text
Browser
  → Nginx :80/:443
  → reverse proxy ke 127.0.0.1:3000
  → Node.js / PM2
  → .next/standalone/server.js
```

Jangan menjalankan Nginx langsung dari folder `.next/standalone`. Next.js membutuhkan proses Node yang tetap aktif.

## 1. Build di server

Path project:

```text
/www/wwwroot/esensiallog.com/esensial-global-forwarding/web
```

Jalankan:

```bash
cd /www/wwwroot/esensiallog.com/esensial-global-forwarding/web
npm ci
npm run build
```

Build menggunakan mode `standalone`. Script `postbuild` otomatis menyalin `public` dan `.next/static` ke package standalone.

Hasil utama:

```text
.next/standalone/server.js
.next/standalone/public/
.next/standalone/.next/static/
```

## 2. Jalankan dengan aaPanel Node Project Manager

Jika aaPanel sudah memiliki **Node Project Manager**:

1. Tambahkan project dengan path di atas.
2. Pilih Node.js 22 atau versi yang kompatibel.
3. Gunakan startup command:

   ```bash
   node .next/standalone/server.js
   ```

4. Set environment:

   ```bash
   NODE_ENV=production
   PORT=3000
   HOSTNAME=127.0.0.1
   ```

5. Jalankan sebagai user `www`.
6. Aktifkan auto restart.

Jika tidak tersedia, jalankan melalui PM2 di terminal aaPanel:

```bash
cd /www/wwwroot/esensiallog.com/esensial-global-forwarding/web
pm2 start ecosystem.config.cjs
pm2 save
```

Nama proses: `esensial-web`.

## 3. Konfigurasi Nginx

Buka website domain di aaPanel, masuk ke **Website Settings → Configuration File**, lalu tambahkan proxy berikut di dalam blok `server`:

```nginx
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;

    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-Host $host;
    proxy_set_header X-Forwarded-Port $server_port;

    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";

    proxy_cache_bypass $http_upgrade;
    proxy_read_timeout 300s;
}
```

Simpan, lalu reload Nginx dari aaPanel.

## 4. SSL dan firewall

- Aktifkan SSL melalui menu SSL aaPanel.
- Buka hanya port `80` dan `443` ke publik.
- Port `3000` cukup bind ke `127.0.0.1`, tidak perlu dibuka ke publik.

## 5. Redeploy

Setelah ada perubahan source:

```bash
cd /www/wwwroot/esensiallog.com/esensial-global-forwarding/web
npm ci
npm run build
pm2 restart esensial-web
```

Jika memakai Node Project Manager aaPanel, gunakan tombol restart pada project.

## 6. Troubleshooting

### 502 Bad Gateway

Pastikan proses Node aktif:

```bash
pm2 status esensial-web
curl -I http://127.0.0.1:3000/
```

Jika `curl` berhasil tetapi Nginx 502, periksa kembali `proxy_pass`, host, dan port.

### Permission denied

Sesuaikan owner project dengan user aaPanel:

```bash
chown -R www:www /www/wwwroot/esensiallog.com/esensial-global-forwarding/web
```

### Asset 404

Pastikan `postbuild` berhasil menyalin:

```text
.next/standalone/public/
.next/standalone/.next/static/
```

### Port sudah dipakai

Ganti `PORT` menjadi port lain, misalnya `3001`, lalu sesuaikan `proxy_pass` Nginx.

## Catatan development

Saat ini website masih memakai lorem ipsum dan `noindex, nofollow`. Jangan menghapus `noindex` atau mengarahkan domain produksi sebelum konten final diverifikasi.
