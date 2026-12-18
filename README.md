# competition

Aplikasi Nuxt 3 untuk melihat info lomba dan kompetisi nasional serta internasional, tanpa login.

## Menjalankan

```bash
npm install
npm run dev                  # development di localhost:3000
npm run build && npm start   # production
```

## Sumber data

- **Devpost (internasional):** diambil dari API JSON publik `https://devpost.com/api/hackathons`, semua halaman sampai habis, lewat endpoint refresh.
- **Open Hackathons API (internasional):** diambil dari `https://webdevharsha.github.io/open-hackathons-api/data.json`, lewat endpoint refresh yang sama. Nama field dipetakan dari dokumentasinya, jadi cek satu item asli setelah refresh pertama.
- Kalau salah satu sumber gagal, sumber lain tetap dipakai. Duplikat dibuang berdasarkan URL.
- Halaman dan API hanya membaca `data/lomba.json`. Kalau file belum ada, dipakai `data/lomba.sample.json`. Request halaman tidak memanggil API sumber, jadi tetap cepat.
- Di Netlify, file hasil refresh tidak tersimpan permanen. Lakukan refresh secara lokal, lalu commit `data/lomba.json` dan deploy ulang.

## Konfigurasi (environment variable)

| Variable | Default | Keterangan |
| --- | --- | --- |
| `REFRESH_TOKEN` | (kosong) | Token untuk `POST /api/lomba/refresh`. Tanpa ini, endpoint refresh tidak bisa dipakai. |
| `DEVPOST_DELAY_MS` | `500` | Jeda antar request ke API Devpost, dalam milidetik. Perbesar jika ingin lebih sopan, perkecil jika ingin lebih cepat. |
| `DEVPOST_MAX_PAGES` | `0` | Batas jumlah halaman. `0` berarti semua halaman. Berguna untuk tes. |
| `LOMBA_TTL_MS` | `21600000` (6 jam) | Lama cache data di memori sebelum diambil ulang. |

## Memperbarui data

Pengambilan lengkap bisa memakan waktu lama karena jumlah hackathon Devpost ribuan. Jalankan refresh dengan timeout yang cukup panjang:

```bash
curl -X POST -H "x-refresh-token: $REFRESH_TOKEN" https://domain-anda/api/lomba/refresh
```

Respons sukses berisi jumlah item dan lokasi file yang disimpan.

## Endpoint

- `GET /api/lomba?scope=nasional|internasional&q=kata&sort=deadline|terbaru`
- `GET /api/lomba/terdekat?limit=5`: lomba dengan deadline terdekat yang belum lewat.
- `GET /api/lomba/:id`: detail satu lomba.
- `POST /api/lomba/refresh`: ambil ulang dari API sumber. Butuh header `x-refresh-token`.
