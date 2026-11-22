---
type: Design Reference
title: Visual Language
description: DevArchive의 시각 톤, 상호작용 특성, 피해야 할 방향.
tags: ["design", "visual-language", "interaction"]
timestamp: "2026-11-22T00:00:00+09:00"
---

# Visual Language

## Tone

현재 디자인은 예술적 개발 아카이브, 에디토리얼 포트폴리오, 기술 기록 저장소의 중간 지점에 있다.

## Visual Characteristics

- 강한 타이포그래피로 첫 인상을 만든다.
- 콘텐츠 영역은 넓게 비워두고 카드와 보더로 그룹을 구분한다.
- UI 라벨은 작고 조밀하며 대문자와 넓은 tracking을 자주 사용한다.
- 글래스 효과는 내비게이션, 카드, 필터, 토글에 반복된다.
- 같은 종류의 기록은 하나의 글래스 표면 안에서 hairline으로 나누어 밀도를 만든다.
- 이미지는 카드 hover나 프로젝트 상세 hero에서 보조적으로 사용한다.
- Footer는 독립적인 둥근 카드가 아니라 화면 좌우에 맞닿는 낮은 글래스 밴드다.

## Interaction Characteristics

- 내비게이션과 목차는 sliding highlight를 사용한다.
- 리스트 hover는 배경 반전, 좌우 padding 변화, arrow rotation으로 반응한다.
- 카드 hover는 제목 강조색, 이미지 scale, 경계/그림자 변화로 반응한다.
- About의 register/directory hover는 hairline, 옅은 배경, 1~2px 이동만 사용한다.
- 현재 스크롤 섹션 번호만 blue accent로 표시한다.
- 진입 모션은 약 24~32px 이동과 0.85초 안팎의 짧은 흐름을 기준으로 한다.
- 사용자가 모션 감소를 요청하거나 JavaScript를 사용할 수 없는 환경에서는 진입 모션을 생략하고 콘텐츠를 즉시 노출한다.

## Page Hero

사진은 직접 찍은 세로 사진(밤거리 연석 위의 검은 고양이) 하나에서 나온다. 홈은 세로 원본(`night-cat-portrait-*.webp`)을 그대로 쓰고, 탭 헤더는 원본을 가로로 확장해 사진 전체 분위기를 담은 이미지(`night-cat-wide.webp`, 1672×941)를 추가 확대 없이 쓴다. 메인 탭(Articles, Projects, About)은 공통 컴포넌트 `PageHero`로 같은 사진 헤더를 쓰고 제목만 바꾼다. 아티클·프로젝트 상세 페이지는 읽기에 집중하도록 사진 헤더를 두지 않는다.

- 라이트·다크 모두 같은 헤더를 쓴다. 다크 모드에서는 사진 밝기를 82%로 낮춰 주변 배경과 이어지게 한다.
- 데스크톱·태블릿: 라벨(번호 — 이름), 제목, 부제를 사진 아래쪽 왼쪽에 본문 칼럼 시작선에 맞춰 얹고, 아래쪽을 어둡게 깔아 읽히게 한다. 사진은 1.18배로 키워 왼쪽 기준으로 놓아 고양이가 제목 오른쪽에 온다.
- 모바일: 사진 띠(300px) 아래 페이지 배경 위에 제목을 둔다. 좁은 화면에서 제목이 고양이를 가리지 않게 하기 위해서다.
- 헤더 위에서는 내비게이션이 어두운 글래스(`home-nav`)가 되고, 사진을 지나면 원래 표면으로 돌아온다.
- 목록 조작 도구(Articles의 글 개수와 보기 전환)는 사진 위가 아니라 목록 바로 위 도구 줄에 둔다.
- 다크 모드에서는 본문(`.prose`) 이미지 밝기를 88%로 낮춰 흰 바탕 다이어그램이 눈부시지 않게 하고, 마우스를 올리면 원래 밝기로 보여 준다.

## Source Patterns

- sliding highlight: `Navbar.astro`, 아티클 상세 목차
- reveal motion: `global.css`의 `.reveal-up`
- editorial list hover: `global.css`의 `.editorial-list-item`
- About section state: `about.astro`의 `about-section-active`
- limited React island: `AnimatedContent`

## Avoid

- 마케팅 랜딩 페이지처럼 과한 설명 블록을 추가하지 않는다.
- 장식용 그래픽, 과한 배경 패턴, 새로운 애니메이션 체계를 추가하지 않는다. 사진 배경은 위의 Night Photo 하나로 제한한다.
- 흔들림, 반복 반짝임, 강한 glare처럼 콘텐츠보다 먼저 보이는 hover 효과를 추가하지 않는다.
- 페이지마다 독립적인 컬러 테마를 만들지 않는다.
