-- Enquiry storage for wwwdot.dev. Run once in the Supabase SQL editor of each
-- project (Preview and Production separately). See docs/lead-funnel-setup.md.

create table if not exists public.leads (
  id uuid primary key,
  created_at timestamptz not null default now(),
  form text not null,
  name text,
  email text not null,
  company text,
  project_type text,
  requirement text not null check (char_length(requirement) <= 5000),
  budget_band text,
  timeline text,
  attribution jsonb not null default '{}'::jsonb,
  referrer text,
  page text,
  submission_id uuid,
  content_hash text not null,
  claimed_at timestamptz,
  ack_status text check (ack_status in ('sent','failed','skipped')),
  status text not null default 'new'
    check (status in ('new','contacted','qualified','proposal_sent','won','lost','spam')),
  delivery_status text not null default 'pending'
    check (delivery_status in ('pending','sent','failed')),
  delivery_attempts int not null default 0,
  delivery_error text,
  provider_message_id text,
  -- Proposed retention date. Nothing deletes rows until the period is confirmed.
  delete_after date not null default (current_date + interval '24 months')
);

create unique index if not exists leads_submission_idx on public.leads (submission_id, content_hash);
create index if not exists leads_content_hash_idx on public.leads (content_hash, created_at desc);
create index if not exists leads_delivery_idx on public.leads (delivery_status, delivery_attempts);

-- No policies: the anon and authenticated roles can read and write nothing.
alter table public.leads enable row level security;
revoke all on table public.leads from anon, authenticated;
grant select, insert, update, delete on table public.leads to service_role;

-- The one insert path. Returns the existing lead for a repeated submission ID,
-- or for the same content within 10 minutes.
create or replace function public.insert_lead(p jsonb)
returns table (id uuid, duplicate boolean, ack_allowed boolean)
language plpgsql
set search_path = public
as $$
#variable_conflict use_column
declare
  found uuid;
begin
  perform pg_advisory_xact_lock(hashtext(p->>'content_hash'));

  select l.id into found from public.leads l
   where l.content_hash = p->>'content_hash'
     and (l.submission_id = (p->>'submission_id')::uuid or l.created_at > now() - interval '10 minutes')
   order by l.created_at desc
   limit 1;
  if found is not null then
    return query select found, true, false;
    return;
  end if;

  insert into public.leads (id, form, name, email, company, project_type, requirement,
    budget_band, timeline, attribution, referrer, page, submission_id, content_hash)
  values ((p->>'id')::uuid, p->>'form', p->>'name', p->>'email', p->>'company', p->>'project_type',
    p->>'requirement', p->>'budget_band', p->>'timeline', coalesce(p->'attribution', '{}'::jsonb),
    p->>'referrer', p->>'page', (p->>'submission_id')::uuid, p->>'content_hash');

  -- Acknowledgements go to an address the visitor typed, so they are capped:
  -- 3 a day per address, and 40 a day in all to protect the email quota.
  return query select (p->>'id')::uuid, false,
    (select count(*) from public.leads l where lower(l.email) = lower(p->>'email') and l.created_at > now() - interval '24 hours') <= 3
    and (select count(*) from public.leads l where l.created_at > now() - interval '24 hours') <= 40;
end;
$$;

revoke all on function public.insert_lead(jsonb) from public, anon, authenticated;
grant execute on function public.insert_lead(jsonb) to service_role;

create or replace function public.claim_undelivered(max_attempts int)
returns setof public.leads
language sql
set search_path = public
as $$
  update public.leads set claimed_at = now()
   where id in (
     select id from public.leads
      where delivery_attempts < max_attempts
        and (delivery_status = 'failed'
             or (delivery_status = 'pending' and created_at < now() - interval '10 minutes'))
        and (claimed_at is null or claimed_at < now() - interval '10 minutes')
      order by created_at
      limit 20
      for update skip locked)
  returning *;
$$;

-- Counts only, no personal data.
create or replace function public.lead_health(max_attempts int)
returns json
language sql
stable
set search_path = public
as $$
  select json_build_object(
    'exhausted', count(*) filter (where delivery_status <> 'sent' and delivery_attempts >= max_attempts and status <> 'spam'),
    'retrying', count(*) filter (where delivery_status = 'failed' and delivery_attempts < max_attempts),
    'stuck', count(*) filter (where delivery_status = 'pending' and created_at < now() - interval '26 hours'),
    'last_lead_at', max(created_at))
  from public.leads;
$$;

revoke all on function public.claim_undelivered(int), public.lead_health(int) from public, anon, authenticated;
grant execute on function public.claim_undelivered(int), public.lead_health(int) to service_role;
