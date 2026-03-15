# WHOCHOO 웹 디자인 시스템

## 개요

| 항목 | 내용 |
|------|------|
| 기술 스택 | Next.js 15, React, TypeScript, Tailwind CSS v4, shadcn/ui |
| UI 라이브러리 | Radix UI Primitives, shadcn/ui |
| 아이콘 | Lucide React |
| 국기 아이콘 | flag-icons |
| 상태 관리 | Zustand, TanStack Query |
| 국제화 | next-intl (ko, en, ru, ky, mn) |
| 마지막 업데이트 | 2024년 12월 |

---

## 1. 색상 (Colors)

### 1.1 Primary Colors

| 이름 | HEX | HSL | Tailwind Class | 용도 |
|------|-----|-----|----------------|------|
| Primary 50 | `#e6f5ff` | - | `bg-primary-50` | 매우 밝은 배경 |
| Primary 100 | `#bfe7ff` | - | `bg-primary-100` | 밝은 배경 |
| Primary 200 | `#8ad0ff` | - | `bg-primary-200` | 호버 배경 (Secondary 버튼) |
| Primary 300 | `#4db8ff` | - | `bg-primary-300` | 강조 배경 |
| Primary 400 | `#16a6ff` | - | `bg-primary-400` | 액센트 |
| Primary 500 | `#007bff` | - | `bg-primary-500` | 주요 색상 |
| **Primary 600** | `#0063d9` | `218 91% 43%` | `bg-primary` / `bg-primary-600` | **기본 Primary** |
| Primary 700 | `#004db3` | - | `bg-primary-700` | 진한 Primary |
| Primary 800 | `#003b8f` | - | `bg-primary-800` | 더 진한 Primary |
| Primary 900 | `#002a6a` | - | `bg-primary-900` | 호버 상태 |
| Primary 950 | `#001947` | - | `bg-primary-950` | 액티브/프레스 상태 |

### 1.2 Primary Light Colors

| 이름 | HEX | Tailwind Class | 용도 |
|------|-----|----------------|------|
| Primary Light 50 | `#f4feff` | `bg-primary-light-50` | 최상위 밝은 배경 |
| Primary Light 100 | `#ebfdff` | `bg-primary-light-100` | 밝은 배경 |
| Primary Light 200 | `#e2fbff` | `bg-primary-light-200` | 서브 배경 |
| Primary Light 300 | `#d1f7ff` | `bg-primary-light-300` | 액센트 배경 |
| Primary Light 500 | `#b3efff` | `bg-primary-light-500` | 기본 라이트 |
| Primary Light 950 | `#91daff` | `bg-primary-light-950` | 가장 진한 라이트 |

### 1.3 Secondary Colors

| 이름 | HEX | Tailwind Class | 용도 |
|------|-----|----------------|------|
| Secondary 50 | `#f5f5ff` | `bg-secondary-50` | 매우 밝은 배경 |
| Secondary 100 | `#e8eaff` | `bg-secondary-100` | 밝은 배경 |
| Secondary 200 | `#d3d6ff` | `bg-secondary-200` | 서브 배경 |
| Secondary 300 | `#b0b2ff` | `bg-secondary-300` | 액센트 |
| Secondary 400 | `#8583ff` | `bg-secondary-400` | 밝은 보라 |
| Secondary 500 | `#5c51ff` | `bg-secondary-500` | 중간 보라 |
| Secondary 600 | `#472ef9` | `bg-secondary-600` | 진한 보라 |
| Secondary 700 | `#391ce5` | `bg-secondary-700` | 더 진한 보라 |
| **Secondary 800** | `#3218cc` | `bg-secondary-800` | **기본 Secondary** |
| Secondary 900 | `#29159d` | `bg-secondary-900` | 어두운 보라 |
| Secondary 950 | `#140a6b` | `bg-secondary-950` | 가장 어두운 보라 |

### 1.4 Semantic Colors

| 이름 | HEX | HSL | Tailwind Class | 용도 |
|------|-----|-----|----------------|------|
| Success | `#28C76F` | `158 64% 52%` | `text-success` | 성공 메시지 |
| Warning | `#FF9F43` | `32 95% 44%` | `text-warning` | 경고 메시지 |
| Info | `#0063d9` | `218 91% 43%` | `text-info` | 정보 메시지 |
| Positive | `#1652cc` | `225 86% 44%` | `text-positive` | 긍정적 변화 |
| **Negative/Destructive** | `#ea2655` | `348 83% 59%` | `text-destructive` / `text-negative` | 에러/삭제 |

