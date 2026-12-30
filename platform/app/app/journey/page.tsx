import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { addDaysISO, CROP_GUIDES, daysBetweenISO, getUgandaTodayISO } from '@/lib/crop-guides';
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
    <section className="feature-page-intro"><div><span className="eyebrow dark">FROM YOUR FIELD RECORDS</span><h1>My Crop Journey</h1><p>Follow your crop from planting through its development. Where a crop guide is available, see a cautious timing meter and field-check stages—not a guaranteed harvest date.</p></div><span className="feature-emblem journey-emblem" aria-hidden="true">◒</span></section>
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

        const guide = CROP_GUIDES[crop.crop_name];
        const progress = guide ? Math.min(100, Math.round((elapsed / guide.maxDays) * 100)) : null;
        const activeStageIndex = guide ? guide.stages.reduce((active, stage, index) => progress !== null && progress >= stage.at * 100 ? index : active, -1) : -1;
        const activeStage = guide && activeStageIndex >= 0 ? guide.stages[activeStageIndex] : null;
        const harvestDate = guide ? addDaysISO(crop.planting_date, guide.maxDays) : null;
        const remaining = guide ? Math.max(0, guide.maxDays - elapsed) : null;

        return <article className="journey-card" key={crop.id}>
          <div className="journey-card-head"><div><span className="eyebrow dark">{crop.farm_name}</span><h2>{crop.crop_name}</h2><p>{crop.variety || 'Variety not specified'}</p></div><span className="journey-state">TRACKING</span></div>
          <div className="journey-progress-row">
            {guide && progress !== null ? <div className="journey-progress-ring" style={{ '--progress': progress + '%' } as React.CSSProperties} role="img" aria-label={progress + '% of the crop guide timing reference elapsed'}><span>{progress}%</span></div> : <div className="journey-progress-ring journey-progress-ring-unknown" role="img" aria-label="Crop timing reference unavailable"><span>—</span></div>}
            <div className="journey-progress-copy"><span>TIME SINCE PLANTING</span><strong>{elapsed} days</strong><small>{guide ? progress + '% of the ' + guide.durationLabel + ' reference elapsed' : 'No verified timing guide for this crop yet'}</small></div>
          </div>
          {guide ? <>
            <div className="journey-current-stage"><span>CURRENT FIELD CHECK</span><strong>{activeStage?.title || 'Early establishment checks'}</strong><p>{activeStage?.description || 'Check emergence, establishment and early crop health. Record what you observe in your field.'}</p></div>
            <div className="journey-milestones" aria-label="Crop development guide stages">{guide.stages.map((stage, index) => <div className={'journey-milestone' + (index < activeStageIndex ? ' complete' : index === activeStageIndex ? ' current' : '')} key={stage.title}><span className="milestone-dot" /><small>{stage.title}</small></div>)}</div>
            <div className="journey-harvest"><span>CAUTIOUS HARVEST PLANNING</span><strong>{remaining === 0 ? 'Begin field maturity checks' : dateLabel(harvestDate!)}</strong><small>{remaining === 0 ? 'The upper timing reference has been reached. Confirm readiness from crop-specific field signs and local extension advice.' : 'Upper reference: ' + guide.durationLabel + ' after planting. About ' + remaining + ' days remain; this is not a guaranteed harvest date.'}</small></div>
          </> : <div className="journey-caution">A verified crop-specific timing reference is not available here yet. No growth percentage, maturity period or harvest date is estimated. For harvest decisions, check the crop in your field and seek local agricultural extension guidance.</div>}
          <div className="journey-date-footnote">Saved date: {dateLabel(crop.planting_date)}</div>
          <Link href="/app/observations" className="journey-plan-link">Record a field observation →</Link>
        </article>;
      })}</div>}
  </div>;
}
