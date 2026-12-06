// AUTO-GENERATED from src/pages/Home.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// pages/Home.jsx — route "/"
// Rajabbaev Nazarbek · 202637334
function ProjectCard({ project }) {
    return (React.createElement(Link, { to: "/projects/case-study/" + project.id, className: "pcard" },
        React.createElement("span", { className: "kind" }, project.kind),
        React.createElement("h3", null, project.title),
        React.createElement("p", null, project.summary),
        React.createElement("span", { className: "tagrow" }, project.tags.map(t => React.createElement("span", { key: t, className: "tag" }, t))),
        React.createElement("span", { className: "more" }, project.caseStudy ? "Read the case study →" : "Details →")));
}
function Home() {
    const featured = PROJECTS.filter(p => p.featured);
    const { data: user } = useFetch(gh.user()); // same URL as the About page, so it is cached after the first visit
    return (React.createElement(React.Fragment, null,
        React.createElement("section", { className: "hero" },
            React.createElement("div", null,
                React.createElement("p", { className: "eyebrow" }, PROFILE.course),
                React.createElement("h1", null,
                    "Hi, I'm ",
                    PROFILE.short,
                    " \uD83D\uDC4B"),
                React.createElement("p", { className: "tagline" }, PROFILE.bio),
                React.createElement("p", { className: "intro" }, PROFILE.intro),
                React.createElement("div", { className: "cta" },
                    React.createElement(Link, { className: "btn", to: "/projects" }, "See my projects"),
                    React.createElement(Link, { className: "btn ghost", to: "/contact" }, "Say hello"))),
            React.createElement("pre", { className: "terminal", "aria-label": "A small code card about me" }, `const me = {
  name: "${PROFILE.short}",
  school: "${PROFILE.school}",
  projects: ${PROJECTS.length},
  learning: ["React", "Router", "GitHub API"],
};`)),
        React.createElement("section", { className: "stats" },
            React.createElement("div", null,
                React.createElement("b", null, PROJECTS.length),
                "projects"),
            React.createElement("div", null,
                React.createElement("b", null, JOURNEY.length),
                "weeks of homework"),
            React.createElement("div", null,
                React.createElement("b", null, PROFILE.skills.length),
                "skills"),
            React.createElement("div", { className: "live-stat" },
                React.createElement("b", null, user ? user.public_repos : "…"),
                "public repos ",
                React.createElement("small", null, "live from GitHub"))),
        React.createElement("section", null,
            React.createElement("div", { className: "section-head" },
                React.createElement("h2", null, "Featured work"),
                React.createElement(Link, { to: "/projects" }, "All projects \u2192")),
            React.createElement("div", { className: "cards" }, featured.map(p => React.createElement(ProjectCard, { key: p.id, project: p }))))));
}
