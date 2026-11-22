---
type: Project Structure
title: Project Structure
description: DevArchive 저장소의 주요 디렉터리와 Astro 소스 구조.
tags: ["structure", "astro", "docs"]
timestamp: "2026-11-12T00:00:00+09:00"
---

# Project Structure

## Root

- `README.md`: 프로젝트 문서 인덱스
- `AGENTS.md`: AI 에이전트 작업 규칙
- `docs/`: 상세 문서
- `docs/decisions/`: 중요한 설계 결정 기록
- `docs/reviews/`: 문서, 디자인, 품질 검토 기록
- `scripts/`: 로컬 검증과 유지관리 스크립트
- `astro.config.mjs`: Astro 설정
- `package.json`: 스크립트와 의존성
- `public/`: 정적 파일, favicon, 영상, 클라이언트 스크립트
- `src/`: 페이지, 레이아웃, 컴포넌트, 스타일, 콘텐츠
- `dist/`: 빌드 결과물

`node_modules/`, `dist/`, `.astro/`, `.dump/`는 문서 하네스와 커밋 대상에서 제외한다.

## Source Tree

- `src/pages/`: 라우트 단위 Astro 페이지
- `src/pages/articles/`: 아티클 목록과 상세 라우트
- `src/pages/project/`: 프로젝트 상세 라우트
- `src/components/`: 내비게이션, 푸터, 카드, 토픽 사이드바 등 재사용 컴포넌트
- `src/components/react-bits/`: About에서만 선택적으로 hydration하는 React interaction island
- `src/layouts/`: 공통 HTML 구조와 전역 스타일 로딩
- `src/styles/global.css`: Tailwind 설정, 디자인 토큰, 공통 컴포넌트 스타일
- `src/content/articles/`: Markdown 아티클 콘텐츠
- `src/content/projects/`: Markdown 프로젝트 콘텐츠
- `src/lib/content.ts`: 발행 콘텐츠 조회(`draft` 제외, 정렬)와 날짜 포맷 헬퍼
- `src/assets/`: 로고와 이미지 자산

## Layouts

`src/layouts/BaseLayout.astro`가 현재 사이트의 기본 레이아웃이다. Google Fonts(Newsreader, Noto Serif KR, IBM Plex Mono), Pretendard 동적 서브셋, 전역 CSS, 테마 적용 스크립트, `Navbar`, 화면 폭 전체의 `Footer`를 포함한다.

새 페이지는 `BaseLayout.astro`를 사용한다. 아이콘은 아이콘 폰트 대신 `src/components/Icon.astro`의 인라인 SVG를 사용한다.

## Pages

- `/`: 아티클 피드/그리드 목록, 카테고리 필터, 토픽 사이드바 (`/articles`는 `/`로 리다이렉트)
- `/articles/[slug]`: 아티클 상세, 본문 카드, 좌측 토픽, 우측 목차
- `/project`: 프로젝트 카드 목록
- `/project/[slug]`: 프로젝트 상세 기록 (`src/content/projects/*.md`에서 생성)
- `/about`: 소개, 이력, 기술 스택, 자격 정보를 에디토리얼 글래스 register로 구성한 기준 페이지

## Content

아티클은 `src/content/articles/` 아래 Markdown 파일로 관리한다. 이미지는 아티클 하위 `images/` 폴더에 둔다. 프로젝트에서 파생된 기술 글은 아티클 frontmatter의 `projects` 배열에 프로젝트 slug를 기록해 양쪽 상세 화면에서 관계를 표시한다.

프로젝트는 `src/content/projects/` 아래 Markdown 파일 하나가 상세 페이지 하나가 된다. frontmatter에는 목록 카드 이미지(`cover`), 상세 상단 이미지(`heroImage`), 태그, 기간·팀·역할·링크, 화면 갤러리(`screenshots`)를 두고 본문에는 서술을 쓴다. 파일명이 slug다.

아티클과 프로젝트 Markdown도 OKF `type` frontmatter를 갖지만, 렌더링에 필요한 필드는 `src/content.config.ts`의 Astro content collection 스키마를 따른다.

## Scripts

- `scripts/validate-docs.mjs`: Git이 추적하는 Markdown의 OKF frontmatter와 로컬 링크를 검증한다.
- `npm run docs:validate`: 문서 검증만 실행한다.
- `npm run verify`: 문서 검증, Astro 검사, 정적 빌드를 순서대로 실행한다.
