# 후추 바이어 앱 디자인 시스템 (Whochoo Buyer)

## 개요

- **프로젝트명:** whochoo_buyer_agent
- **기술 스택:** Flutter, Dart, Riverpod, Freezed
- **마지막 업데이트:** 2025년 12월
- **테마 지원:** Light / Dark (Material 3 기반)
- **아키텍처:** Clean Architecture (Data / Domain / Presentation)

---

## 1. 색상 (Colors)

> **파일 위치:** `lib/src/shared/theme/color_theme.dart`

// Access colors through theme
final colors = AppColorTheme;

// Primary color swatches (Blue)
colors.primary[400]  // #16A6FF - Light (hover state)
colors.primary[500]  // #007BFF - Main (primary actions, CTA buttons)
colors.primary[600]  // #0063D9 - Dark (active/pressed state)

// Secondary color swatches (Purple)
colors.secondary[400]  // #8583FF - Light (hover state)
colors.secondary[500]  // #5C51FF - Main (secondary actions)
colors.secondary[600]  // #472EF9 - Dark (active/pressed state)

// Neutral colors
colors.slate[50]   // #F8FAFC - Background (lightest)
colors.slate[500]  // #64748B - Mid gray
colors.slate[900]  // #0F172A - Almost black

// Semantic colors
colors.positive  // #1652CC - Success/positive actions
colors.negative  // #EA2655 - Error/destructive actions
colors.info      // #0063D9 - Informational (primary[600])

### Gray Scale

| 이름 | 값 | 변수명 | 용도 |
|------|-----|--------|------|
| Gray 50 | #FAFAFA | `ColorTheme.grayColor[50]` | 배경 최상위 |
| Gray 100 | #F5F5F5 | `ColorTheme.grayColor[100]` | 배경 영역 |
| Gray 200 | #EEEEEE | `ColorTheme.grayColor[200]` | 구분선, 테두리 |
| Gray 300 | #E0E0E0 | `ColorTheme.grayColor[300]` | 비활성 테두리 |
| Gray 400 | #BDBDBD | `ColorTheme.grayColor[400]` | 비활성 아이콘 |
| Gray 500 | #9E9E9E | `ColorTheme.grayColor[500]` | placeholder 텍스트 |
| Gray 600 | #757575 | `ColorTheme.grayColor[600]` | 보조 텍스트 |
| Gray 700 | #616161 | `ColorTheme.grayColor[700]` | 본문 텍스트 |
| Gray 800 | #424242 | `ColorTheme.grayColor[800]` | 제목 텍스트 |
| Gray 900 | #212121 | `ColorTheme.grayColor[900]` | 강조 텍스트 |

### Semantic Colors

| 이름 | 값 | 변수명 | 용도 |
|------|-----|--------|------|
| Success | #10B981 | `ColorTheme.success` | 성공 상태, 완료 |
| Warning | #F59E0B | `ColorTheme.warning` | 경고, 주의 |
| Error | #EF4444 | `ColorTheme.error` | 오류, 실패 |
| Info | #3B82F6 | `ColorTheme.info` | 정보 알림 |

### Surface Colors

| 이름 | 값 | 변수명 | 용도 |
|------|-----|--------|------|
| Background | #FFFFFF | `ColorTheme.background` | 기본 배경 |
| Surface | #FFFFFF | `ColorTheme.surface` | 카드, 컴포넌트 배경 |
| Surface Variant | #F5F5F5 | `ColorTheme.surfaceVariant` | 대안 표면 |

---

## 2. 타이포그래피 (Typography)

> **파일 위치:** `lib/src/shared/theme/text_theme.dart`

### 폰트 패밀리

- **기본 폰트:** Noto Sans (다국어 지원)
- **한글:** Noto Sans KR
- **영문:** Noto Sans
- **숫자:** Roboto Mono (가격 표시용)

### 텍스트 스타일 계층

