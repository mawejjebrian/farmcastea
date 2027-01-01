'use client';

import Link from 'next/link';
import { useEffect, useState, useTransition, type FormEvent } from 'react';
import { saveHomeLanguage } from './home-actions';
import { useWorkspaceLanguage } from './workspace-language';

type Language = 'en' | 'lg' | 'sw';
type FarmLocation = { farm_name: string | null; latitude: number | null; longitude: number | null };
type Forecast = {
  current: {
    time: string;
    temperature_2m: number | null;
    relative_humidity_2m: number | null;
    precipitation: number | null;
    weather_code: number | null;
    wind_speed_10m: number | null;
  };
  timezone: string;
  source?: string;
};
type SpeechRecognitionResult = { transcript: string };
type SpeechRecognitionEvent = { results: ArrayLike<ArrayLike<SpeechRecognitionResult>> };
type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type SpeechWindow = Window & {
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
};

const copy = {
  en: {
    greeting: 'Hello', subtitle: 'Your farm, weather and advice in one place.', tools: 'Farm tools',
    weather: 'Weather', ask: 'Ask', photo: 'Photo', farm: 'My farm', journey: 'Crop Journey', report: 'Report', alerts: 'Alerts',
    weatherTitle: 'Weather near your farm', loading: 'Checking the latest forecast…',
    noLocation: 'Add your farm location to see local weather.', openWeather: 'Open weather',
    offline: 'You are offline. Connect to the internet to refresh the forecast.',
    weatherError: 'Weather is unavailable right now. Please try again.',
    microphone: 'Speak your question', micHint: 'Tap the microphone and ask in your language.',
    listening: 'Listening…', transcript: 'Your question', send: 'Ask FARMCAST', thinking: 'Preparing advice…',
    voiceUnavailable: 'Voice input is not supported on this browser. You can type your question below.',
    voiceError: 'I could not hear that clearly. Please try again or type your question.',
    questionPlaceholder: 'Type a farming question…', alertsNote: 'Live crop alerts are not connected yet. Check your saved farm activities.',
    viewCalendar: 'Open farm calendar', home: 'Home', advice: 'Advice', me: 'Me', help: 'Help',
    languageSaved: 'Language saved', languageError: 'Language could not be saved.',
    updated: 'Forecast update', temp: 'Temperature', humidity: 'Humidity', rain: 'Rain',
    weatherConditions: ['Clear sky','Mainly clear','Partly cloudy','Overcast','Fog','Drizzle','Rain','Snow','Rain showers','Thunderstorm','Conditions unavailable'],
  },
  lg: {
    greeting: 'Nkulamusizza', subtitle: 'Eby’omu nnimiro yo, obudde n’amagezi mu kifo kimu.', tools: 'Ebikozesebwa mu nnimiro',
    weather: 'Obudde', ask: 'Buuza', photo: 'Ekifaananyi', farm: 'Nnimiro yange', journey: 'Olugendo lw’ekirime', report: 'Waayo alipoota', alerts: 'Obulabula',
    weatherTitle: 'Obudde okumpi n’ennimiro yo', loading: 'Kebera obudde obupya…',
    noLocation: 'Yongerako ekifo ky’ennimiro yo okulaba obudde.', openWeather: 'Laba obudde',
    offline: 'Toli ku yintaneeti. Yunga ku yintaneeti okufuna obudde obupya.',
    weatherError: 'Obudde tebuliwo kati. Ddamu ogezeeko.',
    microphone: 'Yogera ekibuuzo kyo', micHint: 'Koona ku akazindaalo obuuze mu lulimi lwo.',
    listening: 'Mpuliriza…', transcript: 'Ekibuuzo kyo', send: 'Buuza FARMCAST', thinking: 'Nteekateeka amagezi…',
    voiceUnavailable: 'Okuyingiza eddoboozi tekukola ku browser eno. Osobola okuwandiika ekibuuzo.',
    voiceError: 'Siyinzizza kuwulira bulungi. Ddamu ogezeeko oba owandiike.',
    questionPlaceholder: 'Wandiika ekibuuzo ky’ebyobulimi…', alertsNote: 'Obulabula obw’ennimiro obw’amangu tebunnaba kuyungibwa. Kebera emirimu egyategekebwa.',
    viewCalendar: 'Ggulawo kalenda y’ennimiro', home: 'Awaka', advice: 'Amagezi', me: 'Nze', help: 'Obuyambi',
    languageSaved: 'Olulimi luterekeddwa', languageError: 'Olulimi terusobola kuterekebwa.',
    updated: 'Obudde obupya', temp: 'Ebbugumu', humidity: 'Obunnyogovu', rain: 'Enkuba',
    weatherConditions: ['Enjuba','Enjuba n’ebire','Ebirere ebitono','Ebirere','Ekifu','Enkuba entono','Enkuba','Omuzira','Enkuba ey’ekiseera','Kiyaga','Embeera tezimanyiddwa'],
  },
  sw: {
    greeting: 'Habari', subtitle: 'Shamba lako, hali ya hewa na ushauri sehemu moja.', tools: 'Zana za shamba',
    weather: 'Hali ya hewa', ask: 'Uliza', photo: 'Picha', farm: 'Shamba langu', journey: 'Safari ya zao', report: 'Ripoti', alerts: 'Tahadhari',
    weatherTitle: 'Hali ya hewa karibu na shamba lako', loading: 'Inaangalia utabiri wa hivi karibuni…',
    noLocation: 'Ongeza eneo la shamba lako ili kuona hali ya hewa.', openWeather: 'Fungua hali ya hewa',
    offline: 'Huna intaneti. Unganisha intaneti ili kusasisha utabiri.',
    weatherError: 'Hali ya hewa haipatikani sasa. Jaribu tena.',
    microphone: 'Zungumza swali lako', micHint: 'Gusa kipaza sauti na ulize kwa lugha yako.',
    listening: 'Inasikiliza…', transcript: 'Swali lako', send: 'Uliza FARMCAST', thinking: 'Inaandaa ushauri…',
    voiceUnavailable: 'Kuingiza sauti hakutumiki kwenye kivinjari hiki. Unaweza kuandika swali lako.',
    voiceError: 'Sikusikia vizuri. Jaribu tena au andika swali lako.',
    questionPlaceholder: 'Andika swali la kilimo…', alertsNote: 'Tahadhari za moja kwa moja za mazao bado hazijaunganishwa. Angalia shughuli za shamba.',
    viewCalendar: 'Fungua kalenda ya shamba', home: 'Nyumbani', advice: 'Ushauri', me: 'Mimi', help: 'Msaada',
    languageSaved: 'Lugha imehifadhiwa', languageError: 'Lugha haikuweza kuhifadhiwa.',
    updated: 'Utabiri umesasishwa', temp: 'Joto', humidity: 'Unyevu', rain: 'Mvua',
    weatherConditions: ['Anga safi','Jua kiasi','Mawingu kiasi','Mawingu','Ukungu','Manyunyu','Mvua','Theluji','Mvua za vipindi','Radi na ngurumo','Hali haijulikani'],
  },
} as const;

