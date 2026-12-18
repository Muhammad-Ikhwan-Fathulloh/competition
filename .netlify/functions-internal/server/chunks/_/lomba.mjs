import { createHash } from 'node:crypto';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';

var _a$1, _b;
const API = "https://devpost.com/api/hackathons";
const DELAY_MS = Number((_a$1 = process.env.DEVPOST_DELAY_MS) != null ? _a$1 : 500);
const MAX_PAGES = Number((_b = process.env.DEVPOST_MAX_PAGES) != null ? _b : 0);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function fetchDevpost() {
  var _a2, _b2, _c, _d, _e, _f, _g, _h;
  const out = [];
  const now = (/* @__PURE__ */ new Date()).toISOString();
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
        Accept: "application/json"
      },
      signal: AbortSignal.timeout(2e4)
    });
    if (!res.ok) throw new Error(`Devpost HTTP ${res.status} di halaman ${page}`);
    const data = await res.json();
    const items = (_a2 = data.hackathons) != null ? _a2 : [];
    if (items.length === 0) break;
    for (const h of items) {
      out.push({
        scope: "internasional",
        sumber: "Devpost",
        judul: String((_b2 = h.title) != null ? _b2 : "").trim(),
        url: (_c = h.url) != null ? _c : "",
        deadline: String((_d = h.submission_period_dates) != null ? _d : "").trim(),
        hadiah: h.prize_amount != null ? String(h.prize_amount) : "",
        lokasi: (_f = (_e = h.displayed_location) == null ? void 0 : _e.location) != null ? _f : "",
        tema: ((_g = h.themes) != null ? _g : []).map((t) => t == null ? void 0 : t.name).filter(Boolean).join(", "),
        diambil_pada: now
      });
    }
    const total = (_h = data.meta) == null ? void 0 : _h.total_count;
    if (total && out.length >= total) break;
    await sleep(DELAY_MS);
  }
  return out;
}

var _a;
const MONTHS = {
  jan: 0,
  january: 0,
  januari: 0,
  feb: 1,
  february: 1,
  februari: 1,
  mar: 2,
  march: 2,
  maret: 2,
  apr: 3,
  april: 3,
  mei: 4,
  may: 4,
  jun: 5,
  june: 5,
  juni: 5,
  jul: 6,
  july: 6,
  juli: 6,
  agu: 7,
  agt: 7,
  aug: 7,
  august: 7,
  agustus: 7,
  sep: 8,
  sept: 8,
  september: 8,
  okt: 9,
  oct: 9,
  october: 9,
  oktober: 9,
  nov: 10,
  november: 10,
  des: 11,
  dec: 11,
  december: 11,
  desember: 11
};
function parseDeadline(raw) {
  if (!raw) return null;
  const dayFirst = raw.match(/(\d{1,2})\s+([A-Za-z]+)\.?\s+(\d{4})/);
  const monthFirst = raw.match(/([A-Za-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})/);
  let y, m, d;
  if (dayFirst && MONTHS[dayFirst[2].toLowerCase()] !== void 0) {
    d = +dayFirst[1];
    m = MONTHS[dayFirst[2].toLowerCase()];
    y = +dayFirst[3];
  } else if (monthFirst && MONTHS[monthFirst[1].toLowerCase()] !== void 0) {
    m = MONTHS[monthFirst[1].toLowerCase()];
    d = +monthFirst[2];
    y = +monthFirst[3];
  } else {
    return null;
  }
  const date = new Date(Date.UTC(y, m, d, 23, 59, 59));
  return isNaN(date.getTime()) ? null : date.toISOString();
}
function makeId(url, judul) {
  return createHash("sha1").update((url || judul).toLowerCase()).digest("hex").slice(0, 12);
}
function normalize(r) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const deadline = (_a2 = r.deadline) != null ? _a2 : "";
  return {
    id: makeId((_b = r.url) != null ? _b : "", (_c = r.judul) != null ? _c : ""),
    scope: r.scope === "nasional" ? "nasional" : "internasional",
    sumber: (_d = r.sumber) != null ? _d : "",
    judul: (_e = r.judul) != null ? _e : "",
    url: (_f = r.url) != null ? _f : "",
    deadline,
    deadlineAt: parseDeadline(deadline),
    hadiah: (_g = r.hadiah) != null ? _g : "",
    lokasi: (_h = r.lokasi) != null ? _h : "",
    tema: (_i = r.tema) != null ? _i : "",
    diambil_pada: (_j = r.diambil_pada) != null ? _j : ""
  };
}
const DATA_DIR = join(process.cwd(), "data");
const DATA_FILE = join(DATA_DIR, "lomba.json");
const TTL_MS = Number((_a = process.env.LOMBA_TTL_MS) != null ? _a : 6 * 60 * 60 * 1e3);
let cache = null;
async function readFileList(name) {
  return JSON.parse(await readFile(join(DATA_DIR, name), "utf-8"));
}
async function refreshLomba() {
  const raw = await fetchDevpost();
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(raw, null, 2), "utf-8");
  const items = raw.map(normalize);
  cache = { at: Date.now(), items };
  return items;
}
async function loadLomba() {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.items;
  let raw;
  try {
    raw = await readFileList("lomba.json");
  } catch {
    raw = await readFileList("lomba.sample.json");
  }
  const items = raw.map(normalize);
  cache = { at: Date.now(), items };
  return items;
}

export { loadLomba as l, refreshLomba as r };
//# sourceMappingURL=lomba.mjs.map
