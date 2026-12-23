import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/** 아티클 카테고리. 새 카테고리는 여기에 먼저 추가한다. */
export const ARTICLE_CATEGORIES = ['AI', 'Backend', 'Network', 'Infra', 'Retrospect'] as const;

const articlesCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: ({ image }) => z.object({
    type: z.string().optional().default("Article"),
    title: z.string(),
    description: z.string(),
    category: z.enum(ARTICLE_CATEGORIES),
    subcategory: z.string().optional(),
    tags: z.array(z.string()).optional().default([]),
    /** 처음 발행한 날짜 */
    pubDate: z.coerce.date(),
    /** 내용을 크게 고친 날짜. 없으면 pubDate만 표시한다. */
    updatedDate: z.coerce.date().optional(),
    /** true면 개발 서버에서만 보이고 배포 빌드에서는 빠진다. */
    draft: z.boolean().optional().default(false),
    imageUrl: z.union([image(), z.string()]).optional(),
    /** 연결할 프로젝트 slug (src/content/projects 파일명) */
    projects: z.array(z.string()).optional().default([]),
  })
});

const screenshotSchema = z.object({
  src: z.string(),
  title: z.string(),
  description: z.string(),
  alt: z.string(),
  width: z.number(),
  height: z.number(),
});

const projectsCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    type: z.string().optional().default("Project"),
    title: z.string(),
    description: z.string(),
    year: z.coerce.string(),
    /** 목록 정렬 순서 (작을수록 위) */
    order: z.number().default(99),
    /** 프로젝트 목록 카드 이미지 */
    cover: z.string(),
    /** 상세 페이지 상단 이미지. 없으면 cover를 쓴다. */
    heroImage: z.string().optional(),
    tags: z.array(z.string()).default([]),
    /** 목록 카드에만 보여줄 태그. 없으면 tags 앞 8개를 쓴다. */
    cardTags: z.array(z.string()).optional(),
    /** 기간, 팀 구성, 맡은 역할, 링크 (상세 상단 요약에 표시) */
    period: z.string().optional(),
    team: z.string().optional(),
    role: z.string().optional(),
    links: z.array(z.object({ label: z.string(), href: z.url() })).optional().default([]),
    archivalNote: z.string().optional(),
    screenshots: z.array(screenshotSchema).optional().default([]),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = {
  'articles': articlesCollection,
  'projects': projectsCollection,
};
