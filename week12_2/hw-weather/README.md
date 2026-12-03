# Week 12_2 Homework: Weather Wardrobe

Rajabbaev Nazarbek · Student ID 202637334 · K0126002 Web Programming

Live weather from the free **Open-Meteo API** (no API key), turned into advice on what to wear
and whether it is a good time for a walk.

## Files
Source code is in `src/`. The page loads `dist/`, which is the same code with JSX converted to
`React.createElement` (like a Vite build), so it starts fast and also works inside the homework page frame.

| File | Job |
|---|---|
| `index.html` | Page shell; loads React 18 and the `dist/` scripts in order |
| `src/weatherCodes.js` | Maps WMO weather codes to text + emoji |
| `src/api.js` | All requests: `/v1/forecast` (current weather) and geocoding search; timeout, error kinds |
| `src/LocationSearch.jsx` | City name search (up to 5 matches), separate **Latitude** and **Longitude** boxes with range checks (-90…90, -180…180), quick picks, "Use my location" |
| `src/WeatherDisplay.jsx` | Weather card, loading view and error view |
| `src/WeatherDashboard.jsx` | Parent: stores the place in state; `useEffect` on latitude/longitude with loading + AbortController cleanup |

## Checklist
- Current temperature, wind speed, description from the WMO code, plus feels-like, humidity, wind direction
- `useEffect` re-runs when latitude/longitude change; the cleanup aborts the stale request
- Separate errors: offline (auto-retry on reconnect), bad coordinates (HTTP 400), rate limit (HTTP 429), timeout, server error
- **Error lab** buttons trigger every error on purpose
- Bonus: "Use my location" (`navigator.geolocation`); if permission was already granted, it is used on load without asking again
