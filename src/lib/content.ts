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
