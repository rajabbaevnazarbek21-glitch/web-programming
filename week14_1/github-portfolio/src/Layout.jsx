// Layout.jsx — header + NavLink navbar + footer shared by every page; <Outlet /> shows the current page
// Rajabbaev Nazarbek · 202637334

function Layout() {
  const { pathname } = useLocation();

  // start each new page at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="shell">
      <header className="topnav">
        <Link to="/" className="brand" aria-label="Home">
          <span className="mono-badge">NR</span> {PROFILE.short}<span className="dot">.</span>
        </Link>
        <nav aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>

      <main className="page">
        <Outlet />
      </main>

      <footer className="site-foot">
        <span>© 2026 {PROFILE.name} · {PROFILE.studentId}</span>
        <span>React Router v6 + live GitHub API data · <a href={SITE}>Homework hub ↗</a></span>
      </footer>
    </div>
  );
}