### 1.5 Tier Colors (회원 등급)

| 이름 | HEX | Tailwind Class | 용도 |
|------|-----|----------------|------|
| Normal | `#e2e8f0` | `bg-tier-normal` | 일반 회원 |
| Silver | `#c1cad1` | `bg-tier-silver` | 실버 회원 |
| Gold | `#ffb70a` | `bg-tier-gold` | 골드 회원 |
| Platinum | `#64748b` | `bg-tier-platinum` | 플래티넘 회원 |
| Diamond | `#5f9aba` | `bg-tier-diamond` | 다이아몬드 회원 |

### 1.6 Neutral / Gray Scale (Slate)

| 이름 | HEX | HSL | Tailwind Class | 용도 |
|------|-----|-----|----------------|------|
| Slate 50 | `#f8fafc` | `210 40% 98%` | `bg-slate-50` | 최상위 밝은 배경, Accent |
| Slate 100 | `#f1f5f9` | `210 40% 96%` | `bg-slate-100` | Muted 배경, 테이블 헤더 |
| Slate 200 | `#e2e8f0` | `214 32% 91%` | `border-slate-200` | Border, 구분선 |
| Slate 400 | `#94a3b8` | - | `text-slate-400` | Placeholder 텍스트 |
| Slate 500 | `#64748b` | `215 16% 47%` | `text-slate-500` | Muted 텍스트, 레이블 |
| Slate 700 | `#334155` | `215 25% 27%` | `text-slate-700` | 기본 텍스트 |
| Slate 800 | `#1e293b` | `215 28% 17%` | `bg-slate-800` | 다크모드 배경 |

### 1.7 Social Login Colors

| 플랫폼 | Background | Text | Border | Hover | Active |
|--------|------------|------|--------|-------|--------|
| Google | `#ffffff` | `#1e293b` | `#64748b` | `#f8fafc` | `#f1f5f9` |
| Apple | `#000000` | `#ffffff` | transparent | `#1f2937` | `#111827` |
| Facebook | `#1877f2` | `#ffffff` | transparent | `#166fe5` | `#1463d3` |
| Naver | `#03C75A` | `#ffffff` | transparent | `#02B351` | `#029F48` |
| Kakao | `#FEE500` | `#000000` | transparent | `#F5DC00` | `#EBD200` |

### 1.8 Chart Colors

| 이름 | HEX | Tailwind Class | 용도 |
|------|-----|----------------|------|
| Chart 1 | `#0063d9` | `bg-chart-1` | 주요 데이터 |
| Chart 2 | `#FF6B00` | `bg-chart-2` | 보조 데이터 1 |
| Chart 3 | `#28C76F` | `bg-chart-3` | 보조 데이터 2 |
| Chart 4 | `#FF9F43` | `bg-chart-4` | 보조 데이터 3 |
| Chart 5 | `#00CFE8` | `bg-chart-5` | 보조 데이터 4 |

### 1.9 CSS 변수 기반 색상 (Light/Dark Mode)

```css
/* Light Mode */
--background: 0 0% 100%;           /* #FFFFFF */
--foreground: 215 25% 27%;         /* #334155 */
--card: 0 0% 100%;                 /* #FFFFFF */
--card-foreground: 214 31% 91%;    /* #e2e8f0 */
--popover: 0 0% 100%;              /* #FFFFFF */
--popover-foreground: 215 25% 27%; /* #334155 */
--primary: 218 91% 43%;            /* #0063d9 */
--primary-foreground: 0 0% 100%;   /* #FFFFFF */
--secondary: 225 71% 28%;          /* #3218cc */
--muted: 210 40% 96%;              /* #f1f5f9 */
--muted-foreground: 215 16% 47%;   /* #64748b */
--accent: 210 40% 98%;             /* #f8fafc */
--border: 214 32% 91%;             /* #e2e8f0 */
--input: 214 32% 91%;              /* #e2e8f0 */
--ring: 218 91% 43%;               /* #0063d9 */
--destructive: 348 83% 59%;        /* #ea2655 */

/* Dark Mode */
--background: 220 13% 18%;         /* #1e293b */
--foreground: 210 40% 98%;         /* #f8fafc */
--card: 215 28% 17%;               /* #1e293b */
--border: 215 28% 17%;             /* #1e293b */
```

