import { d as defineEventHandler, c as createError, b as getHeader } from '../../../nitro/nitro.mjs';
import { r as refreshLomba } from '../../../_/lomba.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:fs/promises';

const refresh_post = defineEventHandler(async (event) => {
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
    throw createError({ statusCode: 502, statusMessage: `Gagal ambil dari API: ${err.message}` });
  }
});

export { refresh_post as default };
//# sourceMappingURL=refresh.post.mjs.map
