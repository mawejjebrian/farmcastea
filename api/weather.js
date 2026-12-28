// FARMCAST EA server-side weather and location gateway.
// Weather data comes from MET Norway. Geocoding uses user-initiated OpenStreetMap Nominatim searches.
// Third-party requests stay server-side; farmer browsers call only /api/weather.
const json = (res, status, body) => res.status(status).json(body);
const numberParam = (value) => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === undefined || raw === null || String(raw).trim() === "") return null;
  const number = Number(raw);
  return Number.isFinite(number) ? number : null;
};
let lastGeocodeRequestAt = 0;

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

function localDateKey(value, timezone) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "";
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return values.year + "-" + values.month + "-" + values.day;
}

function timezoneOffsetSeconds(value, timezone) {
  const date = new Date(value);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
  }).formatToParts(date);
  const fields = Object.fromEntries(parts.map(part => [part.type, part.value]));
  const localAsUtc = Date.UTC(Number(fields.year), Number(fields.month) - 1, Number(fields.day),
    Number(fields.hour), Number(fields.minute), Number(fields.second));
  return Math.round((localAsUtc - date.getTime()) / 1000);
}

async function metNorwayForecast(latitude, longitude, timezone) {
  // MET Norway requires no more than four coordinate decimals and at least
  // three hours between identical global-location requests.
  const lat = Number(latitude.toFixed(4));
  const lon = Number(longitude.toFixed(4));
  const params = new URLSearchParams({ lat: String(lat), lon: String(lon) });
  const data = await requestJson(
    "https://api.met.no/weatherapi/locationforecast/2.0/compact?" + params.toString(),
    9000,
    { "User-Agent": "FARMCAST-EA/1.0 (+https://farmcastea.com; contact: info@farmcastea.com)" }
  );
  const series = data?.properties?.timeseries;
  if (!Array.isArray(series) || !series.length) throw new Error("MET_NO_EMPTY_FORECAST");

  const first = series[0];
  const instant = first.data?.instant?.details || {};
  const currentSymbol = first.data?.next_1_hours?.summary?.symbol_code
    || first.data?.next_6_hours?.summary?.symbol_code
    || first.data?.next_12_hours?.summary?.symbol_code;
  const currentInterval = first.data?.next_1_hours?.details
    || first.data?.next_6_hours?.details
    || first.data?.next_12_hours?.details
    || {};
  const currentRainValue = Number(currentInterval.precipitation_amount);
  const byDay = new Map();

  for (const point of series) {
    const day = localDateKey(point.time, timezone);
    if (!day) continue;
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
        time: day,
        weather_code: metSymbolToWmo(symbol),
        temperature_2m_max: Number.isFinite(temperature) ? temperature : null,
        temperature_2m_min: Number.isFinite(temperature) ? temperature : null,
        precipitation_sum: 0,
        has_precipitation: false,
        precipitation_probability_max: null,
        wind_speed_10m_max: Number.isFinite(wind) ? wind * 3.6 : null
      });
    }
    const daily = byDay.get(day);
    if (Number.isFinite(temperature)) {
      daily.temperature_2m_max = daily.temperature_2m_max === null ? temperature : Math.max(daily.temperature_2m_max, temperature);
      daily.temperature_2m_min = daily.temperature_2m_min === null ? temperature : Math.min(daily.temperature_2m_min, temperature);
    }
    if (Number.isFinite(wind)) {
      const windKmh = wind * 3.6;
      daily.wind_speed_10m_max = daily.wind_speed_10m_max === null ? windKmh : Math.max(daily.wind_speed_10m_max, windKmh);
    }
    if (daily.weather_code === null && symbol) daily.weather_code = metSymbolToWmo(symbol);
    const precipitation = Number(interval.precipitation_amount);
    if (Number.isFinite(precipitation)) {
      daily.precipitation_sum += precipitation;
      daily.has_precipitation = true;
    }
  }

  const dailyRows = Array.from(byDay.values()).slice(0, 7);
  if (!dailyRows.length) throw new Error("MET_NO_NO_DAILY_DATA");

  return {
    current: {
      time: first.time,
      temperature_2m: Number.isFinite(Number(instant.air_temperature)) ? Number(instant.air_temperature) : null,
      relative_humidity_2m: Number.isFinite(Number(instant.relative_humidity)) ? Number(instant.relative_humidity) : null,
      precipitation: Number.isFinite(currentRainValue) ? currentRainValue : null,
      weather_code: metSymbolToWmo(currentSymbol),
      wind_speed_10m: Number.isFinite(Number(instant.wind_speed)) ? Number(instant.wind_speed) * 3.6 : null
    },
    daily: {
      time: dailyRows.map(row => row.time),
      weather_code: dailyRows.map(row => row.weather_code),
      temperature_2m_max: dailyRows.map(row => row.temperature_2m_max),
      temperature_2m_min: dailyRows.map(row => row.temperature_2m_min),
      precipitation_sum: dailyRows.map(row => row.has_precipitation ? Number(row.precipitation_sum.toFixed(1)) : null),
      precipitation_probability_max: dailyRows.map(() => null),
      wind_speed_10m_max: dailyRows.map(row => row.wind_speed_10m_max)
    },
    timezone,
    utc_offset_seconds: timezoneOffsetSeconds(first.time, timezone),
    source: "MET Norway"
  };
}

