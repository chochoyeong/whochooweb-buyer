# 🌶️ 후추(whochoo) 기획 프로젝트

B2B 중고차 수출 플랫폼 **후추**의 기획 문서 및 와이어프레임 관리 프로젝트입니다.

## 🚀 빠른 시작

### 1. Cursor 설치
[Cursor 다운로드](https://cursor.sh/) 후 설치하세요.

### 2. 프로젝트 열기
```bash
# 터미널에서 (또는 Cursor에서 폴더 열기)
cd whochoo-planning
cursor .
```

### 3. 작업 시작
- **PRD 작성**: `/prd/` 폴더에서 작업
- **와이어프레임**: `/wireframes/` 폴더에서 작업

---

## 📁 폴더 구조

```
whochoo-planning/
├── prd/                    # 📋 기획서 (PRD)
│   ├── common/             # 공통 기능
│   ├── web/                # 웹 (바이어+셀러)
│   │   ├── buyer/          # 바이어 전용
│   │   └── seller/         # 셀러 전용
│   ├── app-buyer/          # 바이어 앱
│   └── app-seller/         # 셀러 앱
│
├── wireframes/             # 🎨 와이어프레임
│   ├── common/             # 공통 컴포넌트
│   ├── web/                # 웹
│   ├── app-buyer/          # 바이어 앱
│   └── app-seller/         # 셀러 앱
│
├── docs/                   # 📚 참고 문서
├── guides/                 # 📖 가이드
└── assets/                 # 🖼️ 이미지, 아이콘
```

---

## ✍️ PRD 작성하기

### 새 PRD 만들기

1. Cursor에서 `Cmd+K` (Mac) 또는 `Ctrl+K` (Windows) 누르기
2. 다음과 같이 요청:

```
/prd/web/buyer/ 폴더에 차량 상세 페이지 PRD를 작성해줘.
템플릿 /prd/_templates/prd-template.md 를 참고해줘.
```

### PRD 템플릿 위치
`/prd/_templates/prd-template.md`

---

## 🎨 와이어프레임 만들기

### 새 와이어프레임 생성

1. PRD 파일을 열어두기
2. `Cmd+K` 누르고 요청:

```
이 PRD를 기반으로 /wireframes/web/buyer/vehicle-detail.html 
와이어프레임을 만들어줘. HTML + Tailwind CSS로 작성해.
```

### 브라우저에서 확인
HTML 파일을 **더블클릭**하면 브라우저에서 바로 확인할 수 있어요!

### Figma로 내보내기

1. 와이어프레임 파일(`.html`) 완성
2. [html.to.design](https://www.figma.com/community/plugin/1159123024924461424) 플러그인 사용
3. 상세 방법: `/guides/FIGMA_EXPORT.md` 참고

---

## 📝 Git 사용법 (기획자용)

### 작업 저장하기

```bash
# 1. 변경사항 확인
git status

# 2. 모든 변경사항 추가
git add .

# 3. 커밋 (저장)
git commit -m "[PRD] 차량 검색 기획서 작성"

# 4. GitHub에 올리기
git push
```

### 커밋 메시지 예시
- `[PRD] 차량 검색 기획서 작성`
- `[WF] 차량 상세 와이어프레임 추가`
- `[FIX] 스페셜오퍼 기획서 수정`
- `[DOCS] 용어 사전 업데이트`

---

## 🔧 자주 사용하는 Cursor 명령어

| 단축키 | 설명 |
|--------|------|
| `Cmd+K` | AI에게 요청하기 |
| `Cmd+L` | AI 채팅 열기 |
| `Cmd+Shift+K` | 선택 영역에 대해 AI 요청 |
| `Cmd+P` | 파일 빠른 열기 |
| `Cmd+Shift+F` | 전체 검색 |

---

## 📞 도움이 필요하면

- 상세 가이드: `/guides/` 폴더 확인
- Cursor 사용법: `/guides/CURSOR_GUIDE.md`
- Git 사용법: `/guides/GIT_GUIDE.md`

---

## 👥 팀원

| 역할 | 이름 |
|------|------|
| 기획 | 서민호, 임초영 |
| 디자인 | 김치훈 |
| 프론트엔드 | 심단비 |
| 백엔드 | 김성민 |
