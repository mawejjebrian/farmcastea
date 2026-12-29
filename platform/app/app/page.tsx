import Link from 'next/link';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { getUgandaTodayISO } from '@/lib/crop-guides';

export const dynamic = 'force-dynamic';
const dateLabel = (value: string) => new Date(value + 'T12:00:00.000Z').toLocaleDateString('en-UG', { day: 'numeric', month: 'short' });
const daysSince = (value: string, today: string) => Math.max(0, Math.floor((Date.parse(today + 'T00:00:00Z') - Date.parse(value + 'T00:00:00Z')) / 86400000));

export default async function FarmerWorkspacePage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const today = getUgandaTodayISO();
  const [{ data: profile }, { data: farms, count: farmCount }, { count: plannedCount }, { data: upcoming }, { data: overdue }] = await Promise.all([
    supabase.from('profiles').select('display_name, role').eq('id', user.id).maybeSingle(),
    supabase.from('farms').select('id, farm_name, latitude, longitude, farm_crops(id, crop_name, planting_date)', { count: 'exact' }).eq('owner_id', user.id),
    supabase.from('crop_calendar_events').select('id', { count: 'exact', head: true }).eq('owner_id', user.id).eq('status', 'planned').gte('event_date', today),
    supabase.from('crop_calendar_events').select('id, title, event_date, farms(farm_name)').eq('owner_id', user.id).eq('status', 'planned').gte('event_date', today).order('event_date').limit(4),
    supabase.from('crop_calendar_events').select('id, title, event_date, farms(farm_name)').eq('owner_id', user.id).eq('status', 'planned').lt('event_date', today).order('event_date').limit(3),
  ]);
  const allCrops = (farms ?? []).flatMap((farm) => (farm.farm_crops ?? []).map((crop) => ({ ...crop, farm_name: farm.farm_name || 'Your farm' })));
  const displayName = profile?.display_name || user.user_metadata?.display_name || user.email?.split('@')[0] || 'Farmer';
  const locatedFarm = (farms ?? []).find((farm) => farm.latitude !== null && farm.longitude !== null);
  const events = upcoming ?? [];
  const pastDue = overdue ?? [];
  const quickActions = [
    { href: '/app/farms', icon: '＋', title: 'Add a crop', detail: 'Save a new crop record' },
    { href: '/app/observations', icon: '⌖', title: 'Record field notes', detail: 'Save what you see' },
    { href: '/app/calendar', icon: '▦', title: 'Plan farm work', detail: 'Add an activity' },
    { href: '/app/assistant', icon: '✦', title: 'Ask the assistant', detail: 'Get crop guidance' },
  ];
  return <div className="dashboard-content command-centre">
    <div className="dashboard-topline"><span>FARMCAST EA <span aria-hidden="true">/</span> YOUR FARM SPACE</span><span className="role-chip">{(profile?.role || 'farmer').replace(/_/g, ' ')}</span></div>
    <section className="command-welcome command-welcome-orbital">
      <div className="command-welcome-copy">
        <span className="eyebrow dark"><i className="signal-dot" /> CLIMATE INTELLIGENCE FOR EAST AFRICAN AGRICULTURE</span>
        <h1>Good day, {displayName}</h1>
        <p>Your farm overview, field plans and crop records in one place. Make informed decisions with the information recorded in your workspace.</p>
        <div className="command-welcome-actions"><Link href="/app/farms">My farms <span aria-hidden="true">↗</span></Link><Link href="/app/account">Account <span aria-hidden="true">↗</span></Link></div>
      </div>
      <aside className="command-orbit-panel" aria-label="FARMCAST EA regional platform status">
        <div className="orbit-panel-top"><span>REGIONAL INTELLIGENCE NETWORK</span><span className="orbit-status"><i /> SYSTEM READY</span></div>
        <div className="orbit-visual" aria-hidden="true">
          <div className="orbit-ring orbit-ring-outer" /><div className="orbit-ring orbit-ring-middle" /><div className="orbit-ring orbit-ring-inner" />
          <div className="orbit-sweep" /><div className="orbit-core"><span>F</span><small>EA</small></div>
          <i className="orbit-node orbit-node-one" /><i className="orbit-node orbit-node-two" /><i className="orbit-node orbit-node-three" />
          <span className="orbit-cross orbit-cross-one">+</span><span className="orbit-cross orbit-cross-two">+</span>
        </div>
        <div className="orbit-panel-bottom"><div><strong>12</strong><span>COUNTRY FRAMEWORK</span></div><i /><div><strong>01</strong><span>LIVE WORKSPACE</span></div></div>
        <p className="orbit-panel-note">Uganda workspace active · Regional expansion in preparation</p>
      </aside>
    </section>

    <section className="command-section attention-section" aria-labelledby="attention-title">
      <div className="command-section-heading"><div><span className="eyebrow dark">FIRST THINGS FIRST</span><h2 id="attention-title">Field attention</h2></div><span className="section-hint">Based on saved farm activities</span></div>
      {pastDue.length ? <div className="attention-list">{pastDue.map((event) => <article className="attention-item" key={event.id}><span className="attention-mark">!</span><div><strong>{event.title}</strong><p>Planned for {dateLabel(event.event_date)} · Review whether this activity is still needed.</p></div><Link href="/app/calendar">Review</Link></article>)}</div> : <div className="attention-clear"><span aria-hidden="true">✓</span><div><strong>No overdue activities in your saved calendar</strong><p>FARMCAST EA does not currently have a connected live crop-alert feed. Keep recording field observations and check your crops regularly.</p></div></div>}
    </section>

    <section className="command-section">
      <div className="command-section-heading"><div><span className="eyebrow dark">LOCAL CONDITIONS</span><h2>Today’s weather</h2></div><Link href="/app/weather" className="section-link">Open weather station ↗</Link></div>
      <div className="weather-command-panel"><div className="weather-command-icon" aria-hidden="true">◉</div><div className="weather-command-copy"><strong>{locatedFarm?.farm_name || 'Set your farm location'}</strong><p>{locatedFarm ? 'Weather is available in the weather station for this saved farm location.' : 'Add your farm location or search for your area to view local weather.'}</p><small>Live conditions are not shown on this overview until a current reading is loaded.</small></div><Link href="/app/weather" aria-label="Open weather station">View weather →</Link></div>
    </section>

    <section className="command-section">
      <div className="command-section-heading"><div><span className="eyebrow dark">YOUR FARM PLAN</span><h2>Next farm tasks</h2></div><Link href="/app/calendar" className="section-link">View calendar ↗</Link></div>
      {events.length ? <div className="task-list">{events.map((event) => { const farm = Array.isArray(event.farms) ? event.farms[0] : event.farms; return <article className="task-item" key={event.id}><span className="task-date"><strong>{new Date(event.event_date + 'T12:00:00Z').getDate()}</strong><small>{new Date(event.event_date + 'T12:00:00Z').toLocaleDateString('en-UG', { month: 'short' })}</small></span><div><strong>{event.title}</strong><p>{farm?.farm_name || 'Your farm'}</p></div><span className="task-status">PLANNED</span></article>; })}</div> : <div className="command-empty"><span>▦</span><div><strong>No upcoming tasks saved</strong><p>Add planting, irrigation, crop-check or harvest-planning activities to your calendar.</p></div><Link href="/app/calendar">Add a task →</Link></div>}
    </section>

    <section className="command-section">
      <div className="command-section-heading"><div><span className="eyebrow dark">GROWING WITH YOUR RECORDS</span><h2>Crop progress</h2></div><Link href="/app/journey" className="section-link">Open Crop Journey ↗</Link></div>
      {allCrops.length ? <div className="home-crop-grid">{allCrops.slice(0,4).map((crop) => <article className="home-crop-card" key={crop.id}><span className="crop-card-farm">{crop.farm_name}</span><strong>{crop.crop_name}</strong>{crop.planting_date ? <><span className="crop-days">{daysSince(crop.planting_date, today)} <small>days since planting</small></span><p>Track stages and supported harvest estimates in Crop Journey.</p></> : <><span className="crop-date-needed">Planting date needed</span><p>Add the planting date to begin day tracking.</p></>}<Link href="/app/journey">View crop journey →</Link></article>)}</div> : <div className="command-empty"><span>🌱</span><div><strong>Your crop records will appear here</strong><p>Add crops to a registered farm to start following their journey.</p></div><Link href="/app/farms">Open My Farms →</Link></div>}
    </section>

    <section className="command-section quick-actions-section">
      <div className="command-section-heading"><div><span className="eyebrow dark">READY WHEN YOU ARE</span><h2>Quick actions</h2></div><span className="section-hint">{farmCount ?? 0} registered farms · {allCrops.length} crop records · {plannedCount ?? 0} upcoming tasks</span></div>
      <div className="quick-action-grid">{quickActions.map((action) => <Link href={action.href} className="quick-action" key={action.href}><span>{action.icon}</span><div><strong>{action.title}</strong><small>{action.detail}</small></div><b>↗</b></Link>)}</div>
    </section>
  </div>;
}
