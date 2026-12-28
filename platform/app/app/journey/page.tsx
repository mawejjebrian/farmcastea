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
    <div className="page-breadcrumb"><Link href="/app">Command centre</Link><span>/</span><strong>Crop Journey</strong></div>
    <section className="feature-page-intro"><div><span className="eyebrow dark">FROM PLANTING TO HARVEST</span><h1>My Crop Journey</h1><p>Follow each crop with practical milestones. Progress and harvest timing are estimates only where a supported crop reference exists.</p></div><span className="feature-emblem journey-emblem" aria-hidden="true">◒</span></section>
    <div className="journey-toolbar"><div><strong>{crops.length} crop records</strong><span>Across {farms?.length ?? 0} farms</span></div><Link href="/app/farms">Manage farms and crops →</Link></div>
    {error ? <div className="empty-state"><strong>Your crop records could not be loaded.</strong><p>Please refresh and try again.</p></div> : crops.length === 0 ? <div className="journey-empty"><span>🌱</span><strong>Your first crop journey starts with a crop record.</strong><p>Register a farm and add the crops you are growing. Your saved records will appear here.</p><Link href="/app/farms">Open My Farms →</Link></div> :
      <div className="journey-grid">{crops.map((crop) => {
        const guide = CROP_GUIDES[crop.crop_name];
        const label = guide?.dateBasis === 'transplanting' ? 'Transplanting date' : 'Planting date';
        if (!crop.planting_date) return <article className="journey-card journey-needs-date" key={crop.id}>
          <div className="journey-card-head"><div><span className="eyebrow dark">{crop.farm_name}</span><h2>{crop.crop_name}</h2><p>{crop.variety || 'Variety not specified'}</p></div><span className="journey-state">DATE NEEDED</span></div>
          <p className="journey-prompt">Add the date this crop was planted{guide?.dateBasis === 'transplanting' ? ' or transplanted' : ''} to begin tracking its development.</p>
          <PlantingDateForm cropId={crop.id} label={label} />
        </article>;

        const elapsed = Math.max(0, daysBetweenISO(crop.planting_date, today));
        if (crop.planting_date > today) return <article className="journey-card" key={crop.id}><div className="journey-card-head"><div><span className="eyebrow dark">{crop.farm_name}</span><h2>{crop.crop_name}</h2></div><span className="journey-state">CHECK DATE</span></div><p className="journey-warning">The saved planting date is in the future. Please correct it in My Farms before tracking this crop.</p><Link href="/app/farms">Edit crop record →</Link></article>;

        if (!guide) return <article className="journey-card" key={crop.id}>
          <div className="journey-card-head"><div><span className="eyebrow dark">{crop.farm_name}</span><h2>{crop.crop_name}</h2><p>{crop.variety || 'Variety not specified'}</p></div><span className="journey-state">DATE TRACKING</span></div>
          <div className="journey-days"><strong>{elapsed}</strong><span>days since planting</span></div>
          <p className="journey-caution">A reliable maturity reference has not been added for this crop yet. No progress percentage or harvest date is estimated. Record field observations and consult a local extension worker for crop-specific timing.</p>
          <Link href="/app/calendar">Plan a crop check →</Link>
        </article>;

        const progress = Math.min(100, Math.round(elapsed / guide.maxDays * 100));
        const stageIndex = Math.max(0, guide.stages.reduce((current, stage, index) => progress / 100 >= stage.at ? index : current, 0));
        const stage = guide.stages[stageIndex];
        const harvestDate = addDaysISO(crop.planting_date, guide.maxDays);
        const remaining = Math.max(0, guide.maxDays - elapsed);
        return <article className="journey-card" key={crop.id}>
          <div className="journey-card-head"><div><span className="eyebrow dark">{crop.farm_name}</span><h2>{crop.crop_name}</h2><p>{crop.variety || 'Variety not specified'}</p></div><span className="journey-state">{progress >= 100 ? 'MATURITY CHECKS' : 'IN PROGRESS'}</span></div>
          <div className="journey-progress-row"><div className="journey-progress-ring" style={{ background: `conic-gradient(#68edb1 ${progress}%, rgba(112,151,132,.18) 0)` }} role="img" aria-label={progress + ' percent estimated journey progress'}><span>{progress}%</span></div><div className="journey-progress-copy"><span>ESTIMATED JOURNEY PROGRESS</span><strong>{elapsed} days</strong><small>since {guide.dateBasis === 'transplanting' ? 'transplanting' : 'planting'}</small></div></div>
          <div className="journey-current-stage"><span>CURRENT STAGE</span><strong>{stage.title}</strong><p>{stage.description}</p></div>
          <div className="journey-milestones" aria-label="Crop growth milestones">{guide.stages.map((item, index) => <div className={'journey-milestone' + (index < stageIndex ? ' complete' : '') + (index === stageIndex ? ' current' : '')} key={item.title}><span className="milestone-dot" /><small>{item.title}</small></div>)}</div>
          <div className="journey-harvest"><span>{progress >= 100 ? 'PLANNING REFERENCE REACHED' : 'CAUTIOUS HARVEST PLANNING'}</span><strong>{dateLabel(harvestDate)}</strong><small>{progress >= 100 ? 'Check crop-specific field maturity before harvesting.' : remaining + ' days to the upper maturity reference (' + guide.durationLabel + '). Actual timing varies by variety and field conditions.'}</small><small className="journey-reference-note">Planning reference: FARMCAST EA crop guide ({guide.durationLabel}). This is an estimate, not a field maturity diagnosis.</small></div>
          <Link href="/app/calendar" className="journey-plan-link">Plan the next crop-care activity →</Link>
        </article>;
      })}</div>}
  </div>;
}
