# STYLEHAUS - 의류 쇼핑몰 프로젝트 문서

## 1. 프로젝트 개요

STYLEHAUS는 모던 의류 쇼핑몰 프론트엔드 애플리케이션입니다. 아우터, 상의, 하의, 원피스, 액세서리, 신발 총 6개 카테고리에 걸쳐 16개 상품을 제공하며, 상품 탐색부터 장바구니, 위시리스트, 주문/결제, 마이페이지까지 전체 쇼핑 플로우를 프론트엔드 단독으로 구현합니다.

- **프로젝트 유형**: 프론트엔드 중심 SPA (Single Page Application)
- **프로젝트 수준**: Dynamic (상태 관리가 필요한 단일 애플리케이션)
- **대상 언어**: 한국어 (UI 전체 한국어 로컬라이제이션 적용)
- **데이터 소스**: 인메모리 데모 데이터 (외부 데이터베이스 없음)
- **프로젝트 경로**: `/home/ssm-user/ecommerce`

### 주요 기능

| 기능 | 설명 |
|------|------|
| 홈페이지 | 히어로 배너 자동 회전, 카테고리 그리드, 추천 상품, 프로모션 배너, 신상품 |
| 상품 목록 | 카테고리/가격 필터, 5종 정렬, 그리드 레이아웃 토글 |
| 상품 상세 | 이미지 갤러리, 색상/사이즈 선택, 수량 조절, 장바구니 담기 |
| 장바구니 | 수량 변경, 상품 삭제, 주문 요약, 무료배송 안내 |
| 위시리스트 | 하트 토글로 상품 저장/제거 |
| 인증 | 로그인/회원가입 탭 전환, 데모 계정 지원 |
| 주문/결제 | 배송지 입력, 결제 수단 선택, 주문 완료 화면 |
| 마이페이지 | 주문 내역 조회, 회원 정보 관리 |
| 검색 | 상품명, 설명, 카테고리, 태그 기반 키워드 검색 |

---

## 2. 기술 스택

### 핵심 프레임워크 및 라이브러리

| 기술 | 버전 | 용도 |
|------|------|------|
| Next.js | 16.1.6 | React 프레임워크 (App Router) |
| React | 19.2.4 | UI 라이브러리 |
| TypeScript | 5.9.3 | 정적 타입 시스템 |
| Tailwind CSS | 4.1.18 | 유틸리티 퍼스트 CSS |
| Zustand | 5.0.11 | 클라이언트 상태 관리 |
| Lucide React | 0.564.0 | 아이콘 라이브러리 |

### 개발 도구

| 기술 | 버전 | 용도 |
|------|------|------|
| @tailwindcss/postcss | 4.1.18 | Tailwind CSS v4 PostCSS 플러그인 |
| PostCSS | 8.5.6 | CSS 후처리 |
| Autoprefixer | 10.4.24 | CSS 벤더 프리픽스 자동 추가 |

### 기술 선택 근거

- **Next.js App Router**: 파일 기반 라우팅, 서버/클라이언트 컴포넌트 분리, Image 최적화 내장
- **Tailwind CSS v4**: `@theme` 디렉티브 기반 커스텀 디자인 토큰, 별도 설정 파일 불필요
- **Zustand**: 보일러플레이트 최소화, React 외부에서도 상태 접근 가능, 번들 크기 작음
- **Lucide React**: 트리쉐이킹 지원, 일관된 아이콘 디자인

---

## 3. 프로젝트 구조

