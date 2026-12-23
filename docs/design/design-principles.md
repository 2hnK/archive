---
type: Design Principles
title: Design Principles
description: DevArchive의 에디토리얼 아카이브 디자인 원칙.
tags: ["design", "principles", "editorial"]
timestamp: "2026-12-23T19:30:00+09:00"
---

# Design Principles

## Archive, Not Landing Page

DevArchive는 개인 개발 아카이브다. 설명을 늘어놓기보다 이름, 글, 프로젝트, 본문을 분명한 위계로 보여 준다.

## Light Editorial Structure

신문처럼 무겁게 만들지 않는다. 굵은 선과 마스트헤드 줄 없이, 옅은 1px 선과 여백으로 나눈다. 카드 상자를 쌓지 않는다. 글은 날짜·제목·분류로 가지런히 놓고, 프로젝트는 좌우로 번갈아 놓아 리듬을 만든다.

## Home Is The Blog

홈은 블로그 입구다. 이름과 직무 소개는 About에서 하고, 홈에는 계절 이미지와 최근 글, 프로젝트만 둔다.

## One Typeface, Strong Hierarchy

제목과 본문은 모두 Pretendard다. 위계는 서체를 바꾸지 않고 크기, 굵기(800/700/500/300), 자간으로 만든다. 세리프는 DEVARCHIVE 로고에만 쓴다.

## Neutral Ground, One Accent

바탕은 흰색(다크: 차가운 검정)이고, 포인트는 따뜻한 주황 하나다. 주황은 제목 끝 점, 작은 라벨, 분류 배지, 현재 상태에만 쓰고 넓은 면을 칠하지 않는다.

## One Image Sets The Mood

홈 맨 위 이미지 한 장(지금은 겨울 눈 고양이)이 사이트의 분위기를 맡는다. 장식 그래픽을 더하지 않는다. 계절이 바뀌면 이 이미지만 바꾼다.

## Motion Is Restrained

진입은 `reveal-up` 하나, hover는 색 변화와 약 2.5% 이미지 확대 정도로 제한한다.

## Implementation Is The Source

문서는 구현을 설명한다. 새 규칙을 만들기 전에 `src/styles/global.css`의 "Editorial" 블록과 기존 페이지에서 같은 역할의 패턴을 먼저 찾는다.
