export const PALETTE_STORAGE_KEY = "palette"

export const paletteIds = [
  "default",
  "next-pass",
  "korea-outdoor",
  "askey",
  "brewmont",
  "videonex",
] as const

export type PaletteId = (typeof paletteIds)[number]

export type PaletteOption = {
  id: PaletteId
  nameJa: string
  nameEn: string
  swatches: [string, string, string]
}

export const palettes: PaletteOption[] = [
  {
    id: "default",
    nameJa: "標準",
    nameEn: "Standard",
    swatches: ["#f7f6f1", "#1a1a2e", "#3d6b78"],
  },
  {
    id: "next-pass",
    nameJa: "グレージュブルー",
    nameEn: "Greige Blue",
    swatches: ["#E2DCD3", "#0033D0", "#FE9200"],
  },
  {
    id: "korea-outdoor",
    nameJa: "チャコールオレンジ",
    nameEn: "Charcoal Orange",
    swatches: ["#20282B", "#F5F5F5", "#EA641C"],
  },
  {
    id: "askey",
    nameJa: "ライムオレンジ",
    nameEn: "Lime Orange",
    swatches: ["#222222", "#B6D400", "#FE4000"],
  },
  {
    id: "brewmont",
    nameJa: "フォレストブラウン",
    nameEn: "Forest Brown",
    swatches: ["#A2582A", "#1C4E29", "#F8E112"],
  },
  {
    id: "videonex",
    nameJa: "オーシャンライム",
    nameEn: "Ocean Lime",
    swatches: ["#076BA8", "#FFFFFF", "#DFFF32"],
  },
]

export function isPaletteId(value: string | null): value is PaletteId {
  return paletteIds.includes(value as PaletteId)
}
