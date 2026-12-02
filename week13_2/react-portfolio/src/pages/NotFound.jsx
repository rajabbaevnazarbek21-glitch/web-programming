// pages/NotFound.jsx — any unknown URL (route "*")
// Rajabbaev Nazarbek · 202637334

function NotFound() {
  const { pathname } = useLocation();
  return (
    <section className="empty">
      <p className="big404">404</p>
      <h1>This page wandered off</h1>
      <p>Nothing lives at <code>{pathname}</code>.</p>
      <div className="cta">
        <Link className="btn" to="/">🏠 Home</Link>
        <Link className="btn ghost" to="/projects">See projects</Link>
      </div>
    </section>
  );
}
