// AUTO-GENERATED from src/pages/RepoDetail.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// pages/RepoDetail.jsx — route "/projects/:name": one repository + its last 3 commits (GitHub API)
// Rajabbaev Nazarbek · 202637334
function CommitList({ commits }) {
    if (commits.length === 0)
        return React.createElement("p", null, "No commits yet.");
    return (React.createElement("ol", { className: "commits" }, commits.map(c => (React.createElement("li", { key: c.sha },
        React.createElement("a", { href: c.html_url, target: "_blank", rel: "noopener noreferrer" },
            React.createElement("b", null, firstLine(c.commit.message))),
        React.createElement("span", { className: "commit-meta" },
            React.createElement("code", null, c.sha.slice(0, 7)),
            " \u00B7 ",
            c.commit.author ? c.commit.author.name : "unknown author",
            c.commit.author ? " · " + shortDate(c.commit.author.date) : ""))))));
}
function RepoDetail() {
    const { name } = useParams(); // e.g. "web-programming"
    const repo = useFetch(gh.repo(name));
    const commits = useFetch(repo.data ? gh.commits(name) : null); // ask for commits only once the repo exists
    if (!repo.data) {
        return (React.createElement("section", null,
            React.createElement("p", { className: "crumbs" },
                React.createElement(Link, { to: "/projects" }, "Projects"),
                " / ",
                name),
            React.createElement(FetchStatus, { loading: repo.loading, error: repo.error, onRetry: repo.reload, what: 'the repository "' + name + '"' }),
            repo.error && React.createElement(Link, { className: "btn", to: "/projects" }, "\u2190 Back to projects")));
    }
    const r = repo.data;
    const liveSite = r.homepage || (r.has_pages ? "https://" + GITHUB_USER + ".github.io/" + r.name + "/" : "");
    return (React.createElement("article", null,
        React.createElement("p", { className: "crumbs" },
            React.createElement(Link, { to: "/projects" }, "Projects"),
            " / ",
            r.name),
        React.createElement("header", { className: "detail-head" },
            React.createElement("span", { className: "kind" },
                "GitHub repository",
                r.fork ? " · fork" : ""),
            React.createElement("h1", null,
                "\uD83D\uDCE6 ",
                r.name),
            React.createElement("p", { className: "intro" }, r.description || "No description yet.")),
        React.createElement("div", { className: "detail-grid" },
            React.createElement("section", { className: "panel" },
                React.createElement("h2", null, "\uD83D\uDD52 Last 3 commits"),
                commits.data
                    ? React.createElement(CommitList, { commits: commits.data })
                    : React.createElement(FetchStatus, { loading: commits.loading, error: commits.error, onRetry: commits.reload, what: "the commits" })),
            React.createElement("aside", { className: "panel glance" },
                React.createElement("h2", null, "At a glance"),
                React.createElement("dl", { className: "facts" },
                    React.createElement("dt", null, "Language"),
                    React.createElement("dd", null,
                        React.createElement(LanguageTag, { language: languageOf(r) })),
                    React.createElement("dt", null, "Stars"),
                    React.createElement("dd", null,
                        "\u2605 ",
                        r.stargazers_count),
                    React.createElement("dt", null, "Forks"),
                    React.createElement("dd", null, r.forks_count),
                    React.createElement("dt", null, "Open issues"),
                    React.createElement("dd", null, r.open_issues_count),
                    React.createElement("dt", null, "Created"),
                    React.createElement("dd", null, shortDate(r.created_at)),
                    React.createElement("dt", null, "Last push"),
                    React.createElement("dd", null, r.pushed_at ? shortDate(r.pushed_at) : "–"),
                    React.createElement("dt", null, "Branch"),
                    React.createElement("dd", null,
                        React.createElement("code", null, r.default_branch))),
                React.createElement("a", { className: "btn", href: r.html_url, target: "_blank", rel: "noopener noreferrer" }, "Open on GitHub \u2197"),
                liveSite && React.createElement("a", { className: "btn ghost", href: liveSite, target: "_blank", rel: "noopener noreferrer" }, "Live site \u2197"))),
        r.name === "web-programming" && (React.createElement("section", { className: "panel" },
            React.createElement("h2", null, "\uD83D\uDCDD Case studies built in this repository"),
            React.createElement("ul", { className: "weekly" }, PROJECTS.filter(p => p.featured).map(p => (React.createElement("li", { key: p.id },
                React.createElement(Link, { to: "/projects/case-study/" + p.id },
                    React.createElement("b", null, p.title),
                    React.createElement("span", null, p.week))))))))));
}