```
ecommerce/
├── package.json                    # 프로젝트 의존성 및 스크립트
├── tsconfig.json                   # TypeScript 설정 (strict 모드)
├── next.config.ts                  # Next.js 설정 (이미지 도메인)
├── postcss.config.mjs              # PostCSS 설정 (Tailwind v4)
├── next-env.d.ts                   # Next.js 타입 선언
├── PROJECT.md                      # 프로젝트 문서 (현재 파일)
│
└── src/
    ├── types/
    │   └── index.ts                # 전체 TypeScript 인터페이스 정의
    │
    ├── data/
    │   ├── products.ts             # 카테고리(6), 상품(16), 히어로 배너(3)
    │   └── orders.ts               # 데모 주문 데이터(3)
    │
    ├── lib/
    │   ├── utils.ts                # 유틸리티 함수 (가격 포맷, 날짜, 상태 라벨 등)
    │   └── store.ts                # Zustand 스토어 (Cart, Wishlist, Auth)
    │
    ├── components/
    │   ├── layout/
    │   │   ├── Header.tsx          # 글로벌 헤더 (네비게이션, 검색, 아이콘)
    │   │   └── Footer.tsx          # 글로벌 푸터 (4컬럼 레이아웃)
    │   │
    │   ├── home/
    │   │   ├── HeroBanner.tsx      # 자동 회전 히어로 배너 (5초 간격)
    │   │   ├── CategoryGrid.tsx    # 6개 카테고리 이미지 그리드
    │   │   ├── FeaturedProducts.tsx # 추천 상품 그리드
    │   │   ├── NewArrivals.tsx     # 신상품 그리드
    │   │   └── PromoBanner.tsx     # 2단 프로모션 배너
    │   │
    │   └── product/
    │       └── ProductCard.tsx     # 재사용 상품 카드 컴포넌트
    │
    └── app/
        ├── layout.tsx              # 루트 레이아웃 (lang="ko", Header+Footer)
        ├── globals.css             # 글로벌 스타일, Tailwind 테마, 애니메이션
        ├── page.tsx                # 홈페이지
        ├── products/
        │   └── page.tsx            # 상품 목록 (필터/정렬)
        ├── product/
        │   └── [slug]/
        │       └── page.tsx        # 상품 상세 (동적 라우트)
        ├── cart/
        │   └── page.tsx            # 장바구니
        ├── wishlist/
        │   └── page.tsx            # 위시리스트
        ├── auth/
        │   └── page.tsx            # 로그인/회원가입
        ├── checkout/
        │   └── page.tsx            # 주문/결제
        ├── mypage/
        │   └── page.tsx            # 마이페이지
        └── search/
            └── page.tsx            # 검색 결과
```

**총 소스 파일**: 24개 (TypeScript/TSX 23개, CSS 1개)

---

## 4. 아키텍처

### 전체 구조

