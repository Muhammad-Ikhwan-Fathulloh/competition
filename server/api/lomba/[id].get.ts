import { loadLomba } from "~/server/utils/lomba";

// GET /api/lomba/:id
export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const item = (await loadLomba()).find((l) => l.id === id);
  if (!item) throw createError({ statusCode: 404, statusMessage: "Lomba tidak ditemukan" });
  return item;
});
