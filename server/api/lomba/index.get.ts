import { loadLomba, type Lomba } from "~/server/utils/lomba";

// GET /api/lomba?scope=nasional|internasional&q=kata&sort=deadline|terbaru
export default defineEventHandler(async (event) => {
  const { scope, q, sort } = getQuery<{ scope?: string; q?: string; sort?: string }>(event);
  let items = await loadLomba();

  if (scope === "nasional" || scope === "internasional") {
    items = items.filter((l) => l.scope === scope);
  }
  if (q) {
    const needle = q.toLowerCase();
    items = items.filter((l) =>
      [l.judul, l.sumber, l.tema, l.lokasi].some((f) => f.toLowerCase().includes(needle)),
    );
  }

  const now = Date.now();
  const byDeadline = (a: Lomba, b: Lomba) => {
    // yang belum lewat dulu (terdekat), yang tidak punya tanggal di belakang
    const ta = a.deadlineAt ? Date.parse(a.deadlineAt) : Infinity;
    const tb = b.deadlineAt ? Date.parse(b.deadlineAt) : Infinity;
    const aPast = ta < now, bPast = tb < now;
    if (aPast !== bPast) return aPast ? 1 : -1;
    return ta - tb;
  };
  items = [...items].sort(sort === "terbaru" ? (a, b) => b.diambil_pada.localeCompare(a.diambil_pada) : byDeadline);

  return { count: items.length, items };
});
