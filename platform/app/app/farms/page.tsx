import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { NewCropForm, NewFarmForm } from './farm-forms';

export default async function FarmsPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: farms, error } = await supabase.from('farms')
    .select('id, farm_name, area_hectares, latitude, longitude, created_at, farm_crops(id, crop_name, variety, planting_date, season_label)')
    .eq('owner_id', user.id).order('created_at', { ascending: false });
  const farmList = farms ?? [];
  const totalCrops = farmList.reduce((sum, farm) => sum + (farm.farm_crops?.length ?? 0), 0);

  return <div className="dashboard-content farms-page">
    <div className="page-breadcrumb"><Link href="/app">Workspace</Link><span>/</span><strong>My farms</strong></div>
    <section className="page-intro"><div><span className="eyebrow dark">FARM MANAGEMENT</span><h1>My farms</h1><p>Keep your farm details and crop records together in one secure workspace.</p></div><div className="farm-summary"><span>YOUR RECORDS</span><strong>{farmList.length} <small>farms</small></strong><strong>{totalCrops} <small>crop records</small></strong></div></section>
    <div className="farms-layout">
      <section className="farm-list-panel"><div className="section-title"><div><span className="eyebrow dark">YOUR LAND & PRODUCTION</span><h2>Registered farms</h2></div><span className="record-count">{farmList.length} total</span></div>
        {error ? <div className="empty-state"><strong>Farm records could not be loaded.</strong><p>Please refresh the page. Your records have not been changed.</p></div> : farmList.length === 0 ? <div className="empty-state farm-empty"><span>🌾</span><strong>Your farm list is ready for its first record.</strong><p>Register a farm using the form. You can add crop varieties and planting dates once it is saved.</p><a href="#register-farm">Register your first farm ↓</a></div> :
          <div className="farm-cards">{farmList.map((farm) => <article className="farm-card" key={farm.id}>
            <div className="farm-card-top"><div className="farm-avatar">🌿</div><div><h3>{farm.farm_name || 'Unnamed farm'}</h3><p>Uganda · Added {new Date(farm.created_at).toLocaleDateString('en-UG', { day: 'numeric', month: 'short', year: 'numeric' })}</p></div></div>
            <div className="farm-metrics"><div><span>FARM SIZE</span><strong>{farm.area_hectares ? `${farm.area_hectares} ha` : 'Not provided'}</strong></div><div><span>CROP RECORDS</span><strong>{farm.farm_crops?.length ?? 0}</strong></div></div>
            {farm.latitude !== null && farm.longitude !== null && <p className="farm-coordinates">GPS: {farm.latitude}, {farm.longitude}</p>}
            <details className="crop-details"><summary>Manage crops <span>({farm.farm_crops?.length ?? 0})</span></summary>
              {farm.farm_crops?.length ? <div className="crop-list">{farm.farm_crops.map((crop) => <div className="crop-row" key={crop.id}><span>🌱</span><div><strong>{crop.crop_name}</strong><small>{[crop.variety, crop.season_label, crop.planting_date ? `Planted ${crop.planting_date}` : ''].filter(Boolean).join(' · ') || 'No additional details'}</small></div></div>)}</div> : <p className="no-crops">No crops recorded yet.</p>}
              <NewCropForm farmId={farm.id} />
            </details>
          </article>)}</div>}
      </section>
      <aside className="register-panel" id="register-farm"><NewFarmForm /><div className="privacy-note"><span>🔒</span><p><strong>Your farm data is private.</strong> Only your signed-in account can manage these records. Access is also enforced by database-level ownership policies.</p></div></aside>
    </div>
  </div>;
}
