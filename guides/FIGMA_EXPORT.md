# 🎨 Figma 내보내기 가이드

> HTML 와이어프레임을 Figma로 변환하는 방법을 안내합니다.

---

## 🔧 사전 준비

### html.to.design 플러그인 설치

1. [html.to.design 플러그인](https://www.figma.com/community/plugin/1159123024924461424) 페이지 방문
2. **Install** 클릭
3. Figma 계정으로 로그인

---

## 📤 변환 방법

### 방법 1: 브라우저에서 열고 캡처 (추천! 👍)

가장 정확한 방법입니다.

1. **HTML 파일 열기**
   - 와이어프레임 HTML 파일을 더블클릭
   - 또는 브라우저에 파일을 드래그

2. **Figma에서 플러그인 실행**
   - Figma 파일 열기
   - 우클릭 → `Plugins` → `html.to.design`
   - 또는 `Cmd+/` (Mac) → "html.to.design" 검색

3. **URL 입력**
   - "From URL" 탭 선택
   - 브라우저 주소창의 `file:///...` 주소 복사해서 붙여넣기
   - 또는 로컬 서버 URL 입력 (아래 참고)

4. **Import 클릭**

---

### 방법 2: 코드 직접 붙여넣기 (빠름)

1. **HTML 파일 열기** (Cursor에서)

2. **전체 코드 복사**
   - `Cmd+A` → `Cmd+C`

3. **Figma에서 플러그인 실행**
   - `Plugins` → `html.to.design`

4. **코드 붙여넣기**
   - "From Code" 탭 선택
   - 코드 붙여넣기 (`Cmd+V`)
   - "Import" 클릭

---

### 방법 3: 로컬 서버 사용 (가장 정확함)

로컬 서버를 실행하면 더 정확한 결과를 얻을 수 있습니다.

1. **터미널 열기** (Cursor에서 `` Ctrl+` ``)

2. **wireframes 폴더로 이동**
```bash
cd wireframes
```

3. **로컬 서버 실행**
```bash
# Python이 설치되어 있다면
python3 -m http.server 3000

# 또는 Python 2
python -m SimpleHTTPServer 3000
```

4. **브라우저에서 확인**
- `http://localhost:3000/web/buyer/vehicle-search.html` 접속

5. **html.to.design에서 URL 입력**
- "From URL" 탭
- `http://localhost:3000/web/buyer/vehicle-search.html` 입력
- Import 클릭

---

## ✨ 변환 팁

### 1. Tailwind CSS는 잘 인식됩니다
저희 와이어프레임은 Tailwind CSS를 사용하므로 변환이 잘 됩니다.

### 2. 이미지 영역
실제 이미지 대신 회색 플레이스홀더를 사용했습니다:
```html
<div class="bg-gray-100 flex items-center justify-center">
  <span class="text-gray-400">이미지</span>
</div>
```
Figma에서 실제 이미지로 교체하세요.

### 3. 아이콘/이모지
이모지(🚗, ♡, 🔔 등)는 Figma에서 아이콘으로 교체 필요합니다.

### 4. 섹션별 변환
전체 페이지가 너무 크면 섹션별로 나눠서 변환하세요:
- 헤더만 복사 → 변환
- 카드 영역만 복사 → 변환
- 푸터만 복사 → 변환

---

## ⚠️ 변환 후 확인사항

| 항목 | 확인 내용 | 조치 |
|------|----------|------|
| 폰트 | 폰트가 다를 수 있음 | Figma에서 폰트 변경 |
| 간격 | padding/margin 미세 차이 | 수동 조정 |
| 색상 | Tailwind 색상 확인 | 필요시 수정 |
| 아이콘 | 이모지 → 아이콘 | 디자인 시스템 아이콘으로 교체 |
| 이미지 | 플레이스홀더 | 실제 이미지로 교체 |

---

## 📁 권장 워크플로우

```
1. PRD 작성 (Markdown)
      ↓
2. 와이어프레임 생성 (HTML)
      ↓
3. 브라우저에서 확인 (더블클릭)
      ↓
4. html.to.design으로 Figma 변환
      ↓
5. Figma에서 디자인 정교화 (디자이너)
      ↓
6. 최종 디자인 → 개발
```

---

## 🎯 빠른 체크리스트

- [ ] HTML 파일이 브라우저에서 잘 열리는지 확인
- [ ] Figma에 html.to.design 플러그인 설치됨
- [ ] Import 후 레이아웃이 대체로 맞는지 확인
- [ ] 폰트, 아이콘 등 수동 조정 필요한 부분 체크

---

## 📞 도움이 필요하면

- html.to.design 공식 문서: [https://htmltodesign.com](https://htmltodesign.com)
- 디자이너(김치훈)에게 문의
- 개발자(심단비)에게 문의
