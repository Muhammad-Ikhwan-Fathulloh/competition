import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { fetchDevpost, type RawLomba } from "./sources/devpost";
import { fetchOpenHackathons } from "./sources/openHackathons";

export interface Lomba {
  id: string;
  scope: "nasional" | "internasional";
  sumber: string;
  judul: string;
  url: string;
  deadline: string;
  deadlineAt: string | null; // ISO date, dipakai untuk urutan & filter "terdekat"
  hadiah: string;
  lokasi: string;
  tema: string;
  diambil_pada: string;
}

// Bulan Indonesia & Inggris yang sering muncul di deadline
const MONTHS: Record<string, number> = {
  jan: 0, january: 0, januari: 0,
  feb: 1, february: 1, februari: 1,
  mar: 2, march: 2, maret: 2,
  apr: 3, april: 3,
  mei: 4, may: 4,
  jun: 5, june: 5, juni: 5,
  jul: 6, july: 6, juli: 6,
  agu: 7, agt: 7, aug: 7, august: 7, agustus: 7,
  sep: 8, sept: 8, september: 8,
  okt: 9, oct: 9, october: 9, oktober: 9,
  nov: 10, november: 10,
  des: 11, dec: 11, december: 11, desember: 11,
};

/** Ambil tanggal pertama dari string deadline. Format: "12 Jan 2027", "Jan 12, 2027", "Dec 01, 2026 - Jan 25, 2027". */
export function parseDeadline(raw: string): string | null {
  if (!raw) return null;
  const dayFirst = raw.match(/(\d{1,2})\s+([A-Za-z]+)\.?\s+(\d{4})/);
  const monthFirst = raw.match(/([A-Za-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})/);
  let y: number, m: number, d: number;
  if (dayFirst && MONTHS[dayFirst[2].toLowerCase()] !== undefined) {
    d = +dayFirst[1];
    m = MONTHS[dayFirst[2].toLowerCase()];
    y = +dayFirst[3];
  } else if (monthFirst && MONTHS[monthFirst[1].toLowerCase()] !== undefined) {
    m = MONTHS[monthFirst[1].toLowerCase()];
    d = +monthFirst[2];
    y = +monthFirst[3];
  } else {
    return null;
  }
  const date = new Date(Date.UTC(y, m, d, 23, 59, 59));
  return isNaN(date.getTime()) ? null : date.toISOString();
}

function makeId(url: string, judul: string): string {
  return createHash("sha1").update((url || judul).toLowerCase()).digest("hex").slice(0, 12);
}

function normalize(r: any): Lomba {
  const deadline: string = r.deadline ?? "";
  return {
    id: makeId(r.url ?? "", r.judul ?? ""),
    scope: r.scope === "nasional" ? "nasional" : "internasional",
    sumber: r.sumber ?? "",
    judul: r.judul ?? "",
    url: r.url ?? "",
    deadline,
    deadlineAt: parseDeadline(deadline),
    hadiah: r.hadiah ?? "",
    lokasi: r.lokasi ?? "",
    tema: r.tema ?? "",
    diambil_pada: r.diambil_pada ?? "",
  };
}

const DATA_DIR = join(process.cwd(), "data");
const DATA_FILE = join(DATA_DIR, "lomba.json");
const TTL_MS = Number(process.env.LOMBA_TTL_MS ?? 6 * 60 * 60 * 1000); // 6 jam

let cache: { at: number; items: Lomba[] } | null = null;

async function readFileList(name: string): Promise<any[]> {
  return JSON.parse(await readFile(join(DATA_DIR, name), "utf-8"));
}

/**
 * Ambil dari semua API sumber, gabungkan, buang duplikat (berdasarkan URL), lalu simpan ke data/lomba.json.
 * Kalau satu sumber gagal, sumber lain tetap dipakai. Kalau semuanya gagal, lempar error.
 */
export async function refreshLomba(): Promise<Lomba[]> {
  const results = await Promise.allSettled([fetchDevpost(), fetchOpenHackathons()]);
  const raw: RawLomba[] = [];
  const errors: string[] = [];
  for (const r of results) {
    if (r.status === "fulfilled") raw.push(...r.value);
    else errors.push((r.reason as Error).message);
  }
  if (raw.length === 0) throw new Error(errors.join("; ") || "tidak ada data dari sumber");
  if (errors.length) console.warn("[lomba] sebagian sumber gagal:", errors.join("; "));

  const seen = new Set<string>();
  const unique = raw.filter((r) => {
    const key = (r.url || r.judul).toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(unique, null, 2), "utf-8");
  const items = unique.map(normalize);
  cache = { at: Date.now(), items };
  return items;
}

/**
 * Data lomba untuk halaman & API. TIDAK memanggil API sumber di sini,
 * supaya request halaman cepat dan tidak timeout (terutama di Netlify).
 * Urutan: cache memori -> data/lomba.json (hasil refresh, di-commit) -> data/lomba.sample.json.
 * Untuk memperbarui data, jalankan refresh di luar request halaman (lihat README).
 */
export async function loadLomba(): Promise<Lomba[]> {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.items;

  let raw: any[];
  try {
    raw = await readFileList("lomba.json");
  } catch {
    raw = await readFileList("lomba.sample.json");
  }
  const items = raw.map(normalize);
  cache = { at: Date.now(), items };
  return items;
}
