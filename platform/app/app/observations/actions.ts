'use server';

import { revalidatePath } from 'next/cache';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export type ObservationState = { error?: string; success?: string };
const value = (entry: FormDataEntryValue | null) => typeof entry === 'string' ? entry.trim() : '';

function isValidCalendarDate(value: string) {
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

export async function createObservationAction(_state: ObservationState, formData: FormData): Promise<ObservationState> {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Your session has expired. Please sign in again.' };

  const farmId = value(formData.get('farm_id'));
  const cropName = value(formData.get('crop_name'));
  const observationType = value(formData.get('observation_type'));
  const severity = value(formData.get('severity'));
  const description = value(formData.get('description'));
  const observedDate = value(formData.get('observed_at'));

  const allowedTypes = ['Pest or disease', 'Crop condition', 'Rainfall or water', 'Soil condition', 'Weather impact', 'Other'];
  const allowedSeverity = ['low', 'moderate', 'high', 'unknown'];
  if (!farmId) return { error: 'Choose the farm where you made this observation.' };
  if (!allowedTypes.includes(observationType)) return { error: 'Choose a valid observation category.' };
  if (!allowedSeverity.includes(severity)) return { error: 'Choose an observation severity.' };
  if (description.length < 5 || description.length > 4000) return { error: 'Describe what you observed (5–4,000 characters).' };
  if (cropName.length > 100) return { error: 'Crop name is too long.' };
  if (observedDate && !/^\d{4}-\d{2}-\d{2}$/.test(observedDate)) return { error: 'Enter a valid observation date.' };

  const { data: farm } = await supabase.from('farms').select('id').eq('id', farmId).eq('owner_id', user.id).maybeSingle();
  if (!farm) return { error: 'The selected farm is not in your account.' };

  const { error } = await supabase.from('field_observations').insert({
    farm_id: farmId,
    author_id: user.id,
    crop_name: cropName || null,
    observation_type: observationType,
    severity,
    description,
    observed_at: observedDate ? new Date(observedDate + 'T12:00:00.000Z').toISOString() : new Date().toISOString(),
  });
  if (error) return { error: 'Your observation could not be saved. Please try again.' };
  revalidatePath('/app');
  revalidatePath('/app/observations');
  return { success: 'Your field observation has been recorded.' };
}
