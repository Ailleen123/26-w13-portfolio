import { profile, projects } from './data/projects.js'

function App() {
  const liveCount = projects.filter((project) => project.url).length

  return (
    <>
      <a className="skip-link" href="#projects">결과물로 건너뛰기</a>
      <header className="hero">
        <nav className="nav shell" aria-label="주요 탐색">
          <a className="brand" href="#top" aria-label="포트폴리오 처음으로">A.</a>
          <a className="nav-link" href="#projects">Projects</a>
          <a className="nav-link" href="#about">About</a>
          {profile.github && (
            <a className="github-link" href={profile.github} target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
        </nav>

        <div className="hero-content shell" id="top">
          <p className="eyebrow"><span /> 2026 · Semester 1</p>
          <h1>{profile.name || '이름을 입력하세요'}<span>.</span></h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-meta" aria-label="포트폴리오 요약">
            <div><strong>{projects.length}</strong><span>Projects</span></div>
            <div><strong>4—12</strong><span>Weeks</span></div>
            <div><strong>{liveCount}</strong><span>Live</span></div>
          </div>
        </div>
      </header>

      <main>
        <section className="projects-section" id="projects" aria-labelledby="projects-heading">
          <div className="section-heading shell">
            <div>
              <p className="eyebrow"><span /> Archive</p>
              <h2 id="projects-heading">학기 동안 만든 결과물</h2>
            </div>
            <p className="section-count">01 — {String(projects.length).padStart(2, '0')}</p>
          </div>

          <div className="project-grid shell">
            {projects.map((project) => (
              <article className="project-card" key={project.repo}>
                {project.image ? (
                  <img
                    className="project-media"
                    src={`./screenshots/${project.image}`}
                    alt={`${project.title} 실행 화면`}
                    loading="lazy"
                    width="640"
                    height="400"
                  />
                ) : (
                  <div className="project-preview" role="img" aria-label={`${project.title} 미리보기 준비 중`}>
                    <div className="preview-window" aria-hidden="true">
                      <span /><span /><span />
                      <div className="preview-mark">{project.week}</div>
                    </div>
                    <p>Preview</p>
                  </div>
                )}

                <header>
                  <p className="week-label">Week {project.week}</p>
                  <h3>
                    {project.url ? (
                      <a className="card-link" href={project.url} target="_blank" rel="noreferrer">
                        {project.title}
                      </a>
                    ) : project.title}
                  </h3>
                </header>

                <div className="project-copy">
                  <p className="summary">{project.summary || '프로젝트 설명을 준비 중입니다.'}</p>
                  <p className="learned"><span>배운 점</span>{project.learned || '이번 주차 회고를 추가할 예정입니다.'}</p>
                  <ul className="tools" aria-label="사용한 기술">
                    {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
                  </ul>
                </div>

                <footer className="project-actions">
                  {project.url ? (
                    <a className="action action-primary" href={project.url} target="_blank" rel="noreferrer">
                      배포 사이트 <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <span className="action action-disabled">준비 중</span>
                  )}
                  {project.code && (
                    <a className="action" href={project.code} target="_blank" rel="noreferrer">
                      저장소 <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </footer>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section shell" id="about" aria-labelledby="about-heading">
          <p className="eyebrow"><span /> About</p>
          <h2 id="about-heading">기록하는 동안 성장했습니다.</h2>
          <p>
            처음에는 코드를 따라 만드는 데서 시작했지만, 이제는 기능을 나누고
            오류를 확인하며 직접 수정할 수 있게 되었습니다.
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell">
          <p>© 2026 {profile.name}</p>
          <a href="#top">맨 위로 <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  )
}

export default App
