import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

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

// Bulan Indonesia & Inggris yang sering muncul di output scraper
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

/** Ambil tanggal pertama dari string deadline. Format yang dikenali: "12 Jan 2027", "Jan 12, 2027". */
export function parseDeadline(raw: string): string | null {
  if (!raw) return null;
  const dayFirst = raw.match(/(\d{1,2})\s+([A-Za-z]+)\.?\s+(\d{4})/);
  const monthFirst = raw.match(/([A-Za-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})/);
  let y: number, m: number | undefined, d: number;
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

let cache: Lomba[] | null = null;

/**
 * Baca hasil scraper (data/lomba.json). Kalau belum ada, pakai data contoh.
 * Output scraper Python memakai field: scope, sumber, judul, url, deadline, hadiah, lokasi, tema, diambil_pada.
 */
export async function loadLomba(): Promise<Lomba[]> {
  if (cache) return cache;
  const dir = join(process.cwd(), "data");
  let raw: any[];
  try {
    raw = JSON.parse(await readFile(join(dir, "lomba.json"), "utf-8"));
  } catch {
    raw = JSON.parse(await readFile(join(dir, "lomba.sample.json"), "utf-8"));
  }
  cache = raw.map((r) => {
    const deadline = r.deadline ?? "";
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
    } satisfies Lomba;
  });
  return cache;
}
