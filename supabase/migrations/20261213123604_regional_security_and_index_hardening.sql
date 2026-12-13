-- FARMCAST EA regional schema: least-privilege grants, policy performance and FK indexes.
revoke all privileges on table
  public.profiles, public.countries, public.admin_areas, public.farms,
  public.farm_crops, public.field_observations, public.weather_snapshots, public.advisories
from anon;

revoke all privileges on table
  public.profiles, public.countries, public.admin_areas, public.farms,
  public.farm_crops, public.field_observations, public.weather_snapshots, public.advisories
from authenticated;

grant select, insert, update on table public.profiles to authenticated;
grant select on table public.countries, public.admin_areas, public.weather_snapshots, public.advisories to authenticated;
grant select, insert, update, delete on table public.farms, public.farm_crops to authenticated;
grant select, insert on table public.field_observations to authenticated;

drop policy if exists "profile self read" on public.profiles;
create policy "profile self read" on public.profiles for select to authenticated using (id = (select auth.uid()));
drop policy if exists "profile self create as farmer" on public.profiles;
create policy "profile self create as farmer" on public.profiles for insert to authenticated with check (id = (select auth.uid()) and role = 'farmer');
drop policy if exists "profile self update basic fields" on public.profiles;
create policy "profile self update basic fields" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()) and role = 'farmer');

drop policy if exists "owner manages farms" on public.farms;
create policy "owner manages farms" on public.farms for all to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

drop policy if exists "farm owner manages crops" on public.farm_crops;
create policy "farm owner manages crops" on public.farm_crops for all to authenticated
using (exists (select 1 from public.farms f where f.id = farm_id and f.owner_id = (select auth.uid())))
with check (exists (select 1 from public.farms f where f.id = farm_id and f.owner_id = (select auth.uid())));

drop policy if exists "farm owner reads observations" on public.field_observations;
create policy "farm owner reads observations" on public.field_observations for select to authenticated
using (author_id = (select auth.uid()) and exists (select 1 from public.farms f where f.id = farm_id and f.owner_id = (select auth.uid())));

drop policy if exists "farm owner creates observations" on public.field_observations;
create policy "farm owner creates observations" on public.field_observations for insert to authenticated
with check (author_id = (select auth.uid()) and exists (select 1 from public.farms f where f.id = farm_id and f.owner_id = (select auth.uid())));

create index if not exists admin_areas_parent_idx on public.admin_areas(parent_id);
create index if not exists advisories_admin_area_idx on public.advisories(admin_area_id);
create index if not exists farms_admin_area_idx on public.farms(admin_area_id);
create index if not exists farms_country_idx on public.farms(country_code);
create index if not exists field_observations_author_idx on public.field_observations(author_id);
