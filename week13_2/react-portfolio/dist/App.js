// AUTO-GENERATED from src/App.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// App.jsx — all routes. HashRouter keeps URLs like #/projects/weather-wardrobe,
// so GitHub Pages never shows its own 404 when a page is refreshed.
// Rajabbaev Nazarbek · 202637334
function App() {
    return (React.createElement(HashRouter, null,
        React.createElement(Routes, null,
            React.createElement(Route, { path: "/", element: React.createElement(Layout, null) },
                React.createElement(Route, { index: true, element: React.createElement(Home, null) }),
                React.createElement(Route, { path: "about", element: React.createElement(About, null) }),
                React.createElement(Route, { path: "projects", element: React.createElement(Projects, null) }),
                React.createElement(Route, { path: "projects/:id", element: React.createElement(ProjectDetail, null) }),
                React.createElement(Route, { path: "contact", element: React.createElement(Contact, null) }),
                React.createElement(Route, { path: "*", element: React.createElement(NotFound, null) })))));
}
