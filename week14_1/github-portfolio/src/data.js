// data.js — all text and project data for the site (edit here, not in the pages)
// Rajabbaev Nazarbek · 202637334

const SITE = "https://rajabbaevnazarbek21-glitch.github.io/web-programming/";

const PROFILE = {
  name: "Rajabbaev Nazarbek",
  short: "Nazarbek",
  studentId: "202637334",
  school: "Gachon University",
  course: "K0126002 Web Programming",
  bio: "Web developer in training 💻 React · JavaScript · HTML/CSS · Gachon University · Open to internships and junior roles",
  intro: "I am a student at Gachon University learning web development. I like turning small everyday problems into simple, friendly web apps.",
  skills: ["HTML", "CSS", "JavaScript", "React", "React Router", "Fetch API", "GitHub API", "Git & GitHub", "Accessibility"],
};

const PROJECTS = [
  {
    id: "weather-wardrobe",
    title: "Weather Wardrobe",
    week: "Week 12_2 homework",
    kind: "React · useEffect · API",
    summary: "Live weather from Open-Meteo turned into advice: what to wear and whether it is a good time for a walk.",
    tags: ["React", "useEffect", "API"],
    url: SITE + "week12_2/hw-weather/index.html",
    featured: true,
    caseStudy: {
      goal: "Build a weather dashboard that refetches when the location changes and explains every possible error clearly.",
      built: [
        "One smart search box: a city name (Open-Meteo geocoding, up to 5 matches) or \"lat, lon\" with range checks.",
        "A useEffect that depends on latitude and longitude, shows a loading state and aborts the stale request in its cleanup.",
        "Separate messages for offline (auto-retry), bad coordinates (HTTP 400), rate limit (HTTP 429), timeout and server errors, plus an Error lab to trigger each one.",
        "Clothing tips and a walk verdict calculated from the data on every render instead of being stored in state.",
      ],
      challenge: "The app stayed blank inside my homework page frame because the browser had to convert JSX while loading. I moved the JSX into src/ and now load pre-converted files from dist/, like a small build step.",
      learned: ["AbortController", "Error kinds", "Derived values", "Geolocation API"],
    },
  },
  {
    id: "campus-store-cart",
    title: "Campus Store Cart",
    week: "Week 12_1 homework",
    kind: "React · State",
    summary: "A 6-product store with a cart sidebar, +/− quantity buttons and a live total price.",
    tags: ["React", "useState"],
    url: SITE + "week12_1/hw-shopping-cart.html",
    featured: true,
    caseStudy: {
      goal: "Practise keeping an array in state and updating it without mutating it.",
      built: [
        "A catalog of 6 products rendered from an array with map().",
        "Cart state stored as an array of products, each with a quantity.",
        "+, − and remove buttons that update the cart with map() and filter().",
        "A ShoppingCart parent that combines the catalog and the cart sidebar, with the total calculated by reduce().",
      ],
      challenge: "Key decision: when a product is already in the cart, the Add button raises its quantity instead of adding a second row.",
      learned: ["Immutable updates", "Lifting state up", "reduce() totals"],
    },
  },
  {
    id: "profile-card-maker",
    title: "Student Profile Card Maker",
    week: "Week 13_1 homework",
    kind: "React · Forms",
    summary: "A validated profile form with a photo preview, a live 200-character bio counter and skill tags.",
    tags: ["React", "Forms", "Validation"],
    url: SITE + "week13_1/hw-profile-editor.html",
    featured: true,
    caseStudy: {
      goal: "Build a controlled React form where every field is checked before the profile card is created.",
      built: [
        "Name, 9-digit student ID, major dropdown, year radio buttons, bio and photo upload.",
        "A live draft card that updates while typing, and a final Profile Preview after a valid submit.",
        "A photo preview made with URL.createObjectURL and released again in the useEffect cleanup.",
        "Skills as tags: Enter adds a tag, × removes it.",
      ],
      challenge: "Pressing Enter in the skills box would normally submit the whole form, so that input catches Enter and adds a tag instead.",
      learned: ["Controlled inputs", "Touched-field errors", "Object URL cleanup"],
    },
  },
  { id: "react-productcard-gallery", title: "React ProductCard & Gallery", week: "Week 11_1", kind: "React · Props",
    summary: "Reusable React components that take data through props: a product card and a filterable portfolio gallery.",
    tags: ["React", "Props"], url: SITE + "week11_1/task2.html" },
  { id: "student-registration-form", title: "Student Registration Form", week: "Week 8_2 homework", kind: "Forms · Validation",
    summary: "A registration form with live JavaScript validation, custom error messages, and accessible error hints.",
    tags: ["JavaScript", "Forms"], url: SITE + "week8_2/homework.html" },
  { id: "custom-404", title: "Custom 404 page", week: "Week 10_2", kind: "Deployment · Git",
    summary: "A friendly error page for GitHub Pages so visitors still find their way back home.",
    tags: ["HTML", "CSS", "Git"], url: SITE + "week10_2/task1.html" },
  { id: "git-notes", title: "Build it, track it, ship it", week: "Week 10_1", kind: "Git · GitHub",
    summary: "My Week 10 notes on Git, branches, pull requests, and publishing a site with GitHub Pages.",
    tags: ["Git", "HTML"], url: SITE + "week10_1/index.html" },
  { id: "book-search", title: "Book Search", week: "Week 7", kind: "JavaScript · DOM",
    summary: "A small search tool that filters a list of books as you type, built with DOM methods and events.",
    tags: ["JavaScript"], url: SITE + "index.html#week7_2" },
  { id: "dom-events", title: "DOM & Events practice", week: "Week 4", kind: "JavaScript · Events",
    summary: "Buttons, counters, and interactive elements that respond to clicks and input.",
    tags: ["JavaScript"], url: SITE + "index.html#week4_2" },
  { id: "advanced-css", title: "Advanced CSS", week: "Week 3", kind: "CSS · Layout",
    summary: "Responsive grids, a fixed nav bar, hover cards with transitions, a loading spinner, and CSS variable themes.",
    tags: ["CSS"], url: SITE + "index.html#week3_2" },
  { id: "semantic-html", title: "Semantic HTML pages", week: "Week 2", kind: "HTML · Semantics",
    summary: "A blog article, news page, FAQ, and a semantic portfolio built with the right HTML elements.",
    tags: ["HTML"], url: SITE + "index.html#week2_2" },
];

const JOURNEY = [
  ["Week 2", "Semantic HTML"], ["Week 3", "CSS layout"], ["Week 4", "DOM & events"],
  ["Week 5", "JavaScript basics"], ["Week 6", "Public APIs"], ["Week 7", "Async project"],
  ["Week 8", "Forms & validation"], ["Week 9", "Accessibility"], ["Week 10", "Git & GitHub Pages"],
  ["Week 11", "React props"], ["Week 12", "State & useEffect"], ["Week 13", "Forms & React Router"],
  ["Week 14", "Fetching data & GitHub API"],
];