```
┌─────────────────────────────────────────────────────┐
│                    App Router (Next.js)              │
│  ┌───────────────────────────────────────────────┐  │
│  │              Root Layout (layout.tsx)          │  │
│  │  ┌─────────┐  ┌───────────┐  ┌────────────┐  │  │
│  │  │ Header  │  │   Main    │  │   Footer   │  │  │
│  │  │(client) │  │ (pages)   │  │  (server)  │  │  │
│  │  └─────────┘  └───────────┘  └────────────┘  │  │
│  └───────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────┤
│                  State Layer (Zustand)               │
│  ┌──────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │CartStore │  │WishlistStore │  │  AuthStore   │  │
│  └──────────┘  └──────────────┘  └──────────────┘  │
├─────────────────────────────────────────────────────┤
│                   Data Layer (In-Memory)             │
│  ┌────────────────┐  ┌────────────────────────┐     │
│  │  products.ts   │  │      orders.ts         │     │
│  │ (카테고리/상품/  │  │  (데모 주문 데이터)     │     │
│  │  히어로 배너)   │  │                        │     │
│  └────────────────┘  └────────────────────────┘     │
├─────────────────────────────────────────────────────┤
│                   Utility Layer                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  utils.ts (가격 포맷, 날짜, 상태, 주문 ID)    │   │
│  └──────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

### 렌더링 전략

| 컴포넌트 유형 | 렌더링 방식 | 해당 파일 |
|-------------|------------|----------|
| Root Layout | Server Component | `layout.tsx` |
| Footer | Server Component | `Footer.tsx` |
| CategoryGrid | Server Component | `CategoryGrid.tsx` |
| Header | Client Component (`"use client"`) | `Header.tsx` |
| 모든 Page 컴포넌트 | Client Component (`"use client"`) | 각 `page.tsx` |
| Home 섹션 컴포넌트 | Client Component (`"use client"`) | `HeroBanner.tsx`, `FeaturedProducts.tsx`, `NewArrivals.tsx` |
| ProductCard | Client Component (`"use client"`) | `ProductCard.tsx` |

대부분의 페이지가 Zustand 스토어에 접근하거나 `useState`, `useSearchParams` 등 클라이언트 훅을 사용하므로 `"use client"` 디렉티브로 선언되어 있습니다.

### Suspense 경계

`useSearchParams()`를 사용하는 컴포넌트는 `<Suspense>` 경계로 감싸서 하이드레이션 문제를 방지합니다.

```tsx
// src/app/products/page.tsx
export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-8">불러오는 중...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
```

이 패턴은 `products/page.tsx`와 `search/page.tsx`에 적용되어 있습니다.

---

## 5. 데이터 모델

### 타입 정의 (`src/types/index.ts`)

전체 프로젝트에서 사용하는 TypeScript 인터페이스가 하나의 파일에 정의되어 있습니다.

#### Product (상품)

```typescript
export interface Product {
  id: string;          // "prod-1" ~ "prod-16"
  name: string;        // 한국어 상품명 (예: "울 블렌드 오버코트")
  slug: string;        // URL용 영문 슬러그 (예: "wool-blend-overcoat")
  description: string; // 한국어 상품 설명
  price: number;       // 판매 가격 (원, 예: 289000)
  originalPrice?: number; // 정가 (할인 상품의 경우)
  images: string[];    // Unsplash 이미지 URL 배열
  category: Category;  // 소속 카테고리 객체
  categoryId: string;  // 카테고리 ID
  sizes: Size[];       // 선택 가능한 사이즈 배열
  colors: Color[];     // 선택 가능한 색상 배열
  tags: string[];      // 태그 (예: ["베스트셀러", "겨울"])
  rating: number;      // 평점 (4.1 ~ 4.9)
  reviewCount: number; // 리뷰 수
  inStock: boolean;    // 재고 여부
  isNew: boolean;      // 신상품 여부
  isFeatured: boolean; // 추천 상품 여부
  createdAt: string;   // 등록일 (ISO date)
}
```

#### Category (카테고리)

```typescript
export interface Category {
  id: string;          // "cat-1" ~ "cat-6"
  name: string;        // 한국어 카테고리명 (예: "아우터")
  slug: string;        // URL용 영문 슬러그 (예: "outerwear")
  description: string; // 한국어 설명
  image: string;       // 카테고리 대표 이미지
  parentId?: string;   // 부모 카테고리 (현재 미사용)
}
```

#### Size / Color (사이즈 / 색상)

```typescript
export interface Size {
  label: string;     // 표시용 (예: "S", "M", "L", "230", "FREE")
  value: string;     // 값 (예: "s", "m", "l", "230", "one-size")
  available: boolean; // 재고 여부
}

export interface Color {
  name: string;      // 한국어 색상명 (예: "블랙", "카멜")
  value: string;     // 값 (예: "black", "camel")
  hex: string;       // HEX 색상 코드 (예: "#000000")
  available: boolean; // 재고 여부
}
```

#### CartItem / WishlistItem (장바구니 / 위시리스트)

```typescript
export interface CartItem {
  product: Product;      // 상품 객체 참조
  quantity: number;      // 수량
  selectedSize: string;  // 선택한 사이즈
  selectedColor: string; // 선택한 색상
}

export interface WishlistItem {
  productId: string; // 상품 ID
  addedAt: string;   // 추가 일시
}
```

#### User / Address (사용자 / 주소)

```typescript
export interface User {
  id: string;
  email: string;
  name: string;        // 한국어 이름 (예: "김서연")
  phone?: string;      // 전화번호 (예: "010-1234-5678")
  address?: Address;
  createdAt: string;
}

export interface Address {
  zipCode: string;   // 우편번호 (예: "06100")
  city: string;      // 시/도 (예: "서울특별시")
  district: string;  // 시/군/구 (예: "강남구")
  street: string;    // 도로명 주소 (예: "테헤란로 123")
  detail: string;    // 상세 주소 (예: "아파트 1501호")
}
```

#### Order / OrderItem (주문)

```typescript
export interface Order {
  id: string;                 // 주문번호 (예: "ORD-20260201-001")
  userId: string;
  items: OrderItem[];
  shippingAddress: Address;
  status: OrderStatus;        // "pending" | "confirmed" | "shipping" | "delivered" | "cancelled"
  totalAmount: number;        // 총 결제 금액
  shippingFee: number;        // 배송비
  paymentMethod: string;      // "신용카드" | "무통장입금"
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
}
```

#### 기타 타입

```typescript
export type OrderStatus = "pending" | "confirmed" | "shipping" | "delivered" | "cancelled";

