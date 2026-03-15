# 🎨 Cursor Talk to Figma MCP 설정 가이드

> Cursor에서 직접 Figma에 디자인하는 방법을 안내합니다.

---

## 📌 개요

**Cursor Talk to Figma MCP**는 Cursor AI가 Figma와 직접 통신하여:
- Figma 디자인을 **읽고**
- 새로운 요소를 **생성**하고
- 기존 디자인을 **수정**할 수 있게 해줍니다.

### 장점
- ✅ **무료** (Figma API 사용)
- ✅ PRD만 작성하면 **바로 Figma에 와이어프레임 생성**
- ✅ HTML 변환 과정 없음
- ✅ 실시간 수정 가능

### 워크플로우
```
PRD 작성 → Cursor에서 "Figma에 그려줘" → 완료!
```

---

## 🔧 사전 준비

### 1. 필수 프로그램 설치

#### Bun 설치 (JavaScript 런타임)

**Mac:**
```bash
curl -fsSL https://bun.sh/install | bash
```

**Windows (PowerShell 관리자 모드):**
```powershell
powershell -c "irm bun.sh/install.ps1|iex"
```

설치 확인:
```bash
bun --version
```

#### Node.js 설치 (대안)
Bun 대신 Node.js를 사용할 수도 있습니다.
- https://nodejs.org 에서 LTS 버전 다운로드
- 설치 후 `node --version`으로 확인

---

## 📋 설정 단계

### Step 1: Figma 플러그인 설치