function Icon({ name, size = 26 }: { name: string; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const };
  switch (name) {
    case 'weather': return <svg {...common}><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/><path d="M7 18h10a3 3 0 0 0 .2-6 5.2 5.2 0 0 0-9.9-1.1A3.6 3.6 0 0 0 7 18Z"/></svg>;
    case 'ask': return <svg {...common}><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H7l-4 2v-6a7.5 7.5 0 1 1 17-3.5Z"/><path d="M9.5 9a2.5 2.5 0 1 1 4.4 1.6c-.9.9-1.9 1.1-1.9 2.4m0 3h.01"/></svg>;
    case 'photo': return <svg {...common}><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/></svg>;
    case 'farm': return <svg {...common}><path d="M3 20h18M5 20V9l7-5 7 5v11M9 20v-6h6v6M9 10h.01M15 10h.01"/></svg>;
    case 'sprout': return <svg {...common}><path d="M12 21v-9"/><path d="M12 13C7 13 4 10 4 5c5 0 8 3 8 8Z"/><path d="M12 16c0-5 3-8 8-8 0 5-3 8-8 8Z"/></svg>;
    case 'calendar': return <svg {...common}><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M7 3v4m10-4v4M3 10h18"/><path d="m8 15 2 2 5-5"/></svg>;
    case 'report': return <svg {...common}><path d="M7 3h8l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M15 3v5h5M9 13h6m-6 4h6"/></svg>;
    case 'alerts': return <svg {...common}><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4"/></svg>;
    case 'home': return <svg {...common}><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/></svg>;
    case 'advice': return <svg {...common}><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z"/></svg>;
    case 'me': return <svg {...common}><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.6-3.2 3.1-5 7-5s6.4 1.8 7 5"/></svg>;
    case 'help': return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4.5 1.5c-.9 1-2.1 1.1-2.1 2.7m0 3h.01"/></svg>;
    case 'mic': return <svg {...common}><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-4 0h8"/></svg>;
  }
  return null;
}