function countryTimezone(code, longitude) {
  const value = String(code || "").toUpperCase();
  if (["UG", "KE", "TZ", "SO", "ET", "DJ", "ER"].includes(value)) return "Africa/Nairobi";
  if (value === "RW" || value === "BI" || value === "SS" || value === "SD") return "Africa/Kigali";
  if (value === "CD") return Number(longitude) >= 24 ? "Africa/Lubumbashi" : "Africa/Kinshasa";
  return "UTC";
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
      const now = Date.now();
      if (now - lastGeocodeRequestAt < 1100) {
        res.setHeader("Retry-After", "1");
        return json(res, 429, { error: "Please wait a moment before searching for another place." });
      }
      lastGeocodeRequestAt = now;
      const params = new URLSearchParams({ q: name, format: "jsonv2", addressdetails: "1", limit: "10" });
      const countryCode = String(req.query?.countrycode || "").toLowerCase();
      if (/^[a-z]{2}$/.test(countryCode)) params.set("countrycodes", countryCode);
      const data = await requestJson(
        "https://nominatim.openstreetmap.org/search?" + params.toString(),
        9000,
        { "User-Agent": "FARMCAST-EA/1.0 (+https://farmcastea.com; contact: info@farmcastea.com)" }
      );
      const results = Array.isArray(data) ? data.slice(0, 10).map(place => {
        const address = place.address || {};
        return {
          name: place.name || address.city || address.town || address.village || address.hamlet || String(place.display_name || "").split(",")[0],
          admin1: address.state || address.county || null,
          country: address.country || null,
          country_code: String(address.country_code || "").toUpperCase() || null,
          latitude: Number(place.lat),
          longitude: Number(place.lon)
        };
      }).filter(place => Number.isFinite(place.latitude) && Number.isFinite(place.longitude)) : [];
      res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
      return json(res, 200, { results, source: "OpenStreetMap Nominatim" });
    }

    if (type === "forecast") {
      const latitude = numberParam(req.query?.latitude);
      const longitude = numberParam(req.query?.longitude);
      if (latitude === null || longitude === null || Math.abs(latitude) > 90 || Math.abs(longitude) > 180) {
        return json(res, 400, { error: "Enter valid coordinates." });
      }
      const timezone = String(req.query?.timezone || "UTC").slice(0, 64);
      try {
        new Intl.DateTimeFormat("en", { timeZone: timezone });
      } catch {
        return json(res, 400, { error: "Enter a valid time zone." });
      }
      const forecast = await metNorwayForecast(latitude, longitude, timezone);
      res.setHeader("Cache-Control", "public, s-maxage=10800, stale-while-revalidate=21600");
      return json(res, 200, forecast);
    }

    return json(res, 400, { error: "Unsupported weather request." });
  } catch (error) {
    console.error("FARMCAST EA weather gateway unavailable", {
      type,
      errorName: error?.name || "Error",
      errorMessage: String(error?.message || "Unknown error").slice(0, 160),
      upstreamStatus: error?.upstreamStatus || null
    });
    res.setHeader("Cache-Control", "no-store");
    return json(res, error?.upstreamStatus === 429 ? 429 : 503, {
      error: type === "geocode"
        ? "Place search is temporarily unavailable. You can enter coordinates or use your device location."
        : "The local forecast is temporarily unavailable. Please try again."
    });
  }
}
