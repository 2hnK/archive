---
type: Architecture Decision Record
title: 004. Unified Page Widths Across Navigation Tabs
description: 네비게이션 탭 간 시각적 점핑을 방지하기 위해 2-Tier 가로폭 규격을 도입하고 통일한 결정.
tags: ["decision", "design", "layout", "responsive"]
timestamp: "2026-09-05T01:05:00+09:00"
---

# 004. Unified Page Widths Across Navigation Tabs

## Status

Superseded by [005](005-editorial-redesign.md) (2026-12-23). 아래는 당시 기록이다.

Accepted

## Context

사이트 상단 네비게이션 탭(Home, Articles, Projects, About)을 탐색할 때 각 페이지의 최대 가로폭(`max-w`)과 패딩 설정이 서로 달라, 탭 이동 시 헤더 및 컨텐츠의 좌우 정렬선이 안팎으로 튀는 "시각적 점핑(Visual Jump)" 현상이 발생했다.

- Projects(`max-w-5xl`, 1024px)는 다른 탭에 비해 지나치게 좁게 고립되어 있었다.
- Articles(`max-w-[1700px]`, 중앙 `900px`)와 About(`max-w-[1600px]`, 중앙 `860px`)은 동일한 3열 대칭 에디토리얼 구조임에도 미세한 수치 차이로 정렬선이 어긋났다.

## Decision

사이드바 유무와 관계없이 사용자가 실질적으로 집중하여 탐색하는 **핵심 메인 콘텐츠 본체 폭을 `900px`로 통일**한다.

1. **메인 콘텐츠 영역 통일 (`Articles`, `About`, `Projects`)**
   - Articles(중앙 열), About(중앙 열), Projects(메인 카드 리스트)의 콘텐츠 폭을 모두 **`max-w-[900px]`** 및 `px-4 sm:px-6 md:px-8` 패딩으로 통일한다.
   - 탭을 전환할 때 사이드바의 유무와 상관없이 헤더와 메인 카드/본문 영역의 시작선과 가로폭이 완벽하게 일치한다.

2. **사이드바형 3열 페이지 래퍼 (`Articles`, `About`, `Articles 상세`)**
   - 전체 바깥 래퍼: **`max-w-[1700px]`** (Footer 내부 규격과 일치)
   - 그리드: `xl:grid-cols-[1fr_minmax(0,900px)_1fr] gap-x-8` (중앙 900px 열 대칭 정렬)

3. **와이드 그리드 / 미디어 상세 (`Home`, `Project 상세`)**
   - 포털형 2열 카드 그리드(Home) 및 미디어 갤러리/에디토리얼 상세(Project 상세)는 **`max-w-[1400px]`** 와이드 캔버스를 유지한다.

## Consequences

- 사이드바를 제외한 실제 메인 콘텐츠 폭이 900px로 일치하여, 탭을 이동할 때 본체 컨텐츠의 시선 집중 영역이 흔들리지 않고 일관되게 유지된다.
- Projects 페이지의 카드가 컴팩트하고 정갈한 에디토리얼 비율(900px)로 안착하여 가독성과 밀도가 향상된다.
- Home의 2열 와이드 그리드와 차별화되면서도 아카이브 탭 간의 일관성이 확보된다.
