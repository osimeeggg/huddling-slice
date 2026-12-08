-- S2. 운영자가 모임을 만든다
-- groups: 운영자 계정 하나가 모임 하나를 갖는다 (decisions D3)

create table public.groups (
  id uuid primary key default gen_random_uuid(),
  -- 모임 주인(운영자 계정). 계정 하나에 모임 하나만.
  owner_id uuid not null unique default auth.uid()
    references auth.users (id) on delete cascade,
  -- 빈 이름은 저장할 수 없다
  name text not null check (char_length(btrim(name)) > 0),
  created_at timestamptz not null default now()
);

-- 권한 규칙(RLS): 켜 두면 아래 규칙에 맞는 줄만 읽고 쓸 수 있다
alter table public.groups enable row level security;

create policy "운영자는 자기 모임만 본다"
  on public.groups for select
  to authenticated
  using (owner_id = (select auth.uid()));

create policy "운영자는 자기 모임만 만든다"
  on public.groups for insert
  to authenticated
  with check (owner_id = (select auth.uid()));

create policy "운영자는 자기 모임만 바꾼다"
  on public.groups for update
  to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

-- 로그인한 운영자만 이 표에 접근할 수 있다. 로그인하지 않은 사람(anon)은 접근 불가.
revoke all on public.groups from anon;
grant select, insert, update on public.groups to authenticated;
