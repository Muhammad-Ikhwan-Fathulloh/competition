# competition

Aplikasi Nuxt 3 untuk melihat info lomba dan kompetisi nasional serta internasional, tanpa login.

## Menjalankan

```bash
npm install
npm run dev                  # development di localhost:3000
npm run build && npm start   # production
```

## Sumber data

- Semua data diambil dari **Open Hackathons API**: `https://webdevharsha.github.io/open-hackathons-api/data.json`. Endpoint ini diperbarui otomatis setiap hari oleh GitHub Actions, dan berisi hackathon dari berbagai platform.
- Hasilnya disimpan ke `data/lomba.json`. Halaman dan API hanya membaca file ini, jadi request halaman tidak memanggil API sumber dan tetap cepat.
- Kalau file belum ada, dipakai `data/lomba.sample.json` (data contoh).
- Duplikat dibuang berdasarkan URL.
- Di Netlify, file hasil refresh tidak tersimpan permanen. Lakukan refresh secara lokal, lalu commit `data/lomba.json` dan deploy ulang.

## Konfigurasi (environment variable)

| Variable | Default | Keterangan |
| --- | --- | --- |
| `REFRESH_TOKEN` | (kosong) | Token untuk `POST /api/lomba/refresh`. Tanpa ini, endpoint refresh tidak bisa dipakai. |
| `LOMBA_TTL_MS` | `21600000` (6 jam) | Lama cache data di memori sebelum dibaca ulang dari file. |

## Memperbarui data

```bash
curl -X POST -H "x-refresh-token: $REFRESH_TOKEN" https://domain-anda/api/lomba/refresh
```

Respons sukses berisi jumlah item dan lokasi file yang disimpan.

## Endpoint

- `GET /api/lomba?scope=nasional|internasional&q=kata&sort=deadline|terbaru`
- `GET /api/lomba/terdekat?limit=5`: lomba dengan deadline terdekat yang belum lewat.
- `GET /api/lomba/:id`: detail satu lomba.
- `POST /api/lomba/refresh`: ambil ulang dari Open Hackathons API. Butuh header `x-refresh-token`.
