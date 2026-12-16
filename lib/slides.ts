export type SlideItem = {
  title: string
  event: string
  /** Event / display date (YYYY-MM-DD). Upcoming until this day; Past afterward. */
  date: string
  location?: string
  url?: string
}

export const slidesJa: SlideItem[] = [
  {
    title: "高麗大学 招待講演",
    event: "高麗大学 招待講演",
    date: "2026-10-28",
    location: "高麗大学",
    url: "/slides/2026.10.28_korea_uni_invited_talk/index.html",
  },
  {
    title: "ヨーロッパで活躍する日本人博士によるキャリアトーク",
    event: "筑波大学主催 Career Talks by Japanese Ph.D. Professionals Working in Europe",
    date: "2026-11-26",
    location: "ルール大学ボーフム（ドイツ）",
    url: "/slides/2026.11.26_career_talk_tsukuba/index.html",
  },
  {
    title: "AIで人を理解する、研究で世界を広げる",
    event: "公立はこだて未来大学 招待講義",
    date: "2026-12-04",
    location: "公立はこだて未来大学",
    url: "/slides/2026.12.04_future_hakodate_university_invited_lecture/index.html",
  },
  {
    title: "WIFS 2026",
    event: "IEEE International Workshop on Information Forensics and Security（Thursday Morning）",
    date: "2026-12-10",
    location: "東北大学片平キャンパス さくらホール（仙台）",
    url: "/slides/2026.12.10_wifs_2026/index.html",
  },
  {
    title: "Pupil-Based Comfort Prediction Across Human-Human and Human-Robot Interaction: Data Fusion, Transfer, and Feature Dependence",
    event: "ABC 2027（第9回 Activity and Behavior Computing 国際会議）",
    date: "2027-01-19",
    location: "シドニー、オーストラリア（ハイブリッド）",
  },
]

export const slidesEn: SlideItem[] = [
  {
    title: "Korea University Invited Lecture",
    event: "Korea University Invited Lecture",
    date: "2026-10-28",
    location: "Online",
    url: "/slides/2026.10.28_korea_uni_invited_talk/index.html",
  },
  {
    title: "Career Talks by Japanese Ph.D. Professionals Working in Europe",
    event: "Hosted by the University of Tsukuba",
    date: "2026-11-26",
    location: "Ruhr University Bochum, Germany",
    url: "/slides/2026.11.26_career_talk_tsukuba/index.html",
  },
  {
    title: "Future University Hakodate Invited Lecture",
    event: "Future University Hakodate Invited Lecture",
    date: "2026-12-04",
    location: "Future University Hakodate, Hokkaido, Japan",
    url: "/slides/2026.12.04_future_hakodate_university_invited_lecture/index.html",
  },
  {
    title: "WIFS 2026",
    event: "IEEE International Workshop on Information Forensics and Security (Thursday Morning)",
    date: "2026-12-10",
    location: "Sakura Hall, Katahira Campus, Tohoku University, Sendai, Japan",
    url: "/slides/2026.12.10_wifs_2026/index.html",
  },
  {
    title: "Pupil-Based Comfort Prediction Across Human-Human and Human-Robot Interaction: Data Fusion, Transfer, and Feature Dependence",
    event: "ABC 2027 (9th International Conference on Activity and Behavior Computing)",
    date: "2027-01-19",
    location: "Sydney, Australia (Hybrid)",
  },
]

function parseIsoDate(iso: string): Date | null {
  const [year, month, day] = iso.split("-").map(Number)
  if (!year || !month || !day) return null
  return new Date(year, month - 1, day)
}

function startOfLocalDay(now: Date): Date {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

/** Event date is before today (local calendar). */
export function isSlidePast(slide: SlideItem, now: Date = new Date()): boolean {
  const eventDate = parseIsoDate(slide.date)
  if (!eventDate) return false
  return eventDate < startOfLocalDay(now)
}

/**
 * Splits all slides into upcoming (today or later) and past.
 * Upcoming: nearest date first. Past: most recent first.
 */
export function partitionSlides(
  slides: SlideItem[],
  now: Date = new Date(),
): { upcoming: SlideItem[]; past: SlideItem[] } {
  const upcoming = slides
    .filter((slide) => !isSlidePast(slide, now))
    .sort((a, b) => a.date.localeCompare(b.date))
  const past = slides
    .filter((slide) => isSlidePast(slide, now))
    .sort((a, b) => b.date.localeCompare(a.date))
  return { upcoming, past }
}
