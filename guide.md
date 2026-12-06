# guide.md — 나의 웹콘텐츠 포트폴리오 (`26-w13-portfolio`)

> **마지막 수업: "한 학기 동안 만든 결과물을 한 사이트에 모은다"**
> 4주차 계산기부터 12주차 비밀번호 보안 도구까지, 여러분은 11개의 웹 결과물을 만들고 배포했습니다.
> 오늘은 그 결과물을 **하나의 포트폴리오 사이트**로 묶고, 한 학기를 돌아보는 회고를 씁니다. **이 과제는 기말고사를 대신합니다.**

---

## 🌟 오늘 우리는 무엇을 만드나요

- **소개 + 결과물 갤러리**: 나를 소개하는 영역과, 결과물마다 카드(스크린샷·한 줄 설명·배운 점·배포 링크·저장소 링크)가 있는 사이트
- **정해진 정답 화면이 없습니다**: 카드형 갤러리, 주차별 타임라인, 기술별 분류 등 자유롭게 구성하세요.
- **오늘의 새 도구 — Modern Web Guidance**: Chrome 팀이 만든 AI 에이전트용 스킬입니다. 이 저장소에 미리 설치되어 있습니다.

### 📘 Modern Web Guidance — "AI에게 쥐여 주는 최신 전문가 지침서"

AI는 학습한 시점의 지식으로 코드를 씁니다. 그래서 몇 년 전 방식(예: JS로 직접 만든 모달, 무거운 라이브러리)을 그대로 쓰는 경우가 많습니다.
Modern Web Guidance는 AI가 코드를 쓰기 **전에** "지금 브라우저에서 표준으로 쓰는 방식"을 찾아보게 하는 지침서입니다.

```
[내 요청] "결과물 카드를 화면 폭에 맞게 배치해줘"
     │
     ▼
[AI] ① 지침서 검색: npx modern-web-guidance search "responsive card grid"
     ② 지침서 읽기: 컨테이너 쿼리, 반응형 이미지, 접근성 가이드…
     ③ 그 방식대로 코드 작성
```

- 지침서는 **반응형 레이아웃, 접근성(키보드·스크린리더), 성능(이미지 로딩)** 같은 부분에서 특히 힘을 발휘합니다. 포트폴리오는 스크린샷이 많고, 휴대폰으로도 보는 사이트라 딱 맞습니다.
- 지침서는 **Baseline Widely available**(주요 브라우저에서 30개월 이상 지원된 기능)을 기본 기준으로 삼습니다.

### 🔁 지난 주차들과 무엇이 같고 무엇이 다른가요

| | 9~12주차 | 13주차 포트폴리오 |
|---|---|---|
| 프로젝트 구성 | 템플릿 / 직접 구성(12주) | **미리 준비된 Vite 템플릿** (바로 시작) |
| AI 도구 | Antigravity, Gemini, Copilot | Antigravity + **Modern Web Guidance 스킬** |
| 스타일 | 자유 | **일반 CSS** (지침서의 최신 CSS 기능 활용) |
| 배포 | Netlify + GitHub Pages | **GitHub Pages** 하나 |

---

## ⏱️ 오늘의 수업 타임라인 (총 130분)

| 시간 | 단계 | 진행 내용 |
|---|---|---|
| **준비 (10분)** | 환경 준비 | Fork → Clone → Antigravity IDE 열기 → `dev` 브랜치 → `npm install` → `npm run dev` |
| **1교시 (45분)** | 콘텐츠 모으기 | 결과물 주소 모으기 & 동작 확인(20분) → `projects.js` 채우기 & 스크린샷(25분) |
| *(휴식 15분)* | — | — |
| **2교시 (45분)** | 화면 만들기 | 스킬 확인(5분) → Antigravity로 포트폴리오 화면 만들기(25분) → 이해·수정(15분) |
| *(휴식 15분)* | — | — |
| **3교시 (30분)** | 회고·배포·제출 | `README.md` 회고 작성 → `dev` 병합 → GitHub Pages 배포 → `v1.0` 태그 & PR 제출 |

> 💡 콘텐츠를 **먼저** 모으고 화면을 **나중에** 만듭니다. 내용 없이 AI에게 화면부터 맡기면, 그럴듯하지만 속이 빈 사이트가 나옵니다.

---

## 1단계 — 환경 준비 (준비 10분)

