'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useWorkspaceLanguage } from '../workspace-language';

type FarmLocation = { id: string; farm_name: string | null; latitude: number | null; longitude: number | null };
type Place = { name: string; admin1: string | null; country: string | null; latitude: number; longitude: number };
type Forecast = {
  current: { time: string; temperature_2m: number | null; relative_humidity_2m: number | null; precipitation: number | null; weather_code: number | null; wind_speed_10m: number | null };
  daily: { time: string[]; weather_code: (number | null)[]; temperature_2m_max: (number | null)[]; temperature_2m_min: (number | null)[]; precipitation_sum: (number | null)[]; precipitation_probability_max: (number | null)[] };
  timezone: string;
  source?: string;
};
const weatherInfo = (code: number | null) => {
  if (code === 0) return ['Clear sky', '☀️']; if (code === 1) return ['Mainly clear', '🌤️']; if (code === 2) return ['Partly cloudy', '⛅']; if (code === 3) return ['Overcast', '☁️'];
  if (code === 45 || code === 48) return ['Fog', '🌫️']; if ([51, 53, 55, 56, 57].includes(code ?? -1)) return ['Drizzle', '🌦️'];
  if ([61, 63, 65, 66, 67].includes(code ?? -1)) return ['Rain', '🌧️']; if ([71, 73, 75, 77, 85, 86].includes(code ?? -1)) return ['Wintry precipitation', '🌨️'];
  if ([80, 81, 82].includes(code ?? -1)) return ['Rain showers', '🌦️']; if ([95, 96, 99].includes(code ?? -1)) return ['Thunderstorm', '⛈️'];
  return ['Conditions unavailable', '◌'];
};
const value = (number: number | null | undefined, unit = '') => number === null || number === undefined || !Number.isFinite(number) ? '—' : `${Math.round(number * 10) / 10}${unit}`;
const dayName = (date: string, locale: string) => new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(new Date(date + 'T12:00:00'));

