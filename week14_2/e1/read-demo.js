// read-demo.js — readFileSync (waits) vs readFile (callback later). Run: node read-demo.js
const fs = require("fs");
const path = require("path");
const file = path.join(__dirname, "notes.txt");

console.log("=== fs.readFileSync ===");
console.log("1. before reading");
const text = fs.readFileSync(file, "utf8");          // the program stops here until the file is read
console.log("2. got " + text.length + " characters (the program waited for them)");
console.log("3. after reading");

console.log("\n=== fs.readFile ===");
console.log("1. before reading");
fs.readFile(file, "utf8", (err, data) => {           // runs later, when the file is ready
  if (err) return console.error("Could not read the file:", err.message);
  console.log("3. callback: got " + data.length + " characters");
});
console.log("2. after readFile() (this line did not wait)");
