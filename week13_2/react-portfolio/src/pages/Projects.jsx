// pages/Projects.jsx — route "/projects" (the tag filter lives in the URL: /projects?tag=React)
// Rajabbaev Nazarbek · 202637334

const ALL_TAGS = ["All", ...new Set(PROJECTS.flatMap(p => p.tags))];

function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tag = searchParams.get("tag") || "All";
  const shown = tag === "All" ? PROJECTS : PROJECTS.filter(p => p.tags.includes(tag));

  return (
    <>
      <h1>Projects</h1>
      <p className="intro">Everything here is loaded from <code>data.js</code>. Pick a tag to filter; the filter is saved in the URL.</p>
      <div className="filters" role="group" aria-label="Filter by tag">
        {ALL_TAGS.map(t => (
          <button key={t} type="button" className={t === tag ? "on" : ""} aria-pressed={t === tag}
            onClick={() => setSearchParams(t === "All" ? {} : { tag: t })}>
            {t}
          </button>
        ))}
      </div>
      <p className="count">{shown.length} project{shown.length === 1 ? "" : "s"}</p>
      <div className="cards">
        {shown.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
    </>
  );
}
