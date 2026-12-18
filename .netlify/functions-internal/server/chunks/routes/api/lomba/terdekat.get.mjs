import { d as defineEventHandler, a as getQuery } from '../../../nitro/nitro.mjs';
import { l as loadLomba } from '../../../_/lomba.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:fs/promises';

const terdekat_get = defineEventHandler(async (event) => {
  const limit = Math.min(Number(getQuery(event).limit) || 5, 50);
  const now = Date.now();
  const items = (await loadLomba()).filter((l) => l.deadlineAt && Date.parse(l.deadlineAt) >= now).sort((a, b) => Date.parse(a.deadlineAt) - Date.parse(b.deadlineAt)).slice(0, limit);
  return { count: items.length, items };
});

export { terdekat_get as default };
//# sourceMappingURL=terdekat.get.mjs.map
