// AUTO-GENERATED from src/hooks/useFetch.js (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// hooks/useFetch.js — one reusable hook for every GitHub request on the site
//   const { data, loading, error, reload } = useFetch(url);
// • runs the fetch in useEffect and re-runs when the URL changes
// • aborts the old request in the cleanup, so a slow old answer can never replace the new page
// • caches answers in a Map keyed by URL, so coming back to a page costs no new request
// Rajabbaev Nazarbek · 202637334
const fetchCache = new Map();
class FetchError extends Error {
    constructor(message, status) {
        super(message);
        this.name = "FetchError";
        this.status = status; // HTTP status, or 0 when the network failed
    }
}
// check status and content type BEFORE reading the body
async function readJson(url, signal) {
    const res = await fetch(url, { signal, headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) {
        if (res.status === 404)
            throw new FetchError("Not found on GitHub.", 404);
        if (res.status === 409)
            throw new FetchError("This repository has no commits yet.", 409);
        if (res.status === 403 || res.status === 429) {
            const reset = Number(res.headers.get("x-ratelimit-reset"));
            const when = reset
                ? " Try again after " + new Date(reset * 1000).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) + "."
                : " Please try again in a little while.";
            throw new FetchError("GitHub allows 60 requests per hour without a login, and that limit was reached." + when, res.status);
        }
        throw new FetchError("GitHub answered with HTTP " + res.status + ".", res.status);
    }
    const type = res.headers.get("content-type") || "";
    if (!type.includes("json"))
        throw new FetchError("Expected JSON from GitHub but got " + (type || "an unknown type") + ".", res.status);
    return res.json();
}
function useFetch(url) {
    const [result, setResult] = useState({ url: null, data: null, error: null });
    const [attempt, setAttempt] = useState(0);
    useEffect(() => {
        if (!url || fetchCache.has(url))
            return; // nothing to do: no URL, or already cached
        const controller = new AbortController();
        readJson(url, controller.signal)
            .then(data => {
            fetchCache.set(url, data);
            setResult({ url, data, error: null });
        })
            .catch(err => {
            if (err.name === "AbortError")
                return; // cancelled on purpose (URL changed / page left)
            const error = err instanceof FetchError
                ? err
                : new FetchError("Could not reach GitHub. Check your internet connection.", 0);
            setResult({ url, data: null, error });
        });
        return () => controller.abort();
    }, [url, attempt]);
    // derive what to show for the CURRENT url (never show data that belongs to an older url)
    const cached = url && fetchCache.has(url) ? fetchCache.get(url) : null;
    const mine = result.url === url;
    const data = cached !== null ? cached : mine ? result.data : null;
    const error = cached === null && mine ? result.error : null;
    const loading = Boolean(url) && data === null && error === null;
    function reload() {
        if (url)
            fetchCache.delete(url);
        setResult({ url: null, data: null, error: null });
        setAttempt(n => n + 1);
    }
    return { data, loading, error, reload };
}