export type SortOption = "newest" | "price-low" | "price-high" | "popular" | "rating";

export interface FilterOptions {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  sortBy?: SortOption;
  search?: string;
}

export interface HeroBanner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
  buttonText: string;
}
```

### 데이터 현황

| 데이터 | 수량 | 위치 |
|-------|------|------|
| 카테고리 | 6개 (아우터, 상의, 하의, 원피스, 액세서리, 신발) | `src/data/products.ts` |
| 상품 | 16개 (prod-1 ~ prod-16) | `src/data/products.ts` |
| 히어로 배너 | 3개 | `src/data/products.ts` |
| 데모 주문 | 3개 (배송완료, 배송중, 주문확인) | `src/data/orders.ts` |
| 데모 사용자 | 1명 (김서연, demo@stylehaus.com) | `src/lib/store.ts` |

---

## 6. 페이지/라우트 구조

Next.js App Router의 파일 기반 라우팅을 사용합니다.

| 경로 | 파일 | 렌더링 | 설명 |
|------|------|--------|------|
| `/` | `app/page.tsx` | Server | 홈페이지 (5개 섹션 조합) |
| `/products` | `app/products/page.tsx` | Client | 상품 목록 (필터/정렬) |
| `/products?category=outerwear` | `app/products/page.tsx` | Client | 카테고리별 상품 목록 |
| `/product/[slug]` | `app/product/[slug]/page.tsx` | Client | 상품 상세 (동적 라우트) |
| `/cart` | `app/cart/page.tsx` | Client | 장바구니 |
| `/wishlist` | `app/wishlist/page.tsx` | Client | 위시리스트 |
| `/auth` | `app/auth/page.tsx` | Client | 로그인/회원가입 |
| `/checkout` | `app/checkout/page.tsx` | Client | 주문/결제 |
| `/mypage` | `app/mypage/page.tsx` | Client | 마이페이지 |
| `/search` | `app/search/page.tsx` | Client | 검색 결과 |
| `/search?q=겨울` | `app/search/page.tsx` | Client | 키워드 검색 결과 |

### 라우트 흐름 다이어그램

```
홈(/) ─┬─> 카테고리 그리드 ──> 상품 목록(/products?category=...)
       ├─> 추천 상품 ─────────> 상품 상세(/product/[slug])
       ├─> 신상품 ────────────> 상품 상세(/product/[slug])
       └─> 프로모션 배너 ────> 상품 목록 / 인증