| 이름 | 크기 | 굵기 | 행간 | 변수명 | 용도 |
|------|------|------|------|--------|------|
| Display Large | 57 | Bold | 1.12 | `TextTheme.displayLarge` | 대형 히어로 |
| Display Medium | 45 | Bold | 1.16 | `TextTheme.displayMedium` | 히어로 섹션 |
| Display Small | 36 | Bold | 1.22 | `TextTheme.displaySmall` | 페이지 타이틀 |
| Headline Large | 32 | SemiBold | 1.25 | `TextTheme.headlineLarge` | 섹션 타이틀 |
| Headline Medium | 28 | SemiBold | 1.29 | `TextTheme.headlineMedium` | 서브 섹션 |
| Headline Small | 24 | SemiBold | 1.33 | `TextTheme.headlineSmall` | 카드 타이틀 |
| Title Large | 22 | Medium | 1.27 | `TextTheme.titleLarge` | 리스트 타이틀 |
| Title Medium | 16 | Medium | 1.5 | `TextTheme.titleMedium` | 강조 텍스트 |
| Title Small | 14 | Medium | 1.43 | `TextTheme.titleSmall` | 라벨 |
| Body Large | 16 | Regular | 1.5 | `TextTheme.bodyLarge` | 본문 |
| Body Medium | 14 | Regular | 1.43 | `TextTheme.bodyMedium` | 기본 텍스트 |
| Body Small | 12 | Regular | 1.33 | `TextTheme.bodySmall` | 보조 텍스트 |
| Label Large | 14 | Medium | 1.43 | `TextTheme.labelLarge` | 버튼 텍스트 |
| Label Medium | 12 | Medium | 1.33 | `TextTheme.labelMedium` | 작은 라벨 |
| Label Small | 11 | Medium | 1.45 | `TextTheme.labelSmall` | 캡션 |

---

## 3. 간격 시스템 (Spacing)

> **파일 위치:** `lib/src/shared/constants/spacing.dart`

### 기본 간격 상수

| 이름 | 값 | 변수명 | 용도 |
|------|-----|--------|------|
| 2xs | 2 | `Spacing.xxs` | 미세 조정 |
| xs | 4 | `Spacing.xs` | 최소 간격 |
| sm | 8 | `Spacing.sm` | 작은 간격 |
| md | 12 | `Spacing.md` | 중간 간격 |
| lg | 16 | `Spacing.lg` | 큰 간격 |
| xl | 20 | `Spacing.xl` | 섹션 간격 |
| 2xl | 24 | `Spacing.xxl` | 큰 섹션 간격 |
| 3xl | 32 | `Spacing.xxxl` | 페이지 간격 |
| 4xl | 48 | `Spacing.xxxxl` | 대형 간격 |

### 화면 패딩

| 위치 | 값 | 용도 |
|------|-----|------|
| Side Padding | 20 | 화면 좌우 여백 |
| Top Padding (Static) | 50 | StaticLayout 상단 여백 |
| Top Padding (Scroll) | 100 | ScrollableLayout 상단 여백 |
| Bottom Safe Area | Platform-dependent | 하단 안전 영역 |

---

## 4. 모서리 둥글기 (Border Radius)

> **파일 위치:** `lib/src/shared/constants/radius.dart`

| 이름 | 값 | 변수명 | 용도 |
|------|-----|--------|------|
| None | 0 | `AppRadius.none` | 직각 |
| XS | 4 | `AppRadius.xs` | 작은 버튼 |
| SM | 8 | `AppRadius.sm` | 입력 필드 |
| MD | 12 | `AppRadius.md` | 카드 |
| LG | 16 | `AppRadius.lg` | 모달, 바텀시트 |
| XL | 20 | `AppRadius.xl` | 대형 카드 |
| 2XL | 24 | `AppRadius.xxl` | 풀 라운드 작은 |
| Full | 9999 | `AppRadius.full` | 원형 버튼, 칩 |

---

## 5. 그림자 (Shadows)

