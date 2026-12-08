# Week 14_2 Practice: Student Grade Calculator (Node.js command line + fs)

Rajabbaev Nazarbek · Student ID 202637334

```bash
cd week14_2/grade-calculator
node grades.js                 # reads students.json
node grades.js my-class.json   # or any other file
```

- `grades.js` reads the students with `fs.readFileSync`, works out each average and letter grade
  (A 90+, B 80+, C 70+, D 60+, F below 60), writes `grades.json` with `fs.writeFileSync` and prints a table.
- Bad input (missing file, broken JSON, not a list, empty list, a score that is not a number from 0 to 100)
  prints one clear ❌ message and exits with code 1. Nothing crashes and no `grades.json` is written.
- `gradeLogic.js` holds the checking and grading. The same file runs in the browser on my
  "Student Grade Calculator" page, so you can try it with your own data there.
- `sample-output.txt` is a real run; `grades.json` is the file it produced.
