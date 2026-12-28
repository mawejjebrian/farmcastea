'use server';

import { revalidatePath } from 'next/cache';
import { createSupabaseServerClient } from '@/lib/supabase/server';
export type AccountState = { error?: string; success?: string };

export async function updateProfileAction(_state: AccountState, formData: FormData): Promise<AccountState> {
  const displayName = String(formData.get('display_name') ?? '').trim();
  const language = String(formData.get('preferred_language') ?? '');
  if (displayName.length < 2 || displayName.length > 100) return { error: 'Enter a name between 2 and 100 characters.' };
  if (!['en', 'lg', 'sw'].includes(language)) return { error: 'Choose a supported response language.' };

  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Your session has expired. Please sign in again.' };
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).maybeSingle();
  if (profile?.role && profile.role !== 'farmer') return { error: 'Please contact your workspace administrator to change these profile details.' };

  const profileValues = { display_name: displayName, preferred_language: language };
  const result = profile
    ? await supabase.from('profiles').update(profileValues).eq('id', user.id)
    : await supabase.from('profiles').insert({ id: user.id, ...profileValues, role: 'farmer' });
  const error = result.error;
  if (error) return { error: 'Your profile could not be updated. Please try again.' };
  revalidatePath('/app/account'); revalidatePath('/app');
  return { success: 'Your profile has been updated.' };
}
