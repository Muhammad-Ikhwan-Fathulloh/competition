// Sumber: Open Hackathons API, repo https://github.com/WebDevHarsha/open-hackathons-api
// data.json di repo itu dibuat otomatis tiap hari (GitHub Actions) dari database mereka,
// dan dilayani lewat GitHub Pages di URL di bawah.
// Skema: { count, hackathons: [{ title, url, organization_name, displayed_location,
//          submission_period_dates, prizeText, themes: [{ name }], source, ... }], last_updated }

import type { RawLomba } from "./types";

interface OpenTheme { id: number; name: string }

interface OpenHackathon {
  _id: string;
  id: number;
  title: string;
  url: string;
  thumbnail_url: string;
  organization_name: string;
  displayed_location: string;
  submission_period_dates: string;
  isOpen: string;
  prizeText?: string;
  registrations_count?: number;
  time_left_to_submission?: string;
  themes?: OpenTheme[];
  featured: boolean;
  source: string;
}

export interface OpenHackathonData {
  count: number;
  hackathons: OpenHackathon[];
  last_updated: string;
}

const URL_ALL = "https://webdevharsha.github.io/open-hackathons-api/data.json";

/** Hapus tag HTML dan rapikan spasi, mis. "$<span data-currency-value>500</span>" -> "$500". */
export function stripHtml(s: string | undefined | null): string {
  return (s ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

/** Ubah data mentah Open Hackathons menjadi format lomba yang dipakai aplikasi. */
export function mapOpenHackathons(data: OpenHackathonData, now = new Date().toISOString()): RawLomba[] {
  return (data.hackathons ?? [])
    .filter((h) => h.title && h.url)
    .map((h) => ({
      scope: "internasional" as const,
      sumber: h.source ? `${h.source} (Open Hackathons)` : "Open Hackathons",
      judul: h.title.trim(),
      url: h.url,
      deadline: stripHtml(h.submission_period_dates),
      hadiah: stripHtml(h.prizeText),
      lokasi: stripHtml(h.displayed_location),
      tema: (h.themes ?? []).map((t) => t.name).filter(Boolean).join(", "),
      diambil_pada: now,
    }));
}

export async function fetchOpenHackathons(): Promise<RawLomba[]> {
  const res = await fetch(URL_ALL, {
    headers: { "User-Agent": "competition-app/1.0 (+personal research)", Accept: "application/json" },
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`Open Hackathons HTTP ${res.status}`);
  return mapOpenHackathons((await res.json()) as OpenHackathonData);
}