---

## 2. 타이포그래피 (Typography)

### 2.1 폰트 패밀리

| 언어 | 폰트 | Tailwind Class | 용도 |
|------|------|----------------|------|
| 기본 | San Francisco (시스템) | `font-sans` | 기본 영문 텍스트 |
| 한글 | Pretendard | `font-pretendard` | 한국어 텍스트 |
| 다국어 | Noto Sans | `font-noto-sans` | 러시아어, 키르기스어, 몽골어 |

**폰트 정의:**
```css
font-family: 'Pretendard', 'San Francisco', system-ui, sans-serif;
```

### 2.2 폰트 굵기 (Font Weight)

| 이름 | 값 | Tailwind Class | 용도 |
|------|-----|----------------|------|
| Normal | `400` | `font-normal` | 본문 텍스트 |
| Medium | `500` | `font-medium` | 강조 텍스트, 레이블 |
| Semibold | `600` | `font-semibold` | 서브 제목 |
| Bold | `700` | `font-bold` | 제목, 중요 텍스트 |

### 2.3 폰트 크기 스케일

| 이름 | 크기 | Tailwind Class | 용도 |
|------|------|----------------|------|
| xs | `0.75rem` (12px) | `text-xs` | 캡션, 메타 정보 |
| sm | `0.875rem` (14px) | `text-sm` | 보조 텍스트, 레이블 |
| base | `1rem` (16px) | `text-base` | 본문 텍스트 |
| lg | `1.125rem` (18px) | `text-lg` | 강조 본문 |
| xl | `1.25rem` (20px) | `text-xl` | 소제목 |
| 2xl | `1.5rem` (24px) | `text-2xl` | 섹션 제목 |
| 3xl | `1.875rem` (30px) | `text-3xl` | 페이지 제목 |
| 4xl | `2.25rem` (36px) | `text-4xl` | 대형 제목 |

---

## 3. 간격 시스템 (Spacing)

### 3.1 기본 간격 단위

| 이름 | 값 | Tailwind Class | 용도 |
|------|-----|----------------|------|
| 1 | `0.25rem` (4px) | `p-1`, `m-1` | 최소 간격 |
| 1.5 | `0.375rem` (6px) | `p-1.5`, `m-1.5` | 매우 작은 간격 |
| 2 | `0.5rem` (8px) | `p-2`, `m-2` | 작은 간격 |
| 3 | `0.75rem` (12px) | `p-3`, `m-3` | 기본 내부 간격 |
| 3.5 | `0.875rem` (14px) | `p-3.5`, `m-3.5` | 버튼 패딩 |
| 4 | `1rem` (16px) | `p-4`, `m-4` | 표준 간격 |
| 5 | `1.25rem` (20px) | `p-5`, `m-5` | 중간 간격 |
| 6 | `1.5rem` (24px) | `p-6`, `m-6` | 섹션 내부 |
| 8 | `2rem` (32px) | `p-8`, `m-8` | 큰 간격, 컨테이너 패딩 |
| 10 | `2.5rem` (40px) | `p-10`, `m-10` | 섹션 간격 |
| 12 | `3rem` (48px) | `p-12`, `m-12` | 대형 섹션 |
| 14 | `3.5rem` (56px) | `p-14`, `m-14` | 페이지 마진 |

### 3.2 컴포넌트별 간격 규칙

| 컴포넌트 | 패딩 | 마진 |
|----------|------|------|
| 버튼 (기본) | `px-3.5 py-2` | - |
| 카드 | `p-4` ~ `p-6` | `mb-4` ~ `mb-6` |
| 입력 필드 | `px-3.5 py-2` | `mb-4` |
| 섹션 | `py-8` ~ `py-12` | - |
| 컨테이너 | `px-4` (모바일), `px-8` (데스크톱) | - |

---

## 4. 모서리 둥글기 (Border Radius)