상품 상세 ──> 장바구니 담기 ──> 장바구니(/cart) ──> 주문/결제(/checkout) ──> 주문 완료
상품 상세 ──> 위시리스트 토글
헤더 ──> 검색(/search?q=...) ──> 상품 상세(/product/[slug])
헤더 ──> 로그인(/auth) ──> 마이페이지(/mypage)
```

---

## 7. 컴포넌트 구조

### 레이아웃 컴포넌트

#### Header (`src/components/layout/Header.tsx`)
- **타입**: Client Component
- **상태**: `isMenuOpen`, `isSearchOpen`, `searchQuery` (useState)
- **스토어 연결**: CartStore (아이템 수), WishlistStore (아이템 수), AuthStore (인증 상태)
- **구성 요소**:
  - 상단 프로모션 바 ("10만원 이상 구매 시 무료배송 | 신규 회원 10% 웰컴 쿠폰 지급")
  - 로고 + 데스크톱 네비게이션 (전체 상품, 카테고리 5개)
  - 아이콘 그룹 (검색, 위시리스트, 장바구니, 사용자) + 배지
  - 확장형 검색바 (애니메이션)
  - 모바일 햄버거 메뉴 (lg 미만에서 표시)

#### Footer (`src/components/layout/Footer.tsx`)
- **타입**: Server Component
- **구성 요소**: 4컬럼 (브랜드 소개, 쇼핑 링크, 고객센터, 뉴스레터 구독)
- 하단 저작권 + 정책 링크

### 홈 컴포넌트

| 컴포넌트 | 파일 | 타입 | 설명 |
|---------|------|------|------|
| HeroBanner | `home/HeroBanner.tsx` | Client | 5초 간격 자동 회전, 이전/다음 화살표, 도트 네비게이션 |
| CategoryGrid | `home/CategoryGrid.tsx` | Server | 6개 카테고리 이미지 그리드, 호버 시 확대 |
| FeaturedProducts | `home/FeaturedProducts.tsx` | Client | `isFeatured` 필터 상품 그리드 |
| NewArrivals | `home/NewArrivals.tsx` | Client | `isNew` 필터 + 최신순 정렬 상품 그리드 |
| PromoBanner | `home/PromoBanner.tsx` | Server | 2단 프로모션 카드 (겨울 세일 + 멤버십) |

### 상품 컴포넌트

#### ProductCard (`src/components/product/ProductCard.tsx`)
- **타입**: Client Component
- **재사용**: 상품 목록, 추천 상품, 신상품, 위시리스트, 검색 결과, 연관 상품
- **기능**:
  - 3:4 비율 이미지 + 호버 확대 효과
  - NEW 배지 / 할인율 배지
  - 위시리스트 하트 토글 (WishlistStore 연결)
  - 카테고리명, 상품명, 별점, 가격 (할인 시 원가 취소선)
  - 색상 스와치 (최대 4개 + 추가 표시)

```tsx
<ProductCard product={product} />
```

---

## 8. 디자인 시스템

### 컬러 토큰

Tailwind CSS v4의 `@theme` 디렉티브로 `globals.css`에 정의되어 있습니다.

```css
@theme {
  --color-primary: #1a1a2e;       /* 메인 텍스트, 네비게이션, 버튼 배경 */
  --color-primary-light: #2d2d44; /* 버튼 호버 상태 */
  --color-accent: #c9a96e;        /* 강조색, CTA, 별점, 링크 */
  --color-accent-light: #ddc08e;  /* 강조색 호버 상태 */
  --color-surface: #fafafa;       /* 배경, 섹션 구분, 호버 상태 */
  --color-surface-dark: #f0f0f0;  /* 어두운 배경 영역 */
  --color-muted: #6b7280;         /* 보조 텍스트 */
  --color-border: #e5e7eb;        /* 테두리, 구분선 */
}
```

Tailwind 유틸리티 클래스에서 `text-primary`, `bg-accent`, `border-border` 등으로 직접 사용합니다.

### 타이포그래피

- **폰트**: 시스템 폰트 스택 (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`)
- **트래킹**: `tracking-widest` (로고, 브랜드명), `tracking-wide` (네비게이션), `tracking-tight` (섹션 제목)
- **텍스트 크기**: Tailwind 기본 스케일 사용 (`text-xs` ~ `text-6xl`)

### 반응형 브레이크포인트

Tailwind CSS 기본 브레이크포인트를 사용합니다.

| 브레이크포인트 | 크기 | 적용 예시 |
|-------------|------|----------|
| `sm` | 640px | 폰트 크기 증가, 패딩 조정 |
| `md` | 768px | 2~3열 그리드 |
| `lg` | 1024px | 4~6열 그리드, 사이드바 표시 |

**최대 폭**: `max-w-7xl` (1280px)로 콘텐츠 영역을 제한합니다.

### 애니메이션

```css
/* 페이드 인 (배너 전환, 메뉴 열림) */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in { animation: fadeIn 0.6s ease-out; }

/* 슬라이드 업 */
@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-slide-up { animation: slideUp 0.5s ease-out; }
```

### 전역 트랜지션

모든 요소에 색상 관련 속성(`color`, `background-color`, `border-color`, `opacity`, `transform` 등)에 대해 150ms `cubic-bezier(0.4, 0, 0.2, 1)` 트랜지션이 자동 적용됩니다.

### 공통 UI 패턴

| 패턴 | 클래스 예시 | 사용처 |
|------|-----------|-------|
| 카드 | `bg-white border border-border rounded-xl p-6` | 장바구니 아이템, 주문 내역, 결제 폼 |
| 기본 버튼 | `bg-primary text-white rounded-lg font-semibold text-sm hover:bg-primary-light` | CTA 버튼 전반 |
| 액센트 버튼 | `bg-accent text-primary rounded-full hover:bg-accent-light` | 프로모션, 뉴스레터 |
| 입력 필드 | `border border-border rounded-lg text-sm focus:ring-2 focus:ring-accent/30 focus:border-accent` | 검색, 폼 전체 |
| 배지 | `bg-primary text-white text-[10px] font-bold px-2 py-1 rounded` | NEW 배지 |
| 할인 배지 | `bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded` | 할인율 표시 |
| 상태 배지 | `px-3 py-1 rounded-full text-xs font-medium` + 상태별 색상 | 주문 상태 |

