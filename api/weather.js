// FARMCAST EA server-side weather and location gateway.
// Third-party provider requests stay on the server; the browser calls only /api/weather.
const json = (res, status, body) => res.status(status).json(body);
const numberParam = (value) => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === undefined || raw === null || String(raw).trim() === "") return null;
  const number = Number(raw);
  return Number.isFinite(number) ? number : null;
};

async function requestJson(url, timeoutMs = 9000, extraHeaders = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json", ...extraHeaders },
      signal: controller.signal
    });
    if (!response.ok) {
      const error = new Error("UPSTREAM_HTTP_" + response.status);
      error.upstreamStatus = response.status;
      error.retryAfter = response.headers.get("retry-after");
      throw error;
    }
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

function metSymbolToWmo(symbol) {
  const base = String(symbol || "").replace(/_(day|night|polartwilight)$/, "");
  const codes = {
    clearsky: 0, fair: 1, partlycloudy: 2, cloudy: 3, fog: 45,
    lightrain: 61, rain: 63, heavyrain: 65, sleet: 66,
    lightsleet: 66, heavysleet: 67, snow: 73, lightsnow: 71,
    heavysnow: 75, lightrainshowers: 80, rainshowers: 81,
    heavyrainshowers: 82, sleetshowers: 85, snowshowers: 85,
    heavysnowshowers: 86, lightrainandthunder: 95,
    rainandthunder: 95, heavyrainandthunder: 99,
    lightrainshowersandthunder: 95, rainshowersandthunder: 96,
    heavyrainshowersandthunder: 99
  };
  return Object.prototype.hasOwnProperty.call(codes, base) ? codes[base] : null;
}

