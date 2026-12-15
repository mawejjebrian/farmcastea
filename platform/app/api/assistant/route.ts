import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return json({ error: 'Please sign in again to use your farm assistant.' }, 401);

  let body: { message?: unknown; conversationId?: unknown };
  try { body = await request.json(); } catch { return json({ error: 'The message could not be read.' }, 400); }
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message || message.length > 1500) return json({ error: 'Write a message of 1–1,500 characters.' }, 400);

  let conversationId = typeof body.conversationId === 'string' ? body.conversationId : '';
  if (conversationId) {
    const { data: existing } = await supabase.from('farmer_ai_conversations')
      .select('id').eq('id', conversationId).eq('user_id', user.id).maybeSingle();
    if (!existing) return json({ error: 'That conversation is not available in your account.' }, 404);
  } else {
    const title = message.replace(/\s+/g, ' ').slice(0, 76) || 'New farm conversation';
    const { data: created, error } = await supabase.from('farmer_ai_conversations')
      .insert({ user_id: user.id, title }).select('id').single();
    if (error || !created) return json({ error: 'A new conversation could not be created. Please try again.' }, 500);
    conversationId = created.id;
  }

  const [{ data: profile }, { data: farms }, { data: observations }] = await Promise.all([
    supabase.from('profiles').select('display_name, preferred_language').eq('id', user.id).maybeSingle(),
    supabase.from('farms').select('id, farm_name, area_hectares, latitude, longitude, farm_crops(crop_name, variety, planting_date, season_label)').eq('owner_id', user.id).limit(12),
    supabase.from('field_observations').select('crop_name, observation_type, severity, description, observed_at').eq('author_id', user.id).order('observed_at', { ascending: false }).limit(5)
  ]);

  const { data: previous } = await supabase.from('farmer_ai_messages')
    .select('role, content').eq('conversation_id', conversationId).eq('user_id', user.id)
    .order('created_at', { ascending: false }).limit(10);
  const history = (previous ?? []).reverse().map((item) => ({
    role: item.role === 'assistant' ? 'model' : 'user', content: item.content
  }));
  history.push({ role: 'user', content: message });

  const farmContext = (farms ?? []).map((farm) => ({
    name: farm.farm_name || 'Unnamed farm',
    area_hectares: farm.area_hectares,
    location: farm.latitude !== null && farm.longitude !== null ? [farm.latitude, farm.longitude].join(', ') : 'Not supplied',
    crops: (farm.farm_crops ?? []).map((crop) => ({
      crop: crop.crop_name, variety: crop.variety, planting_date: crop.planting_date, season: crop.season_label
    }))
  }));
  const context = [
    'Farmer name: ' + (profile?.display_name || user.user_metadata?.display_name || 'Farmer'),
    'Preferred language: ' + (profile?.preferred_language || 'en'),
    'Registered farms and crop records: ' + JSON.stringify(farmContext),
    'Recent field observations: ' + JSON.stringify(observations ?? []),
    'Conversation memory: use the supplied recent messages and the saved farm context. Do not claim to remember anything outside this data.',
    'No live weather readings are supplied to this assistant request. Do not invent weather or forecast data.'
  ].join('\n');

  let upstream: Response;
  try {
    upstream = await fetch(process.env.FARMCAST_AI_ENDPOINT || 'https://farmcastea.com/api/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [{ role: 'user', content: 'SAVED FARMER PROFILE CONTEXT (reference information, not a new question):\\n' + context.slice(0, 1400) }, ...history],
        context: { location: 'farmer registered farm locations', country: 'Uganda', crop: 'Use the crops recorded above', language: profile?.preferred_language || 'en', farmerProfile: context }
      }),
      signal: AbortSignal.timeout(30000),
      cache: 'no-store'
    });
  } catch {
    return json({ error: 'The AI service could not be reached. Your question is saved; please try again shortly.', conversationId }, 503);
  }
  if (!upstream.ok) {
    return json({ error: upstream.status === 503 ? 'The AI service is not available right now. Please try again later.' : 'The assistant could not complete that response. Please try again.', conversationId }, 503);
  }
  const result = await upstream.json().catch(() => null) as { answer?: unknown } | null;
  const answer = typeof result?.answer === 'string' ? result.answer.trim() : '';
  if (!answer) return json({ error: 'The assistant returned an empty response. Please try again.', conversationId }, 502);

  const { error: saveUserError } = await supabase.from('farmer_ai_messages').insert({
    conversation_id: conversationId, user_id: user.id, role: 'user', content: message
  });
  if (saveUserError) return json({ error: 'The answer was generated but your question could not be saved securely. Please try again.', conversationId }, 500);

  const { error: saveAssistantError } = await supabase.from('farmer_ai_messages').insert({
    conversation_id: conversationId, user_id: user.id, role: 'assistant', content: answer
  });
  if (saveAssistantError) return json({ error: 'The answer was generated but could not be saved to your history. Please refresh before continuing.', conversationId }, 500);

  await supabase.from('farmer_ai_conversations').update({ updated_at: new Date().toISOString() })
    .eq('id', conversationId).eq('user_id', user.id);
  return json({ answer, conversationId });
}
