import { d as defineEventHandler, a as getQuery } from '../../nitro/nitro.mjs';
import { l as loadLomba } from '../../_/lomba.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:fs/promises';

const index_get = defineEventHandler(async (event) => {
  const { scope, q, sort } = getQuery(event);
  let items = await loadLomba();
  if (scope === "nasional" || scope === "internasional") {
    items = items.filter((l) => l.scope === scope);
  }
  if (q) {
    const needle = q.toLowerCase();
    items = items.filter(
      (l) => [l.judul, l.sumber, l.tema, l.lokasi].some((f) => f.toLowerCase().includes(needle))
    );
  }
  const now = Date.now();
  const byDeadline = (a, b) => {
    const ta = a.deadlineAt ? Date.parse(a.deadlineAt) : Infinity;
    const tb = b.deadlineAt ? Date.parse(b.deadlineAt) : Infinity;
    const aPast = ta < now, bPast = tb < now;
    if (aPast !== bPast) return aPast ? 1 : -1;
    return ta - tb;
  };
  items = [...items].sort(sort === "terbaru" ? (a, b) => b.diambil_pada.localeCompare(a.diambil_pada) : byDeadline);
  return { count: items.length, items };
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
