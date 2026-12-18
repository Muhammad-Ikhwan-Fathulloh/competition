// Sumber: API JSON publik Devpost (https://devpost.com/api/hackathons).
// Halaman diambil berurutan sampai habis, berdasarkan meta.total_count dan meta.per_page.

export interface RawLomba {
  scope: "nasional" | "internasional";
  sumber: string;
  judul: string;
  url: string;
  deadline: string;
  hadiah: string;
  lokasi: string;
  tema: string;
  diambil_pada: string;
}

const API = "https://devpost.com/api/hackathons";
const DELAY_MS = Number(process.env.DEVPOST_DELAY_MS ?? 500); // jeda antar request, sopan ke server
const MAX_PAGES = Number(process.env.DEVPOST_MAX_PAGES ?? 0); // 0 = tanpa batas

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function fetchDevpost(): Promise<RawLomba[]> {
  const out: RawLomba[] = [];
  const now = new Date().toISOString();
  let page = 0;

  while (true) {
    page++;
    if (MAX_PAGES && page > MAX_PAGES) break;

    const url = new URL(API);
    url.searchParams.set("page", String(page));
    for (const s of ["open", "upcoming", "ended"]) url.searchParams.append("status[]", s);

    const res = await fetch(url, {
      headers: {
        "User-Agent": "competition-app/1.0 (+personal research)",
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) throw new Error(`Devpost HTTP ${res.status} di halaman ${page}`);

    const data: any = await res.json();
    const items: any[] = data.hackathons ?? [];
    if (items.length === 0) break;

    for (const h of items) {
      out.push({
        scope: "internasional",
        sumber: "Devpost",
        judul: String(h.title ?? "").trim(),
        url: h.url ?? "",
        deadline: String(h.submission_period_dates ?? "").trim(),
        hadiah: h.prize_amount != null ? String(h.prize_amount) : "",
        lokasi: h.displayed_location?.location ?? "",
        tema: (h.themes ?? []).map((t: any) => t?.name).filter(Boolean).join(", "),
        diambil_pada: now,
      });
    }

    const total = data.meta?.total_count as number | undefined;
    if (total && out.length >= total) break;
    await sleep(DELAY_MS);
  }

  return out;
}
