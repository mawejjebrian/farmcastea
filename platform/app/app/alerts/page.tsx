import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export default async function AlertsPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  return <div className="dashboard-content feature-page">
    <div className="page-breadcrumb"><Link href="/app">Home</Link><span>/</span><strong>Alerts</strong></div>
    <section className="feature-page-intro"><div><span className="eyebrow dark">FIELD NOTIFICATIONS</span><h1>Alerts</h1><p>Farm activity reminders and important updates.</p></div><span className="feature-emblem" aria-hidden="true">♧</span></section>
    <section className="empty-state"><strong>Live crop alerts are not connected yet.</strong><p>Your saved farm activities remain available in your calendar.</p><Link href="/app/calendar">Open Calendar →</Link></section>
  </div>;
}