function weatherCondition(code: number | null, language: Language) {
  const t = copy[language].weatherConditions;
  if (code === 0) return t[0]; if (code === 1) return t[1]; if (code === 2) return t[2]; if (code === 3) return t[3];
  if (code === 45 || code === 48) return t[4]; if ([51,53,55,56,57].includes(code ?? -1)) return t[5];
  if ([61,63,65,66,67].includes(code ?? -1)) return t[6]; if ([71,73,75,77,85,86].includes(code ?? -1)) return t[7];
  if ([80,81,82].includes(code ?? -1)) return t[8]; if ([95,96,99].includes(code ?? -1)) return t[9];
  return t[10];
}
const displayValue = (value: number | null | undefined, unit = '') =>
  value === null || value === undefined || !Number.isFinite(value) ? '—' : `${Math.round(value)}${unit}`;

export default function HomeDashboard({
  displayName, farmCount, cropCount, preferredLanguage, location,
}: {
  displayName: string;
  farmCount: number;
  cropCount: number;
  preferredLanguage: string;
  location: FarmLocation | null;
}) {
  const { setLanguage: setWorkspaceLanguage } = useWorkspaceLanguage();
  const [language, setLanguage] = useState<Language>(['en','lg','sw'].includes(preferredLanguage) ? preferredLanguage as Language : 'en');
  const [languageMessage, setLanguageMessage] = useState('');
  const [isSavingLanguage, startSavingLanguage] = useTransition();
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState('');
  const [online, setOnline] = useState(true);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [voiceError, setVoiceError] = useState('');
  const [listening, setListening] = useState(false);
  const [asking, setAsking] = useState(false);
  const t = copy[language];

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem('farmcast-preferred-language');
    if (savedLanguage === 'en' || savedLanguage === 'lg' || savedLanguage === 'sw') {
      setLanguage(savedLanguage);
    } else if (preferredLanguage === 'en' || preferredLanguage === 'lg' || preferredLanguage === 'sw') {
      window.localStorage.setItem('farmcast-preferred-language', preferredLanguage);
    }
    const updateOnline = () => setOnline(navigator.onLine);
    updateOnline();
    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);
    return () => { window.removeEventListener('online', updateOnline); window.removeEventListener('offline', updateOnline); };
  }, [preferredLanguage]);

  useEffect(() => {
    if (!location || location.latitude === null || location.longitude === null) return;
    let cancelled = false;
    async function load() {
      if (!navigator.onLine) { setWeatherError(t.offline); return; }
      setWeatherLoading(true); setWeatherError('');
      try {
        const params = new URLSearchParams({
          type: 'forecast', latitude: String(location!.latitude), longitude: String(location!.longitude), timezone: 'Africa/Nairobi',
        });
        const response = await fetch('/api/weather?' + params.toString(), { cache: 'no-store' });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || t.weatherError);
        if (!cancelled) setForecast(data as Forecast);
      } catch {
        if (!cancelled) setWeatherError(navigator.onLine ? t.weatherError : t.offline);
      } finally {
        if (!cancelled) setWeatherLoading(false);
      }
    }
    void load();
    return () => { cancelled = true; };
  }, [location?.latitude, location?.longitude, language]);

  function changeLanguage(next: Language) {
    setLanguage(next);
    setWorkspaceLanguage(next);
    setLanguageMessage('');
    startSavingLanguage(async () => {
      const result = await saveHomeLanguage(next);
      if (result.error) setLanguageMessage(copy[next].languageError);
      else setLanguageMessage(copy[next].languageSaved);
    });
  }

  function startVoice() {
    setVoiceError('');
    const speechWindow = window as SpeechWindow;
    const Recognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
    if (!Recognition) { setVoiceError(t.voiceUnavailable); return; }
    const recognition = new Recognition();
    recognition.lang = language === 'lg' ? 'lg-UG' : language === 'sw' ? 'sw-KE' : 'en-UG';
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript || '';
      setQuestion(transcript);
      setListening(false);
    };
    recognition.onerror = () => { setListening(false); setVoiceError(t.voiceError); };
    recognition.onend = () => setListening(false);
    setListening(true);
    try { recognition.start(); } catch { setListening(false); setVoiceError(t.voiceError); }
  }

  async function askQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = question.trim();
    if (!text || asking) return;
    setAsking(true); setAnswer(''); setVoiceError('');
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, cache: 'no-store',
        body: JSON.stringify({
          messages: [{ role: 'user', content: text }],
          context: { country: 'Uganda', location: location?.farm_name || 'Uganda', crop: 'not specified', language },
        }),
      });
      const data = await response.json();
      if (!response.ok || typeof data.answer !== 'string') throw new Error(data.error || t.voiceError);
      setAnswer(data.answer);
    } catch (error) {
      setVoiceError(error instanceof Error ? error.message : t.voiceError);
    } finally { setAsking(false); }
  }

  const tiles = [
    { key: 'farm', label: 'My Farms', href: '/app/farms', icon: 'farm' },
    { key: 'crops', label: 'Crops', href: '/app/journey', icon: 'sprout' },
    { key: 'weather', label: 'Weather', href: '/app/weather', icon: 'weather' },
    { key: 'calendar', label: 'Calendar', href: '/app/calendar', icon: 'calendar' },
    { key: 'assistant', label: 'AI Assistant', href: '/app/assistant', icon: 'ask' },
    { key: 'report', label: 'Report', href: '/app/observations', icon: 'report' },
    { key: 'alerts', label: 'Alerts', href: '/app/alerts', icon: 'alerts' },
    { key: 'help', label: 'Help', href: '/app/help', icon: 'help' },
    { key: 'account', label: 'Account', href: '/app/account', icon: 'me' },
  ];

  return <div className="dashboard-content home-dashboard">
    <header className="home-header">
      <Link href="/app" className="home-brand" aria-label="FARMCAST EA home"><span className="home-brand-mark">F</span><span>FARMCAST <b>EA</b><small>CLIMATE INTELLIGENCE FOR EAST AFRICAN AGRICULTURE</small></span></Link>
      <label className="home-language"><span className="sr-only">Choose language</span><select value={language} onChange={(event) => changeLanguage(event.target.value as Language)} disabled={isSavingLanguage}><option value="en">EN</option><option value="lg">LUG</option><option value="sw">SW</option></select></label>
    </header>

    <section className="home-welcome">
      <div><span className="home-eyebrow">{t.greeting}</span><h1>{displayName}</h1><p>{t.subtitle}</p></div>
      <div className="home-farm-count"><strong>{farmCount}</strong><span>{t.farm}</span></div>
    </section>
    {languageMessage && <p className="home-language-status" role="status">{languageMessage}</p>}

    <section className="home-weather-card" aria-label={t.weatherTitle}>
      <div className="home-weather-top"><div><span className="home-card-kicker">{t.weatherTitle}</span><strong>{location?.farm_name || t.weather}</strong></div><span className="home-weather-symbol" aria-hidden="true"><Icon name="weather" size={34}/></span></div>
      {weatherLoading ? <p className="home-weather-state" role="status">{t.loading}</p> :
        forecast ? <div className="home-weather-reading">
          <strong className="home-temperature">{displayValue(forecast.current.temperature_2m, '°')}</strong>
          <div className="home-weather-detail"><b>{weatherCondition(forecast.current.weather_code, language)}</b><span>{t.humidity}: {displayValue(forecast.current.relative_humidity_2m, '%')}</span><span>{t.rain}: {displayValue(forecast.current.precipitation, ' mm')}</span></div>
        </div> :
        <p className="home-weather-state">{weatherError || (!location ? t.noLocation : online ? t.weatherError : t.offline)}</p>}
      <div className="home-weather-footer"><small>{forecast?.source ? `Source: ${forecast.source}` : online ? (forecast ? t.updated : '') : t.offline}</small><Link href="/app/weather">{t.openWeather} <span aria-hidden="true">↗</span></Link></div>
    </section>

    <section className="home-tools" aria-label="Farm tools">
      <div className="home-section-title"><h2>{t.tools}</h2><span>{cropCount} {language === 'en' ? 'crops' : language === 'sw' ? 'mazao' : 'ebirime'}</span></div>
      <div className="home-tile-grid">
        {tiles.map((tile) => <Link href={tile.href} className="home-tool-tile" key={tile.key} title={tile.label} aria-label={tile.label}>
          <span className="home-tool-icon"><Icon name={tile.icon}/></span><strong>{tile.label}</strong>
        </Link>)}
        <button type="button" className="home-tool-tile home-alert-tile" title={t.alerts} aria-label={t.alerts} onClick={() => setAlertOpen((value) => !value)} aria-expanded={alertOpen}>
          <span className="home-tool-icon"><Icon name="alerts"/></span><strong>{t.alerts}</strong>
        </button>
      </div>
      {alertOpen && <div className="home-alert-note" role="status"><p>{t.alertsNote}</p><Link href="/app/calendar">{t.viewCalendar} ↗</Link></div>}
    </section>

    <section className="home-voice-card">
      <div className="home-voice-copy"><span className="home-card-kicker">FARMCAST AI</span><h2>{t.microphone}</h2><p>{t.micHint}</p></div>
      <button type="button" className={listening ? 'home-mic-button listening' : 'home-mic-button'} onClick={startVoice} aria-label={listening ? t.listening : t.microphone} aria-pressed={listening}><Icon name="mic" size={31}/></button>
      <span className="home-mic-caption">{listening ? t.listening : t.microphone}</span>
      {(voiceError || question || answer || asking) && <div className="home-voice-response">
        {voiceError && <p className="home-voice-error" role="alert">{voiceError}</p>}
        <form onSubmit={askQuestion}>
          <label htmlFor="home-question">{t.transcript}</label>
          <textarea id="home-question" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder={t.questionPlaceholder} rows={2} maxLength={1500}/>
          <button type="submit" disabled={!question.trim() || asking}>{asking ? t.thinking : t.send}</button>
        </form>
        {answer && <div className="home-answer" role="status">{answer}</div>}
      </div>}
    </section>

    <section className="home-record-strip">
      <div><strong>{farmCount}</strong><span>{t.farm}</span></div><div><strong>{cropCount}</strong><span>{language === 'en' ? 'Crop records' : language === 'sw' ? 'Rekodi za mazao' : 'Ebiwandiiko by’ebirime'}</span></div>
    </section>

    <nav className="home-bottom-nav" aria-label="Main navigation">
      <Link href="/app" className="active" aria-current="page"><Icon name="home" size={22}/><span>{t.home}</span></Link>
      <Link href="/app/assistant"><Icon name="advice" size={22}/><span>{t.advice}</span></Link>
      <Link href="/app/account"><Icon name="me" size={22}/><span>{t.me}</span></Link>
      <Link href="/app/help"><Icon name="help" size={22}/><span>{t.help}</span></Link>
    </nav>
  </div>;
}
