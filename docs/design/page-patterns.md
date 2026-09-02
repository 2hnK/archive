---
type: Design Reference
title: Page Patterns
description: 홈, 아티클, 프로젝트, 소개, 도구형 페이지의 반복 레이아웃 패턴.
tags: ["design", "page-patterns", "layout"]
timestamp: "2026-07-24T00:00:00+09:00"
---

# Page Patterns

## Home

- 개인 기술 블로그임을 먼저 알리는 작은 메타 라벨과 큰 세리프 히어로 문장
- 와이드 야간 사진은 홈의 full-bleed ambient background로 사용하고, 모바일 700px 안팎·데스크톱 760px 안팎의 집중된 단일 히어로 안에서 노출한다. 데스크톱에서는 이미지 하단을 기준으로 정렬해 초광폭 화면에서도 전경의 고양이가 잘리지 않게 한다.
- 사진은 비교적 선명하게 노출하되 좌측 텍스트 대비를 위한 수평 gradient와 하단에서 배경색으로 이어지는 단방향 gradient를 함께 사용
- 히어로 타이포그래피와 메타 라벨은 따뜻한 흰색과 깊은 shadow를 사용해 사진 위 대비를 확보
- 제목 아래에는 기록 범위를 설명하는 두 줄의 짧은 문장만 두고, 통계·성과·마케팅형 문구는 추가하지 않는다.
- 사용자가 아카이브의 핵심 경로로 바로 이동하도록 `Browse Articles`, `View Projects` CTA 두 개만 제공한다.
- 히어로 아래에는 실제 컬렉션의 최신 아티클을 최대 3개까지 표시하고, 현재 데이터 개수에 맞춰 빈 카드를 만들지 않는다. 카드는 넓은 화면에서 썸네일과 본문을 좌우로 나누고 모바일에서는 한 열로 쌓는다.
- 대표 프로젝트는 기존 프로젝트 이미지와 기술 태그를 사용하는 2열 image card로 표시하고 모바일에서는 한 열로 전환한다.
- About preview는 홈에 반복 노출하지 않으며 상세 자기소개는 About 페이지에서 탐색한다.
- 전역 내비게이션은 홈에서만 어두운 저투명도 glass 변형으로 히어로와 연결하고, 히어로 하단 gradient 뒤에 아티클·프로젝트 섹션을 배치한다.
- Home은 React island 없이 `reveal-up`과 버튼의 짧은 opacity·translate 반응만 사용한다.
- 모바일에서는 제목이 자연스럽게 3줄 안팎으로 흐르게 하고 CTA를 한 열로 쌓는다.

## Articles Index

- 상단의 큰 `Articles` 제목과 feed/grid view toggle은 같은 row에서 하단 정렬한다.
- `xl` 이상: 좌측 토픽 사이드바와 중앙 900px 콘텐츠를 사용한다.
- `xl` 미만: 모바일 category chip을 제공한다.
- feed view는 큰 곡률의 `glass-panel` 카드, grid view는 `ArticleCard` 2열을 사용한다.
- 필터, view toggle, 현재 topic은 sliding glass highlight로 상태를 표시한다.
- 목록 하단은 필터 결과를 기준으로 계산되는 숫자형 페이지네이션 사용

## Article Detail

- 상단 title/meta bar를 사용한다.
- 좌측 topic, 중앙 article card, 우측 TOC의 3열 구조를 사용한다.
- 본문과 대표 이미지는 큰 곡률의 `glass-panel` 안에 배치한다.
- 목차는 sliding highlight와 scroll spy로 현재 위치를 표시한다.
- 프로젝트 관계가 있으면 본문 카드 하단의 내부 hairline 목록으로 연결하며 별도 중첩 카드를 만들지 않는다.

## Project Index

- 큰 `Projects` 제목을 사용한다.
- 프로젝트마다 큰 `glass-panel` 카드를 사용한다.
- 연도 pill, 제목, 설명, 태그, 원형 arrow action을 배치한다.
- 프로젝트 카드는 텍스트 정보와 이미지 영역을 약 60:40으로 분리한다. 왼쪽에는 연도·번호, 제목, 설명, 태그를 하나의 읽기 흐름으로 배치하고 오른쪽에는 선명한 고정 이미지와 원형 arrow action을 둔다. hover·focus에서는 이미지 scale, 제목 accent, 화살표 상태만 짧게 전환하며 모바일에서는 이미지가 정보보다 먼저 보이도록 한 열로 쌓는다.

