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
    <div className="dashboard-topline"><span>YOUR WORKSPACE <span aria-hidden="true">/</span> OVERVIEW</span><span className="role-chip">{role.replaceAll('_', ' ')}</span></div>
    <section className="dashboard-welcome">
      <div><span className="eyebrow dark">YOUR FARMER WORKSPACE</span><h1>Welcome back, {displayName}</h1><p>One place to organise your farms, track crops and build a clearer picture of conditions in the field.</p></div>
      <div className="welcome-icon" aria-hidden="true">🌱</div>
    </section>
    <section className="stat-grid" aria-label="Your farm statistics">
      <article><span>YOUR FARMS</span><strong>{farmCount ?? 0}</strong><small>Registered to your account</small></article>
      <article><span>YOUR CROP RECORDS</span><strong>{cropCount ?? 0}</strong><small>Crops across your farms</small></article>
      <article><span>FIELD OBSERVATIONS</span><strong>{observationCount ?? 0}</strong><small>Reports submitted by you</small></article>
    </section>
    <section className="dashboard-section ai-dashboard-feature">
      <div className="section-title"><div><span className="eyebrow dark">YOUR PERSONAL FARM INTELLIGENCE</span><h2>Meet your FARMCAST AI assistant</h2></div><span className="record-count">PRIVATE · PERSONALIZED</span></div>
      <div className="ai-dashboard-card"><div className="ai-dashboard-mark">✳</div><div className="ai-dashboard-copy"><strong>Your farm. Your questions. Better-informed decisions.</strong><p>Ask about crops, pests, field conditions and farm planning. The assistant can use your saved farm records and relevant conversation history to give more contextual guidance.</p><div className="ai-dashboard-tags"><span>Farm-aware guidance</span><span>Saved conversations</span><span>English · Luganda · Kiswahili</span></div></div><Link href="/app/assistant">Talk to your AI assistant <span aria-hidden="true">→</span></Link></div>
    </section>
    <section className="dashboard-section">
      <div className="section-title"><div><span className="eyebrow dark">GET STARTED</span><h2>Build your farm profile</h2></div><span className="record-count">{farmCount ?? 0} farms registered</span></div>
      <div className="climate-link"><div><strong>Start with your farm details</strong><p>Add your land size, location and crops. These records will support more relevant climate guidance as the platform grows.</p></div><Link href="/app/farms">Manage my farms <span aria-hidden="true">→</span></Link></div>
    </section>
    <section className="dashboard-section" id="observations">
      <div className="section-title"><div><span className="eyebrow dark">FIELD INTELLIGENCE</span><h2>Field observations</h2></div><span className="record-count">REPORTING ACTIVE</span></div>
      <div className="empty-state"><span aria-hidden="true">📝</span><strong>Record and review what is happening in your fields.</strong><p>Log crop conditions, pest and disease concerns, rainfall, soil conditions and weather impacts against your registered farms.</p><Link href="/app/observations">Open field observations <span aria-hidden="true">→</span></Link></div>
    </section>
    <section className="dashboard-section">
      <div className="section-title"><div><span className="eyebrow dark">CLIMATE INTELLIGENCE</span><h2>Weather and guidance</h2></div><span className="coming-label">CONNECTED TOOL</span></div>
      <div className="climate-link"><div><strong>Explore local weather conditions</strong><p>Select your location to view forecasts and weather-aware agricultural guidance.</p></div><a href="https://farmcastea.com/regional/#weather">Open weather tools ↗</a></div>
    </section>
  </div>;
}
