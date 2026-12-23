---
type: Design Reference
title: Layout System
description: DevArchive의 전역 레이아웃, 페이지 여백, 폭 제한, 반응형 규칙.
tags: ["design", "layout", "responsive"]
timestamp: "2026-12-23T19:30:00+09:00"
---

# Layout System

## Global Frame

모든 페이지는 `BaseLayout.astro` 안에서 고정 내비게이션(높이 64px), 본문, 푸터 순서로 놓인다.

## Width

- 공통 폭: `.ed-wrap` — 최대 1180px, 좌우 여백 1rem / 1.5rem(640px~) / 2rem(768px~). 홈 이미지, 목록, 상세 머리, 푸터가 모두 이 폭을 쓴다.
- 읽기 폭: 글·프로젝트 본문(`.ed-prose`)은 최대 46rem.
- 상세 페이지(`.ed-read-layout`): 1280px 이상에서 본문 46rem + 오른쪽 목차(최대 15rem). 그보다 좁으면 목차를 본문 위에 접어 둔다.

## Vertical Rhythm

- 페이지 위 여백: `.ed-page` — 6rem(768px~ 6.5rem). 고정 내비게이션 바로 아래에 첫 요소가 오도록 맞춘 값이다.
- 큰 섹션 사이: `.ed-section` — 4.5rem(768px~ 5.5rem).
- 목록 머리 아래 첫 줄: 목록 탭 머리 다음 2.5~3.5rem.

## Responsive

- 768px: 글 목록 세 칸(날짜 | 본문 | 분류), 펼침면 두 칸, About 두 칸(프로필 | 이력).
- 1280px: 상세 페이지 오른쪽 목차.
- 그 아래는 모두 한 칸으로 쌓는다.
