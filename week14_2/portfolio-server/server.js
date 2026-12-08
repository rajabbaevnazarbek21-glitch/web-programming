// server.js — the contact server for my portfolio (Node's http module, no Express)
//   POST /api/contact   { name, email, reason, message }  -> checks it, saves it to messages.json, logs it
//   GET  /              health check, so you can see the server is awake
// Rajabbaev Nazarbek · 202637334

require("dotenv").config();

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT) || 3001;                  // Render sets PORT by itself
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "https://rajabbaevnazarbek21-glitch.github.io";
const MESSAGES_FILE = path.join(__dirname, "messages.json");
const MAX_BODY_BYTES = 10_000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function send(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": ALLOWED_ORIGIN,   // only my GitHub Pages site may call this from a browser
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  });
  res.end(status === 204 ? undefined : JSON.stringify(body));
}

// the same rules as the form, checked again on the server (never trust the browser alone)
function checkMessage(m) {
  const errors = {};
  if (!m || typeof m !== "object") return { form: "Send a JSON object." };
  if (typeof m.name !== "string" || m.name.trim().length < 2 || m.name.length > 80) errors.name = "Name must be 2–80 characters.";
  if (typeof m.email !== "string" || !EMAIL.test(m.email.trim()) || m.email.length > 120) errors.email = "Email is not valid.";
  if (typeof m.message !== "string" || m.message.trim().length < 10 || m.message.length > 2000) errors.message = "Message must be 10–2000 characters.";
  if (m.reason !== undefined && (typeof m.reason !== "string" || m.reason.length > 60)) errors.reason = "Reason is too long.";
  return errors;
}

function readMessages() {
  try {
    return JSON.parse(fs.readFileSync(MESSAGES_FILE, "utf8"));
  } catch (err) {
    return []; // no file yet (or unreadable): start a new list
  }
}

function saveMessage(entry) {
  const all = readMessages();
  all.push(entry);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(all, null, 2));
  return all.length;
}

function handleContact(req, res) {
  let raw = "";
  let tooBig = false;
  req.on("data", chunk => {
    if (tooBig) return;
    raw += chunk;
    if (Buffer.byteLength(raw) > MAX_BODY_BYTES) {
      tooBig = true;
      send(res, 413, { error: "Message is too large." });
    }
  });
  req.on("end", () => {
    if (tooBig) return;
    let message;
    try {
      message = JSON.parse(raw);
    } catch (err) {
      return send(res, 400, { error: "The body must be JSON." });
    }
    const errors = checkMessage(message);
    if (Object.keys(errors).length > 0) return send(res, 422, { error: "Please fix the marked fields.", fields: errors });

    const entry = {
      id: Date.now(),
      name: message.name.trim(),
      email: message.email.trim(),
      reason: (message.reason || "").trim(),
      message: message.message.trim(),
      receivedAt: new Date().toISOString(),
    };
    const count = saveMessage(entry);
    console.log(`📩 ${entry.receivedAt}  new message from ${entry.name} (${entry.reason || "no reason"}), ${count} saved in total`);
    send(res, 201, { ok: true, id: entry.id });
  });
}

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");

  if (req.method === "OPTIONS") return send(res, 204);                       // CORS pre-check from the browser
  if (req.method === "GET" && pathname === "/") return send(res, 200, { status: "ok", service: "Nazarbek's contact server" });
  if (req.method === "POST" && pathname === "/api/contact") return handleContact(req, res);
  send(res, 404, { error: "Not found" });
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`Contact server listening on port ${PORT} (allowing ${ALLOWED_ORIGIN})`));
}

module.exports = { server, checkMessage };