> **파일 위치:** `lib/src/shared/theme/shadow_theme.dart`

| 이름 | Offset | Blur | Spread | Color | 변수명 |
|------|--------|------|--------|-------|--------|
| None | (0, 0) | 0 | 0 | - | `AppShadow.none` |
| SM | (0, 1) | 2 | 0 | rgba(0,0,0,0.05) | `AppShadow.sm` |
| MD | (0, 4) | 6 | -1 | rgba(0,0,0,0.1) | `AppShadow.md` |
| LG | (0, 10) | 15 | -3 | rgba(0,0,0,0.1) | `AppShadow.lg` |
| XL | (0, 20) | 25 | -5 | rgba(0,0,0,0.1) | `AppShadow.xl` |

### Elevation 매핑

| Elevation | 그림자 |
|-----------|--------|
| 0 | None |
| 1 | SM |
| 2 | MD |
| 4 | LG |
| 8 | XL |

---

## 6. 아이콘 (Icons)

> **파일 위치:** `assets/images/svg/`

### 아이콘 패키지

- **SVG 아이콘:** `flutter_svg` 패키지 사용
- **Material Icons:** Flutter 기본 아이콘 (보조)

### 아이콘 크기 규칙

| 크기 | 값 | 용도 |
|------|-----|------|
| XS | 16 | 인라인 아이콘 |
| SM | 20 | 네비게이션 아이콘 (chevron_left 등) |
| MD | 24 | 기본 아이콘 |
| LG | 32 | 강조 아이콘 |
| XL | 48 | 빈 상태 아이콘 |

### 주요 아이콘

```
assets/images/svg/
├── chevron_left.svg     # 뒤로가기
├── chevron_right.svg    # 다음
├── close.svg            # 닫기
├── search.svg           # 검색
├── filter.svg           # 필터
├── cart.svg             # 장바구니
├── heart.svg            # 찜하기
├── user.svg             # 사용자
└── ...
```

---

## 7. 공통 위젯 (Widgets)

### BaseLayout (추상 레이아웃)

**위치:** `lib/src/presentation/layout/base_layout.dart`

모든 레이아웃의 기본 클래스입니다.

**파라미터:**

| 이름 | 타입 | 필수 | 기본값 | 설명 |
|------|------|------|--------|------|
| children | List\<Widget\> | ✓ | - | 자식 위젯 목록 |
| appBarTitle | Widget? | - | null | AppBar 타이틀 |
| backgroundColor | Color? | - | Colors.white | 배경색 |
| positionedWidget | Widget? | - | null | 하단 고정 위젯 |
| onBackButtonPressed | VoidCallback? | - | null | 뒤로가기 커스텀 |
| customAppBar | PreferredSizeWidget? | - | null | 커스텀 AppBar |
| leadingIcon | Widget? | - | null | 리딩 아이콘 |
| actionIcon | Widget? | - | null | 액션 아이콘 |

---

### StaticLayout

**위치:** `lib/src/presentation/layout/static_layout.dart`

스크롤이 필요 없는 고정 레이아웃입니다.

**파라미터:**

| 이름 | 타입 | 필수 | 기본값 | 설명 |
|------|------|------|--------|------|
| children | List\<Widget\> | ✓ | - | 자식 위젯 목록 |
| isAppBarVisible | bool | - | false | AppBar 표시 여부 |
| innerTopPadding | double | - | 50.0 | 내부 상단 패딩 |
| sidePadding | double | - | 20.0 | 좌우 패딩 |
| gradientColor | Gradient? | - | null | 그라데이션 배경 |
| mainAxisAlignment | MainAxisAlignment | - | spaceBetween | 메인축 정렬 |
| crossAxisAlignment | CrossAxisAlignment | - | center | 교차축 정렬 |

**사용 예시:**

