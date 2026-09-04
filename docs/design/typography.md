---
type: Design Reference
title: Typography
description: DevArchive의 폰트 패밀리, 제목, 본문, 메타 라벨, 코드 타이포그래피 기준.
tags: ["design", "typography", "tokens"]
timestamp: "2026-07-21T00:00:00+09:00"
---

# Typography

## Font Families

`src/styles/global.css`의 테마 변수 기준:

- Serif: `"Newsreader", "Noto Serif KR", serif`
- Sans: `"Pretendard Variable", "Pretendard", -apple-system, BlinkMacSystemFont, system-ui, "Roboto", "Segoe UI", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`
- Mono: `"IBM Plex Mono", "Noto Sans KR", monospace`

사이트 전체의 브랜드 아이덴티티를 담당하는 최상단 대형 영문 타이틀(`DEVARCHIVE`, `Projects`, `Articles`, 섹션 번호 등)에는 우아한 에디토리얼 세리프(`Newsreader`)를 적용하고, 실제 읽는 모든 한글 텍스트, 아티클/프로젝트 카드 제목, 스펙/기술명, 본문은 또렷하고 현대적인 고해상도 산세리프인 `Pretendard`로 통일하여 가독성과 모던 테크 감성을 극대화한다.

## Headings

전역 `h1`-`h6`는 세리프, `font-weight: 700`, `line-height: 1.1`, `letter-spacing: -0.02em`을 기본으로 한다. 단, `.prose` 마크다운 본문 내부의 소제목(`h1`-`h4`)은 기술 문서의 가독성과 정보 전달력을 위해 본문과 동일한 고해상도 산세리프(`Pretendard`) 볼드를 사용한다.

페이지 히어로는 `font-black`, `tracking-tighter`, `uppercase`, 큰 viewport 기반 크기를 자주 사용한다. 단, 작은 패널 내부에는 hero급 크기를 사용하지 않는다.

About 인사말은 프로필과 함께 있는 제한된 패널 안에서 한 줄을 우선하고 `clamp` 기반 크기로 조절한다. sticky rail의 섹션 제목은 rail 폭을 넘지 않도록 긴 제목에 별도 크기 변형을 허용한다.

## Body

본문은 산세리프 중심이며, Markdown 본문은 `.prose`가 담당한다.

- 기본 크기: `1rem` 또는 페이지별 `16px`-`16.5px`
- line-height: `1.8`
- 본문 텍스트는 서브픽셀 안티앨리어싱과 선명한 명도 대비를 위해 `opacity: 1`을 유지하며, 메타/보조 텍스트에 `0.4`-`0.7` 범위의 opacity를 적용한다.

## Metadata And Labels

메타 정보, 카테고리, 버튼 라벨은 다음 특징을 따른다.

- `text-[8px]`-`text-[13px]`
- uppercase
- `tracking-widest` 또는 `tracking-[0.2em]` 이상
- `font-bold`
- 낮은 opacity

## Code

인라인 코드는 `--accent-color`와 옅은 배경을 사용한다. 코드 블록은 텍스트/배경 반전 구조와 mono font를 유지한다.

도구형 페이지의 에디터/미리보기 영역은 mono font와 `.prose` 규칙을 함께 사용하되, 공개 아카이브 본문보다 더 조밀한 UI 라벨을 허용한다.
