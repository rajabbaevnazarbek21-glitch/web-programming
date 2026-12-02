# Week 13_2 Homework: Portfolio as a React SPA (React Router v6)

Rajabbaev Nazarbek · Student ID 202637334 · K0126002 Web Programming

Live: https://rajabbaevnazarbek21-glitch.github.io/web-programming/week13_2/react-portfolio/

## Routes
| URL | Page |
|---|---|
| `#/` | Home: intro + 3 featured projects |
| `#/about` | About: skills + 12-week learning journey |
| `#/projects` | All projects from `data.js` (tag filter saved in the URL, e.g. `#/projects?tag=React`) |
| `#/projects/:id` | One project, read with `useParams()`; full case studies for Weather Wardrobe, Campus Store Cart and Student Profile Card Maker |
| `#/contact` | Controlled contact form; every submission is logged with `console.log` |
| anything else | 404 page with links back |

All pages share one `Layout` (NavLink navbar + footer) and appear through `<Outlet />`.
`HashRouter` is used so refreshing any page on GitHub Pages never hits GitHub's own 404.

## Files
```
index.html            page shell: React 18, React Router 6.23 (UMD), then dist/ scripts in order
src/router.js         React + React Router imports shared by all files
src/data.js           profile text, PROJECTS list (with case studies) and learning journey
src/Layout.jsx        header with NavLinks, <Outlet />, footer
src/App.jsx           all <Routes>
src/pages/*.jsx       Home, About, Projects, ProjectDetail, Contact, NotFound
dist/                 the same files with JSX converted to React.createElement (what the browser runs)
```
To change texts or add a project, edit `src/data.js`. `dist/` must be regenerated from `src/` after
editing (any JSX compiler works, e.g. `npx babel src --out-dir dist --presets @babel/preset-react`).
