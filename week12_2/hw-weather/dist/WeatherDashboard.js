// AUTO-GENERATED from src/WeatherDashboard.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// WeatherDashboard.jsx — the parent: keeps the chosen place in state and runs the fetch in useEffect
// Rajabbaev Nazarbek · 202637334
const DEFAULT_PLACE = QUICK_PICKS[0]; // Tashkent
const ERROR_TESTS = [
    ["offline", "📡 Offline"],
    ["bad-coords", "🧭 Bad coordinates (400)"],
    ["rate-limit", "🚦 Rate limit (429)"],
    ["timeout", "⏱️ Timeout"],
    ["server", "🛠️ Server error (500)"],
];
function roundCoord(x) {
    return Math.round(x * 10000) / 10000;
}
function WeatherDashboard() {
    const [place, setPlace] = React.useState(DEFAULT_PLACE);
    const [result, setResult] = React.useState(null); // { place, weather }
    const [status, setStatus] = React.useState("loading"); // loading | success | error
    const [error, setError] = React.useState(null);
    const [simulate, setSimulate] = React.useState(null); // Error lab: which error to fake
    const [attempt, setAttempt] = React.useState(0); // bump to fetch again
    const [locating, setLocating] = React.useState(false);
    const [geoMessage, setGeoMessage] = React.useState("");
    const latitude = place.lat;
    const longitude = place.lon;
    // Main effect: re-runs whenever latitude or longitude change
    React.useEffect(() => {
        const controller = new AbortController();
        const forPlace = place;
        setStatus("loading");
        setError(null);
        getCurrentWeather(latitude, longitude, { signal: controller.signal, simulate })
            .then(weather => {
            if (controller.signal.aborted)
                return;
            setResult({ place: forPlace, weather });
            setStatus("success");
        })
            .catch(err => {
            if (controller.signal.aborted || err.name === "AbortError")
                return; // stale request
            setError(err);
            setStatus("error");
        });
        // cleanup: cancel this request if the place changes before it finishes
        return () => controller.abort();
    }, [latitude, longitude, simulate, attempt]);
    // Offline: try again automatically when the browser comes back online
    React.useEffect(() => {
        if (status !== "error" || !error || error.kind !== "offline")
            return;
        const handleOnline = () => retry();
        window.addEventListener("online", handleOnline);
        return () => window.removeEventListener("online", handleOnline);
    }, [status, error]);
    // Bonus: if location permission was already granted, use it on load without asking again
    React.useEffect(() => {
        if (!navigator.permissions || !navigator.geolocation)
            return;
        let active = true;
        try {
            navigator.permissions.query({ name: "geolocation" })
                .then(permission => { if (active && permission.state === "granted")
                locate(); })
                .catch(() => { });
        }
        catch (e) { /* permissions API not available here */ }
        return () => { active = false; };
    }, []);
    function pickPlace(newPlace) {
        setSimulate(null);
        setPlace(newPlace);
        // same coordinates as before? the effect would not re-run, so ask for a fresh fetch
        if (newPlace.lat === place.lat && newPlace.lon === place.lon)
            setAttempt(a => a + 1);
    }
    function retry() {
        setSimulate(null);
        setAttempt(a => a + 1);
    }
    function runTest(kind) {
        setSimulate(kind);
        setAttempt(a => a + 1);
    }
    // Bonus: "Use my location"
    function locate() {
        if (!navigator.geolocation) {
            setGeoMessage("This browser cannot share its location.");
            return;
        }
        setLocating(true);
        setGeoMessage("");
        navigator.geolocation.getCurrentPosition(pos => {
            setLocating(false);
            pickPlace({
                name: "My location",
                region: "Detected by your browser",
                lat: roundCoord(pos.coords.latitude),
                lon: roundCoord(pos.coords.longitude),
            });
        }, err => {
            setLocating(false);
            setGeoMessage(err.code === 1
                ? "Location permission was denied. Inside the homework page frame it may be blocked, so open this page on its own and try again."
                : "Could not detect your location. Try a city name instead.");
        }, { timeout: 10000, maximumAge: 600000 });
    }
    return (React.createElement(React.Fragment, null,
        React.createElement(LocationSearch, { current: place, onPick: pickPlace, onLocate: locate, locating: locating, geoMessage: geoMessage }),
        status === "loading" && React.createElement(WeatherLoading, null),
        status === "error" && React.createElement(WeatherProblem, { error: error, onRetry: retry, simulated: simulate !== null }),
        status === "success" && result && React.createElement(WeatherDisplay, { result: result }),
        React.createElement("details", { className: "lab" },
            React.createElement("summary", null, "\uD83E\uDDEA Error lab: trigger each error on purpose"),
            React.createElement("p", null, "\"Bad coordinates\" sends a real request with latitude 999, so Open-Meteo answers HTTP 400. The other buttons are simulated in api.js so every error can be shown at any time."),
            React.createElement("div", { className: "lab-buttons" },
                ERROR_TESTS.map(([kind, label]) => (React.createElement("button", { key: kind, type: "button", className: simulate === kind ? "" : "secondary", onClick: () => runTest(kind) }, label))),
                React.createElement("button", { type: "button", className: "secondary", onClick: retry }, "\u2705 Back to normal"))),
        React.createElement("p", { className: "credit" },
            "Weather data by ",
            React.createElement("a", { href: "https://open-meteo.com/", target: "_blank", rel: "noopener noreferrer" }, "Open-Meteo.com"),
            " (free, no API key).")));
}
