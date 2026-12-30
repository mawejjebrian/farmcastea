'use server';

import { revalidatePath } from 'next/cache';

import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function saveHomeLanguage(language: string): Promise<{ error?: string }> {
  if (!['en', 'lg', 'sw'].includes(language)) return { error: 'Choose a supported language.' };
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Your session has expired. Please sign in again.' };

  const { data: profile, error: readError } = await supabase
    .from('profiles').select('id, role').eq('id', user.id).maybeSingle();
  if (readError) return { error: 'Language could not be saved. Please try again.' };
  if (profile?.role && profile.role !== 'farmer') {
    return { error: 'Please contact your workspace administrator to change this setting.' };
  }

  const result = profile
    ? await supabase.from('profiles').update({ preferred_language: language }).eq('id', user.id)
    : await supabase.from('profiles').insert({ id: user.id, role: 'farmer', preferred_language: language });
  if (result.error) return { error: 'Language could not be saved. Please try again.' };
  revalidatePath('/app');
  return {};
}
