// pages/About.jsx — route "/about": my live GitHub profile (GET /users/:user) + skills and learning journey
// Rajabbaev Nazarbek · 202637334

function GitHubProfile() {
  const { data: user, loading, error, reload } = useFetch(gh.user());

  if (!user) return <FetchStatus loading={loading} error={error} onRetry={reload} what="my GitHub profile" />;

  return (
    <div className="gh-profile">
      <img src={user.avatar_url} alt={"GitHub avatar of " + user.login} width="120" height="120" />
      <div>
        <h2>{user.name || PROFILE.name}</h2>
        <p className="handle">@{user.login}</p>
        <p className="bio">{user.bio || PROFILE.bio}</p>
        <div className="gh-stats">
          <span><b>{user.followers}</b> followers</span>
          <span><b>{user.following}</b> following</span>
          <span><b>{user.public_repos}</b> public repos</span>
          <span>joined {shortDate(user.created_at)}</span>
        </div>
        <a className="btn ghost" href={user.html_url} target="_blank" rel="noopener noreferrer">Open my GitHub profile ↗</a>
      </div>
    </div>
  );
}

function About() {
  return (
    <>
      <h1>About me</h1>
      <section className="panel gh-card" aria-label="My GitHub profile">
        <span className="live-badge">● live from GitHub</span>
        <GitHubProfile />
      </section>

      <div className="about-grid">
        <section className="panel">
          <h2>Who I am</h2>
          <p>{PROFILE.intro}</p>
          <p>
            This site is my Week 14 homework: last week's React Router portfolio, now reading real data
            from the GitHub API through one reusable <code>useFetch</code> hook.
          </p>
          <h2>Skills</h2>
          <div className="tagrow">{PROFILE.skills.map(s => <span key={s} className="tag big">{s}</span>)}</div>
        </section>

        <section className="panel">
          <h2>My learning journey</h2>
          <ol className="timeline">
            {JOURNEY.map(([week, topic]) => (
              <li key={week}><span>{week}</span>{topic}</li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
