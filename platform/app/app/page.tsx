import Link from 'next/link';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { getUgandaTodayISO } from '@/lib/crop-guides';

const dateLabel = (value: string) => new Date(value + 'T12:00:00.000Z').toLocaleDateString('en-UG', { day: 'numeric', month: 'short' });
export const dynamic = 'force-dynamic';

export default async function FarmerWorkspacePage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const today = getUgandaTodayISO();
  const [{ data: profile }, { data: farms, count: farmCount }, { count: observationCount }, { count: plannedCount }, { data: upcoming }] = await Promise.all([
    supabase.from('profiles').select('display_name, role, preferred_language').eq('id', user.id).maybeSingle(),
    supabase.from('farms').select('id, farm_name, latitude, longitude, farm_crops(id, crop_name, planting_date)', { count: 'exact' }).eq('owner_id', user.id),
    supabase.from('field_observations').select('id', { count: 'exact', head: true }).eq('author_id', user.id),
    supabase.from('crop_calendar_events').select('id', { count: 'exact', head: true }).eq('owner_id', user.id).eq('status', 'planned').gte('event_date', today),
    supabase.from('crop_calendar_events').select('id, title, event_date, status, farms(farm_name)').eq('owner_id', user.id).eq('status', 'planned').gte('event_date', today).order('event_date').limit(4),
  ]);
  const cropCount = (farms ?? []).reduce((sum, farm) => sum + (farm.farm_crops?.length ?? 0), 0);
  const displayName = profile?.display_name || user.user_metadata?.display_name || user.email?.split('@')[0] || 'Farmer';
  const locatedFarm = (farms ?? []).find((farm) => farm.latitude !== null && farm.longitude !== null);
  const events = upcoming ?? [];
  const modules = [
    { href: '/app/weather', icon: '◉', title: 'Weather intelligence', text: 'Check current conditions and your seven-day forecast.', tone: 'cyan' },
    { href: '/app/farms', icon: '🌱', title: 'My farms', text: 'Manage your land, crop records and planting dates.', tone: 'green' },
    { href: '/app/journey', icon: '◒', title: 'My Crop Journey', text: 'Follow growth milestones and cautious harvest planning.', tone: 'gold' },
    { href: '/app/calendar', icon: '▦', title: 'Farm calendar', text: 'Plan, update and complete important field activities.', tone: 'blue' },
    { href: '/app/assistant', icon: '✦', title: 'AI crop scanner', text: 'Ask questions or upload a crop photo for analysis.', tone: 'violet' },
    { href: '/app/account', icon: '◎', title: 'My account', text: 'Update your profile and preferred language.', tone: 'mint' },
  ];
  return (
    <div className="dashboard-content command-centre">
      <div className="dashboard-topline"><span>FARMCAST EA <span aria-hidden="true">/</span> AGRICULTURAL COMMAND CENTRE</span><span className="role-chip">{(profile?.role || 'farmer').replaceAll('_', ' ')}</span></div>
      <section className="command-hero">
        <div className="command-hero-copy"><span className="eyebrow dark"><i className="signal-dot" /> YOUR FARM INTELLIGENCE SPACE</span><h1>Welcome back, {displayName}</h1><p>Your farms, crop journeys, weather and field plans — connected in one clear workspace.</p><div className="hero-actions"><Link className="command-primary" href="/app/journey">Open Crop Journey <span aria-hidden="true">→</span></Link><Link className="command-secondary" href="/app/calendar">Plan an activity</Link></div></div>
        <div className="command-orbit" aria-label="FARMCAST EA agricultural intelligence"><div className="orbit-ring orbit-ring-one" /><div className="orbit-ring orbit-ring-two" /><div className="orbit-ring orbit-ring-three" /><div className="orbit-core"><span>F</span><small>EA</small></div><span className="orbit-node orbit-node-a" /><span className="orbit-node orbit-node-b" /><span className="orbit-node orbit-node-c" /></div>
        <div className="hero-footline"><span>CLIMATE INTELLIGENCE FOR EAST AFRICAN AGRICULTURE</span><span>UGANDA WORKSPACE</span></div>
      </section>
      <section className="command-stats" aria-label="Your farm overview">
        <article><span>REGISTERED FARMS</span><strong>{farmCount ?? 0}</strong><small>In your account</small></article>
        <article><span>CROP RECORDS</span><strong>{cropCount}</strong><small>Across your farms</small></article>
        <article><span>PLANNED ACTIVITIES</span><strong>{plannedCount ?? 0}</strong><small>Upcoming reminders</small></article>
        <article><span>FIELD OBSERVATIONS</span><strong>{observationCount ?? 0}</strong><small>Reports you have saved</small></article>
      </section>
      <section className="command-section"><div className="command-section-heading"><div><span className="eyebrow dark">YOUR AGRICULTURAL TOOLS</span><h2>Choose your next action</h2></div><span className="section-hint">Simple tools · connected records</span></div>
        <div className="command-module-grid">{modules.map((module) => <Link href={module.href} className={`command-module module-${module.tone}`} key={module.href}><span className="module-symbol" aria-hidden="true">{module.icon}</span><span className="module-arrow" aria-hidden="true">↗</span><strong>{module.title}</strong><p>{module.text}</p></Link>)}
          <Link href="/app/observations" className="command-module module-observations"><span className="module-symbol" aria-hidden="true">⌖</span><span className="module-arrow" aria-hidden="true">↗</span><strong>Field observations</strong><p>Record crop conditions, pests, soil, rainfall and changes in your fields.</p></Link>
        </div>
      </section>
      <section className="command-lower-grid">
        <div className="command-panel"><div className="command-panel-heading"><div><span className="eyebrow dark">FIELD CONDITIONS</span><h2>Weather station</h2></div><span className="panel-status">{locatedFarm ? 'LOCATION SAVED' : 'LOCATION NEEDED'}</span></div>
          <div className="weather-shortcut"><div className="weather-shortcut-icon" aria-hidden="true">◉</div><div><strong>{locatedFarm?.farm_name || 'Choose your farm location'}</strong><p>{locatedFarm ? 'Open the weather station for conditions and a seven-day forecast.' : 'Add GPS coordinates to a farm or search for your area in the weather station.'}</p></div><Link href="/app/weather" aria-label="Open weather station">→</Link></div>
        </div>
        <div className="command-panel"><div className="command-panel-heading"><div><span className="eyebrow dark">YOUR NEXT TASKS</span><h2>Upcoming activities</h2></div><Link href="/app/calendar">View calendar →</Link></div>
          {events.length ? <div className="upcoming-list">{events.map((event) => { const farm = Array.isArray(event.farms) ? event.farms[0] : event.farms; return <div className="upcoming-item" key={event.id}><span className="upcoming-date">{dateLabel(event.event_date)}</span><div><strong>{event.title}</strong><small>{farm?.farm_name || 'Your farm'}</small></div></div>; })}</div> : <div className="upcoming-empty"><span>▦</span><div><strong>No activities scheduled yet</strong><p>Add a reminder for planting, irrigation, crop checks or harvest planning.</p></div><Link href="/app/calendar">Add activity →</Link></div>}
        </div>
      </section>
    </div>
  );
}
