// pages/CaseStudy.jsx — route "/projects/case-study/:id" (my written case studies from data.js, no API)
// Rajabbaev Nazarbek · 202637334

function CaseStudy() {
  const { id } = useParams(); // e.g. "weather-wardrobe"
  const index = PROJECTS.findIndex(p => p.id === id);

  if (index === -1) {
    return (
      <section className="empty">
        <h1>Project not found</h1>
        <p>There is no project called <code>{id}</code>.</p>
        <Link className="btn" to="/projects">← Back to all projects</Link>
      </section>
    );
  }

  const project = PROJECTS[index];
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const study = project.caseStudy;

  return (
    <article>
      <p className="crumbs"><Link to="/projects">Projects</Link> / {project.title}</p>
      <header className="detail-head">
        <span className="kind">{project.kind} · {project.week}</span>
        <h1>{project.title}</h1>
        <p className="intro">{project.summary}</p>
      </header>

      <div className="detail-grid">
        <div>
          {study ? (
            <>
              <section className="panel">
                <h2>🎯 Goal</h2>
                <p>{study.goal}</p>
              </section>
              <section className="panel">
                <h2>🛠 What I built</h2>
                <ul className="checks">{study.built.map(b => <li key={b}>{b}</li>)}</ul>
              </section>
              <section className="panel">
                <h2>🧩 Challenge</h2>
                <p>{study.challenge}</p>
              </section>
            </>
          ) : (
            <section className="panel">
              <h2>About this project</h2>
              <p>{project.summary}</p>
              <p>This is one of my shorter weekly projects. Open it to try it live.</p>
            </section>
          )}
        </div>

        <aside className="panel glance">
          <h2>At a glance</h2>
          <p><b>When:</b> {project.week}</p>
          <div className="tagrow">{project.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
          {study && (
            <>
              <h3>What I learned</h3>
              <div className="tagrow">{study.learned.map(l => <span key={l} className="tag soft">{l}</span>)}</div>
            </>
          )}
          <a className="btn" href={project.url} target="_blank" rel="noopener noreferrer">Open live project ↗</a>
        </aside>
      </div>

      <nav className="pager" aria-label="More projects">
        <Link to={"/projects/case-study/" + prev.id}>← {prev.title}</Link>
        <Link to={"/projects/case-study/" + next.id}>{next.title} →</Link>
      </nav>
    </article>
  );
}
