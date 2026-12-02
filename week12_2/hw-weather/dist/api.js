// AUTO-GENERATED from src/api.js (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// api.js — every request to Open-Meteo lives here (no API key needed)
// Rajabbaev Nazarbek · 202637334
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const TIMEOUT_MS = 8000;
// An error with a "kind" so the UI can show a different message for each problem
class WeatherError extends Error {
    constructor(kind, message) {
        super(message);
        this.name = "WeatherError";
        this.kind = kind; // offline | network | bad-coords | rate-limit | timeout | server
    }
}
// fetch() + a time limit. `signal` comes from the component so a stale request can be cancelled.
async function fetchWithTimeout(url, signal, timeoutMs) {
    if (!navigator.onLine)
        throw new WeatherError("offline", "Your device has no internet connection.");
    const controller = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; controller.abort(); }, timeoutMs);
    const cancel = () => controller.abort();
    if (signal) {
        if (signal.aborted)
            controller.abort();
        else
            signal.addEventListener("abort", cancel);
    }
    try {
        return await fetch(url, { signal: controller.signal });
    }
    catch (err) {
        if (timedOut) {
            throw new WeatherError("timeout", timeoutMs < 1000
                ? "The request was stopped after " + timeoutMs + " ms (simulated time limit)."
                : "Open-Meteo did not answer within " + timeoutMs / 1000 + " seconds.");
        }
        if (err.name === "AbortError")
            throw err; // cancelled on purpose: the component ignores it
        if (!navigator.onLine)
            throw new WeatherError("offline", "Your device has no internet connection.");
        throw new WeatherError("network", "Could not reach Open-Meteo. Check your connection and try again.");
    }
    finally {
        clearTimeout(timer);
        if (signal)
            signal.removeEventListener("abort", cancel);
    }
}
// Turn a failed HTTP response into a readable WeatherError
async function toWeatherError(res) {
    let reason = "";
    try {
        reason = (await res.json()).reason || "";
    }
    catch (e) { /* body was not JSON */ }
    if (res.status === 400)
        return new WeatherError("bad-coords", reason || "Open-Meteo rejected these coordinates.");
    if (res.status === 429)
        return new WeatherError("rate-limit", "Too many requests. Wait about a minute, then try again.");
    return new WeatherError("server", "Open-Meteo had a problem (HTTP " + res.status + "). Try again later.");
}
// Current weather for one point.
// `simulate` is only used by the Error lab buttons to show each error on demand.
async function getCurrentWeather(lat, lon, options = {}) {
    const { signal, simulate } = options;
    if (simulate === "offline")
        throw new WeatherError("offline", "Your device has no internet connection (simulated).");
    if (simulate === "bad-coords")
        lat = 999; // a REAL request with an impossible latitude -> HTTP 400
    const params = new URLSearchParams({
        latitude: String(lat),
        longitude: String(lon),
        timezone: "auto",
        current: "temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m,is_day",
    });
    let res;
    if (simulate === "rate-limit")
        res = new Response("{}", { status: 429 });
    else if (simulate === "server")
        res = new Response("{}", { status: 500 });
    else
        res = await fetchWithTimeout(FORECAST_URL + "?" + params, signal, simulate === "timeout" ? 1 : TIMEOUT_MS);
    if (!res.ok)
        throw await toWeatherError(res);
    const data = await res.json();
    const now = data.current;
    return {
        temp: now.temperature_2m,
        feelsLike: now.apparent_temperature,
        humidity: now.relative_humidity_2m,
        precipitation: now.precipitation,
        code: now.weather_code,
        windSpeed: now.wind_speed_10m,
        windDir: now.wind_direction_10m,
        isDay: now.is_day === 1,
        time: now.time, // local time of that place, e.g. "2026-12-02T20:45"
        zone: data.timezone_abbreviation,
    };
}
// City name -> up to 5 matching places
async function searchCity(name, signal) {
    const params = new URLSearchParams({ name, count: "5", language: "en", format: "json" });
    const res = await fetchWithTimeout(GEOCODING_URL + "?" + params, signal, TIMEOUT_MS);
    if (!res.ok)
        throw await toWeatherError(res);
    const data = await res.json();
    return (data.results || []).map(r => ({
        id: r.id,
        name: r.name,
        region: [r.admin1, r.country].filter(Boolean).join(", "),
        lat: r.latitude,
        lon: r.longitude,
    }));
}
