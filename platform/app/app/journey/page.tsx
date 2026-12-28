import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { daysBetweenISO, getUgandaTodayISO } from '@/lib/crop-guides';
import PlantingDateForm from './planting-date-form';

export const dynamic = 'force-dynamic';
const dateLabel = (value: string) => new Date(value + 'T12:00:00.000Z').toLocaleDateString('en-UG', { day: 'numeric', month: 'short', year: 'numeric' });

export default async function CropJourneyPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: farms, error } = await supabase.from('farms')
    .select('id, farm_name, farm_crops(id, crop_name, variety, planting_date, season_label)')
    .eq('owner_id', user.id).order('created_at', { ascending: false });
  const crops = (farms ?? []).flatMap((farm) => (farm.farm_crops ?? []).map((crop) => ({ ...crop, farm_name: farm.farm_name || 'Your farm' })));
  const today = getUgandaTodayISO();

  return <div className="dashboard-content feature-page journey-page">
    <div className="page-breadcrumb"><Link href="/app">Home</Link><span>/</span><strong>Crop Journey</strong></div>
    <section className="feature-page-intro"><div><span className="eyebrow dark">FROM YOUR FIELD RECORDS</span><h1>My Crop Journey</h1><p>Follow the time since each saved planting date. Growth stages and harvest estimates appear only when verified crop-specific references are available.</p></div><span className="feature-emblem journey-emblem" aria-hidden="true">◒</span></section>
    <div className="journey-toolbar"><div><strong>{crops.length} crop records</strong><span>Across {farms?.length ?? 0} farms</span></div><Link href="/app/farms">Manage farms and crops →</Link></div>
    {error ? <div className="empty-state"><strong>Your crop records could not be loaded.</strong><p>Please refresh and try again.</p></div> : crops.length === 0 ? <div className="journey-empty"><span>🌱</span><strong>Your first crop journey starts with a crop record.</strong><p>Register a farm and add the crops you are growing. Your saved records will appear here.</p><Link href="/app/farms">Open My Farms →</Link></div> :
      <div className="journey-grid">{crops.map((crop) => {
        const dateLabelText = 'Saved planting or transplanting date';
        if (!crop.planting_date) return <article className="journey-card journey-needs-date" key={crop.id}>
          <div className="journey-card-head"><div><span className="eyebrow dark">{crop.farm_name}</span><h2>{crop.crop_name}</h2><p>{crop.variety || 'Variety not specified'}</p></div><span className="journey-state">DATE NEEDED</span></div>
          <p className="journey-prompt">Add the date this crop was planted or transplanted to begin day tracking.</p>
          <PlantingDateForm cropId={crop.id} label={dateLabelText} />
        </article>;

        const elapsed = Math.max(0, daysBetweenISO(crop.planting_date, today));
        if (crop.planting_date > today) return <article className="journey-card" key={crop.id}><div className="journey-card-head"><div><span className="eyebrow dark">{crop.farm_name}</span><h2>{crop.crop_name}</h2></div><span className="journey-state">CHECK DATE</span></div><p className="journey-warning">The saved date is in the future. Please correct it in My Farms before tracking this crop.</p><Link href="/app/farms">Edit crop record →</Link></article>;
        return <article className="journey-card" key={crop.id}>
          <div className="journey-card-head"><div><span className="eyebrow dark">{crop.farm_name}</span><h2>{crop.crop_name}</h2><p>{crop.variety || 'Variety not specified'}</p></div><span className="journey-state">DATE TRACKING</span></div>
          <div className="journey-days"><strong>{elapsed}</strong><span>days since saved date</span></div>
          <div className="journey-current-stage"><span>FIELD TRACKING</span><strong>Keep observing your crop</strong><p>Record changes in leaves, stems, flowers, fruit or pods in Field Observations. These records help you follow what is happening in your field.</p></div>
          <p className="journey-caution">A verified crop-specific timing reference is not available here yet. No growth percentage, maturity period or harvest date is being estimated. For harvest decisions, check the crop in your field and seek local agricultural extension guidance.</p>
          <div className="journey-date-footnote">Saved date: {dateLabel(crop.planting_date)}</div>
          <Link href="/app/observations" className="journey-plan-link">Record a field observation →</Link>
        </article>;
      })}</div>}
  </div>;
}
