import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { FarmerAssistantChat } from './assistant-chat';

type Props = { searchParams: Promise<{ conversation?: string }> };

export default async function FarmerAssistantPage({ searchParams }: Props) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const params = await searchParams;

  const { data: conversations } = await supabase.from('farmer_ai_conversations')
    .select('id, title, updated_at').eq('user_id', user.id)
    .order('updated_at', { ascending: false }).limit(20);
  const list = conversations ?? [];
  const selected = list.find((item) => item.id === params.conversation) ?? list[0] ?? null;
  const { data: messages } = selected
    ? await supabase.from('farmer_ai_messages').select('id, role, content, created_at')
      .eq('conversation_id', selected.id).eq('user_id', user.id).order('created_at', { ascending: true }).limit(60)
    : { data: [] };

  return <div className="dashboard-content assistant-page">
    <div className="page-breadcrumb"><Link href="/app">Workspace</Link><span>/</span><strong>AI farm assistant</strong></div>
    <section className="page-intro assistant-intro"><div><span className="eyebrow dark">PERSONALISED FARM INTELLIGENCE</span><h1>Your AI farm assistant</h1><p>Ask questions using your saved farm details, crops and field history as context.</p></div><div className="assistant-status"><span /> PRIVATE FARMER SPACE</div></section>
    <FarmerAssistantChat
      conversations={list.map((item) => ({ id: item.id, title: item.title }))}
      initialConversationId={selected?.id ?? null}
      initialMessages={(messages ?? []).map((item) => ({ id: item.id, role: item.role as 'user' | 'assistant', content: item.content }))}
    />
    <p className="assistant-disclaimer">FARMCAST EA provides AI-generated agricultural decision support, not a confirmed diagnosis or a substitute for local extension services. Check important decisions with a qualified agricultural extension officer.</p>
  </div>;
}
