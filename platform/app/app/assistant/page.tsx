import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import AssistantScanner from './assistant-scanner';

export const dynamic = 'force-dynamic';
export default async function AssistantPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const [{ data: profile }, { data: farms }] = await Promise.all([
    supabase.from('profiles').select('preferred_language').eq('id', user.id).maybeSingle(),
    supabase.from('farms').select('id, farm_name, farm_crops(id, crop_name, variety)').eq('owner_id', user.id).order('created_at', { ascending: false }),
  ]);
  const farmRows = farms ?? [];
  const crops = farmRows.flatMap((farm) => (farm.farm_crops ?? []).map((crop) => ({ ...crop, farm_id: farm.id })));
  return <div className="dashboard-content feature-page assistant-page">
    <div className="page-breadcrumb"><Link href="/app">Command centre</Link><span>/</span><strong>AI crop assistant</strong></div>
    <section className="feature-page-intro"><div><span className="eyebrow dark">AI-ASSISTED FIELD SUPPORT</span><h1>AI Crop Intelligence Scanner</h1><p>Ask a farming question or share a clear crop photo to explore possible symptoms, causes and practical next steps.</p></div><span className="feature-emblem assistant-emblem" aria-hidden="true">✦</span></section>
    <AssistantScanner farms={farmRows.map((farm) => ({ id: farm.id, farm_name: farm.farm_name }))} crops={crops} preferredLanguage={profile?.preferred_language || 'en'} />
  </div>;
}
