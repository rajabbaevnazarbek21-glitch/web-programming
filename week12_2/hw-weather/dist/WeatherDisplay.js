// AUTO-GENERATED from src/WeatherDisplay.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// WeatherDisplay.jsx — shows the weather, plus the loading and error views
// Rajabbaev Nazarbek · 202637334
function compassPoint(deg) {
    const points = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return points[Math.round(deg / 45) % 8];
}
// Advice is calculated from the data every render (derived value, not stored in state)
function wardrobeTips(w) {
    const tips = [];
    const t = w.feelsLike;
    if (t <= -10)
        tips.push(["🧥", "Heavy winter coat, hat and gloves"]);
    else if (t <= 0)
        tips.push(["🧣", "Warm coat and a scarf"]);
    else if (t <= 10)
        tips.push(["🧥", "Jacket or a thick hoodie"]);
    else if (t <= 18)
        tips.push(["👕", "Long sleeves or a light jacket"]);
    else if (t <= 26)
        tips.push(["👕", "T-shirt weather"]);
    else
        tips.push(["🩳", "Light clothes, stay in the shade"]);
    if (RAIN_CODES.includes(w.code) || w.precipitation > 0)
        tips.push(["☂️", "Take an umbrella"]);
    if (SNOW_CODES.includes(w.code))
        tips.push(["🥾", "Waterproof shoes for the snow"]);
    if (w.windSpeed >= 30)
        tips.push(["🌬️", "Windy: add a windproof layer"]);
    if (w.humidity >= 85 && t > 20)
        tips.push(["💧", "Very humid: carry water"]);
    if (w.isDay && w.code <= 1 && t > 15)
        tips.push(["🕶️", "Sunglasses"]);
    return tips;
}
function walkVerdict(w) {
    if (w.code >= 95)
        return "⛈️ Stay inside: thunderstorm.";
    if (RAIN_CODES.includes(w.code) || SNOW_CODES.includes(w.code) || w.precipitation > 0)
        return "☔ Wet outside: short trips only.";
    if (w.feelsLike < 0)
        return "🥶 Very cold: keep walks short.";
    if (w.feelsLike > 30)
        return "🥵 Very hot: go out in the evening.";
    if (w.windSpeed >= 40)
        return "🌬️ Too windy for a relaxed walk.";
    return "🚶 Good time for a walk outside.";
}
function WeatherDisplay({ result }) {
    const { place, weather } = result;
    const look = describeWeather(weather.code, weather.isDay);
    const tips = wardrobeTips(weather);
    const weekday = new Date(weather.time).toLocaleDateString("en-US", { weekday: "short" });
    // position of the temperature on a -20 … 40 °C scale
    const scale = Math.min(100, Math.max(0, ((weather.temp + 20) / 60) * 100));
    return (React.createElement("article", { className: "ticket", "aria-live": "polite" },
        React.createElement("header", { className: "ticket-head" },
            React.createElement("div", null,
                React.createElement("h2", null, place.name),
                React.createElement("p", null, place.region)),
            React.createElement("span", { className: "coords" },
                place.lat.toFixed(2),
                "\u00B0, ",
                place.lon.toFixed(2),
                "\u00B0")),
        React.createElement("div", { className: "ticket-body" },
            React.createElement("section", { className: "now" },
                React.createElement("div", { className: "big-icon", "aria-hidden": "true" }, look.icon),
                React.createElement("div", { className: "big-temp" },
                    Math.round(weather.temp),
                    "\u00B0C"),
                React.createElement("div", { className: "desc" }, look.text),
                React.createElement("div", { className: "thermo", title: "Temperature on a -20 to 40 \u00B0C scale" },
                    React.createElement("i", { style: { left: scale + "%" } })),
                React.createElement("p", { className: "when" },
                    weekday,
                    " ",
                    weather.time.slice(11, 16),
                    " local time (",
                    weather.zone,
                    ") \u00B7 ",
                    weather.isDay ? "Day" : "Night")),
            React.createElement("section", { className: "wear" },
                React.createElement("h3", null, "What to wear"),
                React.createElement("ul", null, tips.map(([icon, text]) => (React.createElement("li", { key: text },
                    React.createElement("span", null,
                        icon,
                        " ",
                        text))))),
                React.createElement("p", { className: "verdict" }, walkVerdict(weather)))),
        React.createElement("dl", { className: "facts" },
            React.createElement("div", null,
                React.createElement("dt", null, "Feels like"),
                React.createElement("dd", null,
                    Math.round(weather.feelsLike),
                    " \u00B0C")),
            React.createElement("div", null,
                React.createElement("dt", null, "Wind speed"),
                React.createElement("dd", null,
                    Number(weather.windSpeed).toFixed(1),
                    " km/h")),
            React.createElement("div", null,
                React.createElement("dt", null, "Wind from"),
                React.createElement("dd", null,
                    React.createElement("span", { className: "arrow", style: { transform: "rotate(" + (weather.windDir + 180) + "deg)" }, "aria-hidden": "true" }, "\u2191"),
                    " ",
                    compassPoint(weather.windDir),
                    " ",
                    Math.round(weather.windDir),
                    "\u00B0")),
            React.createElement("div", null,
                React.createElement("dt", null, "Humidity"),
                React.createElement("dd", null,
                    Math.round(weather.humidity),
                    " %"),
                React.createElement("span", { className: "meter" },
                    React.createElement("i", { style: { width: weather.humidity + "%" } }))))));
}
function WeatherLoading() {
    return (React.createElement("div", { className: "loading", role: "status" },
        React.createElement("div", { className: "sun", "aria-hidden": "true" }, "\u2600\uFE0F"),
        React.createElement("p", null, "Asking Open-Meteo for the latest weather\u2026")));
}
const PROBLEMS = {
    offline: ["📡", "You are offline"],
    network: ["🔌", "Network problem"],
    "bad-coords": ["🧭", "Bad coordinates (HTTP 400)"],
    "rate-limit": ["🚦", "Too many requests (HTTP 429)"],
    timeout: ["⏱️", "Request timed out"],
    server: ["🛠️", "Weather server error"],
};
function WeatherProblem({ error, onRetry, simulated }) {
    const [icon, title] = PROBLEMS[error.kind] || ["⚠️", "Something went wrong"];
    return (React.createElement("div", { className: "problem", role: "alert" },
        React.createElement("div", { className: "problem-icon", "aria-hidden": "true" }, icon),
        React.createElement("div", null,
            React.createElement("h2", null, title),
            React.createElement("p", null, error.message),
            error.kind === "offline" ? (React.createElement(React.Fragment, null,
                React.createElement("p", null, "Waiting for the connection. The weather reloads by itself as soon as you are back online."),
                simulated && (React.createElement("button", { type: "button", onClick: () => window.dispatchEvent(new Event("online")) }, "Simulate reconnect")))) : (React.createElement("button", { type: "button", onClick: onRetry }, "Try again")))));
}
