// FARMCAST EA server-side weather and location gateway.
// Third-party provider requests stay on the server; the browser calls only /api/weather.
const json = (res, status, body) => res.status(status).json(body);
const numberParam = (value) => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === undefined || raw === null || String(raw).trim() === "") return null;
  const number = Number(raw);
  return Number.isFinite(number) ? number : null;
};

async function requestJson(url, timeoutMs = 9000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: controller.signal
    });
    if (!response.ok) { const error = new Error("UPSTREAM_HTTP_" + response.status); error.upstreamStatus = response.status; throw error; }
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return json(res, 405, { error: "Method not allowed." });
  }

  const type = String(req.query?.type || "");
  try {
    if (type === "geocode") {
      const name = String(req.query?.name || "").trim().slice(0, 100);
      if (name.length < 2) return json(res, 400, { error: "Enter at least two characters for a location search." });
      const params = new URLSearchParams({
        name,
        count: "10",
        language: "en",
        format: "json"
      });
      const data = await requestJson("https://geocoding-api.open-meteo.com/v1/search?" + params.toString());
      const results = Array.isArray(data.results) ? data.results.slice(0, 10).map((place) => ({
        name: place.name,
        admin1: place.admin1 || null,
        country: place.country || null,
        country_code: place.country_code || null,
        latitude: place.latitude,
        longitude: place.longitude
      })) : [];
      res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
      return json(res, 200, { results });
    }

    if (type === "forecast") {
      const latitude = numberParam(req.query?.latitude);
      const longitude = numberParam(req.query?.longitude);
      if (latitude === null || longitude === null || Math.abs(latitude) > 90 || Math.abs(longitude) > 180) {
        return json(res, 400, { error: "Enter valid coordinates." });
      }
      const params = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        current: "temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m",
        daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,sunrise,sunset",
        forecast_days: "7",
        timezone: "auto"
      });
      const data = await requestJson("https://api.open-meteo.com/v1/forecast?" + params.toString());
      if (!data.current || !data.daily) return json(res, 502, { error: "Forecast information is temporarily unavailable." });
      res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
      return json(res, 200, {
        current: data.current,
        daily: data.daily,
        timezone: data.timezone || null,
        utc_offset_seconds: data.utc_offset_seconds ?? null
      });
    }

    return json(res, 400, { error: "Unsupported weather request." });
  } catch (error) {
    const timedOut = error && error.name === "AbortError";
    console.error("FARMCAST weather gateway unavailable", { timedOut, errorName: error?.name || "Error", errorMessage: String(error?.message || "Unknown error").slice(0, 180), upstreamStatus: error?.upstreamStatus || null });
    res.setHeader("Cache-Control", "no-store");
    return json(res, 503, {
      error: type === "geocode"
        ? "Location search is temporarily unavailable. Please try again."
        : "The local forecast is temporarily unavailable. Please try again."
    });
  }
}
