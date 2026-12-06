// AUTO-GENERATED from src/github.js (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// github.js — GitHub API addresses and small helpers for showing repo data
// Rajabbaev Nazarbek · 202637334
const GITHUB_USER = "rajabbaevnazarbek21-glitch";
const GITHUB_API = "https://api.github.com";
const gh = {
    user: () => GITHUB_API + "/users/" + GITHUB_USER,
    repos: () => GITHUB_API + "/users/" + GITHUB_USER + "/repos?sort=updated&per_page=100",
    repo: name => GITHUB_API + "/repos/" + GITHUB_USER + "/" + encodeURIComponent(name),
    commits: name => GITHUB_API + "/repos/" + GITHUB_USER + "/" + encodeURIComponent(name) + "/commits?per_page=3",
};
// colours used by GitHub for common languages (grey for anything else)
const LANGUAGE_COLORS = {
    JavaScript: "#f1e05a", TypeScript: "#3178c6", HTML: "#e34c26", CSS: "#563d7c",
    Python: "#3572A5", Java: "#b07219", C: "#555555", "C++": "#f34b7d", Shell: "#89e051",
};
const NO_LANGUAGE = "Other";
function languageOf(repo) {
    return repo.language || NO_LANGUAGE;
}
function languageColor(language) {
    return LANGUAGE_COLORS[language] || "#94a3b8";
}
function shortDate(iso) {
    return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
function firstLine(message) {
    return String(message).split("\n")[0];
}
