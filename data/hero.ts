/** Contoh area promosi untuk komposisi kartu di Hero, bukan hasil klien. */
export type HeroCase = {
  brand: string;
  category: string;
  metric: string;
  label: string;
  tone: "terracotta" | "leaf" | "indigo" | "maroon";
};

export const heroCases: HeroCase[] = [
  {
    brand: "Identitas brand",
    category: "Kenali kekuatan brand",
    metric: "01",
    label: "Temukan potensi yang membedakan brandmu",
    tone: "terracotta",
  },
  {
    brand: "Konten bermakna",
    category: "Bangun keterlibatan",
    metric: "02",
    label: "Buat brand lebih dekat dengan audiens",
    tone: "leaf",
  },
  {
    brand: "Kampanye terarah",
    category: "Pilih strategi",
    metric: "03",
    label: "Aktifkan strategi sesuai tujuan bisnis",
    tone: "indigo",
  },
];
