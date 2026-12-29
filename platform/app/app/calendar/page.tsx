import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { getUgandaTodayISO } from '@/lib/crop-guides';
import CalendarBoard from './calendar-board';

export const dynamic = 'force-dynamic';
export default async function FarmCalendarPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const [{ data: farms }, { data: rows, error }] = await Promise.all([
    supabase.from('farms').select('id, farm_name, farm_crops(id, crop_name)').eq('owner_id', user.id).order('created_at', { ascending: false }),
    supabase.from('crop_calendar_events').select('id, farm_id, crop_id, title, description, event_date, status').eq('owner_id', user.id).order('event_date').limit(200),
  ]);
  const farmRows = farms ?? [];
  const farmNames = new Map(farmRows.map((farm) => [farm.id, farm.farm_name || 'Your farm']));
  const cropRows = farmRows.flatMap((farm) => (farm.farm_crops ?? []).map((crop) => ({ ...crop, farm_id: farm.id })));
  const cropNames = new Map(cropRows.map((crop) => [crop.id, crop.crop_name]));
  const events = (rows ?? []).map((event) => ({ ...event, farm_name: farmNames.get(event.farm_id) || 'Your farm', crop_name: event.crop_id ? cropNames.get(event.crop_id) || null : null }));
  return <div className="dashboard-content feature-page calendar-page">
    <div className="page-breadcrumb"><Link href="/app">Command centre</Link><span>/</span><strong>Farm calendar</strong></div>
    <section className="feature-page-intro"><div><span className="eyebrow dark">PLAN · MONITOR · COMPLETE</span><h1>My Farm Calendar</h1><p>Keep planting, irrigation, fertiliser, crop checks and harvest planning organised in one place.</p></div><span className="feature-emblem calendar-emblem" aria-hidden="true">▦</span></section>
    {error ? <div className="empty-state"><strong>Your calendar could not be loaded.</strong><p>Please refresh and try again.</p></div> : <CalendarBoard farms={farmRows.map((farm) => ({ id: farm.id, farm_name: farm.farm_name }))} crops={cropRows} events={events} today={getUgandaTodayISO()} />}
  </div>;
}
