# Week 14_1 Homework: GitHub-Powered Portfolio

Rajabbaev Nazarbek · Student ID 202637334 · K0126002 Web Programming

Live: https://rajabbaevnazarbek21-glitch.github.io/web-programming/week14_1/github-portfolio/

Last week's React Router portfolio (`week13_2/react-portfolio`), extended with live data from the
GitHub API for my account **rajabbaevnazarbek21-glitch**. Last week's version stays unchanged as submitted.

## What reads from GitHub
| Page | Request | Shows |
|---|---|---|
| About `#/about` | `GET /users/rajabbaevnazarbek21-glitch` | avatar, name, bio, followers, following, public repo count, profile link |
| Home `#/` | same URL (comes from the cache) | live public-repo count |
| Projects `#/projects` | `GET /users/…/repos` | repo cards + language filter (buttons built from a `Set` of languages, choice kept in `useState`) + language bar |
| Repo `#/projects/:name` | `GET /repos/…/:name` and `/commits?per_page=3` | language, stars, forks, issues, dates, branch, links, last 3 commits (first line, short hash, author, date) |
| Case study `#/projects/case-study/:id` | none (`data.js`) | my written case studies |

`case-study` is a fixed URL word, so React Router matches it before `:name`.

## useFetch (`src/hooks/useFetch.js`)
`const { data, loading, error, reload } = useFetch(url)`
- runs the request in `useEffect` and re-runs when the URL changes
- the cleanup calls `controller.abort()`, so an old, slow answer never replaces the current page
- answers are cached in a `Map` keyed by URL, so going back to a page costs no new request
- checks `res.ok` and the content type before reading the body; readable messages for
  404 ("Not found on GitHub."), the 60-requests-per-hour limit (403/429, with the reset time),
  an empty repository (409), other HTTP errors and a lost connection
- `FetchStatus.jsx` shows the same loading spinner and error box everywhere

## Files
```
src/router.js  src/data.js  src/github.js  src/hooks/useFetch.js  src/components/FetchStatus.jsx
src/Layout.jsx  src/App.jsx  src/pages/{Home,About,Projects,RepoDetail,CaseStudy,Contact,NotFound}.jsx
dist/  same files with JSX converted to React.createElement (what the browser runs)
```
