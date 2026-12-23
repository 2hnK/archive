---
type: Design Guardrails
title: Do And Avoid
description: DevArchive UI를 확장할 때 지켜야 할 디자인 규칙과 피해야 할 변경.
tags: ["design", "guardrails", "review"]
timestamp: "2026-12-23T19:30:00+09:00"
---

# Do And Avoid

## Do

- 새 화면은 `.ed-wrap`, `.ed-page`, `PageHero`, `.ed-section-head`로 시작한다.
- 목록은 `.ed-index`(글형) 또는 `.ed-projects`(프로젝트 카드)을 먼저 검토한다.
- 구획은 옅은 1px 선과 여백으로 나눈다.
- 강조는 주황 `--accent-color` 하나로, 점·라벨·분류 배지·현재 상태에만 쓴다.
- 홈에는 이미지, 좋아하는 시, 최근 글, GitHub 잔디만 둔다. 시는 사진 오른쪽 아래에 작게 얹는다. 시 전문은 넣지 않는다. 자기소개는 About, 프로젝트는 Projects 탭에서 한다.
- 변경 후 라이트·다크, 모바일·데스크톱을 모두 확인한다.

## Avoid

- 글래스 카드, blur, 그림자를 새로 만드는 것
- 굵은 이중선, 작은 대문자 정보 줄, 큰 번호처럼 신문 같은 장치
- 세리프나 이탤릭 제목(로고 제외)
- 주황 외의 포인트 색, 넓은 색 면
- 카드 안에 카드를 중첩하는 것
- 흔들림, 반복 반짝임 같은 장식 모션
