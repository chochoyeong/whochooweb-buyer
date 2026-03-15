# 🚀 시작 가이드

> 후추 기획 프로젝트를 처음 시작하는 분들을 위한 가이드입니다.

---

## 📋 사전 체크리스트

시작하기 전에 다음을 확인하세요:

- [ ] Cursor 설치 완료
- [ ] GitHub 계정 생성
- [ ] Git 설치 (터미널에서 `git --version` 확인)
- [ ] 프로젝트 접근 권한 (GitHub repo 초대)

---

## 1️⃣ 프로젝트 클론하기

### 터미널에서 실행
```bash
# 원하는 폴더로 이동
cd ~/Documents

# 프로젝트 클론
git clone https://github.com/[organization]/whochoo-planning.git

# 프로젝트 폴더로 이동
cd whochoo-planning
```

### Cursor로 열기
```bash
cursor .
```

또는 Cursor 앱에서:
- `File` → `Open Folder` → `whochoo-planning` 선택

---

## 2️⃣ 폴더 구조 이해하기

```
whochoo-planning/
│
├── prd/                    # 📋 기획서 작성 공간
│   ├── _templates/         # 템플릿 (복사해서 사용)
│   ├── common/             # 공통 기능
│   ├── web/                # 웹 기획서
│   │   ├── buyer/          # 바이어 화면
│   │   └── seller/         # 셀러 화면
│   ├── app-buyer/          # 바이어 앱
│   └── app-seller/         # 셀러 앱
│
├── wireframes/             # 🎨 와이어프레임
│   ├── _templates/         # 템플릿
│   ├── common/             # 공통 컴포넌트
│   └── ...
│
├── docs/                   # 📚 참고 문서
├── guides/                 # 📖 이 가이드들
└── assets/                 # 🖼️ 이미지, 데이터
```

---

## 3️⃣ 첫 번째 PRD 작성하기

### Step 1: 템플릿 확인
`/prd/_templates/prd-template.md` 파일을 열어보세요.

### Step 2: AI로 PRD 생성
1. `Cmd+K` 누르기
2. 다음 입력:

```
/prd/web/buyer/ 폴더에 차량 검색 기능 PRD를 작성해줘.
템플릿 /prd/_templates/prd-template.md 참고해줘.

기능 요약:
- 다양한 필터로 차량 검색
- 검색 결과 정렬
- 찜하기 기능
```

### Step 3: 결과 확인 및 수정
생성된 PRD를 검토하고 필요한 부분 수정

### Step 4: 저장
`Cmd+S`

---

## 4️⃣ Git으로 저장하기

### Cursor UI 사용 (쉬움)
1. 왼쪽 사이드바 **소스 제어** 아이콘 클릭
2. 변경 파일 옆 `+` 클릭 (스테이지)
3. 메시지 입력: `[PRD] 차량 검색 기획서 작성`
4. ✓ 체크 버튼 클릭 (커밋)
5. 동기화 버튼 클릭 (푸시)

### 터미널 사용
```bash
git add .
git commit -m "[PRD] 차량 검색 기획서 작성"
git push
```

---

## 5️⃣ 와이어프레임 만들기 (선택)

PRD가 완성되면 와이어프레임을 만들 수 있습니다.

### PRD 열어두고 AI에게 요청
```
이 PRD를 기반으로 /wireframes/web/buyer/VehicleSearch.tsx 
와이어프레임을 만들어줘.
```

---

## 🎯 일일 워크플로우

### 작업 시작할 때
```bash
# 최신 버전 받기
git pull
```

### 작업 중
- 자주 저장: `Cmd+S`
- AI 활용: `Cmd+K`, `Cmd+L`

### 작업 끝날 때
```bash
git add .
git commit -m "[PRD] 작업 내용 설명"
git push
```

---

## ❓ 자주 묻는 질문

### Q: 어떤 폴더에 파일을 만들어야 하나요?

| 작업 | 위치 |
|------|------|
| 웹 바이어 기능 PRD | `/prd/web/buyer/` |
| 웹 셀러 기능 PRD | `/prd/web/seller/` |
| 바이어 앱 PRD | `/prd/app-buyer/` |
| 셀러 앱 PRD | `/prd/app-seller/` |
| 공통 기능 PRD | `/prd/common/` |

### Q: 파일 이름은 어떻게 지어야 하나요?

- PRD: `kebab-case.md` (예: `vehicle-search.md`)
- 와이어프레임: `PascalCase.tsx` (예: `VehicleSearch.tsx`)

### Q: 다른 사람이 같은 파일을 수정하면요?

Git이 자동으로 합쳐줍니다. 충돌이 나면 개발자에게 도움 요청하세요.

### Q: 실수로 파일을 삭제했어요!

Git으로 복구 가능합니다:
```bash
git checkout -- [파일경로]
```

---

## 📚 다음 단계

1. **[CURSOR_GUIDE.md](./CURSOR_GUIDE.md)** - Cursor AI 활용법
2. **[GIT_GUIDE.md](./GIT_GUIDE.md)** - Git 상세 사용법
3. **[FIGMA_EXPORT.md](./FIGMA_EXPORT.md)** - Figma 연동 방법

---

## 📞 도움이 필요하면

- **기술적 문제**: 개발자(심단비)에게 연락
- **기획 관련**: 팀 내 논의
- **디자인 관련**: 디자이너(김치훈)에게 연락

화이팅! 🌶️
