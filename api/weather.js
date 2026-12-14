// Shared, cacheable Open-Meteo proxy for FARMCAST EA.
const json = (res, status, body) => res.status(status).json(body);

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    res.setHeader("Cache-Control", "no-store");
    return json(res, 405, { error: "Method not allowed." });
  }

  const rawLat = req.query?.latitude;
  const rawLon = req.query?.longitude;
  const latitude = Number(rawLat);
  const longitude = Number(rawLon);
  if (rawLat == null || rawLon == null ||
      !Number.isFinite(latitude) || !Number.isFinite(longitude) ||
      latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    res.setHeader("Cache-Control", "no-store");
    return json(res, 400, { error: "Valid latitude and longitude are required." });
  }

  // Round to ~1 km so nearby requests share one CDN cache entry.
  const params = new URLSearchParams({
    latitude: latitude.toFixed(2),
    longitude: longitude.toFixed(2),
    current: "temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m",
    daily: "precipitation_sum,precipitation_probability_max",
    timezone: "auto"
  });

  try {
    const upstream = await fetch("https://api.open-meteo.com/v1/forecast?" + params.toString());
    if (!upstream.ok) {
      const retryAfter = upstream.headers.get("retry-after");
      if (retryAfter) res.setHeader("Retry-After", retryAfter);
      res.setHeader("Cache-Control", "no-store");
      console.error("FARMCAST weather provider returned HTTP", upstream.status);
      return json(res, upstream.status === 429 ? 503 : 502, {
        error: upstream.status === 429
          ? "Weather data is temporarily rate-limited. Please use the last saved forecast or try again later."
          : "The weather provider is temporarily unavailable."
      });
    }

    const data = await upstream.json();
    if (!data || !data.current || !data.daily) {
      res.setHeader("Cache-Control", "no-store");
      return json(res, 502, { error: "The weather provider returned incomplete forecast data." });
    }

    // Shared Vercel CDN cache: one upstream call per coordinate key per 30 minutes.
    res.setHeader("Cache-Control", "public, s-maxage=1800, stale-while-revalidate=3600");
    res.setHeader("Vercel-CDN-Cache-Control", "public, s-maxage=1800, stale-while-revalidate=3600");
    return json(res, 200, data);
  } catch (error) {
    console.error("FARMCAST weather proxy failed:", error?.message || "unknown error");
    res.setHeader("Cache-Control", "no-store");
    return json(res, 502, { error: "Could not reach the weather provider. Please try again later." });
  }
}
