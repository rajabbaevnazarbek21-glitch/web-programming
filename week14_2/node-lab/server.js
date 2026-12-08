// server.js — a small web server made with Node's built-in http module (no Express)
// Start it with: npm start
// Rajabbaev Nazarbek · 202637334

require("dotenv").config(); // copies the values from .env (like PORT) into process.env

const http = require("http");
const fs = require("fs");
const path = require("path");
const { route } = require("./routes");

const PORT = Number(process.env.PORT) || 3000; // 3000 when .env has no PORT
const DATA_FILE = path.join(__dirname, "data.json");

// bonus: GET /data reads this file with fs every time, so edits show up without a restart
function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://localhost"); // ignores ?query=...
  const { status, body } = route(req.method, pathname, { now: () => new Date(), readData });

  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body, null, 2));

  console.log(`${new Date().toLocaleTimeString("en-GB")}  ${req.method} ${req.url} -> ${status}`);
});

// start listening only when run with "node server.js" (not when another file requires it)
if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log("Try: /   /time   /data   (anything else gives 404)");
  });
}

module.exports = server;
