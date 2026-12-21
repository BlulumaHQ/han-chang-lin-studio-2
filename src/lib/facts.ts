// Every fact on this site comes from the artist's previous preview site (legacy branch of this repo).
// Titles, years, sizes and availability are his own catalogue; nothing here is invented.

export type Category = "Ocean Depths" | "Emerald Flow" | "Golden Light" | "Crimson Energy" | "Celestial Mist" | "Earth Tones";

export type Work = { id: string; title: string; year: number; size: string; available: boolean; cat: Category; w: number; h: number };

const img = (id: string) => `/images/works/john-han-chang-lin-emit-flow-${id}.webp`;
export const workSrc = (w: Work) => img(w.id);

export const MEDIUM = "Mixed media on canvas";

// w/h = pixel size of the photo, so cards keep the painting's real proportions (no layout shift).
export const WORKS: Work[] = [
  { id: "1301", title: "Emit Flow #1301", year: 2013, size: "18 × 36 in", available: false, cat: "Emerald Flow", w: 1200, h: 728 },
  { id: "1706", title: "Emit Flow #1706", year: 2017, size: "22 × 26 in", available: false, cat: "Ocean Depths", w: 1200, h: 957 },
  { id: "2508", title: "Emit Flow #2508", year: 2025, size: "22 × 26 in", available: true, cat: "Celestial Mist", w: 1200, h: 1019 },
  { id: "1302", title: "Emit Flow #1302", year: 2013, size: "22 × 28 in", available: true, cat: "Crimson Energy", w: 1200, h: 825 },
  { id: "1609", title: "Emit Flow #1609", year: 2016, size: "48 × 72 in", available: true, cat: "Ocean Depths", w: 1200, h: 896 },
  { id: "1806", title: "Emit Flow #1806", year: 2018, size: "32 × 52 in", available: true, cat: "Emerald Flow", w: 760, h: 1200 },
  { id: "2509", title: "Emit Flow #2509", year: 2025, size: "24 × 30 in", available: true, cat: "Celestial Mist", w: 1200, h: 916 },
  { id: "1708", title: "Emit Flow #1708", year: 2017, size: "30 × 40 in", available: true, cat: "Ocean Depths", w: 1200, h: 896 },
  { id: "1208", title: "Emit Flow #1208", year: 2012, size: "30 × 40 in", available: true, cat: "Emerald Flow", w: 1200, h: 879 },
  { id: "1608", title: "Emit Flow #1608", year: 2016, size: "36 × 48 in", available: false, cat: "Celestial Mist", w: 886, h: 1200 },
  { id: "2507", title: "Emit Flow #2507", year: 2025, size: "22 × 26 in", available: true, cat: "Golden Light", w: 1200, h: 900 },
  { id: "1308", title: "Emit Flow #1308", year: 2013, size: "36 × 48 in", available: false, cat: "Golden Light", w: 901, h: 1200 },
  { id: "2014", title: "Emit Flow #2014", year: 2020, size: "24 × 36 in", available: false, cat: "Golden Light", w: 913, h: 1200 },
  { id: "1305", title: "Emit Flow #1305", year: 2013, size: "24 × 36 in", available: false, cat: "Crimson Energy", w: 900, h: 1200 },
  { id: "1501", title: "Emit Flow #1501", year: 2015, size: "28 × 52 in", available: false, cat: "Crimson Energy", w: 1200, h: 900 },
  { id: "2103", title: "Emit Flow #2103", year: 2021, size: "30 × 40 in", available: true, cat: "Earth Tones", w: 925, h: 1200 },
  { id: "2510", title: "Emit Flow #2510", year: 2025, size: "22 × 26 in", available: true, cat: "Earth Tones", w: 1200, h: 981 },
  { id: "2102-1", title: "Emit Flow #2102-1", year: 2021, size: "36 × 48 in", available: false, cat: "Earth Tones", w: 928, h: 1200 },
];
export const byId = (id: string) => WORKS.find((w) => w.id === id)!;

/** Pigment sets for the pour canvas and the colour index. Category names are the artist's own. */
export const PIGMENTS: { cat: Category; zh: string; colors: string[] }[] = [
  { cat: "Ocean Depths", zh: "深海", colors: ["#0E2A5C", "#1F4F94", "#4C8CC9", "#A9CBEA"] },
  { cat: "Emerald Flow", zh: "翡翠", colors: ["#0A3D33", "#17695A", "#3E9C7E", "#B5DCC4"] },
  { cat: "Golden Light", zh: "金光", colors: ["#6E4A12", "#A9792A", "#DDB35A", "#F4E3B5"] },
  { cat: "Crimson Energy", zh: "赤焰", colors: ["#4A0C16", "#8E1F2A", "#C9493B", "#F0AE98"] },
  { cat: "Celestial Mist", zh: "雲霧", colors: ["#2F3B72", "#5E70B0", "#A6B2DE", "#E6E8F4"] },
  { cat: "Earth Tones", zh: "大地", colors: ["#3A2616", "#6E4B2D", "#A87E55", "#DCC7A6"] },
];

export const STEPS = [
  { n: "01", t: "Prepare", zh: "備料", d: "He prepares the canvas surface and mixes each pigment to a precise consistency." },
  { n: "02", t: "Tilt", zh: "傾斜", d: "The canvas is set at different angles, and gravity guides where the colour travels." },
  { n: "03", t: "Wait", zh: "等待", d: "Layers meet over time, leaving texture, depth and translucency like erosion, currents and weather." },
];

export const EXHIBITIONS = [
  { year: "2024", title: "Solo Exhibition, Empty Wall Gallery", place: "Vancouver, BC" },
  { year: "2024", title: "Closing Reception, Pacific Autism Family Network benefit", place: "Vancouver, BC", note: "Artist earnings donated to the Pacific Autism Family Network." },
  { year: "2023", title: "CCAFV Members Exhibition", place: "Vancouver, BC" },
  { year: "2021", title: "Vancouver Chinese Artists Association Exhibition", place: "Vancouver, BC" },
];

export const HSIN_HSIN = { name: "欣欣企業 Hsin Hsin", url: "https://hsinhsin.ca/", founder: "https://hsinhsin.ca/founder" };
