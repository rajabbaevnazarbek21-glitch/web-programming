// AUTO-GENERATED from src/pages/Projects.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// pages/Projects.jsx — route "/projects": my case studies (data.js) + my live GitHub repositories (API)
// Rajabbaev Nazarbek · 202637334
function RepoCard({ repo }) {
    return (React.createElement(Link, { to: "/projects/" + repo.name, className: "repo" },
        React.createElement("div", { className: "repo-top" },
            React.createElement("h3", null,
                "\uD83D\uDCE6 ",
                repo.name),
            repo.fork && React.createElement("span", { className: "tag soft" }, "fork")),
        React.createElement("p", null, repo.description || "No description yet."),
        React.createElement("div", { className: "repo-meta" },
            React.createElement(LanguageTag, { language: languageOf(repo) }),
            React.createElement("span", null,
                "\u2605 ",
                repo.stargazers_count),
            React.createElement("span", null,
                "updated ",
                shortDate(repo.pushed_at || repo.updated_at)))));
}
// one coloured bar that shows how my repos are split by language
function LanguageBar({ repos }) {
    const counts = {};
    repos.forEach(r => {
        const lang = languageOf(r);
        counts[lang] = (counts[lang] || 0) + 1;
    });
    const parts = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    return (React.createElement("div", { className: "langbar-wrap" },
        React.createElement("div", { className: "langbar", "aria-hidden": "true" }, parts.map(([lang, n]) => (React.createElement("i", { key: lang, style: { width: (n / repos.length) * 100 + "%", background: languageColor(lang) } })))),
        React.createElement("div", { className: "langbar-legend" }, parts.map(([lang, n]) => React.createElement("span", { key: lang },
            React.createElement(LanguageTag, { language: lang }),
            " ",
            n)))));
}
function GitHubRepos() {
    const { data: repos, loading, error, reload } = useFetch(gh.repos());
    const [language, setLanguage] = useState("All");
    if (!repos)
        return React.createElement(FetchStatus, { loading: loading, error: error, onRetry: reload, what: "my repositories" });
    if (repos.length === 0)
        return React.createElement("p", null, "No public repositories yet.");
    // the buttons come from the data: a new language automatically gets its own button
    const languages = ["All", ...new Set(repos.map(languageOf))];
    const shown = language === "All" ? repos : repos.filter(r => languageOf(r) === language);
    return (React.createElement(React.Fragment, null,
        React.createElement(LanguageBar, { repos: repos }),
        React.createElement("div", { className: "filters", role: "group", "aria-label": "Filter repositories by language" }, languages.map(l => (React.createElement("button", { key: l, type: "button", className: l === language ? "on" : "", "aria-pressed": l === language, onClick: () => setLanguage(l) }, l)))),
        React.createElement("p", { className: "count" },
            shown.length,
            " of ",
            repos.length,
            " repositories"),
        React.createElement("div", { className: "cards" }, shown.map(r => React.createElement(RepoCard, { key: r.id, repo: r })))));
}
function Projects() {
    const caseStudies = PROJECTS.filter(p => p.featured);
    const weekly = PROJECTS.filter(p => !p.featured);
    function jumpToRepos() {
        const section = document.getElementById("github-repos");
        if (section)
            section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    return (React.createElement(React.Fragment, null,
        React.createElement("h1", null, "Projects"),
        React.createElement("button", { type: "button", className: "jump", onClick: jumpToRepos }, "\uD83D\uDEF0 Live from GitHub: jump to my repositories \u2193"),
        React.createElement("section", null,
            React.createElement("h2", { className: "sec" }, "\uD83D\uDCDD Case studies"),
            React.createElement("div", { className: "cards" }, caseStudies.map(p => React.createElement(ProjectCard, { key: p.id, project: p })))),
        React.createElement("section", null,
            React.createElement("h2", { className: "sec" }, "\uD83D\uDCDA Weekly projects"),
            React.createElement("ul", { className: "weekly" }, weekly.map(p => (React.createElement("li", { key: p.id },
                React.createElement(Link, { to: "/projects/case-study/" + p.id },
                    React.createElement("b", null, p.title),
                    React.createElement("span", null, p.week))))))),
        React.createElement("section", { id: "github-repos", className: "gh-section" },
            React.createElement("h2", { className: "sec" },
                "\uD83D\uDEF0 Live from GitHub ",
                React.createElement("small", null,
                    "@",
                    GITHUB_USER)),
            React.createElement("p", { className: "intro" },
                "Loaded by my ",
                React.createElement("code", null, "useFetch"),
                " hook from ",
                React.createElement("code", null,
                    "GET /users/",
                    GITHUB_USER,
                    "/repos"),
                ". Pick a language to filter."),
            React.createElement(GitHubRepos, null))));
}
