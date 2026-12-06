// pages/RepoDetail.jsx — route "/projects/:name": one repository + its last 3 commits (GitHub API)
// Rajabbaev Nazarbek · 202637334

function CommitList({ commits }) {
  if (commits.length === 0) return <p>No commits yet.</p>;
  return (
    <ol className="commits">
      {commits.map(c => (
        <li key={c.sha}>
          <a href={c.html_url} target="_blank" rel="noopener noreferrer"><b>{firstLine(c.commit.message)}</b></a>
          <span className="commit-meta">
            <code>{c.sha.slice(0, 7)}</code> · {c.commit.author ? c.commit.author.name : "unknown author"}
            {c.commit.author ? " · " + shortDate(c.commit.author.date) : ""}
          </span>
        </li>
      ))}
    </ol>
  );
}

function RepoDetail() {
  const { name } = useParams(); // e.g. "web-programming"
  const repo = useFetch(gh.repo(name));
  const commits = useFetch(repo.data ? gh.commits(name) : null); // ask for commits only once the repo exists

  if (!repo.data) {
    return (
      <section>
        <p className="crumbs"><Link to="/projects">Projects</Link> / {name}</p>
        <FetchStatus loading={repo.loading} error={repo.error} onRetry={repo.reload} what={'the repository "' + name + '"'} />
        {repo.error && <Link className="btn" to="/projects">← Back to projects</Link>}
      </section>
    );
  }

  const r = repo.data;
  const liveSite = r.homepage || (r.has_pages ? "https://" + GITHUB_USER + ".github.io/" + r.name + "/" : "");

  return (
    <article>
      <p className="crumbs"><Link to="/projects">Projects</Link> / {r.name}</p>
      <header className="detail-head">
        <span className="kind">GitHub repository{r.fork ? " · fork" : ""}</span>
        <h1>📦 {r.name}</h1>
        <p className="intro">{r.description || "No description yet."}</p>
      </header>

      <div className="detail-grid">
        <section className="panel">
          <h2>🕒 Last 3 commits</h2>
          {commits.data
            ? <CommitList commits={commits.data} />
            : <FetchStatus loading={commits.loading} error={commits.error} onRetry={commits.reload} what="the commits" />}
        </section>

        <aside className="panel glance">
          <h2>At a glance</h2>
          <dl className="facts">
            <dt>Language</dt><dd><LanguageTag language={languageOf(r)} /></dd>
            <dt>Stars</dt><dd>★ {r.stargazers_count}</dd>
            <dt>Forks</dt><dd>{r.forks_count}</dd>
            <dt>Open issues</dt><dd>{r.open_issues_count}</dd>
            <dt>Created</dt><dd>{shortDate(r.created_at)}</dd>
            <dt>Last push</dt><dd>{r.pushed_at ? shortDate(r.pushed_at) : "–"}</dd>
            <dt>Branch</dt><dd><code>{r.default_branch}</code></dd>
          </dl>
          <a className="btn" href={r.html_url} target="_blank" rel="noopener noreferrer">Open on GitHub ↗</a>
          {liveSite && <a className="btn ghost" href={liveSite} target="_blank" rel="noopener noreferrer">Live site ↗</a>}
        </aside>
      </div>

      {r.name === "web-programming" && (
        <section className="panel">
          <h2>📝 Case studies built in this repository</h2>
          <ul className="weekly">
            {PROJECTS.filter(p => p.featured).map(p => (
              <li key={p.id}><Link to={"/projects/case-study/" + p.id}><b>{p.title}</b><span>{p.week}</span></Link></li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
