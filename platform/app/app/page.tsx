import { createSupabaseServerClient } from '@/lib/supabase/server';
import Link from 'next/link';

export default async function FarmerWorkspacePage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const [{ data: profile }, { data: farmRows, count: farmCount }, { count: observationCount }] = await Promise.all([
    supabase.from('profiles').select('display_name, role, preferred_language').eq('id', user.id).maybeSingle(),
    supabase.from('farms').select('id', { count: 'exact' }).eq('owner_id', user.id),
    supabase.from('field_observations').select('id', { count: 'exact', head: true }).eq('author_id', user.id),
  ]);
  const farmIds = (farmRows ?? []).map((farm) => farm.id);
  const { count: cropCount } = farmIds.length
    ? await supabase.from('farm_crops').select('id', { count: 'exact', head: true }).in('farm_id', farmIds)
    : { count: 0 };

  const displayName = profile?.display_name || user.user_metadata?.display_name || user.email?.split('@')[0] || 'Farmer';
  const role = profile?.role || 'farmer';

  return <div className="dashboard-content">
    <div className="dashboard-topline"><span>FARMCAST EA / MY WORKSPACE</span><span className="role-chip">{role.replaceAll('_', ' ')}</span></div>
    <section className="dashboard-welcome"><div><span className="eyebrow dark">YOUR FARMER WORKSPACE</span><h1>Welcome, {displayName}</h1><p>Your farm records, crop plans and field observations in one place.</p></div><div className="welcome-icon">🌱</div></section>
    <section className="stat-grid"><article><span>YOUR FARMS</span><strong>{farmCount ?? 0}</strong><small>Registered to your account</small></article><article><span>YOUR CROP RECORDS</span><strong>{cropCount ?? 0}</strong><small>Crops across your farms</small></article><article><span>FIELD OBSERVATIONS</span><strong>{observationCount ?? 0}</strong><small>Observations submitted by you</small></article></section>
    <section className="dashboard-section"><div className="section-title"><div><span className="eyebrow dark">FARM MANAGEMENT</span><h2>Manage your farms</h2></div><span className="record-count">{farmCount ?? 0} registered</span></div><div className="climate-link"><div><strong>Keep your farm records up to date</strong><p>Register land, record farm size, and add crops, varieties and planting dates.</p></div><Link href="/app/farms">Open my farms →</Link></div></section>
    <section className="dashboard-section" id="observations"><div className="section-title"><div><span className="eyebrow dark">FIELD INTELLIGENCE</span><h2>Field observations</h2></div><span className="coming-label">COMING NEXT</span></div><div className="empty-state"><span>📝</span><strong>Field reporting is the next module to connect.</strong><p>We will link observations to your registered farms, locations and extension review workflows.</p><a href="https://farmcastea.com/regional/#account">Use current field reporting tools ↗</a></div></section>
    <section className="dashboard-section"><div className="section-title"><div><span className="eyebrow dark">CLIMATE INTELLIGENCE</span><h2>Weather and advisories</h2></div></div><div className="climate-link"><div><strong>Check local conditions</strong><p>Choose your location to view the current forecast and weather-aware guidance.</p></div><a href="https://farmcastea.com/regional/#weather">Open weather tools ↗</a></div></section>
  </div>;
}
