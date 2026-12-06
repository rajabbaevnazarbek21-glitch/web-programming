// pages/Home.jsx — route "/"
// Rajabbaev Nazarbek · 202637334

function ProjectCard({ project }) {
  return (
    <Link to={"/projects/case-study/" + project.id} className="pcard">
      <span className="kind">{project.kind}</span>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <span className="tagrow">{project.tags.map(t => <span key={t} className="tag">{t}</span>)}</span>
      <span className="more">{project.caseStudy ? "Read the case study →" : "Details →"}</span>
    </Link>
  );
}

function Home() {
  const featured = PROJECTS.filter(p => p.featured);
  const { data: user } = useFetch(gh.user()); // same URL as the About page, so it is cached after the first visit
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">{PROFILE.course}</p>
          <h1>Hi, I'm {PROFILE.short} 👋</h1>
          <p className="tagline">{PROFILE.bio}</p>
          <p className="intro">{PROFILE.intro}</p>
          <div className="cta">
            <Link className="btn" to="/projects">See my projects</Link>
            <Link className="btn ghost" to="/contact">Say hello</Link>
          </div>
        </div>
        <pre className="terminal" aria-label="A small code card about me">
{`const me = {
  name: "${PROFILE.short}",
  school: "${PROFILE.school}",
  projects: ${PROJECTS.length},
  learning: ["React", "Router", "GitHub API"],
};`}
        </pre>
      </section>

      <section className="stats">
        <div><b>{PROJECTS.length}</b>projects</div>
        <div><b>{JOURNEY.length}</b>weeks of homework</div>
        <div><b>{PROFILE.skills.length}</b>skills</div>
        <div className="live-stat"><b>{user ? user.public_repos : "…"}</b>public repos <small>live from GitHub</small></div>
      </section>

      <section>
        <div className="section-head">
          <h2>Featured work</h2>
          <Link to="/projects">All projects →</Link>
        </div>
        <div className="cards">
          {featured.map(p => <ProjectCard key={p.id} project={p} />)}
        </div>
      </section>
    </>
  );
}