| 이름 | 값 | Tailwind Class | 용도 |
|------|-----|----------------|------|
| rounded | `0.25rem` (4px) | `rounded` | 작은 요소 |
| md | `0.375rem` (6px) | `rounded-md` | 버튼, 입력 필드 |
| lg | `0.5rem` (8px) | `rounded-lg` | 카드 |
| xl | `0.625rem` (10px) | `rounded-xl` | 모달, 대화상자 |
| full | `9999px` | `rounded-full` | 원형 버튼, 아바타 |

**CSS 변수:**
```css
--radius: 0.625rem;
--radius-sm: calc(var(--radius) - 4px);
--radius-md: calc(var(--radius) - 2px);
--radius-lg: var(--radius);
--radius-xl: calc(var(--radius) + 4px);
```

---

## 5. 그림자 (Shadows)

| 이름 | Tailwind Class | 용도 |
|------|----------------|------|
| sm | `shadow-sm` | 미세한 입체감 |
| default | `shadow` | 카드, 드롭다운 |
| md | `shadow-md` | 호버 상태 |
| lg | `shadow-lg` | 모달, 팝오버 |
| xl | `shadow-xl` | 플로팅 요소 |

**카드 호버 효과:**
```css
.card:hover {
  @apply shadow-lg;
}
```

---

## 6. 아이콘 (Icons)

### 6.1 아이콘 라이브러리

| 라이브러리 | 용도 | Import |
|------------|------|--------|
| Lucide React | UI 아이콘 | `import { IconName } from 'lucide-react'` |
| flag-icons | 국가 플래그 | CSS import |

### 6.2 아이콘 크기 규칙

| 크기 | 클래스 | 용도 |
|------|--------|------|
| 3 | `w-3 h-3` | 메타 정보, 작은 표시 |
| 4 | `w-4 h-4` | 버튼 내 아이콘, 목록 |
| 5 | `w-5 h-5` | 기본 아이콘 |
| 6 | `w-6 h-6` | 네비게이션, 탭 |
| 8 | `w-8 h-8` | 액션 버튼 |
| 16 | `w-16 h-16` | 빈 상태 아이콘 |

### 6.3 자주 사용하는 아이콘

```tsx
// 차량 관련
import { Gauge, Calendar, Fuel, Settings, MapPin, ImageIcon, ShoppingCart } from 'lucide-react';

// 사용자 액션
import { Heart, Eye, X, Clock, Loader2 } from 'lucide-react';

// 네비게이션
import { ChevronDown, ChevronRight, Search } from 'lucide-react';
```

---

## 7. 공통 컴포넌트

### 7.1 Button

**Variants:**

| Variant | 설명 | 스타일 |
|---------|------|--------|
| `primary` | 주요 액션 | `bg-primary-600 text-white hover:bg-primary-900` |
| `secondary` | 보조 액션 | `bg-primary-50 text-primary border border-primary` |
| `tertiary` | 3차 액션 | `bg-slate-50 text-slate-700 border border-slate-400` |
| `ghost` | 텍스트 버튼 | `text-slate-700 hover:bg-slate-100` |
| `outline` | 외곽선 버튼 | `border border-slate-300 bg-transparent` |
| `link` | 링크 스타일 | `text-primary underline-offset-4` |
| `destructive` | 삭제/위험 액션 | `bg-destructive text-white` |

**Sizes:**

| Size | 높이 | 패딩 | 폰트 |
|------|------|------|------|
| `xsmall` | `h-8` | `px-3` | `text-xs` |
| `sm` | `h-9` | `px-3` | `text-sm` |
| `small` | `h-10` | `px-4` | `text-sm` |
| `default` | `h-10` | `px-4` | `text-sm` |
| `medium` | `h-12` | `px-4` | `text-base` |
| `lg` | `h-11` | `px-8` | `text-base` |
| `large` | `h-14` | `px-6` | `text-lg` |
| `icon` | `h-10 w-10` | `p-0` | - |

**사용 예시:**
```tsx
import { Button } from '@/presentation/components/ui/button';

// Primary 버튼
<Button variant="primary" size="medium">저장하기</Button>

// Secondary 버튼
<Button variant="secondary" size="small">취소</Button>

// 아이콘 버튼
<Button size="icon" variant="ghost">
  <Heart className="w-4 h-4" />
</Button>

// 로딩 상태
<Button disabled>
  <Loader2 className="w-4 h-4 animate-spin mr-2" />
  처리 중...
</Button>
```

