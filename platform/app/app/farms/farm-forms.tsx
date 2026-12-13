'use client';

import { useActionState } from 'react';
import { createCropAction, createFarmAction, type FarmActionState } from './actions';

const initialState: FarmActionState = {};

function Feedback({ state }: { state: FarmActionState }) {
  if (!state.error && !state.success) return null;
  return <p className={state.error ? 'form-feedback error' : 'form-feedback success'} role="status">{state.error || state.success}</p>;
}

export function NewFarmForm() {
  const [state, action, pending] = useActionState(createFarmAction, initialState);
  return <form action={action} className="data-form">
    <div className="form-heading"><span className="form-icon">🌱</span><div><h3>Register a farm</h3><p>Add a farm to your private FARMCAST EA records.</p></div></div>
    <label>Farm name <span>*</span><input name="farm_name" required maxLength={120} placeholder="e.g. Green Valley Farm" /></label>
    <div className="form-grid"><label>Farm size (hectares)<input name="area_hectares" type="number" min="0.01" max="1000000" step="0.01" placeholder="e.g. 2.5" /></label><label>Country<input value="Uganda" readOnly aria-readonly="true" /></label></div>
    <details className="optional-location"><summary>Add GPS coordinates (optional)</summary><div className="form-grid"><label>Latitude<input name="latitude" type="number" min="-90" max="90" step="any" placeholder="0.3476" /></label><label>Longitude<input name="longitude" type="number" min="-180" max="180" step="any" placeholder="32.5825" /></label></div></details>
    <Feedback state={state} /><button className="form-submit" disabled={pending}>{pending ? 'Saving farm…' : 'Register farm'} <span>→</span></button>
  </form>;
}

export function NewCropForm({ farmId }: { farmId: string }) {
  const [state, action, pending] = useActionState(createCropAction, initialState);
  return <form action={action} className="crop-form">
    <input type="hidden" name="farm_id" value={farmId} />
    <label>Crop name <span>*</span><input name="crop_name" required maxLength={100} placeholder="e.g. Maize" /></label>
    <label>Variety<input name="variety" maxLength={100} placeholder="Optional variety" /></label>
    <div className="form-grid"><label>Planting date<input name="planting_date" type="date" /></label><label>Season<input name="season_label" maxLength={80} placeholder="e.g. 2026A" /></label></div>
    <Feedback state={state} /><button className="small-submit" disabled={pending}>{pending ? 'Adding…' : 'Add crop'}</button>
  </form>;
}
