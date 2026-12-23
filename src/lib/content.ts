import { getCollection, type CollectionEntry } from "astro:content";

const isVisible = (entry: { data: { draft?: boolean } }) => import.meta.env.DEV || !entry.data.draft;

/** 발행된 아티클을 최신순으로 반환한다. (개발 서버에서는 draft도 포함) */
export async function getPublishedArticles(): Promise<CollectionEntry<"articles">[]> {
  const articles = await getCollection("articles", isVisible);
  return articles.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** 발행된 프로젝트를 order 순으로 반환한다. */
export async function getPublishedProjects(): Promise<CollectionEntry<"projects">[]> {
  const projects = await getCollection("projects", isVisible);
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** 2026-07-22 형식 */
export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export interface ProjectPeriod {
  /** 정렬용 시작 시점 (YYYY*100 + MM). 월을 모르면 그해 0월로 둔다. */
  sortKey: number;
  startYear: number;
  /** 1~12, 모르면 null */
  startMonth: number | null;
  /** 화면에 보여 줄 기간, 예: "2026.05 – 2026.06" */
  label: string;
}

/**
 * 프로젝트 frontmatter의 period("YYYY.MM ~ YYYY.MM")를 읽는다.
 * 아직 날짜가 없으면(작성 전 양식 그대로면) year만으로 연도에 둔다.
 */
export function parseProjectPeriod(period: string | undefined, year: string): ProjectPeriod {
  const dates = [...(period ?? "").matchAll(/(\d{4})\s*[.\-/]\s*(\d{1,2})/g)].map((match) => ({
    y: Number(match[1]),
    m: Number(match[2]),
  }));
  const fmt = (d: { y: number; m: number }) => `${d.y}.${String(d.m).padStart(2, "0")}`;
  if (dates.length > 0) {
    const [start, end] = dates;
    return {
      sortKey: start.y * 100 + start.m,
      startYear: start.y,
      startMonth: start.m,
      label: end ? `${fmt(start)} – ${fmt(end)}` : fmt(start),
    };
  }
  const y = Number.parseInt(year, 10) || 0;
  return { sortKey: y * 100, startYear: y, startMonth: null, label: year };
}