1. Figma 열기
2. [Cursor Talk to Figma MCP Plugin](https://www.figma.com/community/plugin/1485687494525374295/cursor-talk-to-figma-mcp-plugin) 페이지 방문
3. **Install** 클릭

또는 Figma에서 직접:
1. 상단 메뉴 → `Plugins` → `Browse plugins in Community`
2. "Cursor Talk to Figma MCP" 검색
3. **Install** 클릭

---

### Step 2: Cursor MCP 설정

Cursor에 MCP 서버를 등록합니다.

#### 방법 A: 전역 설정 (모든 프로젝트에 적용)

1. 설정 파일 열기:
   - **Mac:** `~/.cursor/mcp.json`
   - **Windows:** `%USERPROFILE%\.cursor\mcp.json`

2. 파일이 없으면 새로 생성

3. 다음 내용 입력:

**Bun 사용 시:**
```json
{
  "mcpServers": {
    "TalkToFigma": {
      "command": "bunx",
      "args": ["cursor-talk-to-figma-mcp@latest"]
    }
  }
}
```

**Node.js/npx 사용 시:**
```json
{
  "mcpServers": {
    "TalkToFigma": {
      "command": "npx",
      "args": ["cursor-talk-to-figma-mcp@latest"]
    }
  }
}
```

#### 방법 B: 프로젝트별 설정

프로젝트 폴더에 `.cursor/mcp.json` 파일 생성:

```json
{
  "mcpServers": {
    "TalkToFigma": {
      "command": "bunx",
      "args": ["cursor-talk-to-figma-mcp@latest"]
    }
  }
}
```

---

### Step 3: WebSocket 서버 실행

Cursor와 Figma가 통신하려면 WebSocket 서버가 필요합니다.

#### 터미널에서 실행:

```bash
bunx cursor-talk-to-figma-mcp@latest
```

또는 npx 사용:
```bash
npx cursor-talk-to-figma-mcp@latest
```

> ⚠️ **중요:** 이 서버는 Cursor와 Figma를 사용하는 동안 계속 실행되어 있어야 합니다!

#### Windows WSL 사용자:
`src/socket.ts`에서 hostname을 `0.0.0.0`으로 변경해야 할 수 있습니다.

---

### Step 4: 연결하기

1. **Figma에서:**
   - 디자인 파일 열기
   - 상단 메뉴 → `Plugins` → `Cursor Talk to Figma MCP Plugin` 실행
   - 플러그인 UI에 표시된 **Channel ID** 확인

2. **Cursor에서:**
   - Composer 열기 (`Cmd+I` 또는 `Ctrl+I`)
   - Agent 모드 선택 (중요!)
   - 다음 명령어로 채널 연결:

```
join_channel 명령어로 채널 [Channel ID]에 연결해줘
```

예시:
```
join_channel 명령어로 채널 abc123에 연결해줘
```

3. **연결 확인:**
   - Figma 플러그인에 "Connected" 표시 확인
   - Cursor에서 연결 성공 메시지 확인

---

## 🚀 사용 방법

### 기본 명령어

연결 후 Cursor Composer에서 자연어로 요청하세요:

#### 문서 정보 가져오기
```
현재 Figma 문서 정보를 가져와줘
```

#### 선택 항목 읽기
```
현재 선택된 요소의 정보를 알려줘
```

#### 새 프레임 만들기
```
x: 0, y: 0 위치에 너비 375, 높이 812인 "홈 화면" 프레임을 만들어줘
```

#### 텍스트 추가
```
"후추 - 중고차 수출 플랫폼"이라는 제목 텍스트를 추가해줘.
폰트 크기는 24px, 굵게 설정해줘.
```

#### 사각형 만들기
```
파란색(#2563EB) 배경의 버튼을 만들어줘. 
너비 200, 높이 48, 모서리 둥글기 8px
```

#### 색상 변경
```
선택한 요소의 배경색을 #F3F4F6으로 변경해줘
```

---

### PRD 기반 와이어프레임 생성

**이게 핵심입니다!** PRD를 작성한 후:

```
/prd/web/buyer/vehicle-search.md PRD를 읽고
Figma에 차량 검색 페이지 와이어프레임을 만들어줘.

요구사항:
- 모바일 사이즈 (375x812)
- 헤더, 검색창, 필터, 차량 카드 그리드, 페이지네이션 포함
- 후추 브랜드 컬러(#2563EB) 사용
```

---

### 고급 사용법

#### 컴포넌트 인스턴스 생성
```
로컬 컴포넌트 중 "Button/Primary"의 인스턴스를 만들어줘
```

#### 자동 레이아웃 설정
```
선택한 프레임에 수직 자동 레이아웃을 적용하고
간격은 16px, 패딩은 상하좌우 24px로 설정해줘
```

#### 여러 텍스트 일괄 수정
```
선택한 프레임 안의 모든 "Lorem ipsum" 텍스트를
실제 한국어 콘텐츠로 변경해줘
```

#### 노드 내보내기
```
선택한 요소를 PNG로 내보내줘
```

---

## 📝 PRD에서 Figma까지 전체 워크플로우

### 1단계: PRD 작성
```
Cursor에서:
"차량 상세 페이지 PRD를 작성해줘"
```

### 2단계: Figma 연결 확인
```
"Figma 연결 상태 확인해줘"
```

### 3단계: 와이어프레임 생성
```
"방금 작성한 PRD를 기반으로 Figma에 와이어프레임을 만들어줘.
모바일 사이즈(375x812)로 만들어줘."
```

### 4단계: 수정 및 보완
```
"헤더에 뒤로가기 버튼 추가해줘"
"가격 텍스트를 파란색으로 변경해줘"
"카드 간격을 16px로 조정해줘"
```

---

## 🎯 사용 가능한 MCP 도구 목록

### 문서 & 선택
| 도구 | 설명 |
|------|------|
| `get_document_info` | 현재 Figma 문서 정보 |
| `get_selection` | 현재 선택 항목 정보 |
| `read_my_design` | 선택 항목 상세 정보 |
| `get_node_info` | 특정 노드 정보 |
| `set_focus` | 특정 노드 선택 및 포커스 |

### 요소 생성
| 도구 | 설명 |
|------|------|
| `create_rectangle` | 사각형 생성 |
| `create_frame` | 프레임 생성 |
| `create_text` | 텍스트 생성 |
| `create_component_instance` | 컴포넌트 인스턴스 생성 |

### 스타일링
| 도구 | 설명 |
|------|------|
| `set_fill_color` | 채우기 색상 설정 |
| `set_stroke_color` | 테두리 색상/두께 설정 |
| `set_corner_radius` | 모서리 둥글기 설정 |

### 레이아웃
| 도구 | 설명 |
|------|------|
| `move_node` | 노드 이동 |
| `resize_node` | 노드 크기 조정 |
| `set_layout_mode` | 자동 레이아웃 모드 설정 |
| `set_padding` | 패딩 설정 |
| `set_item_spacing` | 요소 간격 설정 |

### 텍스트
| 도구 | 설명 |
|------|------|
| `set_text_content` | 텍스트 내용 변경 |
| `set_multiple_text_contents` | 여러 텍스트 일괄 변경 |
| `scan_text_nodes` | 텍스트 노드 검색 |

### 기타
| 도구 | 설명 |
|------|------|
| `clone_node` | 노드 복제 |
| `delete_node` | 노드 삭제 |
| `export_node_as_image` | 이미지로 내보내기 |
| `get_styles` | 로컬 스타일 정보 |
| `get_local_components` | 로컬 컴포넌트 정보 |

---

## ⚠️ 문제 해결

### 연결이 안 될 때

1. **WebSocket 서버 실행 확인**
   ```bash
   bunx cursor-talk-to-figma-mcp@latest
   ```

2. **Figma 플러그인 실행 확인**
   - 플러그인이 열려 있어야 함
   - Channel ID가 표시되어야 함

3. **Cursor 재시작**
   - MCP 설정 변경 후에는 Cursor 재시작 필요

4. **Agent 모드 확인**
   - Composer에서 "Agent" 모드 선택되어 있는지 확인

### 포트 충돌

기본 포트(3055)가 사용 중이면:
```bash
lsof -i :3055  # Mac/Linux
netstat -ano | findstr "3055"  # Windows
```

### 명령어가 작동하지 않을 때

1. `join_channel`로 먼저 연결했는지 확인
2. Figma 플러그인 창이 활성화되어 있는지 확인
3. Cursor가 Agent 모드인지 확인

---

## 💡 팁

### 효율적인 사용법

1. **문서 구조 먼저 파악하기**
   ```
   현재 Figma 문서의 페이지와 프레임 구조를 알려줘
   ```

2. **선택 후 작업하기**
   - Figma에서 직접 요소 선택
   - Cursor에서 "선택한 요소에 ~~해줘" 요청

3. **컴포넌트 활용하기**
   ```
   로컬 컴포넌트 목록을 보여줘
   ```

4. **단계별로 요청하기**
   - 한 번에 복잡한 작업보다 단계별 요청이 정확함

### 추천 프롬프트

```
# 새 페이지 시작
"새 프레임을 만들고 '차량 검색'이라고 이름 붙여줘. 
모바일 사이즈(375x812)로 설정해줘."

# 요소 추가
"프레임 상단에 헤더 영역을 만들어줘.
높이 56px, 배경색 흰색, 하단에 회색 테두리."

# 스타일 적용
"모든 Primary 버튼의 배경색을 #2563EB로 통일해줘"

# 레이아웃 정리
"선택한 요소들을 세로로 정렬하고 간격 16px로 맞춰줘"
```

---

## 📞 도움이 필요하면

- GitHub 이슈: https://github.com/sonnylazuardi/cursor-talk-to-figma-mcp
- Figma 플러그인: https://www.figma.com/community/plugin/1485687494525374295
- 개발자(심단비)에게 문의
