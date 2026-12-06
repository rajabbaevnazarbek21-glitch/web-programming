// AUTO-GENERATED from src/pages/About.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// pages/About.jsx — route "/about": my live GitHub profile (GET /users/:user) + skills and learning journey
// Rajabbaev Nazarbek · 202637334
function GitHubProfile() {
    const { data: user, loading, error, reload } = useFetch(gh.user());
    if (!user)
        return React.createElement(FetchStatus, { loading: loading, error: error, onRetry: reload, what: "my GitHub profile" });
    return (React.createElement("div", { className: "gh-profile" },
        React.createElement("img", { src: user.avatar_url, alt: "GitHub avatar of " + user.login, width: "120", height: "120" }),
        React.createElement("div", null,
            React.createElement("h2", null, user.name || PROFILE.name),
            React.createElement("p", { className: "handle" },
                "@",
                user.login),
            React.createElement("p", { className: "bio" }, user.bio || PROFILE.bio),
            React.createElement("div", { className: "gh-stats" },
                React.createElement("span", null,
                    React.createElement("b", null, user.followers),
                    " followers"),
                React.createElement("span", null,
                    React.createElement("b", null, user.following),
                    " following"),
                React.createElement("span", null,
                    React.createElement("b", null, user.public_repos),
                    " public repos"),
                React.createElement("span", null,
                    "joined ",
                    shortDate(user.created_at))),
            React.createElement("a", { className: "btn ghost", href: user.html_url, target: "_blank", rel: "noopener noreferrer" }, "Open my GitHub profile \u2197"))));
}
function About() {
    return (React.createElement(React.Fragment, null,
        React.createElement("h1", null, "About me"),
        React.createElement("section", { className: "panel gh-card", "aria-label": "My GitHub profile" },
            React.createElement("span", { className: "live-badge" }, "\u25CF live from GitHub"),
            React.createElement(GitHubProfile, null)),
        React.createElement("div", { className: "about-grid" },
            React.createElement("section", { className: "panel" },
                React.createElement("h2", null, "Who I am"),
                React.createElement("p", null, PROFILE.intro),
                React.createElement("p", null,
                    "This site is my Week 14 homework: last week's React Router portfolio, now reading real data from the GitHub API through one reusable ",
                    React.createElement("code", null, "useFetch"),
                    " hook."),
                React.createElement("h2", null, "Skills"),
                React.createElement("div", { className: "tagrow" }, PROFILE.skills.map(s => React.createElement("span", { key: s, className: "tag big" }, s)))),
            React.createElement("section", { className: "panel" },
                React.createElement("h2", null, "My learning journey"),
                React.createElement("ol", { className: "timeline" }, JOURNEY.map(([week, topic]) => (React.createElement("li", { key: week },
                    React.createElement("span", null, week),
                    topic))))))));
}
