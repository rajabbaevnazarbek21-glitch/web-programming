// grades.js — reads students.json, works out each average and letter grade,
// writes the results to grades.json and prints a table.
//   node grades.js                 (uses students.json next to this file)
//   node grades.js my-class.json   (any other file)
// Rajabbaev Nazarbek · 202637334

const fs = require("fs");
const path = require("path");
const { computeGrades, formatTable } = require("./gradeLogic");

const inputFile = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, "students.json");
const outputFile = path.join(path.dirname(inputFile), "grades.json");

function readStudents(file) {
  let text;
  try {
    text = fs.readFileSync(file, "utf8");
  } catch (err) {
    throw new Error("Cannot read " + path.basename(file) + ": " + (err.code === "ENOENT" ? "the file does not exist." : err.message));
  }
  try {
    return JSON.parse(text);
  } catch (err) {
    throw new Error(path.basename(file) + " is not valid JSON (" + err.message + ").");
  }
}

try {
  const results = computeGrades(readStudents(inputFile));
  fs.writeFileSync(outputFile, JSON.stringify(results, null, 2));
  console.log(formatTable(results));
  console.log("\nSaved " + results.length + " results to " + path.basename(outputFile));
} catch (err) {
  console.error("❌ " + err.message);   // a clear message instead of a crash with a stack trace
  process.exitCode = 1;
}
