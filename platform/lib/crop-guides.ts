export type CropStage = { at: number; title: string; description: string };
export type CropGuide = {
  maxDays: number;
  durationLabel: string;
  dateBasis?: 'planting' | 'transplanting';
  firstHarvest?: boolean;
  stages: CropStage[];
};

export const CROP_GUIDES: Record<string, CropGuide> = {
  Maize: { maxDays: 150, durationLabel: 'up to 150 days', stages: [
    { at: .10, title: 'Emergence and establishment', description: 'Check plant population, emergence gaps and early weeds.' },
    { at: .30, title: 'Leaf and stem growth', description: 'Inspect leaf development, weeds and signs of nutrient or water stress.' },
    { at: .52, title: 'Tasselling and silking checks', description: 'Observe tassels and silks and note heat or moisture stress.' },
    { at: .75, title: 'Cob and grain development', description: 'Check cob development, stalk health and signs of pests or disease.' },
    { at: .93, title: 'Grain maturity checks', description: 'Check grain maturity and field conditions before harvest.' },
  ]},
  Beans: { maxDays: 88, durationLabel: 'up to 88 days', stages: [
    { at: .10, title: 'Germination and emergence', description: 'Check seed emergence, gaps and early soil moisture.' },
    { at: .30, title: 'Vegetative growth', description: 'Inspect leaf growth, weeds and signs of water or nutrient stress.' },
    { at: .52, title: 'Flowering', description: 'Look for flowers and record any stress that may affect flowering.' },
    { at: .73, title: 'Pod formation and filling', description: 'Inspect pod development and check for pests, disease symptoms and moisture stress.' },
    { at: .92, title: 'Pod maturity checks', description: 'Check pod and seed maturity signs before harvesting; timing varies by bean type.' },
  ]},
  Groundnuts: { maxDays: 130, durationLabel: 'up to 130 days', stages: [
    { at: .10, title: 'Emergence and establishment', description: 'Check plant stand and early weeds.' },
    { at: .30, title: 'Vegetative growth', description: 'Inspect leaf growth and crop health.' },
    { at: .52, title: 'Flowering and pegging', description: 'Look for flowering and peg development; pegging occurs below the canopy.' },
    { at: .75, title: 'Pod development', description: 'Check plant health and soil moisture while pods develop underground.' },
    { at: .93, title: 'Pod maturity checks', description: 'Sample a few plants to assess pod maturity before harvest.' },
  ]},
  Cassava: { maxDays: 730, durationLabel: 'up to 24 months', stages: [
    { at: .10, title: 'Cutting establishment', description: 'Check sprouting, gaps and early weed pressure.' },
    { at: .30, title: 'Stem and leaf development', description: 'Inspect canopy growth and signs of nutrient or water stress.' },
    { at: .55, title: 'Root development period', description: 'Monitor canopy health and soil conditions; roots develop underground.' },
    { at: .80, title: 'Root bulking checks', description: 'Check crop condition and plan harvest needs; maturity varies by variety and use.' },
    { at: .96, title: 'Harvest-size assessment', description: 'Sample roots to assess size and quality before harvesting.' },
  ]},
  'Sweet potatoes': { maxDays: 180, durationLabel: 'up to 6 months', stages: [
    { at: .10, title: 'Vine establishment', description: 'Check that cuttings have established and are producing new growth.' },
    { at: .30, title: 'Vine development', description: 'Inspect vine spread, weeds and soil moisture.' },
    { at: .52, title: 'Root initiation checks', description: 'Check plant health and soil conditions; root initiation is not visible from the surface.' },
    { at: .75, title: 'Root bulking period', description: 'Monitor vine health and soil moisture; avoid damaging developing roots.' },
    { at: .93, title: 'Root harvest assessment', description: 'Carefully check root size and maturity before deciding when to harvest.' },
  ]},
  Rice: { maxDays: 160, durationLabel: 'up to 160 days', stages: [
    { at: .10, title: 'Seedling establishment', description: 'Check stand establishment, water conditions and early weeds.' },
    { at: .30, title: 'Tillering', description: 'Observe tiller development and field water management.' },
    { at: .52, title: 'Panicle initiation and booting', description: 'Inspect crop development and avoid water stress where possible.' },
    { at: .75, title: 'Heading and grain filling', description: 'Observe flowering, grain filling and signs of lodging or pests.' },
    { at: .93, title: 'Grain maturity checks', description: 'Check grain maturity and field conditions before harvest.' },
  ]},
  Sorghum: { maxDays: 120, durationLabel: 'up to 120 days', stages: [
    { at: .10, title: 'Emergence and establishment', description: 'Check plant stand and early weeds.' },
    { at: .30, title: 'Leaf and stem growth', description: 'Inspect crop growth and signs of moisture stress.' },
    { at: .52, title: 'Booting and flowering', description: 'Observe head development and flowering.' },
    { at: .75, title: 'Grain filling', description: 'Check head development and crop health.' },
    { at: .93, title: 'Grain maturity checks', description: 'Assess grain maturity before harvest.' },
  ]},
  Soybeans: { maxDays: 120, durationLabel: 'up to 120 days', stages: [
    { at: .10, title: 'Emergence and establishment', description: 'Check plant stand and early weeds.' },
    { at: .30, title: 'Vegetative growth', description: 'Inspect leaf growth and crop health.' },
    { at: .52, title: 'Flowering', description: 'Observe flowering and monitor moisture stress.' },
    { at: .75, title: 'Pod and seed development', description: 'Check pod formation and seed filling.' },
    { at: .93, title: 'Pod maturity checks', description: 'Check pod colour and seed maturity before harvest.' },
  ]},
  'Finger millet': { maxDays: 90, durationLabel: 'up to 90 days', stages: [
    { at: .10, title: 'Emergence and establishment', description: 'Check seedling stand and early weeds.' },
    { at: .30, title: 'Tillering and leaf growth', description: 'Inspect tillers, crop density and weeds.' },
    { at: .52, title: 'Flowering and head emergence', description: 'Observe finger development and flowering.' },
    { at: .75, title: 'Grain filling', description: 'Monitor head development and crop health.' },
    { at: .93, title: 'Grain maturity checks', description: 'Assess grain maturity before harvest.' },
  ]},
  Sunflower: { maxDays: 150, durationLabel: 'up to 150 days', stages: [
    { at: .10, title: 'Emergence and establishment', description: 'Check plant stand and early weeds.' },
    { at: .30, title: 'Stem and leaf development', description: 'Inspect leaf growth and crop health.' },
    { at: .52, title: 'Bud and flowering stage', description: 'Observe bud development and flowering.' },
    { at: .75, title: 'Seed filling', description: 'Check head development and seed filling.' },
    { at: .93, title: 'Head maturity checks', description: 'Check back-of-head colour and seed maturity before harvest.' },
  ]},
  Banana: { maxDays: 548, durationLabel: 'up to 18 months for a first harvest', firstHarvest: true, stages: [
    { at: .12, title: 'Check plant establishment', description: 'Inspect plant health, spacing and soil moisture.' },
    { at: .32, title: 'Review leaf and sucker growth', description: 'Observe new leaves, sucker development and signs of stress.' },
    { at: .56, title: 'Inspect flowering if present', description: 'Record whether a flower bud or bunch has appeared; timing varies.' },
    { at: .78, title: 'Check bunch development', description: 'Observe bunch development and plant support needs.' },
    { at: .94, title: 'Review first-harvest readiness', description: 'Use bunch development and local extension guidance; do not rely on the date alone.' },
  ]},
  Tomatoes: { maxDays: 100, durationLabel: 'up to 100 days after transplanting', dateBasis: 'transplanting', stages: [
    { at: .10, title: 'Transplant establishment', description: 'Check seedling recovery, watering and early plant health.' },
    { at: .30, title: 'Vegetative growth', description: 'Inspect stems, leaves, support and signs of stress.' },
    { at: .52, title: 'Flowering and fruit set', description: 'Observe flowering and early fruit set.' },
    { at: .75, title: 'Fruit development and ripening', description: 'Check fruit development, plant health and signs of pests or disease.' },
    { at: .93, title: 'Picking readiness checks', description: 'Assess fruit size, colour and intended market stage before picking.' },
  ]},
  Cabbage: { maxDays: 105, durationLabel: 'up to 105 days after transplanting', dateBasis: 'transplanting', stages: [
    { at: .10, title: 'Transplant establishment', description: 'Check seedling recovery and early leaf growth.' },
    { at: .30, title: 'Leaf development', description: 'Inspect leaf growth, weeds and crop health.' },
    { at: .52, title: 'Head formation', description: 'Check the beginning of head formation and maintain even soil moisture.' },
    { at: .75, title: 'Head development', description: 'Observe head size, firmness and signs of pests or disease.' },
    { at: .93, title: 'Harvest readiness checks', description: 'Check head firmness and market size before harvesting.' },
  ]},
  Onions: { maxDays: 150, durationLabel: 'up to 150 days', stages: [
    { at: .10, title: 'Seedling establishment', description: 'Check stand establishment and early weeds.' },
    { at: .30, title: 'Leaf development', description: 'Inspect leaf growth and crop health.' },
    { at: .52, title: 'Bulb initiation', description: 'Observe bulb formation and maintain suitable soil moisture.' },
    { at: .75, title: 'Bulb enlargement', description: 'Monitor bulb development and avoid prolonged water stress.' },
    { at: .93, title: 'Maturity and curing checks', description: 'Check tops and neck condition; plan proper curing after harvest.' },
  ]},
  Tobacco: { maxDays: 90, durationLabel: 'up to 90 days', stages: [
    { at: .10, title: 'Transplant establishment', description: 'Check seedling recovery and plant stand.' },
    { at: .30, title: 'Leaf development', description: 'Inspect leaf growth, weeds and plant health.' },
    { at: .52, title: 'Rapid leaf growth', description: 'Monitor leaf development and field conditions.' },
    { at: .75, title: 'Maturity assessment', description: 'Assess leaf maturity according to the locally grown tobacco type.' },
    { at: .93, title: 'Harvest and curing readiness', description: 'Follow local crop-specific harvesting and curing guidance.' },
  ]},
  Coffee: { maxDays: 1096, durationLabel: 'around 3 years for first fruiting', firstHarvest: true, stages: [
    { at: .12, title: 'Check young coffee plants', description: 'Inspect establishment, shade, soil moisture and plant health.' },
    { at: .32, title: 'Review vegetative growth', description: 'Observe new growth, weeds and signs of stress.' },
    { at: .56, title: 'Inspect flowering if present', description: 'Record flowering and weather conditions; flowering can vary.' },
    { at: .78, title: 'Check fruit development', description: 'Observe fruit development and plant health.' },
    { at: .94, title: 'Review first-harvest readiness', description: 'Confirm fruit maturity with local extension guidance.' },
  ]},
  Cocoa: { maxDays: 1096, durationLabel: 'around 3 years for first harvest', firstHarvest: true, stages: [
    { at: .12, title: 'Check young cocoa trees', description: 'Inspect establishment, shade, soil moisture and plant health.' },
    { at: .32, title: 'Review canopy and tree growth', description: 'Observe new growth, shade and signs of stress.' },
    { at: .56, title: 'Inspect flowering and pods', description: 'Record flowers or young pods if present.' },
    { at: .78, title: 'Check pod development', description: 'Observe pod development and tree health.' },
    { at: .94, title: 'Review first-harvest readiness', description: 'Confirm pod maturity using field signs and local advice.' },
  ]},
};

export function getUgandaTodayISO() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Kampala', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date());
}

export function daysBetweenISO(start: string, end: string) {
  const [sy, sm, sd] = start.split('-').map(Number);
  const [ey, em, ed] = end.split('-').map(Number);
  return Math.floor((Date.UTC(ey, em - 1, ed) - Date.UTC(sy, sm - 1, sd)) / 86400000);
}

export function addDaysISO(start: string, days: number) {
  const [year, month, day] = start.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return date.toISOString().slice(0, 10);
}
