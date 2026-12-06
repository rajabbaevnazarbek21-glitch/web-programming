// AUTO-GENERATED from src/components/FetchStatus.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// components/FetchStatus.jsx — the same loading and error look for every request
// Rajabbaev Nazarbek · 202637334
function FetchStatus({ loading, error, onRetry, what }) {
    if (loading) {
        return (React.createElement("div", { className: "fetch-status", role: "status" },
            React.createElement("span", { className: "spinner", "aria-hidden": "true" }),
            " Loading ",
            what,
            " from GitHub\u2026"));
    }
    if (error) {
        return (React.createElement("div", { className: "fetch-status bad", role: "alert" },
            React.createElement("p", null,
                React.createElement("b", null,
                    "\u26A0 Could not load ",
                    what,
                    "."),
                " ",
                error.message),
            onRetry && error.status !== 404 && error.status !== 409 && (React.createElement("button", { type: "button", className: "btn small", onClick: onRetry }, "Try again"))));
    }
    return null;
}
// a coloured dot + language name, like on GitHub
function LanguageTag({ language }) {
    return (React.createElement("span", { className: "lang" },
        React.createElement("i", { style: { background: languageColor(language) }, "aria-hidden": "true" }),
        language));
}
