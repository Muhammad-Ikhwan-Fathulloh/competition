import { d as defineEventHandler, g as getRouterParam, c as createError } from '../../../nitro/nitro.mjs';
import { l as loadLomba } from '../../../_/lomba.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:fs/promises';

const _id__get = defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const item = (await loadLomba()).find((l) => l.id === id);
  if (!item) throw createError({ statusCode: 404, statusMessage: "Lomba tidak ditemukan" });
  return item;
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
