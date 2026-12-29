import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import WeatherStation from './weather-station';

export const dynamic = 'force-dynamic';
export default async function WeatherPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data } = await supabase.from('farms').select('id, farm_name, latitude, longitude').eq('owner_id', user.id).order('created_at', { ascending: false });
  const farms = data ?? [];
  const defaultFarm = farms.find((farm) => farm.latitude !== null && farm.longitude !== null) ?? null;
  return <div className="dashboard-content feature-page">
    <div className="page-breadcrumb"><Link href="/app">Command centre</Link><span>/</span><strong>Weather intelligence</strong></div>
    <section className="feature-page-intro"><div><span className="eyebrow dark">ENVIRONMENTAL INTELLIGENCE</span><h1>Weather intelligence station</h1><p>Understand conditions around your farm and plan with the latest available local forecast.</p></div><span className="feature-emblem weather-emblem" aria-hidden="true">◉</span></section>
    <WeatherStation farms={farms} defaultFarm={defaultFarm} />
  </div>;
}
