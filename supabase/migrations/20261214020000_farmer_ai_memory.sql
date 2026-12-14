-- Private farmer-specific AI conversation history.
create table if not exists public.farmer_ai_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'New farm conversation' check (char_length(title) between 1 and 120),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.farmer_ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.farmer_ai_conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null check (char_length(content) between 1 and 8000),
  created_at timestamptz not null default now()
);
create index if not exists farmer_ai_conversations_user_updated_idx on public.farmer_ai_conversations(user_id, updated_at desc);
create index if not exists farmer_ai_messages_conversation_created_idx on public.farmer_ai_messages(conversation_id, created_at);
alter table public.farmer_ai_conversations enable row level security;
alter table public.farmer_ai_messages enable row level security;
drop policy if exists "Farmers manage own AI conversations" on public.farmer_ai_conversations;
create policy "Farmers manage own AI conversations" on public.farmer_ai_conversations
for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Farmers read own AI messages" on public.farmer_ai_messages;
create policy "Farmers read own AI messages" on public.farmer_ai_messages
for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Farmers add own AI messages" on public.farmer_ai_messages;
create policy "Farmers add own AI messages" on public.farmer_ai_messages
for insert to authenticated with check ((select auth.uid()) = user_id and exists (
  select 1 from public.farmer_ai_conversations c where c.id = conversation_id and c.user_id = (select auth.uid())
));
drop policy if exists "Farmers delete own AI messages" on public.farmer_ai_messages;
create policy "Farmers delete own AI messages" on public.farmer_ai_messages
for delete to authenticated using ((select auth.uid()) = user_id);
grant select, insert, update, delete on public.farmer_ai_conversations to authenticated;
grant select, insert, delete on public.farmer_ai_messages to authenticated;
