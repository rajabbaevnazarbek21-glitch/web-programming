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
  if (t <= -10) tips.push(["🧥", "Heavy winter coat, hat and gloves"]);
  else if (t <= 0) tips.push(["🧣", "Warm coat and a scarf"]);
  else if (t <= 10) tips.push(["🧥", "Jacket or a thick hoodie"]);
  else if (t <= 18) tips.push(["👕", "Long sleeves or a light jacket"]);
  else if (t <= 26) tips.push(["👕", "T-shirt weather"]);
  else tips.push(["🩳", "Light clothes, stay in the shade"]);

  if (RAIN_CODES.includes(w.code) || w.precipitation > 0) tips.push(["☂️", "Take an umbrella"]);
  if (SNOW_CODES.includes(w.code)) tips.push(["🥾", "Waterproof shoes for the snow"]);
  if (w.windSpeed >= 30) tips.push(["🌬️", "Windy: add a windproof layer"]);
  if (w.humidity >= 85 && t > 20) tips.push(["💧", "Very humid: carry water"]);
  if (w.isDay && w.code <= 1 && t > 15) tips.push(["🕶️", "Sunglasses"]);
  return tips;
}

function walkVerdict(w) {
  if (w.code >= 95) return "⛈️ Stay inside: thunderstorm.";
  if (RAIN_CODES.includes(w.code) || SNOW_CODES.includes(w.code) || w.precipitation > 0) return "☔ Wet outside: short trips only.";
  if (w.feelsLike < 0) return "🥶 Very cold: keep walks short.";
  if (w.feelsLike > 30) return "🥵 Very hot: go out in the evening.";
  if (w.windSpeed >= 40) return "🌬️ Too windy for a relaxed walk.";
  return "🚶 Good time for a walk outside.";
}

function WeatherDisplay({ result }) {
  const { place, weather } = result;
  const look = describeWeather(weather.code, weather.isDay);
  const tips = wardrobeTips(weather);
  const weekday = new Date(weather.time).toLocaleDateString("en-US", { weekday: "short" });
  // position of the temperature on a -20 … 40 °C scale
  const scale = Math.min(100, Math.max(0, ((weather.temp + 20) / 60) * 100));

  return (
    <article className="ticket" aria-live="polite">
      <header className="ticket-head">
        <div>
          <h2>{place.name}</h2>
          <p>{place.region}</p>
        </div>
        <span className="coords">{place.lat.toFixed(2)}°, {place.lon.toFixed(2)}°</span>
      </header>

      <div className="ticket-body">
        <section className="now">
          <div className="big-icon" aria-hidden="true">{look.icon}</div>
          <div className="big-temp">{Math.round(weather.temp)}°C</div>
          <div className="desc">{look.text}</div>
          <div className="thermo" title="Temperature on a -20 to 40 °C scale">
            <i style={{ left: scale + "%" }}></i>
          </div>
          <p className="when">
            {weekday} {weather.time.slice(11, 16)} local time ({weather.zone}) · {weather.isDay ? "Day" : "Night"}
          </p>
        </section>

        <section className="wear">
          <h3>What to wear</h3>
          <ul>
            {tips.map(([icon, text]) => (
              <li key={text}><span>{icon} {text}</span></li>
            ))}
          </ul>
          <p className="verdict">{walkVerdict(weather)}</p>
        </section>
      </div>

      <dl className="facts">
        <div>
          <dt>Feels like</dt>
          <dd>{Math.round(weather.feelsLike)} °C</dd>
        </div>
        <div>
          <dt>Wind speed</dt>
          <dd>{Number(weather.windSpeed).toFixed(1)} km/h</dd>
        </div>
        <div>
          <dt>Wind from</dt>
          <dd>
            <span className="arrow" style={{ transform: "rotate(" + (weather.windDir + 180) + "deg)" }} aria-hidden="true">↑</span>
            {" "}{compassPoint(weather.windDir)} {Math.round(weather.windDir)}°
          </dd>
        </div>
        <div>
          <dt>Humidity</dt>
          <dd>{Math.round(weather.humidity)} %</dd>
          <span className="meter"><i style={{ width: weather.humidity + "%" }}></i></span>
        </div>
      </dl>
    </article>
  );
}

function WeatherLoading() {
  return (
    <div className="loading" role="status">
      <div className="sun" aria-hidden="true">☀️</div>
      <p>Asking Open-Meteo for the latest weather…</p>
    </div>
  );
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
  return (
    <div className="problem" role="alert">
      <div className="problem-icon" aria-hidden="true">{icon}</div>
      <div>
        <h2>{title}</h2>
        <p>{error.message}</p>
        {error.kind === "offline" ? (
          <>
            <p>Waiting for the connection. The weather reloads by itself as soon as you are back online.</p>
            {simulated && (
              <button type="button" onClick={() => window.dispatchEvent(new Event("online"))}>
                Simulate reconnect
              </button>
            )}
          </>
        ) : (
          <button type="button" onClick={onRetry}>Try again</button>
        )}
      </div>
    </div>
  );
}
