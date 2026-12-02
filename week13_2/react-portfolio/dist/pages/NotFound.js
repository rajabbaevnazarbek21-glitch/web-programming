// AUTO-GENERATED from src/pages/NotFound.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// pages/NotFound.jsx — any unknown URL (route "*")
// Rajabbaev Nazarbek · 202637334
function NotFound() {
    const { pathname } = useLocation();
    return (React.createElement("section", { className: "empty" },
        React.createElement("p", { className: "big404" }, "404"),
        React.createElement("h1", null, "This page wandered off"),
        React.createElement("p", null,
            "Nothing lives at ",
            React.createElement("code", null, pathname),
            "."),
        React.createElement("div", { className: "cta" },
            React.createElement(Link, { className: "btn", to: "/" }, "\uD83C\uDFE0 Home"),
            React.createElement(Link, { className: "btn ghost", to: "/projects" }, "See projects"))));
}
