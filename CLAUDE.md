# Design System — 프로젝트 규칙

## 1. 디자인 토큰 규칙 (가장 중요)

### 2단계 토큰 구조

모든 디자인 값은 반드시 2단계 구조를 따른다.

```
Primitive (원시값)           Semantic (의미층)
─────────────────────────────────────────────
--primitive-brand-500       --color-brand-emphasis
--primitive-neutral-900     --color-text-primary
--primitive-neutral-0       --color-bg-canvas
```

**컴포넌트는 반드시 Semantic 토큰만 사용한다. Primitive 토큰 직접 사용 금지.**

### 하드코딩 절대 금지

| ❌ 위반 | ✅ 올바른 사용 |
|--------|-------------|
| `color: #3b82f6` | `color: var(--color-brand-emphasis)` |
| `padding: 16px` | `padding: var(--space-4)` |
| `font-size: 14px` | `font-size: var(--text-sm)` |
| `border-radius: 8px` | `border-radius: var(--radius-lg)` |
| `box-shadow: 0 1px 3px ...` | `box-shadow: var(--shadow-base)` |

파일 저장 시 훅이 자동으로 감지하고 경고를 출력한다.

---

## 2. 시맨틱 토큰 카탈로그

### 색상 — 배경 (Background)

| 토큰 | 용도 |
|------|------|
| `--color-bg-canvas` | 페이지 배경 (흰색) |
| `--color-bg-default` | 카드, 입력 기본 배경 |
| `--color-bg-subtle` | hover 상태, 비활성 영역 |
| `--color-bg-muted` | 강조된 비활성 영역 |
| `--color-bg-brand-subtle` | 브랜드 연한 배경 |
| `--color-bg-brand-light` | 브랜드 포커스 링, 선택 배경 |
| `--color-bg-selected` | 활성/선택된 항목 배경 |

### 색상 — 테두리 (Border)

| 토큰 | 용도 |
|------|------|
| `--color-border-subtle` | 내부 구분선 |
| `--color-border-default` | 카드, 기본 테두리 |
| `--color-border-strong` | 입력 테두리, 강조 구분선 |
| `--color-border-brand` | 포커스된 입력, outline 버튼 |
| `--color-border-error` | 에러 상태 입력 |

### 색상 — 텍스트 (Text)

| 토큰 | 용도 |
|------|------|
| `--color-text-primary` | 주요 텍스트 |
| `--color-text-secondary` | 보조 텍스트 |
| `--color-text-muted` | 흐린 텍스트 |
| `--color-text-placeholder` | 입력 placeholder |
| `--color-text-disabled` | 비활성 텍스트 |
| `--color-text-inverse` | 어두운 배경 위 흰 텍스트 |
| `--color-text-brand` | 브랜드 색상 텍스트 |
| `--color-text-error` | 에러 메시지 텍스트 |

### 색상 — 브랜드 (Brand / Interactive)

| 토큰 | 용도 |
|------|------|
| `--color-brand-default` | 브랜드 기본 색 |
| `--color-brand-emphasis` | 버튼 배경, 주요 인터랙티브 |
| `--color-brand-strong` | 버튼 hover |
| `--color-brand-strongest` | 버튼 active |

### 색상 — 상태 (Status)

각 상태(success, warning, error, info)마다 3가지:

| 패턴 | 용도 |
|------|------|
| `--color-status-{state}-bg` | 상태 배경 (연한 색) |
| `--color-status-{state}-icon` | 아이콘/강조 색 |
| `--color-status-{state}-text` | 텍스트 색 |

---

## 3. 컴포넌트 파일 구조

컴포넌트 1개 = 파일 2개:

```
src/components/Button/
  ├── Button.tsx        # Named export: export function Button() {}
  └── index.ts          # barrel export
```

CSS가 필요한 경우:
```
src/components/Button/
  ├── Button.tsx
  ├── Button.module.css   # 반드시 CSS Modules 사용
  └── index.ts
```

### 금지 사항

- 인라인 `style={{ color: '#...' }}` 형태의 하드코딩
- `style={{ color: 'var(--primitive-...)' }}` — Primitive 토큰 직접 참조
- CSS 파일에서 일반 클래스 사용 (CSS Modules만 허용)

---

## 4. Figma 연동 규칙

- **Figma가 디자인의 단일 진실 원천 (Source of Truth)**
- 토큰 값은 Figma → 코드 방향으로만 동기화
- 코드에서 먼저 토큰 값을 변경한 후 Figma에 반영하는 것은 금지
- Figma 변수 이름 규칙: `color/brand/primary` → CSS: `--color-brand-emphasis`

### Figma 변수 → CSS 토큰 매핑 규칙

Figma 변수 경로를 `/`로 구분하고 `--`를 붙인다:
- `color/bg/canvas` → `--color-bg-canvas`
- `color/text/primary` → `--color-text-primary`
- `color/brand/emphasis` → `--color-brand-emphasis`
- `spacing/4` → `--space-4`

---

## 5. 네이밍 컨벤션

### 컴포넌트
- PascalCase: `Button`, `InputField`, `ModalDialog`
- 파일명 = 컴포넌트명: `Button.tsx`

### CSS 클래스 (CSS Modules)
- camelCase: `.primaryButton`, `.errorText`

### 토큰
- kebab-case: `--color-bg-canvas`, `--space-4`
- 항상 Semantic 이름 사용 (역할 기반)

---

## 6. 작업 원칙

1. **토큰 없는 값은 없다** — 새 디자인 값 추가 시 반드시 토큰으로 먼저 정의
2. **Primitive 수정 = Semantic 자동 반영** — Primitive만 바꾸면 전체가 변경됨
3. **새 컴포넌트 작성 전** — `src/components/` 내 기존 컴포넌트 재사용 여부 먼저 확인
4. **토큰 추가는 사용자 승인 후** — 임의로 새 Semantic 토큰을 만들지 않음
