// Bentuk data mentah dari sumber, sebelum dinormalisasi di server/utils/lomba.ts.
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
