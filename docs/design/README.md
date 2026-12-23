---
type: Design System Index
title: Design System
description: DevArchive 디자인 시스템 문서의 읽기 순서와 반복 UI 패턴.
tags: ["design", "index", "visual-language"]
timestamp: "2026-12-23T19:30:00+09:00"
---

# Design System

DevArchive의 현재 구현에서 반복해서 쓰는 디자인 규칙을 정리한 인덱스다. 2026-12 리디자인 결정은 [005](../decisions/005-editorial-redesign.md)에 있다.

## Read Order

1. [Design Principles](design-principles.md)
2. [Visual Language](visual-language.md)
3. [Layout System](layout-system.md)
4. [Typography](typography.md)
5. [Color System](color-system.md)
6. [Spacing, Radius, Shadow](spacing-radius-shadow.md)
7. [Components](components.md)
8. [Page Patterns](page-patterns.md)
9. [Do and Don't](do-and-dont.md)

## Implementation Sources

- `src/styles/global.css`: 색 변수, "Editorial" 공통 스타일(`.ed-*`), 상세 페이지·목차, About, Footer, prose
- `src/layouts/BaseLayout.astro`: 폰트, 테마 스크립트, 전역 `reveal-up`, 내비게이션·푸터
- `src/components/Navbar.astro`: 고정 내비게이션과 sliding highlight (리디자인에서도 그대로 유지)
- `src/components/PageHero.astro`: 목록 탭 머리
- `src/components/Toc.astro`: 상세 페이지 목차
- `src/components/Footer.astro`, `src/components/Icon.astro`

## Core Keywords

- 가벼운 에디토리얼 블로그
- Pretendard 한 서체, 굵은 제목과 좁은 자간
- 흰 바탕(다크: 차가운 검정)과 주황 포인트 하나
- 옅은 1px 선과 여백으로 구획
- 날짜 | 제목·설명 | 분류 배지 글 목록, 좌우로 번갈아 놓는 펼침면
- 짧고 절제된 reveal 모션

## Repeated UI Patterns

- 작은 라벨 + 큰 제목 + 주황 점(`PageHero`, `.ed-dot`)
- 섹션 머리(`.ed-section-head`)
- 글 목록(`.ed-index`)
- 프로젝트 카드 목록(`.ed-projects`), About 이력 타임라인(`.about-timeline`)
- 홈 기록: GitHub 잔디(`GithubActivity`)
- 글자 탭(`.ed-tab`)
- 상세 페이지 읽기 폭 + 오른쪽 목차(`.ed-read-layout`, `Toc.astro`)
