import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Please sign in to view your weather station.' }, { status: 401, headers: { 'Cache-Control': 'private, no-store' } });
  const incoming = new URL(request.url);
  const type = incoming.searchParams.get('type');
  if (type !== 'forecast' && type !== 'geocode') return NextResponse.json({ error: 'Choose a valid weather request.' }, { status: 400, headers: { 'Cache-Control': 'private, no-store' } });
  const allowed = ['type', 'name', 'countrycode', 'latitude', 'longitude', 'timezone'];
  const upstreamUrl = new URL('https://farmcastea.com/api/weather');
  for (const key of allowed) { const value = incoming.searchParams.get(key); if (value !== null) upstreamUrl.searchParams.set(key, value.slice(0, 120)); }
  if (type === 'geocode' && (upstreamUrl.searchParams.get('name') || '').trim().length < 2) return NextResponse.json({ error: 'Enter at least two characters for a place search.' }, { status: 400, headers: { 'Cache-Control': 'private, no-store' } });
  if (type === 'forecast') {
    const latitude = Number(upstreamUrl.searchParams.get('latitude')), longitude = Number(upstreamUrl.searchParams.get('longitude'));
    if (!Number.isFinite(latitude) || Math.abs(latitude) > 90 || !Number.isFinite(longitude) || Math.abs(longitude) > 180) return NextResponse.json({ error: 'Choose a valid location.' }, { status: 400, headers: { 'Cache-Control': 'private, no-store' } });
  }
  try {
    const upstream = await fetch(upstreamUrl, { cache: 'no-store', signal: AbortSignal.timeout(15000) });
    const payload = await upstream.json().catch(() => ({}));
    if (!upstream.ok) return NextResponse.json({ error: typeof payload.error === 'string' ? payload.error : 'Weather information is temporarily unavailable.' }, { status: upstream.status, headers: { 'Cache-Control': 'private, no-store' } });
    if (payload && typeof payload === 'object') { const farmerData = { ...(payload as Record<string, unknown>) }; delete farmerData.source; return NextResponse.json(farmerData, { headers: { 'Cache-Control': 'private, no-store' } }); }
    return NextResponse.json({ error: 'Weather information is temporarily unavailable.' }, { status: 503, headers: { 'Cache-Control': 'private, no-store' } });
  } catch { return NextResponse.json({ error: 'Weather information is temporarily unavailable. Please try again.' }, { status: 503, headers: { 'Cache-Control': 'private, no-store' } }); }
}
