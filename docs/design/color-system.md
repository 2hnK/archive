---
type: Design Reference
title: Color System
description: DevArchive의 CSS 변수, 테마 팔레트, 포인트 색 사용 규칙.
tags: ["design", "color", "tokens"]
timestamp: "2026-12-23T19:30:00+09:00"
---

# Color System

## CSS Variables

`src/styles/global.css`:

```css
:root {
  --bg-color: #ffffff;
  --text-color: #111214;
  --border-color: #111214;
  --accent-color: #d0601e;
  --muted-color: color-mix(in srgb, var(--text-color) 60%, transparent);
  --hairline-color: color-mix(in srgb, var(--text-color) 10%, transparent);
}

.dark {
  --bg-color: #0e0f11;
  --text-color: #ececec;
  --border-color: #ececec;
  --accent-color: #f29a4f;
}
```

## Accent

주황은 따뜻한 등불 빛에서 가져왔다. 쓰는 곳:

- 제목 끝 점(`.ed-dot`), `.ed-kicker` 라벨, 글 분류 배지
- 현재 탭·목차의 2px 선, 링크 hover
- 인라인 코드, 인용문 왼쪽 선, 수상 배지

넓은 배경 면이나 버튼 채우기에는 쓰지 않는다. 주황 외의 포인트 색을 더하지 않는다.

## Lines

- 구획과 항목 구분 모두 1px `--hairline-color`. 굵은 선은 쓰지 않는다.

## Usage Rules

- 새 색을 만들기 전에 위 변수와 `color-mix` 투명도로 해결한다.
- 페이지별 팔레트를 만들지 않는다.
- 다크 모드의 어두운 이미지는 `--hairline-color` 테두리로 바탕과 구분한다.
