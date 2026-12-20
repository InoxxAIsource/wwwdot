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
  submission_id uuid unique,
  content_hash text not null,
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

create index if not exists leads_content_hash_idx on public.leads (content_hash, created_at desc);
create index if not exists leads_delivery_idx on public.leads (delivery_status, delivery_attempts);

-- No policies: the anon and authenticated roles can read and write nothing.
alter table public.leads enable row level security;

-- The one insert path. Returns the existing lead for a repeated submission ID,
-- or for the same content within 10 minutes.
create or replace function public.insert_lead(p jsonb)
returns table (id uuid, duplicate boolean)
language plpgsql
set search_path = public
as $$
#variable_conflict use_column
declare
  found uuid;
begin
  perform pg_advisory_xact_lock(hashtext(p->>'content_hash'));

  select l.id into found from public.leads l
   where l.submission_id = (p->>'submission_id')::uuid
      or (l.content_hash = p->>'content_hash' and l.created_at > now() - interval '10 minutes')
   order by l.created_at desc
   limit 1;
  if found is not null then
    return query select found, true;
    return;
  end if;

  insert into public.leads (id, form, name, email, company, project_type, requirement,
    budget_band, timeline, attribution, referrer, page, submission_id, content_hash)
  values ((p->>'id')::uuid, p->>'form', p->>'name', p->>'email', p->>'company', p->>'project_type',
    p->>'requirement', p->>'budget_band', p->>'timeline', coalesce(p->'attribution', '{}'::jsonb),
    p->>'referrer', p->>'page', (p->>'submission_id')::uuid, p->>'content_hash');

  return query select (p->>'id')::uuid, false;
end;
$$;

revoke all on function public.insert_lead(jsonb) from public, anon, authenticated;
grant execute on function public.insert_lead(jsonb) to service_role;
