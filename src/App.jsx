import { profile, projects } from './data/projects.js'

// 출발점 화면 — 데이터가 제대로 들어갔는지 확인하는 용도입니다.
// 2교시에 Antigravity + Modern Web Guidance로 나만의 포트폴리오 화면으로 바꿉니다.
function App() {
  return (
    <main>
      <h1>{profile.name || '이름을 입력하세요'}</h1>
      <p>{profile.intro || 'src/data/projects.js에서 한 줄 소개를 입력하세요'}</p>

      <h2>결과물 ({projects.length}개)</h2>
      <ul>
        {projects.map((p) => (
          <li key={p.repo}>
            [{p.week}주차] {p.title} — {p.url ? <a href={p.url}>배포 사이트</a> : '배포 URL 미입력'}
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
