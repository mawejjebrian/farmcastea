'use client';

import { useActionState } from 'react';
import { setCropPlantingDateAction, type PlantingDateState } from './actions';

const initialState: PlantingDateState = {};
export default function PlantingDateForm({ cropId, label }: { cropId: string; label: string }) {
  const [state, action, pending] = useActionState(setCropPlantingDateAction, initialState);
  return <form action={action} className="planting-date-form">
    <input type="hidden" name="crop_id" value={cropId} />
    <label>{label}<input type="date" name="planting_date" required max={new Date().toISOString().slice(0, 10)} /></label>
    {state.error && <p className="form-feedback error" role="alert">{state.error}</p>}
    {state.success && <p className="form-feedback success" role="status">{state.success}</p>}
    <button type="submit" disabled={pending}>{pending ? 'Saving…' : 'Save date and start tracking'}</button>
  </form>;
}
