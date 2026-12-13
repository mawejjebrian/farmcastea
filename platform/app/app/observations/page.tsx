import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { NewObservationForm } from './observation-form';

export default async function ObservationsPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const [{ data: farms }, { data: observations, error }] = await Promise.all([
    supabase.from('farms').select('id, farm_name').eq('owner_id', user.id).order('created_at', { ascending: false }),
    supabase.from('field_observations')
      .select('id, crop_name, observation_type, severity, description, observed_at, farms!field_observations_farm_id_fkey(farm_name)')
      .eq('author_id', user.id).order('observed_at', { ascending: false }).limit(50),
  ]);
  const farmList = farms ?? [];
  const records = observations ?? [];

  return <div className="dashboard-content observations-page">
    <div className="page-breadcrumb"><Link href="/app">Workspace</Link><span>/</span><strong>Field observations</strong></div>
    <section className="page-intro"><div><span className="eyebrow dark">FIELD INTELLIGENCE</span><h1>Field observations</h1><p>Record crop conditions, pests, disease, rainfall and changes you notice in the field.</p></div><div className="farm-summary"><span>YOUR REPORTS</span><strong>{records.length} <small>recent records</small></strong></div></section>
    <div className="observations-layout">
      <section className="observation-list-panel">
        <div className="section-title"><div><span className="eyebrow dark">YOUR FIELD REPORTS</span><h2>Recent observations</h2></div><span className="record-count">Latest 50</span></div>
        {error ? <div className="empty-state"><strong>Observations could not be loaded.</strong><p>Please refresh and try again.</p></div> : records.length === 0 ? <div className="empty-state"><span>🌱</span><strong>No field observations yet.</strong><p>Use the form to record what you see in your fields. Your reports remain private to your account.</p></div> :
          <div className="observation-cards">{records.map((record) => {
            const farm = Array.isArray(record.farms) ? record.farms[0] : record.farms;
            const severity = record.severity === 'high' ? 'High' : record.severity === 'moderate' ? 'Moderate' : record.severity === 'low' ? 'Low' : 'Not sure';
            return <article className="observation-card" key={record.id}>
              <div className="observation-card-head"><div><span className="eyebrow dark">{record.observation_type}</span><h3>{record.crop_name || 'General farm observation'}</h3></div><span className={'severity severity-' + record.severity}>{severity}</span></div>
              <p>{record.description}</p>
              <div className="observation-meta"><span>🌾 {farm?.farm_name || 'Farm'}</span><span>{new Date(record.observed_at).toLocaleDateString('en-UG', { day: 'numeric', month: 'short', year: 'numeric' })}</span></div>
            </article>;
          })}</div>}
      </section>
      <aside className="register-panel">{farmList.length ? <NewObservationForm farms={farmList} /> : <div className="empty-state"><span>🌿</span><strong>Register a farm first.</strong><p>Field observations are linked to a farm so your records stay organised.</p><Link href="/app/farms">Go to My farms →</Link></div>}<div className="privacy-note"><span>🔒</span><p><strong>Your reports are private.</strong> Only your account can view and manage your field observations.</p></div></aside>
    </div>
  </div>;
}
