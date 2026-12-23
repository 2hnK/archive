---
type: Project Overview
title: Project Overview
description: DevArchive의 목적, 사용자 흐름, 문서 정책 요약.
tags: ["project", "overview", "astro"]
timestamp: "2026-11-22T00:00:00+09:00"
---

# Project Overview

DevArchive는 Astro로 구성된 정적 개발 아카이브 사이트다. 홈, 아티클 목록/상세, 프로젝트 목록/상세, 소개 페이지, 작성 보조 페이지를 제공한다.

## Purpose

- 개발 기록, 네트워크/엔지니어링 글, 프로젝트 기록을 정적 사이트로 정리한다.
- 콘텐츠는 Markdown 기반 Astro content collection과 Astro 페이지 컴포넌트로 렌더링한다.
- 시각 스타일은 에디토리얼 타이포그래피, 고대비 라이트/다크 테마, 절제된 글래스모피즘, 짧고 제한적인 전환 애니메이션을 중심으로 유지한다.

## Current Design Keywords

- Editorial
- Artistic archive
- High contrast
- Bold sans typography (Pretendard)
- Neutral ground with a single orange accent
- Rules and hairlines instead of cards
- Small uppercase metadata
- Restrained reveal motion
- Static content first

## Main User Flows

- 홈의 최근 글 목록에서 Articles로, 내비게이션에서 Projects로 이동한다.
- 아티클 목록에서 카테고리 탭으로 필터링한다.
- 아티클 상세에서 본문과 우측 목차를 함께 탐색한다.
- 프로젝트 목록의 펼침면에서 프로젝트 상세 기록으로 이동한다.
- 소개 페이지에서 자기소개, 프로필, 이력을 확인한다.

## Documentation Policy

`README.md`는 문서 인덱스다. 구조, 개발 절차, 디자인 시스템, Git 규칙, 하네스, 설계 결정은 `docs/` 하위 문서에 둔다.

Git이 추적하는 Markdown 문서는 [OKF 문서 형식](knowledge-format.md)을 따른다. 문서와 빌드 검증은 [하네스 엔지니어링 구성](harness-engineering.md)의 `npm run verify`를 기준으로 한다.