```dart
StaticLayout(
  isAppBarVisible: true,
  appBarTitle: const Text('로그인'),
  children: [
    const LogoWidget(),
    const SizedBox(height: 40),
    EmailTextField(),
    const SizedBox(height: 16),
    PasswordTextField(),
    const SizedBox(height: 24),
    LoginButton(),
  ],
)
```

---

### ScrollableLayout

**위치:** `lib/src/presentation/layout/scrollable_layout.dart`

스크롤 가능한 레이아웃입니다.

**파라미터:**

| 이름 | 타입 | 필수 | 기본값 | 설명 |
|------|------|------|--------|------|
| children | List\<Widget\> | ✓ | - | 자식 위젯 목록 |
| isAppBarVisible | bool | - | false | AppBar 표시 여부 |
| innerTopPadding | double | - | 100.0 | 내부 상단 패딩 |
| sidePadding | double | - | 20.0 | 좌우 패딩 |
| gradientColor | Gradient? | - | null | 그라데이션 배경 |
| scrollController | ScrollController? | - | null | 스크롤 컨트롤러 |
| sliverAppBar | SliverAppBar? | - | null | 슬리버 앱바 |
| scrollPhysics | ScrollPhysics? | - | null | 스크롤 물리 효과 |

**사용 예시:**

```dart
ScrollableLayout(
  isAppBarVisible: true,
  appBarTitle: const Text('차량 목록'),
  scrollController: _scrollController,
  children: [
    const SearchBar(),
    const SizedBox(height: 16),
    ...vehicles.map((v) => VehicleCard(vehicle: v)),
  ],
)
```

---

### AppBar 구성

기본 AppBar 구성:

```dart
AppBar(
  title: widget.appBarTitle,
  centerTitle: true,
  leading: widget.leadingIcon ?? buildLeadingIcon(),
  leadingWidth: 42,
  actions: widget.actionIcon != null ? [widget.actionIcon!] : null,
  backgroundColor: widget.backgroundColor ?? Colors.white,
  scrolledUnderElevation: 0.0,
  bottom: PreferredSize(
    preferredSize: const Size.fromHeight(0.0),
    child: buildBottomBorder(), // Gray 200 컬러 테두리
  ),
)
```

---

## 8. 레이아웃 규칙

### 화면 구조

```
┌─────────────────────────────────┐
│         Status Bar              │  ← SafeArea top: false
├─────────────────────────────────┤
│           AppBar                │  ← 선택적 표시
│  ─────────────────────────────  │  ← Gray 200 border
├─────────────────────────────────┤
│                                 │
│     Content Area                │  ← sidePadding: 20
│     (children)                  │
│                                 │
├─────────────────────────────────┤
│    Positioned Widget            │  ← 키보드 시 숨김
├─────────────────────────────────┤
│         Safe Area               │  ← Android만 적용
└─────────────────────────────────┘
```

### SafeArea 처리

```dart
SafeArea(
  top: false,                    // 상단 노치 영역 사용
  bottom: Platform.isAndroid,    // Android만 하단 SafeArea
  child: Scaffold(...),
)
```

### 키보드 대응

```dart
// positionedWidget은 키보드가 올라오면 화면 밖으로 이동
Positioned(
  bottom: keyboardHeight > 0 ? -108 : 0,
  left: 0,
  right: 0,
  child: widget.positionedWidget!,
)
```

---

## 9. 애니메이션

### Duration 상수

| 이름 | 값 | 용도 |
|------|-----|------|
| Fast | 150ms | 빠른 피드백 |
| Normal | 300ms | 기본 전환 |
| Slow | 500ms | 모달, 페이지 전환 |

### Curve 사용 패턴

| Curve | 용도 |
|-------|------|
| easeInOut | 기본 전환 |
| easeOut | 등장 애니메이션 |
| easeIn | 퇴장 애니메이션 |
| bounceOut | 강조 피드백 |

---

## 10. 테마 (Theme)

### Light Theme

