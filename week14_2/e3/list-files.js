// list-files.js — lists the files in a folder with their sizes and a total (folders are skipped).
//   node list-files.js            (current folder)
//   node list-files.js ../node-lab
const fs = require("fs");
const path = require("path");

function formatBytes(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / 1024 / 1024).toFixed(1) + " MB";
}

const folder = path.resolve(process.argv[2] || process.cwd());
const files = [];
let skipped = 0;

for (const name of fs.readdirSync(folder)) {
  const info = fs.statSync(path.join(folder, name));
  if (info.isDirectory()) { skipped++; continue; }   // skip folders
  files.push({ name, size: info.size });
}

files.sort((a, b) => b.size - a.size);               // biggest first
const total = files.reduce((sum, f) => sum + f.size, 0);
const width = Math.max(4, ...files.map(f => f.name.length));

console.log("Folder: " + folder + "\n");
console.log("File".padEnd(width) + "      Size");
console.log("-".repeat(width + 10));
files.forEach(f => console.log(f.name.padEnd(width) + formatBytes(f.size).padStart(10)));
console.log("-".repeat(width + 10));
console.log((files.length + " files").padEnd(width) + formatBytes(total).padStart(10));
if (skipped) console.log("(" + skipped + " folder" + (skipped > 1 ? "s" : "") + " skipped)");
