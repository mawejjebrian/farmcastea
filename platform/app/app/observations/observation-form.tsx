'use client';

import { useActionState } from 'react';
import { createObservationAction, type ObservationState } from './actions';

const initialState: ObservationState = {};

function Feedback({ state }: { state: ObservationState }) {
  if (!state.error && !state.success) return null;
  return <p className={state.error ? 'form-feedback error' : 'form-feedback success'} role="status">{state.error || state.success}</p>;
}

export function NewObservationForm({ farms }: { farms: { id: string; farm_name: string | null }[] }) {
  const [state, action, pending] = useActionState(createObservationAction, initialState);
  return <form action={action} className="data-form observation-form">
    <div className="form-heading"><span className="form-icon">📝</span><div><h3>Record a field observation</h3><p>Share what is happening on your farm.</p></div></div>
    <label>Farm <span>*</span><select name="farm_id" required defaultValue=""><option value="" disabled>Select your farm</option>{farms.map((farm) => <option key={farm.id} value={farm.id}>{farm.farm_name || 'Unnamed farm'}</option>)}</select></label>
    <label>Crop (optional)<input name="crop_name" maxLength={100} placeholder="e.g. Maize, beans, coffee" /></label>
    <div className="form-grid">
      <label>Observation category <span>*</span><select name="observation_type" required defaultValue="Crop condition"><option>Crop condition</option><option>Pest or disease</option><option>Rainfall or water</option><option>Soil condition</option><option>Weather impact</option><option>Other</option></select></label>
      <label>Severity <span>*</span><select name="severity" required defaultValue="unknown"><option value="unknown">Not sure</option><option value="low">Low</option><option value="moderate">Moderate</option><option value="high">High</option></select></label>
    </div>
    <label>Date observed<input name="observed_at" type="date" /></label>
    <label>What did you observe? <span>*</span><textarea name="description" required minLength={5} maxLength={4000} rows={5} placeholder="Describe the crop condition, symptoms, rainfall, damage or other field changes…" /></label>
    <Feedback state={state} />
    <button className="form-submit" disabled={pending}>{pending ? 'Saving observation…' : 'Submit observation'} <span>→</span></button>
  </form>;
}
