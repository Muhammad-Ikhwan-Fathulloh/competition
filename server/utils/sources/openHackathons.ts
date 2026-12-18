// Sumber: Open Hackathons API (komunitas), https://webdevharsha.github.io/open-hackathons-api/data.json
// Skema field mengikuti data asli: { count, hackathons: [{ title, url, organization_name,
// displayed_location, submission_period_dates, prizeText, themes: [{ name }], source, ... }], last_updated }

import type { RawLomba } from "./devpost";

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

interface OpenHackathonData {
  count: number;
  hackathons: OpenHackathon[];
  last_updated: string;
}

const URL_ALL = "https://webdevharsha.github.io/open-hackathons-api/data.json";

export async function fetchOpenHackathons(): Promise<RawLomba[]> {
  const res = await fetch(URL_ALL, {
    headers: { "User-Agent": "competition-app/1.0 (+personal research)", Accept: "application/json" },
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`Open Hackathons HTTP ${res.status}`);

  const data = (await res.json()) as OpenHackathonData;
  const now = new Date().toISOString();

  return (data.hackathons ?? [])
    .filter((h) => h.title && h.url)
    .map((h) => ({
      scope: "internasional" as const,
      sumber: h.source || "Open Hackathons",
      judul: h.title.trim(),
      url: h.url,
      deadline: h.submission_period_dates ?? "",
      hadiah: h.prizeText ?? "",
      lokasi: h.displayed_location ?? "",
      tema: (h.themes ?? []).map((t) => t.name).filter(Boolean).join(", "),
      diambil_pada: now,
    }));
}
