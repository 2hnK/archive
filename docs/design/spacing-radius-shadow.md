---
type: Design Reference
title: Spacing, Radius, Shadow
description: DevArchive의 여백, 곡률, 그림자 사용 범위와 재사용 규칙.
tags: ["design", "spacing", "radius", "shadow"]
timestamp: "2026-12-23T19:30:00+09:00"
---

# Spacing, Radius, Shadow

## Spacing

- 페이지 위: `.ed-page` 6–6.5rem, 아래 6rem
- 섹션 사이: `.ed-section` 4.5–5.5rem
- 목록 한 줄: `.ed-index-row` 위아래 1.4–1.6rem, 펼침면 2–2.5rem
- 상세 끝 구획(댓글, 관련 글, 이전·다음): 위 4rem + 옅은 1px 선 + 1.75rem

## Radius

- 홈 이미지 16px(좁은 화면 12px), 프로젝트·상세 이미지 14px, 본문 이미지 10px
- 분류 배지, 수상 배지, 페이지 번호 버튼: 완전한 원(`999px`)
- 그 밖의 면(목록, 표, 머리)은 모서리가 없다. 상자 대신 선으로 나누기 때문이다.

## Shadow

그림자는 쓰지 않는다. 구획은 선과 여백이 맡는다. 예외는 내비게이션의 sliding highlight(기존 유지)뿐이다.