---

## 9. 상태 관리

Zustand를 사용하여 3개의 독립적인 스토어를 운영합니다. 모든 스토어는 `src/lib/store.ts`에 정의되어 있습니다.

### CartStore (장바구니)

```typescript
interface CartStore {
  items: CartItem[];
  addItem: (product: Product, size: string, color: string) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  getShippingFee: () => number;
}
```

**핵심 로직**:
- 동일 상품+사이즈+색상 조합이 이미 있으면 수량 증가
- 수량이 0 이하가 되면 자동 삭제
- 배송비 규칙: 10만원 이상 무료, 미만 시 3,000원

```typescript
getShippingFee: () => {
  const total = get().getTotalPrice();
  return total >= 100000 ? 0 : 3000;
}
```

### WishlistStore (위시리스트)

```typescript
interface WishlistStore {
  items: WishlistItem[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  toggleItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}
```

**핵심 로직**:
- `toggleItem`: 위시리스트에 있으면 제거, 없으면 추가
- `isInWishlist`: ProductCard의 하트 아이콘 상태 결정

### AuthStore (인증)

```typescript
interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  orders: Order[];
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  addOrder: (order: Omit<Order, "id" | "userId" | "createdAt" | "updatedAt">) => Order;
}
```

**핵심 로직**:
- `demo@stylehaus.com`으로 로그인 시 데모 사용자(김서연) + 데모 주문 3건 로드
- 다른 이메일로 로그인 시 새 사용자 자동 생성 (주문 없음)
- `addOrder`: 주문번호 자동 생성 (`ORD-YYYYMMDD-XXX` 형식)

```typescript
const demoUser: User = {
  id: "user-1",
  email: "demo@stylehaus.com",
  name: "김서연",
  phone: "010-1234-5678",
  address: {
    zipCode: "06100",
    city: "서울특별시",
    district: "강남구",
    street: "테헤란로 123",
    detail: "아파트 1501호",
  },
  createdAt: "2025-06-15T09:00:00Z",
};
```

### 스토어 사용 패턴

컴포넌트에서 Zustand 스토어를 사용할 때 선택적 구독(selector)을 활용하여 불필요한 리렌더링을 방지합니다.

```tsx
// 필요한 값만 선택적으로 구독
const totalItems = useCartStore((s) => s.getTotalItems());
const { isInWishlist, toggleItem } = useWishlistStore();
const { isAuthenticated, user, logout } = useAuthStore();
```

---

## 10. 실행 방법

### 사전 요구 사항

- Node.js 18.17 이상
- npm 또는 yarn

### 설치 및 실행

```bash
# 프로젝트 디렉토리로 이동
cd /home/ssm-user/ecommerce

# 의존성 설치
npm install

# 개발 서버 시작 (기본 포트 3000)
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 시작
npm start
```

### 사용 가능한 스크립트

| 스크립트 | 명령어 | 설명 |
|---------|-------|------|
| dev | `npm run dev` | 개발 서버 시작 (핫 리로드) |
| build | `npm run build` | 프로덕션 빌드 |
| start | `npm start` | 빌드된 결과물로 서버 시작 |
| lint | `npm run lint` | ESLint 코드 검사 |

### 데모 계정

로그인 페이지(`/auth`)에서 다음 계정으로 체험할 수 있습니다.

| 항목 | 값 |
|------|-----|
| 이메일 | `demo@stylehaus.com` |
| 비밀번호 | 아무 값 입력 |

데모 계정으로 로그인하면 사전 등록된 주문 내역 3건과 배송지 정보가 로드됩니다.

### 빌드 결과

```
Route (app)                    Size
┌ /                            Server
├ /auth                        Client
├ /cart                        Client
├ /checkout                    Client
├ /mypage                      Client
├ /product/[slug]              Client
├ /products                    Client
├ /search                      Client
└ /wishlist                    Client
```

총 10개 라우트, 빌드 에러 0건.

### 이미지 출처

모든 상품 및 카테고리 이미지는 [Unsplash](https://unsplash.com)에서 제공되는 무료 이미지를 사용합니다. `next.config.ts`에 `images.unsplash.com` 도메인이 허용 설정되어 있습니다.

```typescript
// next.config.ts
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};
```
