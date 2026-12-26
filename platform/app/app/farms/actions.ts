'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export type FarmActionState = { error?: string; success?: string };

function textValue(value: FormDataEntryValue | null) {
  return typeof value === 'string' ? value.trim() : '';
}

function isValidCalendarDate(value: string) {
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

export async function createFarmAction(_state: FarmActionState, formData: FormData): Promise<FarmActionState> {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Your session has expired. Please sign in again.' };

  const farmName = textValue(formData.get('farm_name'));
  const areaRaw = textValue(formData.get('area_hectares'));
  const latRaw = textValue(formData.get('latitude'));
  const lonRaw = textValue(formData.get('longitude'));
  if (!farmName || farmName.length > 120) return { error: 'Enter a farm name (maximum 120 characters).' };

  const area = areaRaw ? Number(areaRaw) : null;
  const latitude = latRaw ? Number(latRaw) : null;
  const longitude = lonRaw ? Number(lonRaw) : null;
  if (areaRaw && (!Number.isFinite(area) || area! <= 0 || area! > 1000000)) return { error: 'Enter a valid farm size in hectares.' };
  if ((latRaw && !lonRaw) || (!latRaw && lonRaw)) return { error: 'Enter both latitude and longitude, or leave both blank.' };
  if (latitude !== null && (!Number.isFinite(latitude) || latitude < -90 || latitude > 90)) return { error: 'Latitude must be between -90 and 90.' };
  if (longitude !== null && (!Number.isFinite(longitude) || longitude < -180 || longitude > 180)) return { error: 'Longitude must be between -180 and 180.' };

  const { error } = await supabase.from('farms').insert({
    owner_id: user.id,
    country_code: 'UG',
    farm_name: farmName,
    area_hectares: area,
    latitude,
    longitude,
  });
  if (error) return { error: 'We could not save this farm. Please check the details and try again.' };
  revalidatePath('/app');
  revalidatePath('/app/farms');
  return { success: 'Your farm has been registered.' };
}

export async function createCropAction(_state: FarmActionState, formData: FormData): Promise<FarmActionState> {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Your session has expired. Please sign in again.' };

  const farmId = textValue(formData.get('farm_id'));
  const cropName = textValue(formData.get('crop_name'));
  const variety = textValue(formData.get('variety'));
  const plantingDate = textValue(formData.get('planting_date'));
  const season = textValue(formData.get('season_label'));
  if (!farmId || !cropName || cropName.length > 100) return { error: 'Choose a farm and enter a crop name.' };
  if (variety.length > 100 || season.length > 80) return { error: 'Please shorten the variety or season details.' };
  if (plantingDate && !/^\d{4}-\d{2}-\d{2}$/.test(plantingDate)) return { error: 'Enter a valid planting date.' };

  const { data: farm } = await supabase.from('farms').select('id').eq('id', farmId).eq('owner_id', user.id).maybeSingle();
  if (!farm) return { error: 'That farm was not found in your account.' };

  const { error } = await supabase.from('farm_crops').insert({
    farm_id: farmId,
    crop_name: cropName,
    variety: variety || null,
    planting_date: plantingDate || null,
    season_label: season || null,
  });
  if (error) return { error: 'We could not save this crop. Please try again.' };
  revalidatePath('/app');
  revalidatePath('/app/farms');
  return { success: 'Crop record added.' };
}
