import { refreshLomba } from "~/server/utils/lomba";

// POST /api/lomba/refresh  (header: x-refresh-token: <REFRESH_TOKEN>)
// Mengambil ulang semua halaman dari API Devpost dan menyimpan ke data/lomba.json.
// Bisa lama (ribuan item), jadi pakai timeout curl yang cukup panjang.
export default defineEventHandler(async (event) => {
  const expected = process.env.REFRESH_TOKEN;
  if (!expected) {
    throw createError({ statusCode: 503, statusMessage: "REFRESH_TOKEN belum diatur" });
  }
  if (getHeader(event, "x-refresh-token") !== expected) {
    throw createError({ statusCode: 401, statusMessage: "Token tidak valid" });
  }
  try {
    const items = await refreshLomba();
    return { ok: true, count: items.length, saved: "data/lomba.json" };
  } catch (err) {
    throw createError({ statusCode: 502, statusMessage: `Gagal ambil dari API: ${(err as Error).message}` });
  }
});