**CSS 클래스:**
```css
.btn-primary {
  @apply bg-primary text-white px-3.5 py-2 rounded-md 
         hover:bg-primary-900 active:bg-primary-950 
         transition-colors duration-200 font-medium;
}

.btn-secondary {
  @apply bg-primary-50 text-primary px-3.5 py-2 rounded-md 
         border border-primary hover:bg-primary-100 
         active:bg-primary-200 transition-colors duration-200 font-medium;
}

.btn-tertiary {
  @apply bg-slate-50 text-slate-700 px-3.5 py-2 rounded-md 
         border border-slate-400 hover:bg-slate-100 
         active:bg-slate-200 transition-colors duration-200 font-medium;
}

.btn-ghost {
  @apply text-slate-700 px-2 py-1 gap-1 
         hover:bg-slate-100 active:bg-slate-200 
         transition-colors duration-200;
}
```

---

### 7.2 Input / TextField

**Variants:**

| Variant | 설명 | 스타일 |
|---------|------|--------|
| `default` | 기본 입력 | `border-slate-500 focus:border-primary` |
| `error` | 에러 상태 | `border-destructive focus:border-destructive` |
| `disabled` | 비활성화 | `bg-slate-100 border-slate-200 cursor-not-allowed` |

**Sizes:**

| Size | 높이 | 패딩 | 폰트 |
|------|------|------|------|
| `xsmall` | `h-8` | `px-2` | `text-xs` |
| `small` | `h-10` | `px-3` | `text-sm` |
| `medium` | `h-12` | `px-4` | `text-base` |
| `large` | `h-14` | `px-6` | `text-lg` |

**사용 예시:**
```tsx
import { Input } from '@/presentation/components/ui/input';

// 기본 입력
<Input 
  type="text" 
  placeholder="검색어를 입력하세요" 
  className="input-default"
/>

// 에러 상태
<Input 
  type="email" 
  className="input-error" 
  aria-invalid="true"
/>

// 비활성화
<Input disabled className="input-disabled" />
```

**CSS 클래스:**
```css
.input-default {
  @apply bg-white border border-slate-500 text-slate-700 
         placeholder:text-slate-400 px-3.5 py-2 rounded-md 
         focus:border-primary focus:ring-1 focus:ring-primary 
         transition-colors duration-200;
}

.input-error {
  @apply bg-white border border-destructive text-slate-700 
         placeholder:text-slate-400 px-3.5 py-2 rounded-md 
         focus:border-destructive focus:ring-1 focus:ring-destructive 
         transition-colors duration-200;
}

.input-disabled {
  @apply bg-slate-100 border border-slate-200 text-slate-400 
         cursor-not-allowed;
}
```

---

### 7.3 Card

**Variants:**

| Variant | 설명 | 용도 |
|---------|------|------|
| `default` | 기본 카드 | 일반 콘텐츠 |
| `compact` | 작은 카드 | 목록 아이템 |
| `detailed` | 상세 카드 | 상세 정보 |
| `search` | 검색 결과 | 검색 목록 |
| `cart` | 장바구니 | 장바구니 아이템 |

**사용 예시:**
```tsx
import { Card, CardContent } from '@/presentation/components/ui/card';

<Card className="group cursor-pointer transition-all duration-200 
                 hover:shadow-lg overflow-hidden border border-gray-200 
                 hover:border-blue-300">
  <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
    <Image src={imageUrl} alt={title} fill className="object-cover" />
  </div>
  <CardContent className="p-4">
    <h3 className="font-semibold text-lg">{title}</h3>
    <p className="text-sm text-gray-600">{description}</p>
  </CardContent>
</Card>
```

**카드 스타일 클래스:**
```css
/* 기본 카드 */
.card-default {
  @apply group cursor-pointer transition-all duration-200 
         hover:shadow-lg overflow-hidden border border-gray-200 
         hover:border-blue-300 hover:scale-[1.02];
}

/* 콤팩트 카드 */
.card-compact {
  @apply py-0 max-w-sm;
}

/* 상세 카드 */
.card-detailed {
  @apply py-0 lg:flex lg:flex-row hover:scale-[1.01];
}

/* 장바구니 카드 */
.card-cart {
  @apply py-0 border-orange-200 hover:border-orange-300;
}
```

