// AUTO-GENERATED from src/Layout.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// Layout.jsx — header + NavLink navbar + footer shared by every page; <Outlet /> shows the current page
// Rajabbaev Nazarbek · 202637334
function Layout() {
    const { pathname } = useLocation();
    // start each new page at the top
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return (React.createElement("div", { className: "shell" },
        React.createElement("header", { className: "topnav" },
            React.createElement(Link, { to: "/", className: "brand", "aria-label": "Home" },
                React.createElement("span", { className: "mono-badge" }, "NR"),
                " ",
                PROFILE.short,
                React.createElement("span", { className: "dot" }, ".")),
            React.createElement("nav", { "aria-label": "Main" },
                React.createElement(NavLink, { to: "/", end: true }, "Home"),
                React.createElement(NavLink, { to: "/about" }, "About"),
                React.createElement(NavLink, { to: "/projects" }, "Projects"),
                React.createElement(NavLink, { to: "/contact" }, "Contact"))),
        React.createElement("main", { className: "page" },
            React.createElement(Outlet, null)),
        React.createElement("footer", { className: "site-foot" },
            React.createElement("span", null,
                "\u00A9 2026 ",
                PROFILE.name,
                " \u00B7 ",
                PROFILE.studentId),
            React.createElement("span", null,
                "React Router v6 + live GitHub API data \u00B7 ",
                React.createElement("a", { href: SITE }, "Homework hub \u2197")))));
}
