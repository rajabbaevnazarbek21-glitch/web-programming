# Week 14_2 Personal Page: Node.js behind my portfolio's Contact form

Rajabbaev Nazarbek · Student ID 202637334

The Contact page of my React portfolio (`week14_1/github-portfolio`) can send its messages to this small
Node.js server. The server uses only Node's built-in **http** module (plus **dotenv**):

| Request | What happens |
| --- | --- |
| `POST /api/contact` with `{ name, email, reason, message }` | checks every field again, saves the message to `messages.json` with **fs**, logs it, answers `201` |
| invalid fields | `422` with one message per field (the form shows them) |
| body that is not JSON / too big | `400` / `413` |
| `OPTIONS` | the browser's permission check (CORS): only `ALLOWED_ORIGIN` may send |
| `GET /` | `{"status":"ok"}`, to see that the server is awake |

`messages.json` is in `.gitignore`, because it contains visitors' email addresses.

## Run it on your computer
```bash
cd week14_2/portfolio-server
npm install
cp .env.example .env
npm start            # Contact server listening on port 3001
```
Test it:
```bash
curl -X POST http://localhost:3001/api/contact -H "Content-Type: application/json" \
  -d '{"name":"Test Visitor","email":"visitor@example.com","reason":"Project feedback","message":"Hello! Nice portfolio."}'
```

## Put it online with Render (free)
GitHub Pages can only host files, so the server needs a host that runs Node.js.
1. Sign in at https://render.com with GitHub.
2. **New → Web Service** → choose the repository `rajabbaevnazarbek21-glitch/web-programming`.
3. Settings: **Root Directory** `week14_2/portfolio-server` · **Runtime** Node · **Build Command** `npm install` ·
   **Start Command** `npm start` · **Instance Type** Free.
4. **Environment Variables**: `ALLOWED_ORIGIN` = `https://rajabbaevnazarbek21-glitch.github.io` (Render sets `PORT` by itself).
5. Create the service. When it shows **Live**, copy its address, e.g. `https://nazarbek-contact.onrender.com`.
6. On GitHub, edit `week14_1/github-portfolio/config.js` and set
   `const CONTACT_API_URL = "https://nazarbek-contact.onrender.com/api/contact";` → commit.
7. Open the portfolio's Contact page, send a message, and look for the 📩 line in Render's **Logs**.

Good to know: a free Render server falls asleep when nobody uses it, so the first message after a break can take
about 30–60 seconds. Its disk is also reset when it restarts, so `messages.json` is not permanent storage.