1. [`26-w13-portfolio`](https://github.com/kopo-kangseo-cybersec/26-w13-portfolio) 저장소를 본인 계정으로 **Fork**하고 Clone합니다.
   ```bash
   git clone https://github.com/<내-GitHub-아이디>/26-w13-portfolio.git
   cd 26-w13-portfolio
   ```
2. **Antigravity IDE**에서 `26-w13-portfolio` 폴더를 엽니다.
3. 하단 터미널에서 `dev` 브랜치를 만들고 패키지를 설치한 뒤 실행합니다.
   ```bash
   git checkout -b dev
   npm install
   npm run dev
   ```
4. 브라우저에서 `http://localhost:5173`을 열어 **"이름을 입력하세요"**와 결과물 목록 11개가 보이면 성공입니다.

이번 저장소의 구조입니다.
```
26-w13-portfolio/
├── .agents/skills/modern-web-guidance/  ← AI 지침서 스킬 (건드리지 않습니다)
├── .github/                             ← 자동 채점·PR 템플릿 (건드리지 않습니다)
├── public/screenshots/                  ← 결과물 스크린샷을 넣는 곳
├── src/
│   ├── data/projects.js                 ← ⭐ 오늘 1교시에 채울 파일
│   ├── App.jsx                          ← 2교시에 AI와 함께 바꿀 화면
│   └── index.css
├── AGENTS.md / GEMINI.md                ← AI가 지킬 규칙
├── guide.md                             ← 지금 읽고 있는 문서
└── README.md                            ← 3교시에 쓸 회고 양식
```

---

## 2단계 — 결과물 주소 모으기 & 동작 확인 (1교시 20분)

아래 표를 보며 **내 결과물의 배포 주소와 저장소 주소**를 하나씩 모읍니다. 주소를 찾으면 **직접 접속해서 열리는지, 기능이 동작하는지** 확인하세요.

| 주차 | 결과물 | 원본 저장소 | 배포 주소 찾는 곳 |
|:---:|---|---|---|
| 4 | 계산기 | `26-w04-calculator` | 내 Fork → Settings → Pages |
| 4 | 반응형 프로필 카드 | `26-w04-profilecard` | 내 Fork → Settings → Pages |
| 5 | 보안회사 웹사이트 (인라인) | `26-w05-web-inline` | 내 Fork → Settings → Pages |
| 5 | 보안회사 웹사이트 (Plan) | `26-w05-web-plan` | 내 Fork → Settings → Pages |
| 6 | 사과게임 | `26-w06-apple` | 내 Fork → Settings → Pages |
| 7 | 지뢰찾기 | `26-w06-minesweeper` | 내 Fork → Settings → Pages |
| 8 | 투두리스트 | `26-w08-todo` | 내 Fork → Settings → Pages |
| 9 | 감정 일기 | `26-w09-diary` | [app.netlify.com](https://app.netlify.com) 또는 Settings → Pages |
| 10 | 날씨·미세먼지 대시보드 | `26-w10-weather` | Netlify 또는 Settings → Pages |
| 11 | 모바일 OTP | `26-w11-mobile-otp` | Netlify 또는 Settings → Pages |
| 12 | 비밀번호 보안 도구 | `26-w12-password` | Netlify 또는 Settings → Pages |

> 💡 **찾는 요령**: 각 주차 PR 본문에 배포 URL을 적어 두었습니다. `https://github.com/kopo-kangseo-cybersec/<원본 저장소>/pulls`에서 내 PR을 찾아보세요.

### 🛠️ 링크가 안 열리거나 기능이 안 될 때

| 증상 | 확인할 것 |
|---|---|
| `404` (GitHub Pages) | 내 Fork → Settings → Pages에서 배포 브랜치(`gh-pages`)가 선택되어 있는지 |
| `404` (Netlify) | Netlify 사이트를 지웠거나 이름을 바꿨는지 — app.netlify.com에서 현재 주소 확인 |
| 감정 일기 저장이 안 됨 | Supabase 무료 프로젝트가 **일시정지(Paused)**되었는지 — Supabase 대시보드에서 Restore |

> ⏱️ 오늘 시간 안에 못 고치는 결과물은 `url`을 비워 두세요. 화면에서 "준비 중"으로 표시하고, 마감 전까지 고쳐서 채우면 됩니다.

---

## 3단계 — `projects.js` 채우기 & 스크린샷 (1교시 25분)

### ① 데이터 채우기

`src/data/projects.js`를 열어 `profile`과 각 결과물의 빈칸(`''`)을 채웁니다.

```js
{
  week: 4, title: '계산기', repo: '26-w04-calculator',
  tools: ['Gemini', 'GitHub Pages'],
  url: 'https://hong-gildong.github.io/26-w04-calculator/',          // 배포 주소
  code: 'https://github.com/hong-gildong/26-w04-calculator',          // 내 Fork 저장소
  summary: '사칙연산과 키보드 입력을 지원하는 계산기',                       // 한 줄 설명
  learned: 'AI가 만든 코드를 처음으로 읽고 고쳐 본 결과물',                   // 배운 점
  image: 'w04-calculator.png',                                       // 스크린샷 파일 이름
},
```

> 📦 **비유 — "이삿짐 목록표"**: 이사할 때 짐을 아무렇게나 트럭에 싣지 않고, 먼저 목록표를 만들죠. `projects.js`는 목록표, `App.jsx`는 그 목록을 보고 짐을 배치하는 사람입니다. 결과물이 늘어나도 **목록표에 한 줄만 추가**하면 화면에 카드가 하나 더 생깁니다.

- `learned`는 그 주차 저장소의 `README.md` 회고를 다시 읽고 쓰세요. 한 학기 동안 무엇이 달라졌는지 보입니다.

### ② 스크린샷 넣기

1. 각 배포 사이트를 열고 화면을 캡처합니다. (Windows: `Win + Shift + S` / Mac: `Cmd + Shift + 4`)
2. `public/screenshots/` 폴더에 `w04-calculator.png`처럼 **영문 소문자·숫자·하이픈**으로 이름을 붙여 저장합니다.
3. `projects.js`의 `image`에 파일 이름을 적습니다.

### ③ 중간 커밋

`npm run dev` 화면에서 이름과 소개가 바뀌었는지 확인한 뒤 커밋합니다.
```bash
git add .
git commit -m "docs: 포트폴리오 결과물 데이터와 스크린샷 추가"
git push -u origin dev
git checkout -b portfolio
```

---

## 4단계 — Modern Web Guidance 스킬 확인 (2교시 5분)

1. Antigravity IDE 오른쪽 위 **톱니바퀴(⚙️)** → **Antigravity Settings**를 엽니다.
2. 왼쪽 **Projects** 아래에서 `26-w13-portfolio`를 누르고, 아래로 내려 **Skills** 목록에서 **`modern-web-guidance`**를 찾습니다.
3. 에이전트 패널(`Cmd/Ctrl + L`)에서 이렇게 물어봅니다.
   ```
   이 프로젝트에서 modern-web-guidance 스킬을 사용할 수 있어?
   ```

> ⚠️ 스킬은 AI가 터미널에서 `npx modern-web-guidance ...` 명령을 실행해 지침서를 찾는 방식으로 동작합니다. **명령 실행 허락을 물으면 내용을 확인하고 허용**하세요.

---

## 5단계 — 포트폴리오 화면 만들기 (2교시 25분)

이번에도 **복사할 프롬프트는 없습니다.** 어떤 포트폴리오를 만들지 먼저 정하고, Antigravity 에이전트에게 요청하세요.

### 요청할 때 꼭 넣을 것

- **"modern-web-guidance 스킬을 참고해서"** — 스킬을 확실히 쓰게 합니다.
- **"`src/data/projects.js`의 데이터를 읽어서"** — 결과물 정보를 화면 코드에 직접 적지 않게 합니다.
- **"일반 CSS로"** — 새 라이브러리를 설치하지 않게 합니다.
- 내가 원하는 구성: 레이아웃(카드 갤러리/타임라인 등), 분위기(색·글꼴), 휴대폰에서의 모습

### 지침서가 힘을 발휘하는 요청 예시 (아이디어만 참고)

- 화면 폭에 따라 카드가 1열 → 2열 → 3열로 바뀌는 갤러리
- 스크린샷이 많아도 첫 화면이 빨리 뜨게 이미지 불러오기
- 키보드 `Tab`만으로도 모든 링크에 이동할 수 있는 화면
- 카드를 누르면 자세한 회고가 열리는 창(대화상자)
- 시스템 설정에 맞춰 바뀌는 다크 모드

---

## 6단계 — 이해하고 내 것으로 고치기 (2교시 15분)

AI가 만든 결과를 그대로 두지 말고, **무엇을 참고했는지** 물어보세요.

```
방금 작업에서 modern-web-guidance의 어떤 가이드를 참고했어? 그 가이드 때문에 코드가 어떻게 달라졌는지 설명해줘.
```

- 답변에 나온 **가이드 이름(id)**과 **달라진 점**을 메모해 두세요. 3교시 `README.md` 회고에 씁니다.
- 브라우저 개발자 도구(`F12`) → **기기 모드(휴대폰 모양 아이콘)**로 휴대폰 화면에서도 깨지지 않는지 확인하세요.
- 색, 문구, 순서 등 마음에 안 드는 부분은 직접 고치거나 AI에게 다시 요청하세요.

작업이 끝나면 커밋하고 `dev`에 병합합니다.
```bash
git add .
git commit -m "feat: 포트폴리오 화면 구현"
git checkout dev
git merge portfolio
git push
```

---

## ✅ 반드시 만족해야 할 4가지 완성 기준

1. **소개 + 결과물 11개**: 소개 영역과 4~12주차 결과물 11개가 모두 화면에 나온다. (결과물 정보는 `projects.js`에서 읽는다)
2. **결과물마다 내용**: 카드마다 한 줄 설명, 배운 점, 배포 링크, 저장소 링크가 있고, 링크가 실제로 열린다. (못 고친 결과물은 "준비 중" 표시)
3. **Modern Web Guidance 활용**: AI가 참고한 가이드 이름과 그로 인해 달라진 점을 `README.md`에 1개 이상 기록한다.
4. **배포 & 반응형**: GitHub Pages로 배포되어 있고, 휴대폰 폭에서도 화면이 깨지지 않는다.

---

## 7단계 — 회고 작성 → 배포 → 제출 (3교시 30분)

### ① `README.md` 회고 작성 (`dev` 브랜치)

`README.md`의 주석(`<!-- -->`) 질문에 답을 채웁니다. 특히 **"한 학기 회고"**는 기말고사를 대신하는 중요한 부분입니다.

### ② GitHub Pages 배포

```bash
npm run build
npm run deploy
```

1. 내 Fork 저장소 → **Settings → Pages** → Branch를 **`gh-pages`** / `/(root)`로 선택하고 Save합니다.
2. 1~2분 뒤 `https://<내아이디>.github.io/26-w13-portfolio/`에 접속해 확인합니다.
3. 배포 주소를 `README.md`에 적고 커밋·푸시합니다.

### ③ 태그 & PR 제출

```bash
git add .
git commit -m "docs: 포트폴리오 회고 및 배포 링크 작성"
git push
git tag v1.0
git push origin v1.0
```

GitHub에서 **내 Fork의 `dev` → 원본(`kopo-kangseo-cybersec/26-w13-portfolio`)의 `main`** 방향으로 PR을 보내고, PR 템플릿을 채웁니다.
1~2분 뒤 자동 채점 결과가 코멘트로 달립니다. `보완 필요`가 나오면 고친 뒤 **같은 `dev` 브랜치에 다시 push**하세요.

---

## ❓ 자주 묻는 질문

**Q. 배포했는데 화면이 하얗게 나와요.**
`vite.config.js`의 `base: './'`가 지워지지 않았는지 확인하세요. AI가 설정 파일을 고쳤을 수 있습니다.

**Q. 스크린샷이 배포 사이트에서만 안 보여요.**
이미지 경로가 `/screenshots/...`처럼 `/`로 시작하면 하위 경로(`/26-w13-portfolio/`)에서 깨집니다. `./screenshots/...`처럼 상대 경로로 바꿔 달라고 AI에게 요청하세요.

**Q. AI가 Tailwind나 다른 라이브러리를 설치하려고 해요.**
거절하고 "일반 CSS로 해줘"라고 다시 요청하세요. `AGENTS.md`에도 규칙이 적혀 있습니다.

**Q. 스킬이 Skills 목록에 안 보여요.**
`.agents/skills/modern-web-guidance/SKILL.md` 파일이 있는지 확인하고, Antigravity IDE를 다시 시작하세요. 그래도 안 되면 터미널에서 다시 설치합니다.
```bash
npx skills add GoogleChrome/modern-web-guidance --skill modern-web-guidance --agent antigravity -y
```

---

## 🎉 한 학기 동안 수고 많았습니다

13주 전, 여러분은 `git commit`이 무엇인지도 몰랐습니다. 지금은 AI와 함께 기획하고, 코드를 읽고 고치고, 직접 배포하는 사람이 되었습니다.
오늘 만든 포트폴리오 주소는 취업 원서나 자기소개서에 그대로 쓸 수 있습니다. 앞으로 만드는 결과물도 `projects.js`에 한 줄씩 계속 추가해 보세요.
