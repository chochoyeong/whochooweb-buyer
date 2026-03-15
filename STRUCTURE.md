# 후추(whochoo) 기획 프로젝트 폴더 구조

```
whochoo-planning/
│
├── .cursorrules                    # Cursor AI 전역 규칙
├── .gitignore                      # Git 무시 파일
├── README.md                       # 프로젝트 가이드
│
├── docs/                           # 📚 공통 문서
│   ├── service-overview.md         # 서비스 개요
│   ├── glossary.md                 # 용어 사전
│   ├── user-flow/                  # 사용자 플로우
│   │   ├── buyer-flow.md
│   │   └── seller-flow.md
│   └── design-system/              # 디자인 시스템 가이드
│       ├── colors.md
│       ├── typography.md
│       └── components.md
│
├── prd/                            # 📋 PRD (기획서)
│   ├── _templates/                 # PRD 템플릿
│   │   └── prd-template.md
│   │
│   ├── common/                     # 공통 기능 (바이어+셀러)
│   │   ├── auth/                   # 인증
│   │   │   ├── login.md
│   │   │   └── signup.md
│   │   ├── support/                # 고객지원
│   │   └── settings/               # 설정
│   │
│   ├── web/                        # 🌐 웹 (바이어+셀러 통합)
│   │   ├── buyer/                  # 바이어 전용 화면
│   │   │   ├── vehicle-search.md
│   │   │   ├── vehicle-detail.md
│   │   │   ├── special-offer/
│   │   │   │   ├── list.md
│   │   │   │   └── create.md
│   │   │   ├── direct-offer.md
│   │   │   ├── negotiation.md
│   │   │   ├── contract.md
│   │   │   └── my-deals.md
│   │   │
│   │   └── seller/                 # 셀러 전용 화면
│   │       ├── dashboard.md
│   │       ├── vehicle-register.md
│   │       ├── vehicle-manage.md
│   │       ├── special-offer.md
│   │       ├── negotiation.md
│   │       ├── contract.md
│   │       ├── shipping.md
│   │       └── membership.md
│   │
│   ├── app-buyer/                  # 📱 바이어 앱
│   │   ├── home.md
│   │   ├── vehicle-search.md
│   │   ├── vehicle-detail.md
│   │   ├── special-offer/
│   │   ├── direct-offer.md
│   │   ├── negotiation.md
│   │   ├── contract.md
│   │   └── my-page.md
│   │
│   └── app-seller/                 # 📱 셀러 앱
│       ├── home.md
│       ├── vehicle-register.md
│       ├── vehicle-manage.md
│       ├── offer-manage.md
│       ├── negotiation.md
│       ├── contract.md
│       └── my-page.md
│
├── wireframes/                     # 🎨 와이어프레임 (React/HTML)
│   ├── _templates/                 # 와이어프레임 템플릿
│   │   ├── page-template.tsx
│   │   └── component-template.tsx
│   │
│   ├── common/                     # 공통 컴포넌트
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── Card.tsx
│   │   └── layouts/
│   │       ├── MainLayout.tsx
│   │       └── DashboardLayout.tsx
│   │
│   ├── web/                        # 웹 와이어프레임
│   │   ├── buyer/
│   │   │   ├── VehicleSearch.tsx
│   │   │   ├── VehicleDetail.tsx
│   │   │   ├── SpecialOfferList.tsx
│   │   │   ├── SpecialOfferCreate.tsx
│   │   │   ├── Negotiation.tsx
│   │   │   └── Contract.tsx
│   │   │
│   │   └── seller/
│   │       ├── Dashboard.tsx
│   │       ├── VehicleRegister.tsx
│   │       ├── VehicleManage.tsx
│   │       ├── Negotiation.tsx
│   │       └── Contract.tsx
│   │
│   ├── app-buyer/                  # 바이어 앱 와이어프레임
│   │   ├── Home.tsx
│   │   ├── VehicleSearch.tsx
│   │   └── ...
│   │
│   └── app-seller/                 # 셀러 앱 와이어프레임
│       ├── Home.tsx
│       ├── VehicleRegister.tsx
│       └── ...
│
├── assets/                         # 🖼️ 에셋
│   ├── icons/
│   ├── images/
│   └── mockdata/                   # 목업 데이터 (JSON)
│       ├── vehicles.json
│       ├── users.json
│       └── offers.json
│
└── guides/                         # 📖 가이드 문서
    ├── GETTING_STARTED.md          # 시작 가이드
    ├── CURSOR_GUIDE.md             # Cursor 사용법
    ├── GIT_GUIDE.md                # Git 사용법 (기획자용)
    └── FIGMA_EXPORT.md             # Figma 내보내기 가이드
```

## 폴더 설명

### `/prd` - 기획서 (PRD)
- 모든 기획 문서는 마크다운으로 작성
- `_templates/` 폴더의 템플릿 활용
- 플랫폼별 → 사용자별 → 기능별 구조

### `/wireframes` - 와이어프레임
- React/TypeScript로 작성
- html.to.design 플러그인으로 Figma 연동
- 공통 컴포넌트 재사용

### `/docs` - 공통 문서
- 서비스 전체 개요
- 디자인 시스템 가이드
- 용어 사전

### `/guides` - 가이드
- 기획자를 위한 도구 사용법
- Git, Cursor, Figma 가이드
