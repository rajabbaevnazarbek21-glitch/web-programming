// main.js — require() always returns module.exports. Run: node main.js
const a = require("./math-module-exports");
const b = require("./math-exports-shortcut");
const c = require("./math-broken");

console.log("module.exports = {...} ->", a, "add(2, 3) =", a.add(2, 3));
console.log("exports.add = ...       ->", b, "add(2, 3) =", b.add(2, 3));
console.log("exports = {...}         ->", c, "add is", typeof c.add);
