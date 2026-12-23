---
type: Design Reference
title: Page Patterns
description: 홈, 아티클, 프로젝트, 소개 페이지의 반복 레이아웃 패턴.
tags: ["design", "page-patterns", "layout"]
timestamp: "2026-12-23T19:30:00+09:00"
---

# Page Patterns

## Home (`/`)

블로그 입구다. 이름과 직무 소개는 두지 않는다(About에서 한다).

1. 겨울 이미지(`winter-cat.webp`) — 오른쪽 아래 담장 쪽에 좋아하는 시 두 줄과 출처(박노해, 「길이 끝나면」)를 오른쪽 정렬로 얹는다. 판 없이 그 모서리만 은은하게 어둡게 하고, 짧은 주황 선 아래 명조(Noto Serif KR) 작은 흰 글씨로 쓴다. 구절은 `src/pages/index.astro`의 `poem.lines`에 적는다
2. 최근 글 4개 — 날짜 | 제목·설명 | 분류 배지
3. 기록 — GitHub 잔디 하나

프로젝트는 홈에 두지 않는다. Projects 탭에서 본다.

## Articles (`/articles`)

- `PageHero`(Writing / Articles / 소개 한 줄)
- 글자 탭(All + 카테고리, 글 수)과 오른쪽 현재 글 수, 아래 옅은 선
- 글 목록: 날짜 | 제목·설명 | 분류 배지
- 10개씩 페이지 나눔. 카테고리와 페이지는 주소(`?cat=`, `?page=`)에 남는다.

## Article Detail (`/articles/[slug]`)

- 뒤로 링크, 메타 한 줄(카테고리 · 하위 분류 · 날짜 · 수정일), 큰 제목, 설명
- 대표 이미지(본문에 같은 그림이 있으면 생략)
- 읽기 폭 본문 + 오른쪽 목차(좁은 화면은 접힌 목차)
- 댓글(giscus), 이전·다음 글

## Projects (`/project`)

- `PageHero`(Work / Projects / 소개 한 줄)
- 카드 목록: 시작 연·월 기준 최신순. 넓은 화면 2열, 좁은 화면 1열. 카드마다 썸네일(16:10)·기간(가장 최근 것에 "최근" 배지)·이름·한 줄 소개·기술 칩(최대 5개). 세로선 타임라인은 About 이력이 쓰므로 여기서는 쓰지 않는다.
- 기간은 각 프로젝트의 `period`("YYYY.MM ~ YYYY.MM")에서 읽는다(`parseProjectPeriod`, `src/lib/content.ts`). 날짜가 없으면 `year`의 맨 앞에 놓는다.

## Project Detail (`/project/[slug]`)

- 뒤로 링크, 메타 한 줄(연도 · Project), 큰 이름, 한 줄 소개
- 요약 칸: 기간·팀·역할·링크(값이 있는 것만), 기술
- 16:9 대표 이미지(`heroImage`, 없으면 `cover`)
- 본문(Markdown) + 오른쪽 목차, 화면 갤러리(`screenshots`), 관련 글, 이전·다음 프로젝트
- 본문 양식은 개요 / 맡은 역할 / 주요 기능 / 기술 선택 / 트러블슈팅 / 결과와 회고

## About (`/about`)

- 머리: 작은 라벨(Backend Engineer), 이름 "김지훈.", 자기소개, 연락처 둥근 버튼(이메일 복사, GitHub, Instagram). 프로필 사진(3:4)은 넓은 화면에서 글 왼쪽에 150px로 붙이고, 좁은 화면에서는 이름 위에 112px로 작게 둔다. 이름과 하는 일은 여기서 소개한다
- 이력: 세로선 타임라인. 기관·과정은 표식 없이 굵은 제목으로 묶고, 세로선은 그 아래 세부 항목에만 긋는다. 세부 항목은 주황 점. 왼쪽에 기간, 오른쪽에 제목·수상 배지·설명. 프로젝트로 가는 링크는 두지 않는다