export default function WeatherStation({ farms, defaultFarm }: { farms: FarmLocation[]; defaultFarm: FarmLocation | null }) {
  const { language } = useWorkspaceLanguage();
  const locale = language === 'lg' ? 'lg-UG' : language === 'sw' ? 'sw-UG' : 'en-UG';
  const [query, setQuery] = useState(''); const [places, setPlaces] = useState<Place[]>([]); const [forecast, setForecast] = useState<Forecast | null>(null);
  const [locationLabel, setLocationLabel] = useState(defaultFarm?.farm_name || ''); const [loading, setLoading] = useState(false); const [searching, setSearching] = useState(false);
  const [error, setError] = useState(''); const [selectedFarmId, setSelectedFarmId] = useState(defaultFarm?.id || '');

  const loadForecast = useCallback(async (latitude: number, longitude: number, label: string) => {
    setLoading(true); setError(''); setPlaces([]);
    try {
      const params = new URLSearchParams({ type: 'forecast', latitude: String(latitude), longitude: String(longitude), timezone: 'Africa/Nairobi' });
      const response = await fetch('/api/weather?' + params.toString(), { cache: 'no-store' }); const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Weather information is temporarily unavailable.');
      setForecast(data as Forecast); setLocationLabel(label);
    } catch (e) { setForecast(null); setError(e instanceof Error ? e.message : 'Weather information is temporarily unavailable.'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => {
    if (defaultFarm?.latitude !== null && defaultFarm?.latitude !== undefined && defaultFarm?.longitude !== null && defaultFarm?.longitude !== undefined) void loadForecast(defaultFarm.latitude, defaultFarm.longitude, defaultFarm.farm_name || 'Your farm');
  }, [defaultFarm?.latitude, defaultFarm?.longitude, defaultFarm?.farm_name, loadForecast]);

  async function searchPlaces(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (query.trim().length < 2) { setError('Enter at least two characters for a place search.'); return; }
    setSearching(true); setError(''); setPlaces([]);
    try {
      const params = new URLSearchParams({ type: 'geocode', name: query.trim(), countrycode: 'ug' });
      const response = await fetch('/api/weather?' + params.toString(), { cache: 'no-store' }); const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Place search is temporarily unavailable.');
      setPlaces(Array.isArray(data.results) ? data.results : []); if (!data.results?.length) setError('No matching places found. Try a nearby town or use your device location.');
    } catch (e) { setError(e instanceof Error ? e.message : 'Place search is temporarily unavailable.'); }
    finally { setSearching(false); }
  }

  function useDeviceLocation() {
    if (!navigator.geolocation) { setError('Location access is not available on this device.'); return; }
    setLoading(true); setError('');
    navigator.geolocation.getCurrentPosition((position) => void loadForecast(position.coords.latitude, position.coords.longitude, 'Your current location'),
      () => { setLoading(false); setError('Location could not be accessed. You can search for your area instead.'); },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
  }
  function selectFarm(id: string) {
    setSelectedFarmId(id); const farm = farms.find((item) => item.id === id);
    if (farm?.latitude !== null && farm?.latitude !== undefined && farm?.longitude !== null && farm?.longitude !== undefined) void loadForecast(farm.latitude, farm.longitude, farm.farm_name || 'Your farm');
    else if (farm) { setForecast(null); setLocationLabel(farm.farm_name || 'Your farm'); setError('This farm has no saved GPS coordinates. Search for its area below.'); }
  }

  const current = forecast?.current; const [condition, icon] = weatherInfo(current?.weather_code ?? null);
  return <div className="weather-page">
    <section className="weather-location-panel">
      <div className="weather-location-copy"><span className="eyebrow dark">SELECT YOUR WEATHER AREA</span><h2>Where is your farm?</h2><p>Choose a saved farm, search for a nearby town or use your device location.</p></div>
      {farms.length > 0 && <label className="weather-farm-select">Saved farm<select value={selectedFarmId} onChange={(event) => selectFarm(event.target.value)}><option value="">Choose a farm</option>{farms.map((farm) => <option key={farm.id} value={farm.id}>{farm.farm_name || 'Unnamed farm'}</option>)}</select></label>}
      <form className="weather-search-form" onSubmit={searchPlaces}><label htmlFor="weather-place">Search for a town or area</label><div><input id="weather-place" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="e.g. Wakiso, Hoima, Mbale" maxLength={100} /><button type="submit" disabled={searching}>{searching ? 'Searching…' : 'Search'}</button></div></form>
      <button className="weather-location-button" type="button" onClick={useDeviceLocation} disabled={loading}>⌖ Use my current location</button>
      {places.length > 0 && <div className="weather-place-results" aria-label="Matching locations">{places.map((place) => <button type="button" key={place.latitude + ':' + place.longitude} onClick={() => void loadForecast(place.latitude, place.longitude, [place.name, place.admin1, place.country].filter(Boolean).join(', '))}><strong>{place.name}</strong><span>{[place.admin1, place.country].filter(Boolean).join(' · ')}</span><b>View forecast →</b></button>)}</div>}
      {error && <p className="weather-feedback" role="alert">{error}</p>}
    </section>
    {loading && <div className="weather-loading" role="status"><span className="loading-orbit" />Preparing your local forecast…</div>}
    {forecast && !loading && <>
      <section className="weather-current-panel">
        <div className="weather-current-top"><div><span className="eyebrow dark">WEATHER INTELLIGENCE</span><h2>{locationLabel}</h2><p>Forecast-based conditions · Not a direct field sensor reading</p></div><span className="weather-current-symbol" aria-hidden="true">{icon}</span></div>
        <div className="weather-current-main"><strong>{value(current?.temperature_2m, '°C')}</strong><div><b>{condition}</b><span>Current conditions estimate</span></div></div>
        <div className="weather-metric-grid"><article><span>HUMIDITY</span><strong>{value(current?.relative_humidity_2m, '%')}</strong></article><article><span>WIND</span><strong>{value(current?.wind_speed_10m, ' km/h')}</strong></article><article><span>RECENT RAIN</span><strong>{value(current?.precipitation, ' mm')}</strong></article></div>
        <p className="weather-timestamp">Updated for {current?.time ? new Date(current.time).toLocaleString(locale, { dateStyle: 'medium', timeStyle: 'short', timeZone: forecast.timezone }) : 'the selected location'}</p>
      </section>
      <section className="weather-forecast-panel"><div className="command-section-heading"><div><span className="eyebrow dark">LOOK AHEAD</span><h2>Seven-day forecast</h2></div><span className="section-hint">Daily estimates</span></div>
        <div className="weather-forecast-grid">{forecast.daily.time.map((date, index) => { const [label, symbol] = weatherInfo(forecast.daily.weather_code[index] ?? null); const rain = forecast.daily.precipitation_sum[index]; return <article className="weather-day" key={date}><span className="weather-day-name">{index === 0 ? 'Today' : dayName(date, locale)}</span><span className="weather-day-icon" aria-hidden="true">{symbol}</span><span className="weather-day-condition">{label}</span><strong>{value(forecast.daily.temperature_2m_max[index], '°')} <i>/</i> {value(forecast.daily.temperature_2m_min[index], '°')}</strong><small>{rain === null ? 'Rainfall —' : `Rain ${value(rain, ' mm')}`}</small></article>; })}</div>
        <p className="weather-note">Forecasts are estimates and may change. Check field conditions before making time-sensitive decisions.</p>
        <p className="weather-attribution">Forecast data: <a href="https://www.met.no/en" target="_blank" rel="noreferrer">MET Norway</a>. Location search: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>.</p>
      </section>
    </>}
    {!forecast && !loading && !error && <div className="weather-empty"><span className="empty-orbit">◉</span><strong>Your local weather station is ready.</strong><p>Select a farm with saved coordinates or search for the area where you grow your crops.</p></div>}
  </div>;
}
