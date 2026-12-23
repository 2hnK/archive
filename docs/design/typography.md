---
type: Design Reference
title: Typography
description: DevArchive의 폰트 패밀리, 제목, 본문, 메타 라벨, 코드 타이포그래피 기준.
tags: ["design", "typography", "tokens"]
timestamp: "2026-12-23T19:30:00+09:00"
---

# Typography

## Font Families

- Sans (제목·본문·UI): `"Pretendard Variable", "Pretendard", … sans-serif` — jsDelivr의 동적 서브셋으로 불러온다.
- Serif (로고만): `"Newsreader"` 700 — 내비게이션과 푸터의 DEVARCHIVE.
- 명조 (홈의 시만): `"Noto Serif KR"` 500 — 홈 사진 위 시 두 줄. `index.astro`가 Google Fonts `text=`로 시에 쓰인 글자만 받아온다. 다른 곳에는 쓰지 않는다.
- Mono (코드): `"IBM Plex Mono"`.

## Headings

전역 `h1`–`h6`는 Pretendard 800, `line-height: 1.15`, `letter-spacing: -0.035em`이다.

| 역할 | 클래스 | 크기 |
| --- | --- | --- |
| 목록 탭·프로젝트 상세 제목 | `.page-hero-title` | `clamp(2.5rem, 5.5vw, 4rem)` |
| 글 상세 제목 | `.ed-detail-title` | `clamp(2.25rem, 5vw, 3.75rem)` |
| 섹션 제목 | `.ed-section-head h2` | `clamp(1.5rem, 2.6vw, 1.85rem)` |
| 프로젝트 카드 이름 | `.ed-project-title` | `clamp(1.4rem, 2.4vw, 1.75rem)` |
| 목록 글 제목 | `.ed-index-title` | 1.2rem, 700 |

## Body

- 소개 문장(`.page-hero-lede`): 1.1rem, 500, 줄간격 1.7.
- 본문(`.ed-prose`): 16.5px, 줄간격 1.85. 본문 `h2`는 위에 옅은 선을 두고 1.6rem 800.
- 보조 글: `--muted-color`(본문색 60%).

## Labels

- `.ed-kicker`: 12px, 700, 대문자, 자간 0.08em, 주황. 페이지 머리 라벨에만 쓴다.
- `.ed-meta`: 13px, 500, 보조색, 숫자 고정폭. 대문자로 바꾸지 않는다.
- `.ed-index-cat`: 12px, 600, 옅은 주황 바탕의 둥근 칩.

## Code

인라인 코드는 주황 글자와 옅은 주황 바탕. 코드 블록은 두 테마 모두 어두운 바탕(`#16171a`)에 밝은 글자, 6px 둥근 모서리.
