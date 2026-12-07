// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: 'Ailleen',
  intro: '프론트엔드와 보안을 배워온 한 학기의 웹 제작 기록을 담은 포트폴리오입니다.',
  github: 'https://github.com/Ailleen123',
}

export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: '', code: 'https://github.com/Ailleen123/26-w04-calculator',
    summary: '사칙연산과 키보드 입력을 지원하는 계산기',
    learned: 'AI가 작성한 코드를 실행하고 구조를 읽으며 직접 수정하는 방법을 익혔습니다.',
    image: '',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: '', code: 'https://github.com/Ailleen123/26-w04-profilecard',
    summary: '다양한 화면 크기에서 자연스럽게 보이는 자기소개 카드',
    learned: '상대 단위와 미디어 쿼리를 사용해 모바일 환경을 고려한 화면을 만들었습니다.',
    image: '',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: '', code: 'https://github.com/Ailleen123/26-w05-web-inline',
    summary: '보안 서비스를 소개하는 첫 번째 기업형 웹사이트',
    learned: 'Copilot 인라인 제안을 적용하고 원하는 방향으로 코드를 다듬는 협업을 경험했습니다.',
    image: '',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: '', code: 'https://github.com/Ailleen123/26-w05-web-plan',
    summary: '기획과 구현을 분리해 만든 보안회사 소개 사이트',
    learned: '구현 전 계획을 세우고 단계별로 기능을 검증하는 방식의 중요성을 배웠습니다.',
    image: '',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://Ailleen123.github.io/26-w06-apple/', code: 'https://github.com/Ailleen123/26-w06-apple',
    summary: '제한 시간 안에 합이 맞는 사과를 고르는 게임',
    learned: 'PRD를 기준으로 요구사항을 구현하고 Agent로 반복 수정하는 과정을 익혔습니다.',
    image: '',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://Ailleen123.github.io/26-w06-minesweeper/', code: 'https://github.com/Ailleen123/26-w06-minesweeper',
    summary: '상태와 주변 지뢰 수를 계산하는 지뢰찾기 게임',
    learned: '2차원 배열과 재귀 탐색을 활용해 게임 상태를 설계하고 관리했습니다.',
    image: '',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: '', code: 'https://github.com/Ailleen123/26-w08-todo',
    summary: '할 일을 추가·완료·삭제할 수 있는 투두리스트',
    learned: '배포 환경과 로컬 개발 환경을 분리해 클라우드 기반 개발 흐름을 익혔습니다.',
    image: '',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: '', code: 'https://github.com/Ailleen123/26-w09-diary',
    summary: '감정과 생각을 기록하고 저장하는 일기 앱',
    learned: 'React 상태와 외부 데이터베이스를 연결해 사용자 데이터를 저장했습니다.',
    image: '',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: '', code: 'https://github.com/Ailleen123/26-w10-weather',
    summary: '외부 API로 날씨와 대기 정보를 보여주는 대시보드',
    learned: '비동기 요청과 로딩·오류 상태를 처리하는 방법을 배웠습니다.',
    image: '',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: '', code: 'https://github.com/Ailleen123/26-w11-mobile-otp',
    summary: '브라우저 환경에서 동작하는 모바일 OTP 생성 도구',
    learned: 'Web Crypto API와 시간 기반 인증 원리를 실제 기능으로 구현했습니다.',
    image: '',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: '', code: 'https://github.com/Ailleen123/26-w12-password',
    summary: '비밀번호 강도와 유출 여부를 점검하는 보안 도구',
    learned: '브라우저 암호화 API와 외부 보안 API를 안전하게 활용하는 경험을 쌓았습니다.',
    image: '',
  },
]
