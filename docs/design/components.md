---
type: Component Reference
title: Components
description: DevArchive 공통 컴포넌트와 재사용 가능한 CSS 패턴 기준.
tags: ["design", "components", "css"]
timestamp: "2026-12-23T19:30:00+09:00"
---

# Components

## Navbar

`src/components/Navbar.astro` — 리디자인에서 그대로 유지한 부분이다.

- 화면 위 고정, 반투명 배경과 blur
- 로고 DEVARCHIVE는 Newsreader 세리프
- 메뉴: Home / Articles / Projects / About. Home은 홈에서만, 나머지는 경로가 그 주소로 시작할 때 active
- sliding highlight(`custom-glass-highlight`)로 현재 메뉴를 표시
- 모바일에서는 메뉴 버튼과 드롭다운(`mobile-nav-panel`)

## Page Hero

`src/components/PageHero.astro` — Articles, Projects 머리. About은 사진·연락처가 함께 있는 자체 머리(`.about-hero`)를 쓴다.

- props: `label`(제목 위 작은 라벨), `title`, 선택 `lede`(제목 아래 한두 문장 소개)
- 작은 주황 라벨 + 큰 제목(`.page-hero-title`) + 주황 점 + 소개
- 페이지의 유일한 `h1`

## Toc

`src/components/Toc.astro` — 글 상세와 프로젝트 상세의 목차.

- `variant="aside"`: 넓은 화면 오른쪽 sticky 목차, 지금 읽는 제목에 주황 2px 선
- `variant="inline"`: 좁은 화면에서 본문 위에 접는 `details`
- 클릭하면 내비게이션 높이만큼 띄워서 부드럽게 이동

## GithubActivity

`src/components/GithubActivity.astro` — 홈 "기록"의 GitHub 잔디.

- 방문자 브라우저가 `github-contributions-api.jogruber.de`에서 직접 불러온다.
- 잔디 칸 색은 주황 단계(30·55·80·100%), 빈 날은 본문색 7%. 넓은 화면에서는 53주를 본문 폭에 꽉 채우고, 좁은 화면에서는 가로로 스크롤하며 최근 쪽부터 보인다.
- 불러오기 전에는 회색 칸이 은은하게 깜빡이고, 실패하면 "GitHub에서 보기" 링크만 남긴다.

## Footer

`src/components/Footer.astro` — 옅은 선 위 한 줄: 왼쪽 저작권, 오른쪽 Email과 "맨 위로". 메뉴와 GitHub·Instagram은 위 내비게이션에만 둔다.

## Icon

`src/components/Icon.astro` — Lucide 기반 인라인 SVG. `name`으로 고르고 `class`의 글자 크기로 크기를 정한다. 상태에 따라 바뀌는 아이콘은 두 개를 모두 그리고 `hidden`으로 전환한다.

## Editorial CSS Patterns

`src/styles/global.css`의 "Editorial" 블록:

- `.ed-wrap`, `.ed-page`, `.ed-section`: 폭과 세로 리듬
- `.ed-hero`: 홈 맨 위 이미지
- `.ed-kicker`, `.ed-meta`: 라벨과 보조 정보
- `.ed-section-head`: 섹션 제목 + 오른쪽 링크
- `.ed-index` / `.ed-index-row`: 글 목록 — 날짜(`.ed-index-date`) | 제목·설명 | 분류 배지(`.ed-index-cat`) (홈, Articles, 프로젝트 상세의 관련 글)
- `.ed-spread` (+ `--flip`): 이미지·글 펼침면 (지금은 페이지에서 쓰지 않는다)
- `.ed-projects`: Projects 탭 최신순 카드 격자 (`.ed-project-card`, `-img`, `-meta`, `-new`, `-title`, `-desc`, `-tags`)
- `.about-timeline`: About 이력 (`.about-group`, `.about-row`, `.about-date`, `.about-dot`, `.about-item`). 세로선은 그룹 안 항목에만
- `.ed-tabs` / `.ed-tab`: 글자 탭, 현재 탭에 주황 밑줄
- `.ed-text-link`: 밑줄 텍스트 링크

"Detail pages" 블록: `.ed-back`, `.ed-detail-title`, `.ed-read-layout`, `.ed-facts`, `.ed-prose`, `.ed-pager`, `.ed-toc`.

## Legacy

- `glass-panel`, `glass-pill`은 얇은 선만 있는 평평한 면으로 바뀌었다. 새 화면에는 쓰지 않는다.
- `pagination-button`은 Articles 페이지 나눔에 그대로 쓴다.
