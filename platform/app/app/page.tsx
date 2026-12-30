import './home-screen.css';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import HomeDashboard from './home-dashboard';

export const dynamic = 'force-dynamic';

export default async function FarmerWorkspacePage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const [{ data: profile }, { data: farms, count: farmCount, error: farmsError }] = await Promise.all([
    supabase.from('profiles').select('display_name, preferred_language').eq('id', user.id).maybeSingle(),
    supabase.from('farms').select('id, farm_name, latitude, longitude, farm_crops(id)', { count: 'exact' })
      .eq('owner_id', user.id).order('created_at', { ascending: false }),
  ]);

  const farmRows = farms ?? [];
  const cropCount = farmRows.reduce((total, farm) => total + (farm.farm_crops?.length ?? 0), 0);
  const locatedFarm = farmRows.find((farm) => farm.latitude !== null && farm.longitude !== null) ?? null;
  const displayName = profile?.display_name || user.user_metadata?.display_name || user.email?.split('@')[0] || 'Farmer';

  return <HomeDashboard
    displayName={displayName}
    farmCount={farmCount ?? (farmsError ? 0 : farmRows.length)}
    cropCount={cropCount}
    preferredLanguage={profile?.preferred_language || 'en'}
    location={locatedFarm ? { farm_name: locatedFarm.farm_name, latitude: locatedFarm.latitude, longitude: locatedFarm.longitude } : null}
  />;
}
