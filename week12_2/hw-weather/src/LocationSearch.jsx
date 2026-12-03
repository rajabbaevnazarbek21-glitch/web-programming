// LocationSearch.jsx — choose a place: city name search, latitude & longitude boxes, quick picks or my location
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
  if (!match) return null;
  return { lat: parseFloat(match[1]), lon: parseFloat(match[2]) };
}

function coordinateProblem(lat, lon) {
  if (lat < -90 || lat > 90) return "Latitude must be between -90 and 90 (you typed " + lat + ").";
  if (lon < -180 || lon > 180) return "Longitude must be between -180 and 180 (you typed " + lon + ").";
  return "";
}

// range checks for the Latitude / Longitude boxes
function checkLatLon(latText, lonText) {
  const errors = {};
  const lat = Number(latText);
  const lon = Number(lonText);
  if (String(latText).trim() === "" || Number.isNaN(lat)) errors.lat = "Enter a latitude number.";
  else if (lat < -90 || lat > 90) errors.lat = "Latitude must be between -90 and 90.";
  if (String(lonText).trim() === "" || Number.isNaN(lon)) errors.lon = "Enter a longitude number.";
  else if (lon < -180 || lon > 180) errors.lon = "Longitude must be between -180 and 180.";
  return { errors, lat, lon };
}

function LocationSearch({ current, onPick, onLocate, locating, geoMessage }) {
  const [text, setText] = React.useState("");
  const [matches, setMatches] = React.useState([]);
  const [searching, setSearching] = React.useState(false);
  const [note, setNote] = React.useState("");
  const lastSearch = React.useRef(null);

  // the Latitude / Longitude boxes (kept as text so the user can type "-", "41." etc.)
  const [latText, setLatText] = React.useState(String(current.lat));
  const [lonText, setLonText] = React.useState(String(current.lon));
  const [coordErrors, setCoordErrors] = React.useState({});

  // whenever a new place is chosen (city, quick pick, my location), show its coordinates in the boxes
  React.useEffect(() => {
    setLatText(String(current.lat));
    setLonText(String(current.lon));
    setCoordErrors({});
  }, [current.lat, current.lon]);

  function handleCoordinates() {
    const { errors, lat, lon } = checkLatLon(latText, lonText);
    setCoordErrors(errors);
    if (Object.keys(errors).length > 0) return;
    setMatches([]);
    setNote("");
    onPick({ name: "Custom point", region: "Typed coordinates", lat, lon });
  }

  function onCoordKey(e) {
    if (e.key === "Enter") handleCoordinates();
  }

  async function handleSearch() {
    const value = text.trim();
    setMatches([]);
    if (value === "") {
      setNote("Type a city name first, or use the latitude & longitude boxes below.");
      return;
    }

    // 1) coordinates?
    const coords = parseCoordinates(value);
    if (coords) {
      const problem = coordinateProblem(coords.lat, coords.lon);
      if (problem) { setNote(problem); return; }
      setNote("");
      onPick({ name: "Custom point", region: "Typed coordinates", lat: coords.lat, lon: coords.lon });
      return;
    }

    // 2) otherwise a city name -> geocoding (cancel an older search that is still running)
    if (lastSearch.current) lastSearch.current.abort();
    const controller = new AbortController();
    lastSearch.current = controller;
    setSearching(true);
    setNote("");
    try {
      const found = await searchCity(value, controller.signal);
      setMatches(found);
      if (found.length === 0) setNote('No place called "' + value + '". Check the spelling.');
    } catch (err) {
      if (err.name === "AbortError") return;
      setNote(err.message);
    } finally {
      if (lastSearch.current === controller) setSearching(false);
    }
  }

  function choose(place) {
    setMatches([]);
    setNote("");
    setText("");
    onPick(place);
  }

  return (
    <section className="finder" aria-label="Choose a location">
      <p className="finder-title"><label htmlFor="city">🔎 Search by city name</label></p>
      <div className="search">
        <input
          id="city"
          value={text}
          placeholder="e.g. Bukhara, Busan, Paris"
          onChange={e => setText(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") handleSearch(); }}
        />
        <button type="button" onClick={handleSearch} disabled={searching}>
          {searching ? "Searching…" : "🔍 Find"}
        </button>
        <button type="button" className="secondary" onClick={onLocate} disabled={locating}>
          {locating ? "Locating…" : "📍 Use my location"}
        </button>
      </div>
      <p className="hint">Uses the Open-Meteo geocoding API and shows up to 5 matching places.</p>
      {note && <p className="msg err">{note}</p>}
      {geoMessage && <p className="hint">{geoMessage}</p>}

      {matches.length > 0 && (
        <ul className="matches" aria-label="Matching places">
          {matches.map(m => (
            <li key={m.id}>
              <button type="button" className="match" onClick={() => choose(m)}>
                <span><strong>{m.name}</strong> · {m.region}</span>
                <small>{m.lat.toFixed(2)}, {m.lon.toFixed(2)}</small>
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="coords-row" role="group" aria-labelledby="coords-title">
        <p className="finder-title" id="coords-title">📐 Or enter latitude &amp; longitude</p>
        <div>
          <label htmlFor="lat">Latitude</label>
          <input
            id="lat"
            type="number"
            step="any"
            min="-90"
            max="90"
            inputMode="decimal"
            value={latText}
            onChange={e => setLatText(e.target.value)}
            onKeyDown={onCoordKey}
            aria-invalid={!!coordErrors.lat}
            aria-describedby="lat-help"
          />
          <small id="lat-help" className={coordErrors.lat ? "range bad" : "range"}>
            {coordErrors.lat || "-90 (south pole) … 90 (north pole)"}
          </small>
        </div>
        <div>
          <label htmlFor="lon">Longitude</label>
          <input
            id="lon"
            type="number"
            step="any"
            min="-180"
            max="180"
            inputMode="decimal"
            value={lonText}
            onChange={e => setLonText(e.target.value)}
            onKeyDown={onCoordKey}
            aria-invalid={!!coordErrors.lon}
            aria-describedby="lon-help"
          />
          <small id="lon-help" className={coordErrors.lon ? "range bad" : "range"}>
            {coordErrors.lon || "-180 (west) … 180 (east)"}
          </small>
        </div>
        <button type="button" onClick={handleCoordinates}>Show weather</button>
      </div>

      <div className="chips" aria-label="Quick picks">
        <span>Quick picks:</span>
        {QUICK_PICKS.map(p => (
          <button
            key={p.name}
            type="button"
            className={current.lat === p.lat && current.lon === p.lon ? "on" : ""}
            onClick={() => choose(p)}
          >
            {p.name}
          </button>
        ))}
      </div>
    </section>
  );
}
