# Vercel로 배포하기 (초보자용)

이 프로젝트를 Vercel에 배포하면 누구나 인터넷에서 와이어프레임을 볼 수 있습니다. 아래 순서대로 진행하세요.

---

## 1단계: GitHub 계정 준비

1. **GitHub** (https://github.com) 에 접속합니다.
2. 계정이 없으면 **Sign up**으로 가입합니다.
3. 로그인한 상태로 둡니다.

---

## 2단계: Git 설치 확인 (Mac)

1. **터미널**을 엽니다. (Spotlight에서 "터미널" 검색)
2. 아래 명령어를 입력하고 Enter를 누릅니다.
   ```bash
   git --version
   ```
3. `git version 2.x.x` 처럼 나오면 이미 설치된 것입니다.
4. 안 나오면 https://git-scm.com/download/mac 에서 Git을 설치한 뒤 다시 확인합니다.

---

## 3단계: 이 프로젝트를 GitHub에 올리기

### 3-1. 프로젝트 폴더로 이동

터미널에서 아래를 입력합니다. (폴더 경로는 본인 컴퓨터에 맞게 바꾸세요.)

```bash
cd /Users/cho/Downloads/whochoo-planning
```

### 3-2. Git 저장소로 만들기 (처음 한 번만)

```bash
git init
```

### 3-3. 파일 모두 추가

```bash
git add .
```

### 3-4. 첫 번째 커밋

```bash
git commit -m "초기 커밋 - Vercel 배포용"
```

### 3-5. GitHub 저장소

이 프로젝트는 다음 저장소에 올립니다:  
**https://github.com/chochoyeong/whochooweb-buyer**  
(이미 만들어 두었다면 이 단계는 건너뜁니다.)

### 3-6. 로컬 프로젝트를 GitHub에 연결하고 올리기

터미널에서 아래를 **순서대로** 실행합니다.

```bash
git remote add origin https://github.com/chochoyeong/whochooweb-buyer.git
git branch -M main
git push -u origin main
```

- GitHub 아이디/비밀번호(또는 토큰)를 물어보면 입력합니다.
- `git push`가 끝나면 GitHub 웹사이트에서 파일들이 보여야 합니다.

---

## 4단계: Vercel 가입 및 배포

### 4-1. Vercel 가입

1. https://vercel.com 접속
2. **Sign Up** 클릭
3. **Continue with GitHub** 선택 후 GitHub 로그인/권한 허용

### 4-2. 새 프로젝트 만들기

1. Vercel 대시보드에서 **Add New...** → **Project** 클릭
2. **Import Git Repository**에서 `chochoyeong/whochooweb-buyer` 선택
3. **Import** 클릭

### 4-3. 설정 (그대로 두고 배포해도 됨)

- **Framework Preset**: Other (또는 Vite/None 등 상관없음)
- **Root Directory**: 비워 둡니다. (프로젝트 루트 그대로 사용)
- **Build Command**: 비워 둡니다. (HTML만 있어서 빌드 없음)
- **Output Directory**: 비워 두거나 `.` 그대로

### 4-4. 배포 실행

**Deploy** 버튼을 클릭합니다.

- 1~2분 정도 기다리면 **Congratulations** 화면이 나옵니다.
- **Visit** 버튼을 누르면 배포된 사이트 주소로 이동합니다.
- 주소는 예: `https://whochoo-planning-xxxx.vercel.app` 형태입니다.

---

## 5단계: 확인하기

- **메인 주소** (예: `https://whochoo-planning-xxxx.vercel.app`)  
  → 자동으로 바이어 웹 메인(`wireframes/web/buyer/main.html`)으로 이동합니다.
- 아래 주소들로 직접 이동할 수 있습니다.
  - `https://본인도메인.vercel.app/wireframes/web/buyer/main.html` — 메인
  - `https://본인도메인.vercel.app/wireframes/web/buyer/special-offer.html` — 스페셜오퍼
  - `https://본인도메인.vercel.app/wireframes/web/buyer/inquiry-management.html` — 문의 관리
  - `https://본인도메인.vercel.app/wireframes/web/buyer/mypage.html` — 마이페이지

---

## 자주 하는 작업

### 코드 수정 후 다시 배포하기

```bash
cd /Users/cho/Downloads/whochoo-planning
git add .
git commit -m "수정 내용 요약"
git push
```

- GitHub에 `push`하면 Vercel이 자동으로 다시 배포합니다. (몇 분 후 사이트에 반영됩니다.)

### 배포 주소 바꾸기 / 커스텀 도메인

- Vercel 대시보드 → 해당 프로젝트 → **Settings** → **Domains** 에서 주소를 바꾸거나 본인 도메인을 연결할 수 있습니다.

---

## 문제 해결

| 상황 | 확인할 것 |
|------|------------|
| 404 Not Found | 주소에 `wireframes/web/buyer/main.html` 등 전체 경로가 들어갔는지 확인 |
| 페이지가 안 뜸 | 브라우저 캐시 삭제 후 새로고침, 또는 시크릿 창에서 접속 |
| Git push 실패 | GitHub 로그인/토큰, `git remote` 주소가 맞는지 확인 |
| Vercel에서 빌드 실패 | Root Directory가 비어 있는지, `vercel.json`이 있는지 확인 |

이 가이드대로 하면 이 프로젝트를 Vercel로 배포할 수 있습니다. 단계 중 막히는 부분이 있으면 어디에서 막혔는지 알려주시면 됩니다.
