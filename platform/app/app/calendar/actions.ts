'use server';

import { revalidatePath } from 'next/cache';
import { createSupabaseServerClient } from '@/lib/supabase/server';
export type CalendarActionState = { error?: string; success?: string };
const value = (entry: FormDataEntryValue | null) => typeof entry === 'string' ? entry.trim() : '';
const categories = ['Planting', 'Irrigation', 'Fertiliser application', 'Pest and disease monitoring', 'Weeding', 'Crop inspection', 'Harvest planning', 'Other'];
function validDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const [y, m, d] = date.split('-').map(Number); const parsed = new Date(Date.UTC(y, m - 1, d));
  return parsed.getUTCFullYear() === y && parsed.getUTCMonth() === m - 1 && parsed.getUTCDate() === d;
}
async function getUserAndClient() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  return { supabase, user };
}
async function ownedFarm(supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>, farmId: string, userId: string) {
  const { data } = await supabase.from('farms').select('id').eq('id', farmId).eq('owner_id', userId).maybeSingle();
  return data;
}
export async function createCalendarEventAction(_state: CalendarActionState, formData: FormData): Promise<CalendarActionState> {
  const { supabase, user } = await getUserAndClient();
  if (!user) return { error: 'Your session has expired. Please sign in again.' };
  const farmId = value(formData.get('farm_id')), cropId = value(formData.get('crop_id'));
  const category = value(formData.get('category')), title = value(formData.get('title'));
  const description = value(formData.get('description')), eventDate = value(formData.get('event_date'));
  if (!await ownedFarm(supabase, farmId, user.id)) return { error: 'Choose one of your registered farms.' };
  if (!categories.includes(category) || !title || title.length > 110) return { error: 'Choose an activity type and enter a short activity name.' };
  if (description.length > 1000 || !validDate(eventDate)) return { error: 'Enter a valid date and keep the notes under 1,000 characters.' };
  if (cropId) {
    const { data: crop } = await supabase.from('farm_crops').select('id').eq('id', cropId).eq('farm_id', farmId).maybeSingle();
    if (!crop) return { error: 'The selected crop does not belong to this farm.' };
  }
  const { error } = await supabase.from('crop_calendar_events').insert({
    owner_id: user.id, farm_id: farmId, crop_id: cropId || null,
    title: category + ' · ' + title, description: description || null,
    event_date: eventDate, status: 'planned', event_type: 'custom', event_key: null,
  });
  if (error) return { error: 'This activity could not be saved. Please try again.' };
  revalidatePath('/app/calendar'); revalidatePath('/app');
  return { success: 'Your farm activity has been added to the calendar.' };
}
export async function updateCalendarEventAction(_state: CalendarActionState, formData: FormData): Promise<CalendarActionState> {
  const { supabase, user } = await getUserAndClient();
  if (!user) return { error: 'Your session has expired. Please sign in again.' };
  const eventId = value(formData.get('event_id')), title = value(formData.get('title'));
  const description = value(formData.get('description')), eventDate = value(formData.get('event_date'));
  if (!eventId || !title || title.length > 140 || description.length > 1000 || !validDate(eventDate)) return { error: 'Check the activity name, date and notes.' };
  const { error } = await supabase.from('crop_calendar_events').update({ title, description: description || null, event_date: eventDate }).eq('id', eventId).eq('owner_id', user.id);
  if (error) return { error: 'The activity could not be updated. Please try again.' };
  revalidatePath('/app/calendar'); revalidatePath('/app');
  return { success: 'Activity updated.' };
}
export async function setCalendarEventStatusAction(_state: CalendarActionState, formData: FormData): Promise<CalendarActionState> {
  const { supabase, user } = await getUserAndClient();
  if (!user) return { error: 'Your session has expired. Please sign in again.' };
  const eventId = value(formData.get('event_id')), status = value(formData.get('status'));
  if (!eventId || !['planned', 'completed', 'skipped'].includes(status)) return { error: 'Choose a valid activity status.' };
  const { error } = await supabase.from('crop_calendar_events').update({ status }).eq('id', eventId).eq('owner_id', user.id);
  if (error) return { error: 'The activity status could not be changed. Please try again.' };
  revalidatePath('/app/calendar'); revalidatePath('/app');
  return { success: status === 'completed' ? 'Activity marked complete.' : status === 'skipped' ? 'Activity marked as skipped.' : 'Activity reopened.' };
}


export async function deleteCalendarEventAction(_state: CalendarActionState, formData: FormData): Promise<CalendarActionState> {
  const { supabase, user } = await getUserAndClient();
  if (!user) return { error: 'Your session has expired. Please sign in again.' };
  const eventId = value(formData.get('event_id'));
  if (!eventId) return { error: 'Choose an activity to delete.' };
  const { error } = await supabase.from('crop_calendar_events').delete().eq('id', eventId).eq('owner_id', user.id);
  if (error) return { error: 'The activity could not be deleted. Please try again.' };
  revalidatePath('/app/calendar'); revalidatePath('/app');
  return { success: 'Activity deleted.' };
}
