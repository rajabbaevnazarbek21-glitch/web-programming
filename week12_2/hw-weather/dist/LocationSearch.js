// AUTO-GENERATED from src/LocationSearch.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// LocationSearch.jsx — one smart box: a city name OR "latitude, longitude"
// Rajabbaev Nazarbek · 202637334
const QUICK_PICKS = [
    { name: "Tashkent", region: "Uzbekistan", lat: 41.2995, lon: 69.2401 },
    { name: "Samarkand", region: "Uzbekistan", lat: 39.6542, lon: 66.9597 },
    { name: "Bukhara", region: "Uzbekistan", lat: 39.7681, lon: 64.4556 },
    { name: "Khiva", region: "Uzbekistan", lat: 41.3783, lon: 60.3639 },
    { name: "Seoul", region: "South Korea", lat: 37.5665, lon: 126.978 },
    { name: "Gachon Univ.", region: "Seongnam, South Korea", lat: 37.4505, lon: 127.127 },
];
// "41.3, 69.2" or "41.3 69.2" -> { lat, lon }; anything else -> null (treated as a city name)
function parseCoordinates(text) {
    const match = text.trim().match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);
    if (!match)
        return null;
    return { lat: parseFloat(match[1]), lon: parseFloat(match[2]) };
}
function coordinateProblem(lat, lon) {
    if (lat < -90 || lat > 90)
        return "Latitude must be between -90 and 90 (you typed " + lat + ").";
    if (lon < -180 || lon > 180)
        return "Longitude must be between -180 and 180 (you typed " + lon + ").";
    return "";
}
function LocationSearch({ current, onPick, onLocate, locating, geoMessage }) {
    const [text, setText] = React.useState("");
    const [matches, setMatches] = React.useState([]);
    const [searching, setSearching] = React.useState(false);
    const [note, setNote] = React.useState("");
    const lastSearch = React.useRef(null);
    async function handleSearch() {
        const value = text.trim();
        setMatches([]);
        if (value === "") {
            setNote("Type a city name or two coordinates first.");
            return;
        }
        // 1) coordinates?
        const coords = parseCoordinates(value);
        if (coords) {
            const problem = coordinateProblem(coords.lat, coords.lon);
            if (problem) {
                setNote(problem);
                return;
            }
            setNote("");
            onPick({ name: "Custom point", region: "Typed coordinates", lat: coords.lat, lon: coords.lon });
            return;
        }
        // 2) otherwise a city name -> geocoding (cancel an older search that is still running)
        if (lastSearch.current)
            lastSearch.current.abort();
        const controller = new AbortController();
        lastSearch.current = controller;
        setSearching(true);
        setNote("");
        try {
            const found = await searchCity(value, controller.signal);
            setMatches(found);
            if (found.length === 0)
                setNote('No place called "' + value + '". Check the spelling.');
        }
        catch (err) {
            if (err.name === "AbortError")
                return;
            setNote(err.message);
        }
        finally {
            if (lastSearch.current === controller)
                setSearching(false);
        }
    }
    function choose(place) {
        setMatches([]);
        setNote("");
        setText("");
        onPick(place);
    }
    return (React.createElement("section", { className: "finder", "aria-label": "Choose a location" },
        React.createElement("div", { className: "search" },
            React.createElement("input", { "aria-label": "City name or coordinates", value: text, placeholder: 'City or "lat, lon" (e.g. Bukhara or 39.77, 64.43)', onChange: e => setText(e.target.value), onKeyDown: e => { if (e.key === "Enter")
                    handleSearch(); } }),
            React.createElement("button", { type: "button", onClick: handleSearch, disabled: searching }, searching ? "Searching…" : "🔍 Find"),
            React.createElement("button", { type: "button", className: "secondary", onClick: onLocate, disabled: locating }, locating ? "Locating…" : "📍 Use my location")),
        React.createElement("p", { className: "hint" }, "City names use the Open-Meteo geocoding API. Coordinates: latitude -90\u202690, longitude -180\u2026180."),
        note && React.createElement("p", { className: "msg err" }, note),
        geoMessage && React.createElement("p", { className: "hint" }, geoMessage),
        matches.length > 0 && (React.createElement("ul", { className: "matches", "aria-label": "Matching places" }, matches.map(m => (React.createElement("li", { key: m.id },
            React.createElement("button", { type: "button", className: "match", onClick: () => choose(m) },
                React.createElement("span", null,
                    React.createElement("strong", null, m.name),
                    " \u00B7 ",
                    m.region),
                React.createElement("small", null,
                    m.lat.toFixed(2),
                    ", ",
                    m.lon.toFixed(2)))))))),
        React.createElement("div", { className: "chips", "aria-label": "Quick picks" },
            React.createElement("span", null, "Quick picks:"),
            QUICK_PICKS.map(p => (React.createElement("button", { key: p.name, type: "button", className: current.lat === p.lat && current.lon === p.lon ? "on" : "", onClick: () => choose(p) }, p.name))))));
}