---

### 7.4 Badge

**Variants:**

| Variant | 스타일 | 용도 |
|---------|--------|------|
| `default` | 기본 배지 | 일반 상태 |
| `secondary` | `bg-white/90` | 이미지 위 오버레이 |
| `outline` | 외곽선 | 페이지 정보 |
| `destructive` | 빨간색 | 에러/경고 |

**Tier Badge:**
```tsx
// 티어 배지 스타일
<Badge className="tier-normal">Normal</Badge>
<Badge className="tier-silver">Silver</Badge>
<Badge className="tier-gold">Gold</Badge>
<Badge className="tier-platinum">Platinum</Badge>
<Badge className="tier-diamond">Diamond</Badge>
```

**CSS 클래스:**
```css
.tier-normal {
  @apply bg-tier-normal text-slate-700;
}

.tier-silver {
  @apply bg-tier-silver text-slate-700;
}

.tier-gold {
  @apply bg-tier-gold text-white;
}

.tier-platinum {
  @apply bg-tier-platinum text-white;
}

.tier-diamond {
  @apply bg-tier-diamond text-white;
}
```

---

### 7.5 Toast / Alert

**Toast 타입:**

| 타입 | 메서드 | 기본 지속시간 |
|------|--------|--------------|
| Success | `toast.success()` | 4초 |
| Error | `toast.error()` | 6초 |
| Warning | `toast.warning()` | 5초 |
| Info | `toast.info()` | 4초 |
| Loading | `toast.loading()` | 무제한 |

**사용 예시:**
```tsx
import { useToastNotifications } from '@/presentation/hooks/use-toast-notification';

const { showSuccess, showError, predefined } = useToastNotifications();

// 커스텀 메시지
showSuccess('저장되었습니다');
showError('오류가 발생했습니다', {
  description: '다시 시도해주세요',
  action: {
    label: '재시도',
    onClick: () => retry()
  }
});

// 미리 정의된 메시지
predefined.signInSuccess();
predefined.networkError();
predefined.fileUploadSuccess('document.pdf');
```

---

### 7.6 AlertDialog

**사용 예시:**
```tsx
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/presentation/components/ui/alert-dialog';

<AlertDialog open={showDialog} onOpenChange={setShowDialog}>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>삭제하시겠습니까?</AlertDialogTitle>
      <AlertDialogDescription>
        이 작업은 되돌릴 수 없습니다.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>취소</AlertDialogCancel>
      <AlertDialogAction 
        onClick={handleDelete}
        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
      >
        삭제
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

---

### 7.7 Toggle / Checkbox

**Toggle Sizes:**

| Size | 클래스 |
|------|--------|
| Large | `toggle-large` (w-10 h-6) |
| Medium | `toggle-medium` (w-8 h-5) |

**Checkbox Sizes:**

| Size | 클래스 |
|------|--------|
| Large | `checkbox-large` (w-6 h-6) |
| Medium | `checkbox-medium` (w-5 h-5) |

**CSS 클래스:**
```css
.toggle-large {
  @apply w-10 h-6 rounded-full transition-colors duration-200;
}

.toggle-medium {
  @apply w-8 h-5 rounded-full transition-colors duration-200;
}

.toggle-active {
  @apply bg-primary;
}

.toggle-inactive {
  @apply bg-slate-400;
}

.checkbox-large {
  @apply w-6 h-6 rounded border-2 border-slate-400 
         checked:bg-primary checked:border-primary;
}

.checkbox-medium {
  @apply w-5 h-5 rounded border-2 border-slate-400 
         checked:bg-primary checked:border-primary;
}
```

---

### 7.8 Pagination

**사용 예시:**
```tsx
<div className="flex items-center justify-center space-x-2">
  <Button variant="outline" size="sm" disabled={currentPage === 0}>
    이전
  </Button>
  
  {pages.map((pageNum) => (
    <Button
      key={pageNum}
      variant={pageNum === currentPage ? 'default' : 'outline'}
      size="sm"
      onClick={() => onPageChange(pageNum)}
      className={pageNum === currentPage ? 'bg-blue-600' : ''}
    >
      {pageNum + 1}
    </Button>
  ))}
  
  <Button variant="outline" size="sm" disabled={currentPage >= totalPages - 1}>
    다음
  </Button>
