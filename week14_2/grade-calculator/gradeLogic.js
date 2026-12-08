// gradeLogic.js — checking, averaging and grading, shared by grades.js (Node) and the web page (browser)
// Rajabbaev Nazarbek · 202637334

(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api; // Node
  else root.GradeLogic = api;                                             // browser
})(typeof self !== "undefined" ? self : this, function () {
  const SCALE = [[90, "A"], [80, "B"], [70, "C"], [60, "D"], [0, "F"]];

  function letterFor(average) {
    for (const [min, letter] of SCALE) if (average >= min) return letter;
    return "F";
  }

  // throws an Error with a clear, human message for the first problem it finds
  function validateStudents(data) {
    if (!Array.isArray(data)) throw new Error("The file must contain a list [ ... ] of students.");
    if (data.length === 0) throw new Error("The list is empty: add at least one student.");
    data.forEach((s, i) => {
      const who = "Student #" + (i + 1);
      if (!s || typeof s !== "object" || Array.isArray(s)) throw new Error(who + " must be an object like { \"name\": ..., \"scores\": [...] }.");
      if (typeof s.name !== "string" || s.name.trim() === "") throw new Error(who + " needs a \"name\".");
      if (!Array.isArray(s.scores) || s.scores.length === 0) throw new Error(s.name + " needs a non-empty \"scores\" list.");
      s.scores.forEach((n, j) => {
        if (typeof n !== "number" || !Number.isFinite(n) || n < 0 || n > 100) {
          throw new Error(s.name + ": score " + (j + 1) + " is " + JSON.stringify(n) + ", but it must be a number from 0 to 100.");
        }
      });
    });
  }

  function computeGrades(students) {
    validateStudents(students);
    return students.map(s => {
      const average = s.scores.reduce((sum, n) => sum + n, 0) / s.scores.length;
      return {
        name: s.name.trim(),
        scores: s.scores,
        average: Math.round(average * 10) / 10,
        grade: letterFor(average), // graded on the exact average, not the rounded one
      };
    });
  }

  function summary(results) {
    const classAverage = results.reduce((sum, r) => sum + r.average, 0) / results.length;
    const counts = { A: 0, B: 0, C: 0, D: 0, F: 0 };
    results.forEach(r => { counts[r.grade] += 1; });
    return { classAverage: Math.round(classAverage * 10) / 10, counts };
  }

  // the table that grades.js prints in the terminal
  function formatTable(results) {
    const nameWidth = Math.max(4, ...results.map(r => r.name.length));
    const scoreText = r => r.scores.join(", ");
    const scoreWidth = Math.max(6, ...results.map(r => scoreText(r).length));
    const line = "+" + "-".repeat(nameWidth + 2) + "+" + "-".repeat(scoreWidth + 2) + "+---------+-------+";
    const row = (a, b, c, d) => "| " + a.padEnd(nameWidth) + " | " + b.padEnd(scoreWidth) + " | " + c.padStart(7) + " | " + d.padEnd(5) + " |";
    const s = summary(results);
    return [
      line,
      row("Name", "Scores", "Average", "Grade"),
      line,
      ...results.map(r => row(r.name, scoreText(r), r.average.toFixed(1), "  " + r.grade)),
      line,
      "Class average: " + s.classAverage.toFixed(1) + "   " + Object.entries(s.counts).map(([g, n]) => g + ":" + n).join("  "),
    ].join("\n");
  }

  return { SCALE, letterFor, validateStudents, computeGrades, summary, formatTable };
});
