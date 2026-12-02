// AUTO-GENERATED from src/pages/Projects.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// pages/Projects.jsx — route "/projects" (the tag filter lives in the URL: /projects?tag=React)
// Rajabbaev Nazarbek · 202637334
const ALL_TAGS = ["All", ...new Set(PROJECTS.flatMap(p => p.tags))];
function Projects() {
    const [searchParams, setSearchParams] = useSearchParams();
    const tag = searchParams.get("tag") || "All";
    const shown = tag === "All" ? PROJECTS : PROJECTS.filter(p => p.tags.includes(tag));
    return (React.createElement(React.Fragment, null,
        React.createElement("h1", null, "Projects"),
        React.createElement("p", { className: "intro" },
            "Everything here is loaded from ",
            React.createElement("code", null, "data.js"),
            ". Pick a tag to filter; the filter is saved in the URL."),
        React.createElement("div", { className: "filters", role: "group", "aria-label": "Filter by tag" }, ALL_TAGS.map(t => (React.createElement("button", { key: t, type: "button", className: t === tag ? "on" : "", "aria-pressed": t === tag, onClick: () => setSearchParams(t === "All" ? {} : { tag: t }) }, t)))),
        React.createElement("p", { className: "count" },
            shown.length,
            " project",
            shown.length === 1 ? "" : "s"),
        React.createElement("div", { className: "cards" }, shown.map(p => React.createElement(ProjectCard, { key: p.id, project: p })))));
}