</div>
```

**CSS 클래스:**
```css
.pagination-item {
  @apply bg-white text-slate-700 px-1.5 py-1 rounded-lg border 
         hover:bg-slate-100 active:bg-slate-200 
         transition-colors duration-200;
}

.pagination-active {
  @apply bg-primary text-white;
}
```

---

### 7.9 Table

**CSS 클래스:**
```css
.table-header {
  @apply bg-slate-100 border border-slate-200 px-4 py-2;
}

.table-cell {
  @apply bg-white border border-slate-200 px-4 py-2;
}
```

**사용 예시:**
```tsx
<table className="w-full border-collapse">
  <thead>
    <tr>
      <th className="table-header text-left">이름</th>
      <th className="table-header text-left">상태</th>
      <th className="table-header text-right">가격</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td className="table-cell">차량명</td>
      <td className="table-cell">판매중</td>
      <td className="table-cell text-right">₩10,000,000</td>
    </tr>
  </tbody>
</table>
```

---

## 8. 레이아웃

### 8.1 컨테이너

| 속성 | 값 | 설명 |
|------|-----|------|
| 최대 너비 | `1200px` | 데스크톱 기준 |
| 좌우 패딩 | `2rem` (32px) | 데스크톱 |
| 좌우 패딩 | `1rem` (16px) | 모바일 |

**CSS:**
```css
.container {
  width: 100%;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 2rem;
  padding-right: 2rem;
}

@media (max-width: 640px) {
  .container {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}
```

### 8.2 반응형 브레이크포인트

| 이름 | 크기 | Tailwind Prefix |
|------|------|-----------------|
| xs | `480px` | `xs:` |
| sm | `768px` | `sm:` |
| md | `768px` | `md:` |
| lg | `1024px` | `lg:` |

**최대 너비:**
```typescript
maxWidth: {
  'screen-xs': '480px',
  'screen-md': '768px',
  'screen-lg': '1024px',
}
```

### 8.3 그리드 시스템

```tsx
// 기본 그리드
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* 아이템 */}
</div>

// 사이드바 레이아웃
<div className="flex">
  <aside className="w-64 shrink-0">사이드바</aside>
  <main className="flex-1">메인 콘텐츠</main>
</div>

// 차량 그리드
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
  {vehicles.map(vehicle => <VehicleCard key={vehicle.id} />)}
</div>
```

---

## 9. 애니메이션 / 트랜지션

### 9.1 기본 트랜지션

| 속성 | 값 | Tailwind Class |
|------|-----|----------------|
| Duration | `200ms` | `duration-200` |
| Property | `colors` | `transition-colors` |
| Property | `all` | `transition-all` |
| Property | `transform` | `transition-transform` |

### 9.2 호버 효과

```css
/* 카드 호버 */
.card-hover {
  @apply transition-all duration-200 hover:shadow-lg hover:scale-[1.02];
}

/* 이미지 줌 */
.image-zoom {
  @apply transition-transform duration-200 group-hover:scale-105;
}

