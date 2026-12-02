// pages/About.jsx — route "/about"
// Rajabbaev Nazarbek · 202637334

function About() {
  return (
    <>
      <h1>About me</h1>
      <div className="about-grid">
        <section className="panel">
          <h2>Who I am</h2>
          <p>{PROFILE.intro}</p>
          <p>
            This site is my Week 13 homework: a single-page app built with React Router v6.
            Moving between pages never reloads the browser; only the part inside the layout changes.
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
