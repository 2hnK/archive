---
type: Architecture Decision Record
title: 005. Editorial Redesign With Modern Sans And Single Accent
description: 글래스 카드 중심 디자인을 잡지형 에디토리얼 구성, 산세리프 한 서체, 무채색 바탕과 주황 포인트 하나로 바꾼 결정.
tags: ["decision", "design", "editorial", "typography", "color"]
timestamp: "2026-12-23T19:30:00+09:00"
---

# 005. Editorial Redesign With Modern Sans And Single Accent

## Status

Accepted. [001](001-design-direction.md)의 글래스 방향, [003](003-selective-react-bits-islands.md)의 React Bits island, [004](004-unified-page-widths.md)의 폭 규격을 대체한다.

## Context

글과 프로젝트가 모두 같은 반투명 카드에 담기고, 바탕은 무채색 회색, 포인트는 사진과 관계없는 파랑이라 사이트 전체가 밋밋했다. 세 방향(에디토리얼 매거진, 밤·필름, 엔지니어링 로그)을 실제 데이터로 시안을 만들어 비교했고, 사용자는 에디토리얼 구성을 고르면서 세리프 대신 가독성 좋은 모던 서체와 누렇지 않은 바탕을 요청했다. 상단 내비게이션은 그대로 두기로 했다.

## Decision

- 구성: 에디토리얼. 카드 대신 선과 여백으로 나눈다 (아래 Follow-up에서 선을 더 가볍게 했다).
- 서체: 제목과 본문 모두 Pretendard. 세리프(Newsreader)는 DEVARCHIVE 로고에만 남긴다.
- 색: 라이트 `#ffffff`, 다크 `#0e0f11` 바탕. 포인트는 홈 사진의 가로등에서 뽑은 주황 하나(`#d0601e`, 다크 `#f29a4f`).
- 공통 폭: `.ed-wrap` 1180px. 글·프로젝트 본문은 46rem 읽기 폭에 오른쪽 목차.
- `glass-panel`은 얇은 선만 있는 평평한 면으로 바꾸고, 새 화면에는 쓰지 않는다.
- About의 React Bits `AnimatedContent` island를 없애고, 등장 모션은 전역 `reveal-up` 하나로 통일한다.

## Follow-up (2026-12-23)

적용 직후 "신문 같다"는 피드백을 받아 더 가볍게 다듬었다.

- 홈 맨 위 이미지는 겨울 그림(`public/images/winter-cat.webp`, 2048×768)으로 바꾸고, 홈에서 이름과 직무 소개를 뺐다. 소개는 About 머리로 옮겼다.
- 마스트헤드 줄(위 2px·아래 1px 선 사이의 작은 대문자 정보)과 2px 굵은 선을 없애고, 구획은 옅은 1px 선과 여백만 쓴다.
- 글 목록의 큰 주황 번호를 없애고 날짜 | 제목·설명 | 분류 배지로 바꿨다.
- 큰 제목 크기를 줄이고(목록 머리 최대 4rem), 이미지 모서리를 14–16px로 둥글게 했다.
- 홈 사진 오른쪽 아래에 좋아하는 시 두 줄을 명조로 얹었다. 명조는 이 시에만 쓴다.
- 세로선 타임라인은 About 이력에만 쓰고, Projects는 최신순 2열 카드로 바꿨다. 두 페이지 모양이 겹치지 않게 하기 위해서다.

## Consequences

- 홈 맨 위 이미지 한 장과 주황 포인트가 사이트의 인상을 만든다. 새 색을 더하지 않는다.
- 목록이 길어져도 글 목록(`.ed-index`)과 펼침면(`.ed-spread`)으로 같은 리듬이 유지된다.
- 이전 글래스·세리프 기준을 담은 과거 검토 문서는 당시 기록으로 남긴다.
