'use server';

import { revalidatePath } from 'next/cache';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { getUgandaTodayISO } from '@/lib/crop-guides';

export type PlantingDateState = { error?: string; success?: string };
function isDate(value: string) {
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

export async function setCropPlantingDateAction(_state: PlantingDateState, formData: FormData): Promise<PlantingDateState> {
  const cropId = String(formData.get('crop_id') ?? '').trim();
  const plantingDate = String(formData.get('planting_date') ?? '').trim();
  if (!cropId || !isDate(plantingDate)) return { error: 'Enter a valid planting date.' };
  if (plantingDate > getUgandaTodayISO()) return { error: 'The date cannot be in the future.' };

  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Your session has expired. Please sign in again.' };

  const { data: crop } = await supabase.from('farm_crops').select('id, farm_id').eq('id', cropId).maybeSingle();
  if (!crop) return { error: 'That crop record could not be found.' };
  const { data: farm } = await supabase.from('farms').select('id').eq('id', crop.farm_id).eq('owner_id', user.id).maybeSingle();
  if (!farm) return { error: 'That crop is not in your farm records.' };

  const { error } = await supabase.from('farm_crops').update({ planting_date: plantingDate }).eq('id', cropId).eq('farm_id', farm.id);
  if (error) return { error: 'The planting date could not be saved. Please try again.' };
  revalidatePath('/app/journey');
  revalidatePath('/app/farms');
  revalidatePath('/app');
  return { success: 'Planting date saved. Your crop journey is now updated.' };
}
