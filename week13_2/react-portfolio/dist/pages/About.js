// AUTO-GENERATED from src/pages/About.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// pages/About.jsx — route "/about"
// Rajabbaev Nazarbek · 202637334
function About() {
    return (React.createElement(React.Fragment, null,
        React.createElement("h1", null, "About me"),
        React.createElement("div", { className: "about-grid" },
            React.createElement("section", { className: "panel" },
                React.createElement("h2", null, "Who I am"),
                React.createElement("p", null, PROFILE.intro),
                React.createElement("p", null, "This site is my Week 13 homework: a single-page app built with React Router v6. Moving between pages never reloads the browser; only the part inside the layout changes."),
                React.createElement("h2", null, "Skills"),
                React.createElement("div", { className: "tagrow" }, PROFILE.skills.map(s => React.createElement("span", { key: s, className: "tag big" }, s)))),
            React.createElement("section", { className: "panel" },
                React.createElement("h2", null, "My learning journey"),
                React.createElement("ol", { className: "timeline" }, JOURNEY.map(([week, topic]) => (React.createElement("li", { key: week },
                    React.createElement("span", null, week),
                    topic))))))));
}
