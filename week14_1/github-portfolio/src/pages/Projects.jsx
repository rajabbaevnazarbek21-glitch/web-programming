// pages/Projects.jsx — route "/projects": my case studies (data.js) + my live GitHub repositories (API)
// Rajabbaev Nazarbek · 202637334

function RepoCard({ repo }) {
  return (
    <Link to={"/projects/" + repo.name} className="repo">
      <div className="repo-top">
        <h3>📦 {repo.name}</h3>
        {repo.fork && <span className="tag soft">fork</span>}
      </div>
      <p>{repo.description || "No description yet."}</p>
      <div className="repo-meta">
        <LanguageTag language={languageOf(repo)} />
        <span>★ {repo.stargazers_count}</span>
        <span>updated {shortDate(repo.pushed_at || repo.updated_at)}</span>
      </div>
    </Link>
  );
}

// one coloured bar that shows how my repos are split by language
function LanguageBar({ repos }) {
  const counts = {};
  repos.forEach(r => {
    const lang = languageOf(r);
    counts[lang] = (counts[lang] || 0) + 1;
  });
  const parts = Object.entries(counts).sort((a, b) => b[1] - a[1]);

  return (
    <div className="langbar-wrap">
      <div className="langbar" aria-hidden="true">
        {parts.map(([lang, n]) => (
          <i key={lang} style={{ width: (n / repos.length) * 100 + "%", background: languageColor(lang) }}></i>
        ))}
      </div>
      <div className="langbar-legend">
        {parts.map(([lang, n]) => <span key={lang}><LanguageTag language={lang} /> {n}</span>)}
      </div>
    </div>
  );
}

function GitHubRepos() {
  const { data: repos, loading, error, reload } = useFetch(gh.repos());
  const [language, setLanguage] = useState("All");

  if (!repos) return <FetchStatus loading={loading} error={error} onRetry={reload} what="my repositories" />;
  if (repos.length === 0) return <p>No public repositories yet.</p>;

  // the buttons come from the data: a new language automatically gets its own button
  const languages = ["All", ...new Set(repos.map(languageOf))];
  const shown = language === "All" ? repos : repos.filter(r => languageOf(r) === language);

  return (
    <>
      <LanguageBar repos={repos} />
      <div className="filters" role="group" aria-label="Filter repositories by language">
        {languages.map(l => (
          <button key={l} type="button" className={l === language ? "on" : ""} aria-pressed={l === language}
            onClick={() => setLanguage(l)}>
            {l}
          </button>
        ))}
      </div>
      <p className="count">{shown.length} of {repos.length} repositories</p>
      <div className="cards">{shown.map(r => <RepoCard key={r.id} repo={r} />)}</div>
    </>
  );
}

function Projects() {
  const caseStudies = PROJECTS.filter(p => p.featured);
  const weekly = PROJECTS.filter(p => !p.featured);

  function jumpToRepos() {
    const section = document.getElementById("github-repos");
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <h1>Projects</h1>
      <button type="button" className="jump" onClick={jumpToRepos}>🛰 Live from GitHub: jump to my repositories ↓</button>

      <section>
        <h2 className="sec">📝 Case studies</h2>
        <div className="cards">{caseStudies.map(p => <ProjectCard key={p.id} project={p} />)}</div>
      </section>

      <section>
        <h2 className="sec">📚 Weekly projects</h2>
        <ul className="weekly">
          {weekly.map(p => (
            <li key={p.id}>
              <Link to={"/projects/case-study/" + p.id}><b>{p.title}</b><span>{p.week}</span></Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="github-repos" className="gh-section">
        <h2 className="sec">🛰 Live from GitHub <small>@{GITHUB_USER}</small></h2>
        <p className="intro">
          Loaded by my <code>useFetch</code> hook from <code>GET /users/{GITHUB_USER}/repos</code>. Pick a language to filter.
        </p>
        <GitHubRepos />
      </section>
    </>
  );
}