```dart
ThemeData(
  useMaterial3: true,
  colorScheme: ColorScheme.light(
    primary: ColorTheme.primary,
    secondary: ColorTheme.secondary,
    surface: ColorTheme.surface,
    background: ColorTheme.background,
    error: ColorTheme.error,
  ),
  scaffoldBackgroundColor: Colors.white,
  appBarTheme: AppBarTheme(
    backgroundColor: Colors.white,
    foregroundColor: ColorTheme.grayColor[900],
    elevation: 0,
    scrolledUnderElevation: 0,
  ),
  textTheme: TextTheme(
    // Noto Sans 기반 텍스트 스타일
  ),
)
```

### Dark Theme (예정)

```dart
ThemeData(
  useMaterial3: true,
  colorScheme: ColorScheme.dark(
    primary: ColorTheme.primary,
    secondary: ColorTheme.secondary,
    surface: Color(0xFF1E1E1E),
    background: Color(0xFF121212),
    error: ColorTheme.error,
  ),
  // ...
)
```

---

## 11. 파일 구조

```
lib/
├── src/
│   ├── data/
│   │   ├── model/           # Freezed 데이터 모델
│   │   ├── repository/      # Repository 구현체
│   │   └── source/          # DataSource, Service (Retrofit)
│   │
│   ├── domain/
│   │   ├── entity/          # Freezed 도메인 엔티티
│   │   ├── repository/      # Repository 인터페이스
│   │   └── usecase/         # UseCase (Riverpod providers)
│   │
│   ├── presentation/
│   │   ├── controller/      # 상태 관리 (Riverpod)
│   │   ├── layout/          # 공통 레이아웃
│   │   ├── page/            # 화면 페이지
│   │   ├── state/           # 상태 클래스 (Freezed)
│   │   └── widget/          # 공통 위젯
│   │
│   ├── router/              # GoRouter 설정
│   │
│   └── shared/
│       ├── constants/       # 상수 (spacing, radius 등)
│       ├── provider/        # 공통 프로바이더
│       └── theme/           # 테마 (color, text, shadow)
│
├── assets/
│   └── images/
│       └── svg/             # SVG 아이콘
│
└── main.dart
```

---

## 12. 코드 컨벤션

### Freezed 모델 패턴

```dart
// Model (Data Layer)
@freezed
class UserModel with _$UserModel {
  const factory UserModel({
    required int id,
    required String name,
  }) = _UserModel;

  factory UserModel.fromJson(Map<String, dynamic> json) =>
      _$UserModelFromJson(json);
}

extension UserModelExtension on UserModel {
  UserEntity toEntity() => UserEntity(id: id, name: name);
}
```

### Riverpod Provider 패턴

```dart
// Repository Provider
@riverpod
UserRepository userRepository(Ref ref) {
  final source = ref.watch(userDataSourceProvider);
  return UserRepositoryImpl(source: source);
}

// UseCase Provider
@riverpod
Future<UserEntity> getUserDetail(Ref ref, {required int id}) async {
  final repository = ref.watch(userRepositoryProvider);
  return await repository.getUserDetail(id: id);
}
```

---

## 부록: 추가 작업 필요

현재 제공된 파일에서 확인되지 않은 항목들입니다. 전체 프로젝트 분석 시 추가 정리가 필요합니다:

1. **버튼 위젯** - AppButton, PrimaryButton 등
2. **입력 필드** - AppTextField, SearchField 등
3. **카드 위젯** - VehicleCard, ProductCard 등
4. **다이얼로그/바텀시트** - 공통 모달 컴포넌트
5. **스낵바/토스트** - 알림 위젯
6. **로딩 인디케이터** - 로딩 상태 위젯
7. **실제 색상 값** - ColorTheme 파일의 정확한 색상 코드
8. **실제 텍스트 스타일** - TextTheme 파일의 정확한 스타일 정의

---

*이 문서는 프로젝트의 일부 파일을 기반으로 작성되었으며, 전체 프로젝트 분석 시 업데이트가 필요합니다.*