## Project Detail

- back link와 연도 pill, 초대형 세리프 제목을 순서대로 배치한다.
- 설명은 accent border-left로 강조한다.
- 미디어에는 큰 radius와 깊은 shadow를 적용한다.
- 제품 화면이 여러 장이면 미디어 바로 아래에 스크롤바를 시각적으로 숨긴 가로 스크롤·scroll snap 갤러리를 두고, 터치·트랙패드 스와이프와 이전·다음 버튼을 함께 제공한다. 데스크톱에서는 한 화면에 약 3개, 모바일에서는 다음 항목이 일부 보이는 크기로 탐색 가능성을 알린다. 미리보기 이미지는 지연 로딩하고 고정 비율 프레임을 상단 기준으로 채우며, 선택하면 원본 비율을 보존하는 확대 모달에서 전체 화면을 확인한다. 모달은 닫기 버튼·바깥 영역·Escape, 내부 이전·다음 버튼·좌우 방향키, 100%부터 250%까지의 확대·축소와 확대 이미지 스크롤을 지원한다.
- 하단은 sidebar meta와 prose content의 12열 구조를 사용한다.
- 연결된 아티클은 본문 아래 하나의 `glass-panel` 안에서 hairline으로 구분한 목록으로 표시한다.

## About

- 뷰포트 정중앙 메인 콘텐츠(`860px`)와 좌측 날개 sticky 프로필 카드(`230px`), 우측 균형 스페이서로 이루어진 3열 대칭 에디토리얼 레이아웃을 사용한다.
- 좌측 프로필 카드는 순수 원형 아바타, 이름·직무, 상단 헤더와 호버 인터랙션이 일치된 3개 글래스 원형 버튼(Email, GitHub, Instagram)으로 구성되며, 본문 스크롤 전체 높이를 부드럽게 추적(`sticky`)한다.
- 프로필 카드의 상단 수평선은 우측 첫 번째 글래스 패널(`about-milestone-ledger`)의 윗선과 픽셀 퍼펙트로 정렬된다.
- 진입 시 프로필 카드와 메인 콘텐츠는 `AnimatedContent`를 통해 동일한 호흡으로 부드럽게 페이드인된다.
- Milestones는 불필요한 번호 뱃지와 덜컹거림을 배제한 "고요한 에디토리얼 하이라이트(Minimal & Refined)"를 사용하며, 항목 호버 시 제목(`h4`)만 은은한 Accent Blue로 부드럽게 켜진다. 날짜 항목에는 `glass-pill` 알약이 적용된다.
- Tech Specs는 세부 번호를 생략하고 카테고리명을 직접 노출하며, 3×2 글래스 디렉토리 구획 안에 넉넉한 상하 패딩(`1.85rem`)으로 여유로운 시각적 호흡을 확보한다.
- Certifications는 얇고 단정한 컴팩트 크레덴셜 패스(Credential Pass) 스타일로 정돈되어, 32px 로고와 조밀한 상하 간격으로 미니멀하게 안착한다.

## Global Footer

- 페이지 콘텐츠와 분리되는 상단 hairline을 가진 화면 폭 전체의 낮은 글래스 밴드다.
- 내부는 `max-w-[1700px]`로 제한하고 첫 행에는 브랜드·페이지 링크·소셜 링크, 둘째 행에는 저작권·`Back to top`을 배치한다.
- 브랜드는 별도 메타 라벨이나 장식선 없이 세리프 워드마크만 사용한다.
- `Navigation`, `Contact` 라벨은 사용하지 않고 둘째 행 위의 내부 hairline으로 정보 위계를 나눈다. 큰 타이포그래피, 배경 장식, 전체 패널 hover는 사용하지 않는다.

## Tool Pages

`/write`, `/write-project`, `/snippets`는 보조 도구 성격이 강하다. 일부 zinc 계열, rounded input, form UI가 사용되지만, 공개 아카이브 페이지의 핵심 디자인 기준은 `BaseLayout`, 글래스/에디토리얼 패턴이다.

도구형 페이지에서 새 입력, 탭, 다운로드 버튼을 추가할 때도 기본 페이지와 충돌하지 않도록 상단 내비게이션 여백, 라이트/다크 대비, `prose` 미리보기 스타일을 확인한다.
