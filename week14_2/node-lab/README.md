# Week 14_2 Homework: a simple Node.js server

Rajabbaev Nazarbek · Student ID 202637334 · K0126002 Web Programming

A small web server built with Node's built-in **http** module (no Express), **dotenv** for settings and **fs** for reading a file.

## Routes
| Request | Answer |
| --- | --- |
| `GET /` | `200` welcome message + list of routes |
| `GET /time` | `200` current time (ISO, Seoul and Tashkent) |
| `GET /data` (bonus) | `200` the contents of `data.json`, read with `fs` on every request |
| any other path | `404` with the path and the routes you can try |
| any method except GET | `405 Method not allowed` |

All answers are JSON. A trailing slash is ignored (`/time/` = `/time`), and so is a query string (`/?ref=hub` = `/`).

## Run it
```bash
cd week14_2/node-lab
npm install            # installs dotenv (creates node_modules/ and package-lock.json)
cp .env.example .env   # PORT=3000; change it if you like
npm start              # node server.js
```
Open http://localhost:3000/, http://localhost:3000/time and http://localhost:3000/data.
`npm run dev` restarts the server automatically when a file changes (`node --watch`).

## How it was made
1. `npm init -y` created `package.json`; then `npm install dotenv`.
2. `server.js` calls `require("dotenv").config()` first, so `process.env.PORT` comes from `.env` (3000 if missing).
3. `http.createServer` gets every request; `new URL(req.url, ...)` gives the clean path.
4. `routes.js` decides the answer as a plain function `route(method, path, deps)`. Because it does not touch
   the network itself, the same file also runs in the browser on my "How I built it" page.
5. `.gitignore` keeps `node_modules/` and `.env` out of Git.

## Files
`server.js` · `routes.js` · `data.json` · `package.json` · `.env.example` · `.gitignore` · `sample-output.txt` (a real run with curl)
