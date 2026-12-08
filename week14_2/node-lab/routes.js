// routes.js — the server's routing rules as one plain function.
// server.js (Node) and the "try it" page (browser) both load this file, so they answer the same way.
// Rajabbaev Nazarbek · 202637334

(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api; // Node: require("./routes")
  else root.NodeLabRoutes = api;                                          // browser: window.NodeLabRoutes
})(typeof self !== "undefined" ? self : this, function () {
  const ROUTES = [
    { method: "GET", path: "/", about: "welcome message" },
    { method: "GET", path: "/time", about: "current time in Seoul and Tashkent" },
    { method: "GET", path: "/data", about: "contents of data.json (bonus)" },
  ];

  function timeIn(zone, date) {
    return date.toLocaleString("en-GB", { timeZone: zone, dateStyle: "medium", timeStyle: "medium" });
  }

  // route(method, pathname, deps) -> { status, body }
  // deps.now() gives the current Date, deps.readData() returns the parsed data.json
  function route(method, pathname, deps) {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname; // "/time/" = "/time"

    if (method !== "GET") {
      return { status: 405, body: { error: "Method not allowed", allowed: "GET" } };
    }
    if (path === "/") {
      return {
        status: 200,
        body: { message: "Welcome to Nazarbek's Node.js server 👋", routes: ROUTES.map(r => r.method + " " + r.path) },
      };
    }
    if (path === "/time") {
      const now = deps.now();
      return { status: 200, body: { iso: now.toISOString(), seoul: timeIn("Asia/Seoul", now), tashkent: timeIn("Asia/Tashkent", now) } };
    }
    if (path === "/data") {
      try {
        return { status: 200, body: deps.readData() };
      } catch (err) {
        return { status: 500, body: { error: "Could not read data.json", detail: err.message } };
      }
    }
    return { status: 404, body: { error: "Not found", path: pathname, tryThese: ROUTES.map(r => r.path) } };
  }

  return { ROUTES, route };
});
