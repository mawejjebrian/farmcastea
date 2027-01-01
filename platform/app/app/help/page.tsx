import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export default async function HelpPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  return <div className="dashboard-content feature-page">
    <div className="page-breadcrumb"><Link href="/app">Home</Link><span>/</span><strong>Help</strong></div>
    <section className="feature-page-intro"><div><span className="eyebrow dark">SUPPORT</span><h1>Help Centre</h1><p>Quick access to FARMCAST EA support.</p></div><span className="feature-emblem" aria-hidden="true">?</span></section>
    <section className="empty-state"><strong>Need a hand?</strong><p>Visit the FARMCAST EA Help Centre for guidance and contact support.</p><a href="https://farmcastea.com/regional/help-centre.html" target="_blank" rel="noreferrer">Open Help Centre ↗</a></section>
  </div>;
}
