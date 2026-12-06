// AUTO-GENERATED from src/pages/CaseStudy.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// pages/CaseStudy.jsx — route "/projects/case-study/:id" (my written case studies from data.js, no API)
// Rajabbaev Nazarbek · 202637334
function CaseStudy() {
    const { id } = useParams(); // e.g. "weather-wardrobe"
    const index = PROJECTS.findIndex(p => p.id === id);
    if (index === -1) {
        return (React.createElement("section", { className: "empty" },
            React.createElement("h1", null, "Project not found"),
            React.createElement("p", null,
                "There is no project called ",
                React.createElement("code", null, id),
                "."),
            React.createElement(Link, { className: "btn", to: "/projects" }, "\u2190 Back to all projects")));
    }
    const project = PROJECTS[index];
    const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(index + 1) % PROJECTS.length];
    const study = project.caseStudy;
    return (React.createElement("article", null,
        React.createElement("p", { className: "crumbs" },
            React.createElement(Link, { to: "/projects" }, "Projects"),
            " / ",
            project.title),
        React.createElement("header", { className: "detail-head" },
            React.createElement("span", { className: "kind" },
                project.kind,
                " \u00B7 ",
                project.week),
            React.createElement("h1", null, project.title),
            React.createElement("p", { className: "intro" }, project.summary)),
        React.createElement("div", { className: "detail-grid" },
            React.createElement("div", null, study ? (React.createElement(React.Fragment, null,
                React.createElement("section", { className: "panel" },
                    React.createElement("h2", null, "\uD83C\uDFAF Goal"),
                    React.createElement("p", null, study.goal)),
                React.createElement("section", { className: "panel" },
                    React.createElement("h2", null, "\uD83D\uDEE0 What I built"),
                    React.createElement("ul", { className: "checks" }, study.built.map(b => React.createElement("li", { key: b }, b)))),
                React.createElement("section", { className: "panel" },
                    React.createElement("h2", null, "\uD83E\uDDE9 Challenge"),
                    React.createElement("p", null, study.challenge)))) : (React.createElement("section", { className: "panel" },
                React.createElement("h2", null, "About this project"),
                React.createElement("p", null, project.summary),
                React.createElement("p", null, "This is one of my shorter weekly projects. Open it to try it live.")))),
            React.createElement("aside", { className: "panel glance" },
                React.createElement("h2", null, "At a glance"),
                React.createElement("p", null,
                    React.createElement("b", null, "When:"),
                    " ",
                    project.week),
                React.createElement("div", { className: "tagrow" }, project.tags.map(t => React.createElement("span", { key: t, className: "tag" }, t))),
                study && (React.createElement(React.Fragment, null,
                    React.createElement("h3", null, "What I learned"),
                    React.createElement("div", { className: "tagrow" }, study.learned.map(l => React.createElement("span", { key: l, className: "tag soft" }, l))))),
                React.createElement("a", { className: "btn", href: project.url, target: "_blank", rel: "noopener noreferrer" }, "Open live project \u2197"))),
        React.createElement("nav", { className: "pager", "aria-label": "More projects" },
            React.createElement(Link, { to: "/projects/case-study/" + prev.id },
                "\u2190 ",
                prev.title),
            React.createElement(Link, { to: "/projects/case-study/" + next.id },
                next.title,
                " \u2192"))));
}
