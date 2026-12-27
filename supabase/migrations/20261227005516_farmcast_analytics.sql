create schema if not exists private;

create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  page_path text not null default '/regional/',
  session_id uuid not null,
  user_id uuid references auth.users(id) on delete set null,
  referrer_host text,
  device_type text not null default 'unknown',
  created_at timestamptz not null default now(),
  constraint analytics_events_event_name_check check (event_name in (
    'page_view','app_open','weather_view','ai_message_sent','farm_created',
    'crop_added','field_observation_created','calendar_view',
    'calendar_event_completed','alert_subscription','farmer_registration'
  )),
  constraint analytics_events_page_path_check check (char_length(page_path) between 1 and 200),
  constraint analytics_events_device_type_check check (device_type in ('mobile','tablet','desktop','unknown'))
);

alter table public.analytics_events add column if not exists referrer_host text;
alter table public.analytics_events add column if not exists device_type text not null default 'unknown';
alter table public.analytics_events enable row level security;
revoke all on public.analytics_events from anon, authenticated;
grant insert on public.analytics_events to anon, authenticated;

drop policy if exists "Allow minimal anonymous analytics events" on public.analytics_events;
create policy "Allow minimal anonymous analytics events"
on public.analytics_events for insert to anon with check (user_id is null);

drop policy if exists "Allow own authenticated analytics events" on public.analytics_events;
create policy "Allow own authenticated analytics events"
on public.analytics_events for insert to authenticated
with check (user_id is null or user_id = (select auth.uid()));

create index if not exists analytics_events_created_at_idx on public.analytics_events (created_at desc);
create index if not exists analytics_events_event_created_idx on public.analytics_events (event_name, created_at desc);
create index if not exists analytics_events_session_created_idx on public.analytics_events (session_id, created_at desc);

create or replace function private.get_farmcast_admin_analytics(p_days integer default 30)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_days integer := greatest(7, least(coalesce(p_days, 30), 365));
  v_start timestamptz := now() - (greatest(7, least(coalesce(p_days, 30), 365)) || ' days')::interval;
  v_result jsonb;
begin
  if not exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role = 'regional_admin') then
    raise exception 'Not authorized' using errcode = '42501';
  end if;
  select jsonb_build_object(
    'generated_at', now(), 'period_days', v_days,
    'registered_farmers', (select count(*) from public.farmers),
    'new_registrations_period', (select count(*) from public.farmers f where f.created_at >= v_start),
    'app_accounts', (select count(*) from public.profiles),
    'farmer_accounts', (select count(*) from public.profiles p where p.role = 'farmer'),
    'active_users_period', (select count(distinct e.user_id) from public.analytics_events e where e.created_at >= v_start and e.user_id is not null),
    'farms', (select count(*) from public.farms),
    'crops', (select count(*) from public.farm_crops),
    'field_observations', (select (select count(*) from public.field_observations) + (select count(*) from public.observations)),
    'ai_conversations', (select count(*) from public.farmer_ai_conversations),
    'ai_messages', (select count(*) from public.farmer_ai_messages where role = 'user'),
    'calendar_events', (select count(*) from public.crop_calendar_events),
    'completed_calendar_events', (select count(*) from public.crop_calendar_events where status = 'completed'),
    'weather_views_period', (select count(*) from public.analytics_events where event_name = 'weather_view' and created_at >= v_start),
    'sessions_period', (select count(distinct e.session_id) from public.analytics_events e where e.event_name = 'page_view' and e.created_at >= v_start),
    'page_views_period', (select count(*) from public.analytics_events e where e.event_name = 'page_view' and e.created_at >= v_start),
    'daily_activity', coalesce((
      select jsonb_agg(jsonb_build_object('date', d.day::date, 'events', coalesce(a.total, 0), 'sessions', coalesce(a.sessions, 0)) order by d.day)
      from generate_series(current_date - 13, current_date, interval '1 day') as d(day)
      left join (
        select e.created_at::date as day, count(*) as total,
          count(distinct e.session_id) filter (where e.event_name = 'page_view') as sessions
        from public.analytics_events e where e.created_at >= current_date - 13 group by e.created_at::date
      ) a on a.day = d.day::date
    ), '[]'::jsonb),
    'top_pages', coalesce((
      select jsonb_agg(jsonb_build_object('page', x.page_path, 'views', x.views) order by x.views desc)
      from (select page_path, count(*) as views from public.analytics_events where event_name = 'page_view' and created_at >= v_start group by page_path order by count(*) desc limit 8) x
    ), '[]'::jsonb),
    'top_sources', coalesce((
      select jsonb_agg(jsonb_build_object('source', x.referrer_host, 'visits', x.visits) order by x.visits desc)
      from (select coalesce(nullif(referrer_host,''),'Direct / unknown') as referrer_host, count(*) as visits from public.analytics_events where event_name='page_view' and created_at >= v_start group by 1 order by count(*) desc limit 8) x
    ), '[]'::jsonb),
    'devices', coalesce((
      select jsonb_agg(jsonb_build_object('device', x.device_type, 'sessions', x.sessions) order by x.sessions desc)
      from (select device_type, count(distinct session_id) as sessions from public.analytics_events where event_name='page_view' and created_at >= v_start group by device_type) x
    ), '[]'::jsonb),
    'country_breakdown', coalesce((
      select jsonb_agg(jsonb_build_object('country', x.country_code, 'farms', x.total) order by x.total desc)
      from (select country_code, count(*) as total from public.farms group by country_code order by count(*) desc limit 12) x
    ), '[]'::jsonb),
    'crop_breakdown', coalesce((
      select jsonb_agg(jsonb_build_object('crop', x.crop_name, 'farms', x.total) order by x.total desc)
      from (select crop_name, count(*) as total from public.farm_crops group by crop_name order by count(*) desc limit 12) x
    ), '[]'::jsonb),
    'event_breakdown', coalesce((
      select jsonb_agg(jsonb_build_object('event', x.event_name, 'total', x.total) order by x.total desc)
      from (select event_name, count(*) as total from public.analytics_events where created_at >= v_start group by event_name order by count(*) desc) x
    ), '[]'::jsonb)
  ) into v_result;
  return v_result;
end;
$$;

revoke all on function private.get_farmcast_admin_analytics(integer) from public, anon;
grant usage on schema private to authenticated;
grant execute on function private.get_farmcast_admin_analytics(integer) to authenticated;

create or replace function public.get_farmcast_admin_analytics(p_days integer default 30)
returns jsonb language sql security invoker set search_path = ''
as $$ select private.get_farmcast_admin_analytics(p_days); $$;
revoke all on function public.get_farmcast_admin_analytics(integer) from public, anon;
grant execute on function public.get_farmcast_admin_analytics(integer) to authenticated;
