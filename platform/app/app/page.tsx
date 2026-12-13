import { createSupabaseServerClient } from '@/lib/supabase/server';

export default async function FarmerWorkspacePage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  const [{ data: profile }, farms, crops, observations] = await Promise.all([
    supabase.from('profiles').select('display_name, role, preferred_language').eq('id', user!.id).maybeSingle(),
    supabase.from('farms').select('id', { count: 'exact', head: true }).eq('owner_id', user!.id),
    supabase.from('farm_crops').select('id', { count: 'exact', head: true }),
    supabase.from('field_observations').select('id', { count: 'exact', head: true }).eq('author_id', user!.id),
  ]);

  const displayName = profile?.display_name || user?.user_metadata?.display_name || user?.email?.split('@')[0] || 'Farmer';
  const role = profile?.role || 'farmer';

  return (
    <div className="dashboard-content">
      <div className="dashboard-topline"><span>FARMCAST EA / MY WORKSPACE</span><span className="role-chip">{role.replaceAll('_', ' ')}</span></div>
      <section className="dashboard-welcome"><div><span className="eyebrow dark">YOUR FARMER WORKSPACE</span><h1>Welcome, {displayName}</h1><p>Your farm records and field observations, in one place.</p></div><div className="welcome-icon">🌱</div></section>
      <section className="stat-grid">
        <article><span>REGISTERED FARMS</span><strong>{farms.count ?? 0}</strong><small>Your farms linked to this account</small></article>
        <article><span>CROP RECORDS</span><strong>{crops.count ?? 0}</strong><small>Crop records across the platform</small></article>
        <article><span>FIELD OBSERVATIONS</span><strong>{observations.count ?? 0}</strong><small>Observations submitted by you</small></article>
      </section>
      <section className="dashboard-section" id="farms"><div className="section-title"><div><span className="eyebrow dark">FARM MANAGEMENT</span><h2>My farms</h2></div><span className="coming-label">NEXT MODULE</span></div><div className="empty-state"><span>🌾</span><strong>Your farm management workspace is being connected.</strong><p>Farm records will be loaded from your private Supabase account. Your existing data and access controls remain in place.</p><a href="https://farmcastea.com/regional/#account">Open current farm tools ↗</a></div></section>
      <section className="dashboard-section" id="observations"><div className="section-title"><div><span className="eyebrow dark">FIELD INTELLIGENCE</span><h2>Field observations</h2></div><span className="coming-label">NEXT MODULE</span></div><div className="empty-state"><span>📝</span><strong>Field reporting is the next feature to integrate.</strong><p>We will connect your observations with farm ownership, location and extension review workflows.</p><a href="https://farmcastea.com/regional/#account">Open current reporting tools ↗</a></div></section>
      <section className="dashboard-section"><div className="section-title"><div><span className="eyebrow dark">CLIMATE INTELLIGENCE</span><h2>Weather and advisories</h2></div></div><div className="climate-link"><div><strong>Check local conditions</strong><p>Choose your location to view the current forecast and weather-aware guidance.</p></div><a href="https://farmcastea.com/regional/#weather">Open weather tools ↗</a></div></section>
    </div>
  );
}