async function metNorwayForecast(latitude, longitude) {
  // MET Norway asks clients to use no more than four coordinate decimals
  // and not repeat identical global-location requests more often than every 3 hours.
  const lat = Number(latitude.toFixed(4));
  const lon = Number(longitude.toFixed(4));
  const params = new URLSearchParams({ lat: String(lat), lon: String(lon) });
  const data = await requestJson(
    "https://api.met.no/weatherapi/locationforecast/2.0/compact?" + params.toString(),
    9000,
    { "User-Agent": "FARMCAST-EA/1.0 (https://farmcastea.com)" }
  );
  const series = data?.properties?.timeseries;
  if (!Array.isArray(series) || !series.length) throw new Error("MET_NO_EMPTY_FORECAST");

  const first = series[0];
  const instant = first.data?.instant?.details || {};
  const currentSymbol = first.data?.next_1_hours?.summary?.symbol_code
    || first.data?.next_6_hours?.summary?.symbol_code
    || first.data?.next_12_hours?.summary?.symbol_code;
  const currentRain = first.data?.next_1_hours?.details?.precipitation_amount
    ?? first.data?.next_6_hours?.details?.precipitation_amount
    ?? first.data?.next_12_hours?.details?.precipitation_amount
    ?? 0;

  const byDay = new Map();
  for (const point of series) {
    const day = String(point.time || "").slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) continue;
    const details = point.data?.instant?.details || {};
    const temperature = Number(details.air_temperature);
    const wind = Number(details.wind_speed);
    const interval = point.data?.next_1_hours?.details
      || point.data?.next_6_hours?.details
      || point.data?.next_12_hours?.details
      || {};
    const symbol = point.data?.next_1_hours?.summary?.symbol_code
      || point.data?.next_6_hours?.summary?.symbol_code
      || point.data?.next_12_hours?.summary?.symbol_code;
    if (!byDay.has(day)) {
      byDay.set(day, {
        time: day, weather_code: metSymbolToWmo(symbol),
        temperature_2m_max: Number.isFinite(temperature) ? temperature : null,
        temperature_2m_min: Number.isFinite(temperature) ? temperature : null,
        precipitation_sum: 0, precipitation_probability_max: null,
        wind_speed_10m_max: Number.isFinite(wind) ? wind : null
      });
    }
    const daily = byDay.get(day);
    if (Number.isFinite(temperature)) {
      daily.temperature_2m_max = daily.temperature_2m_max === null ? temperature : Math.max(daily.temperature_2m_max, temperature);
      daily.temperature_2m_min = daily.temperature_2m_min === null ? temperature : Math.min(daily.temperature_2m_min, temperature);
    }
    if (Number.isFinite(wind)) daily.wind_speed_10m_max = daily.wind_speed_10m_max === null ? wind : Math.max(daily.wind_speed_10m_max, wind);
    if (daily.weather_code === null && symbol) daily.weather_code = metSymbolToWmo(symbol);
    const precipitation = Number(interval.precipitation_amount);
    if (Number.isFinite(precipitation)) daily.precipitation_sum += precipitation;
  }

  const dailyRows = Array.from(byDay.values()).slice(0, 7);
  if (!dailyRows.length) throw new Error("MET_NO_NO_DAILY_DATA");
  return {
    current: {
      time: first.time,
      temperature_2m: Number.isFinite(Number(instant.air_temperature)) ? Number(instant.air_temperature) : null,
      relative_humidity_2m: Number.isFinite(Number(instant.relative_humidity)) ? Number(instant.relative_humidity) : null,
      precipitation: Number.isFinite(Number(currentRain)) ? Number(currentRain) : 0,
      weather_code: metSymbolToWmo(currentSymbol),
      wind_speed_10m: Number.isFinite(Number(instant.wind_speed)) ? Number(instant.wind_speed) : null
    },
    daily: {
      time: dailyRows.map(row => row.time),
      weather_code: dailyRows.map(row => row.weather_code),
      temperature_2m_max: dailyRows.map(row => row.temperature_2m_max),
      temperature_2m_min: dailyRows.map(row => row.temperature_2m_min),
      precipitation_sum: dailyRows.map(row => Number(row.precipitation_sum.toFixed(1))),
      precipitation_probability_max: dailyRows.map(() => null),
      wind_speed_10m_max: dailyRows.map(row => row.wind_speed_10m_max)
    },
    timezone: "UTC",
    utc_offset_seconds: 0,
    source: "MET Norway"
  };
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
        utc_offset_seconds: data.utc_offset_seconds ?? null,
        source: "Open-Meteo"
      });
    }

    return json(res, 400, { error: "Unsupported weather request." });
  } catch (error) {
    const timedOut = error && error.name === "AbortError";
    const upstreamStatus = error?.upstreamStatus || null;
    const shouldFallback = type === "forecast"
      && (timedOut || upstreamStatus === 429 || upstreamStatus === null || upstreamStatus >= 500);
    if (shouldFallback) {
      try {
        const latitude = numberParam(req.query?.latitude);
        const longitude = numberParam(req.query?.longitude);
        const fallback = await metNorwayForecast(latitude, longitude);
        res.setHeader("Cache-Control", "public, s-maxage=10800, stale-while-revalidate=21600");
        console.warn("FARMCAST weather served by backup provider", {
          primaryProvider: "Open-Meteo",
          primaryStatus: upstreamStatus,
          backupProvider: "MET Norway"
        });
        return json(res, 200, fallback);
      } catch (fallbackError) {
        console.error("FARMCAST weather providers unavailable", {
          primaryStatus: upstreamStatus,
          primaryError: String(error?.message || "Unknown error").slice(0, 140),
          backupStatus: fallbackError?.upstreamStatus || null,
          backupError: String(fallbackError?.message || "Unknown error").slice(0, 140)
        });
      }
    } else {
      console.error("FARMCAST weather gateway unavailable", {
        timedOut, errorName: error?.name || "Error",
        errorMessage: String(error?.message || "Unknown error").slice(0, 180),
        upstreamStatus
      });
    }
    res.setHeader("Cache-Control", "no-store");
    return json(res, 503, {
      error: type === "geocode"
        ? "Location search is temporarily unavailable. Please try again."
        : "The local forecast is temporarily unavailable. Please try again."
    });
  }
}
