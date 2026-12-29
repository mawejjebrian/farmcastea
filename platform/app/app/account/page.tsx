import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import AccountForm from './account-form';

export const dynamic = 'force-dynamic';
export default async function AccountPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: profile } = await supabase.from('profiles').select('display_name, role, preferred_language, created_at').eq('id', user.id).maybeSingle();
  const displayName = profile?.display_name || user.user_metadata?.display_name || user.email?.split('@')[0] || 'Farmer';
  return <div className="dashboard-content feature-page account-page">
    <div className="page-breadcrumb"><Link href="/app">Command centre</Link><span>/</span><strong>My account</strong></div>
    <section className="feature-page-intro"><div><span className="eyebrow dark">YOUR PERSONAL SPACE</span><h1>My account</h1><p>Manage the details and language used across your FARMCAST EA workspace.</p></div><span className="feature-emblem account-emblem" aria-hidden="true">◎</span></section>
    <div className="account-layout">
      <section className="account-profile-card"><div className="account-avatar" aria-hidden="true">{displayName.trim().charAt(0).toUpperCase()}</div><span className="eyebrow dark">SIGNED-IN ACCOUNT</span><h2>{displayName}</h2><p>{user.email}</p><div className="account-meta"><span>ACCOUNT ROLE</span><strong>{(profile?.role || 'farmer').replaceAll('_', ' ')}</strong></div><div className="account-meta"><span>MEMBER SINCE</span><strong>{profile?.created_at ? new Date(profile.created_at).toLocaleDateString('en-UG', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'}</strong></div></section>
      <section className="account-settings-card"><span className="eyebrow dark">PROFILE SETTINGS</span><h2>Personalise your workspace</h2><p>Your preferred language is also used when you chat with the crop assistant.</p><AccountForm displayName={displayName} language={profile?.preferred_language || 'en'} /></section>
    </div>
    <div className="account-privacy-note"><span>🔒</span><p><strong>Your farm records stay private.</strong> Your signed-in account can access only the records it is permitted to manage.</p></div>
  </div>;
}
