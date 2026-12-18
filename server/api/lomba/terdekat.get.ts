import { loadLomba } from "~/server/utils/lomba";

// GET /api/lomba/terdekat?limit=5 : lomba yang deadline-nya paling dekat dan belum lewat
export default defineEventHandler(async (event) => {
  const limit = Math.min(Number(getQuery(event).limit) || 5, 50);
  const now = Date.now();
  const items = (await loadLomba())
    .filter((l) => l.deadlineAt && Date.parse(l.deadlineAt) >= now)
    .sort((a, b) => Date.parse(a.deadlineAt!) - Date.parse(b.deadlineAt!))
    .slice(0, limit);
  return { count: items.length, items };
});
