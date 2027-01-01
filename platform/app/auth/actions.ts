'use server';

import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function signIn(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const password = String(formData.get('password') ?? '');
  const captchaToken = String(formData.get('captchaToken') ?? '');
  if (!email || !password) redirect('/login?error=missing');
  if (!captchaToken || captchaToken.length > 4096) redirect('/login?error=captcha');

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password, options: { captchaToken } });
  if (error) redirect('/login?error=credentials');
  redirect('/app');
}

export async function signUp(formData: FormData) {
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const password = String(formData.get('password') ?? '');
  const captchaToken = String(formData.get('captchaToken') ?? '');
  if (name.length < 2 || name.length > 100 || !email || password.length < 8) {
    redirect('/login?error=validation');
  }
  if (!captchaToken || captchaToken.length > 4096) redirect('/login?error=captcha');

  const supabase = await createSupabaseServerClient();
  const siteOrigin = process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.NEXT_PUBLIC_SITE_URL || 'https://app.farmcastea.com';
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      captchaToken,
      data: { display_name: name },
      emailRedirectTo: new URL('/auth/callback?next=/app', siteOrigin).toString(),
    },
  });
  if (error) redirect('/login?error=signup');
  redirect('/login?message=check-email');
}

export async function requestPasswordReset(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  if (!email) redirect('/forgot-password?error=missing');
  const supabase = await createSupabaseServerClient();
  const siteOrigin = process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.NEXT_PUBLIC_SITE_URL || 'https://app.farmcastea.com';
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: new URL('/auth/callback?next=/reset-password', siteOrigin).toString(),
  });
  if (error) redirect('/forgot-password?error=recovery');
  redirect('/login?message=reset-sent');
}

export async function updatePassword(formData: FormData) {
  const password = String(formData.get('password') ?? '');
  if (password.length < 8) redirect('/reset-password?error=validation');
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login?error=confirmation');
  const { error } = await supabase.auth.updateUser({ password });
  if (error) redirect('/reset-password?error=recovery');
  redirect('/login?message=password-updated');
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect('/login?message=signed-out');
}
