// components/FetchStatus.jsx — the same loading and error look for every request
// Rajabbaev Nazarbek · 202637334

function FetchStatus({ loading, error, onRetry, what }) {
  if (loading) {
    return (
      <div className="fetch-status" role="status">
        <span className="spinner" aria-hidden="true"></span> Loading {what} from GitHub…
      </div>
    );
  }
  if (error) {
    return (
      <div className="fetch-status bad" role="alert">
        <p><b>⚠ Could not load {what}.</b> {error.message}</p>
        {onRetry && error.status !== 404 && error.status !== 409 && (
          <button type="button" className="btn small" onClick={onRetry}>Try again</button>
        )}
      </div>
    );
  }
  return null;
}

// a coloured dot + language name, like on GitHub
function LanguageTag({ language }) {
  return (
    <span className="lang">
      <i style={{ background: languageColor(language) }} aria-hidden="true"></i>{language}
    </span>
  );
}
