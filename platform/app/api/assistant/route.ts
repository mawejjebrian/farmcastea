import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Please sign in to use the crop assistant.' }, { status: 401, headers: { 'Cache-Control': 'private, no-store' } });

  let body: Record<string, unknown>;
  try { body = await request.json() as Record<string, unknown>; }
  catch { return NextResponse.json({ error: 'Your message could not be read. Please try again.' }, { status: 400, headers: { 'Cache-Control': 'private, no-store' } }); }

  const rawMessages = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
  if (!rawMessages.length || rawMessages.length > 12) return NextResponse.json({ error: 'Write a question before sending.' }, { status: 400, headers: { 'Cache-Control': 'private, no-store' } });
  const messages = [];
  for (const item of rawMessages) {
    if (!item || typeof item !== 'object') return NextResponse.json({ error: 'One of your messages could not be read.' }, { status: 400 });
    const message = item as Record<string, unknown>;
    const role = message.role === 'user' || message.role === 'model' ? message.role : null;
    if (!role || typeof message.content !== 'string') return NextResponse.json({ error: 'One of your messages could not be read.' }, { status: 400 });
    const content = message.content.trim();
    const limit = role === 'user' ? 1500 : 8000;
    if (!content || content.length > limit) return NextResponse.json({ error: 'Please shorten your message and try again.' }, { status: 400 });
    messages.push({ role, content });
  }
  const last = messages[messages.length - 1];
  if (last.role !== 'user') return NextResponse.json({ error: 'Send a new question to continue.' }, { status: 400 });

  let image: { mimeType: string; data: string } | undefined;
  if (body.image && typeof body.image === 'object') {
    const raw = body.image as Record<string, unknown>;
    const mimeType = String(raw.mimeType || '');
    const data = typeof raw.data === 'string' ? raw.data : '';
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(mimeType) || !data || data.length > 3700000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) {
      return NextResponse.json({ error: 'Choose a JPG, PNG or WebP photo under 3 MB.' }, { status: 400, headers: { 'Cache-Control': 'private, no-store' } });
    }
    image = { mimeType, data };
  }

  const rawContext = body.context && typeof body.context === 'object' ? body.context as Record<string, unknown> : {};
  const context = {
    country: 'Uganda',
    location: typeof rawContext.location === 'string' ? rawContext.location.slice(0, 120) : 'Uganda',
    crop: typeof rawContext.crop === 'string' ? rawContext.crop.slice(0, 80) : 'not specified',
    growthStage: typeof rawContext.growthStage === 'string' ? rawContext.growthStage.slice(0, 80) : 'not specified',
    language: ['en', 'lg', 'sw'].includes(String(rawContext.language)) ? rawContext.language : 'en',
  };

  try {
    const upstream = await fetch('https://farmcastea.com/api/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, image, context }),
      cache: 'no-store',
      signal: AbortSignal.timeout(30000),
    });
    const payload = await upstream.json().catch(() => ({}));
    if (!upstream.ok || typeof payload.answer !== 'string') {
      return NextResponse.json({ error: typeof payload.error === 'string' ? payload.error : 'The crop assistant is temporarily unavailable. Please try again.' }, { status: upstream.ok ? 502 : upstream.status, headers: { 'Cache-Control': 'private, no-store' } });
    }
    return NextResponse.json({ answer: payload.answer }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch {
    return NextResponse.json({ error: 'The crop assistant could not connect just now. Please try again shortly.' }, { status: 503, headers: { 'Cache-Control': 'private, no-store' } });
  }
}