/* 버튼 상태 */
.btn-transition {
  @apply transition-colors duration-200;
}
```

### 9.3 Keyframe 애니메이션

```css
/* 페이드 인 */
.fade-in {
  animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* 아코디언 */
@keyframes accordion-down {
  from { height: 0; }
  to { height: var(--radix-accordion-content-height); }
}

@keyframes accordion-up {
  from { height: var(--radix-accordion-content-height); }
  to { height: 0; }
}
```

**Tailwind 애니메이션:**
```typescript
animation: {
  'accordion-down': 'accordion-down 0.2s ease-out',
  'accordion-up': 'accordion-up 0.2s ease-out',
}
```

---

## 10. 유틸리티 함수

### 10.1 cn 함수 (클래스 병합)

```typescript
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 사용 예시
<div className={cn(
  'base-class',
  isActive && 'active-class',
  variant === 'primary' && 'primary-class'
)}>
```

### 10.2 스타일 생성 함수

```typescript
// 버튼 스타일 생성
import { getButtonStyles } from '@/configs/design/design-utils';

const buttonClass = getButtonStyles('primary', 'medium');
// 결과: "inline-flex items-center justify-center font-medium rounded-md transition-colors duration-200 ... bg-primary-600 text-white hover:bg-primary-900 active:bg-primary-950 h-12 px-4 text-base"

// 입력 스타일 생성
import { getInputStyles } from '@/configs/design/design-utils';

const inputClass = getInputStyles('default', 'medium');

// 티어 배지 스타일 생성
import { getTierBadgeStyles } from '@/configs/design/design-utils';

const badgeClass = getTierBadgeStyles('gold');
```

### 10.3 색상 접근자

```typescript
import { getColor } from '@/configs/design/design-utils';

// Primary 색상
getColor.primary(600);  // '#0063d9'
getColor.primary();     // 기본값 '#0063d9'

// Secondary 색상
getColor.secondary(800); // '#3218cc'

// 티어 색상
getColor.tier('gold');   // '#ffb70a'

// 시맨틱 색상
getColor.semantic.button.primary.bg; // '#0063d9'
```

---

## 11. 다크 모드 지원

프로젝트는 CSS 변수 기반의 다크 모드를 지원합니다.

### 11.1 다크 모드 토글

```typescript
// dark 클래스 기반
<html className="dark">
  {/* 다크 모드 적용 */}
</html>
```

### 11.2 다크 모드 스타일링

```tsx
// Tailwind 다크 모드 클래스 사용
<div className="bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-100">
  콘텐츠
</div>

// 조건부 스타일링
<Card className={cn(
  'border-gray-200',
  'dark:border-gray-700 dark:bg-gray-800'
)}>
```

---

## 12. 국제화 (i18n) 지원 언어

| 코드 | 언어 | 폰트 |
|------|------|------|
| `ko` | 한국어 | Pretendard |
| `en` | 영어 | San Francisco |
| `ru` | 러시아어 | Noto Sans |
| `ky` | 키르기스어 | Noto Sans |
| `mn` | 몽골어 | Noto Sans |

---

## 13. 접근성 (Accessibility)

### 13.1 포커스 스타일

```css
* {
  @apply outline-ring/50;
}

/* 포커스 가시성 */
.focus-visible:outline-none
.focus-visible:ring-2
.focus-visible:ring-ring
.focus-visible:ring-offset-2
```

### 13.2 스크린 리더 지원

```tsx
// aria 레이블 사용
<Button aria-label={t('buttons.addToFavorites')}>
  <Heart className="w-4 h-4" />
</Button>

// role 속성
<div role="tree">{/* 트리 구조 */}</div>
<div role="status" aria-live="polite">{/* 상태 메시지 */}</div>

// 로딩 상태
<div role="status" aria-live="polite">
  {isLoading && '로딩 중...'}
</div>
```

---

## 14. 파일 구조

```
src/
├── configs/
│   └── design/
│       ├── design-tokens.ts    # 색상, 간격, 폰트 등 기본 토큰
│       └── design-utils.ts     # 스타일 유틸리티 함수
├── presentation/
│   ├── components/
│   │   ├── ui/                 # shadcn/ui 기본 컴포넌트
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── alert-dialog.tsx
│   │   │   └── ...
│   │   ├── shared/             # 공유 컴포넌트
│   │   │   ├── vehicle-card.tsx
│   │   │   ├── vehicle-grid.tsx
│   │   │   └── ...
│   │   └── forms/              # 폼 컴포넌트
│   ├── hooks/                  # 커스텀 훅
│   │   └── use-toast-notification.ts
│   └── lib/
│       └── utils.ts            # cn 함수 등
├── app/
│   └── globals.css             # 전역 스타일, CSS 변수
└── tailwind.config.ts          # Tailwind 설정
```

---

## 변경 이력

| 날짜 | 버전 | 변경 내용 |
|------|------|----------|
| 2024-12 | 1.0.0 | 초기 문서 작성 |

---

## 참고 링크

- [Tailwind CSS 공식 문서](https://tailwindcss.com/docs)
- [shadcn/ui 컴포넌트](https://ui.shadcn.com/)
- [Radix UI Primitives](https://www.radix-ui.com/)
- [Lucide Icons](https://lucide.dev/)