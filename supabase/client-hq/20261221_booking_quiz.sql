-- Client HQ (hsoohgsnuoyiljdpnhup): accept leads from the cetup.io "Book a call" quiz.
-- Applied 2026-12-21 as migration "booking_quiz_capture". Older quiz shapes keep working.

create or replace function public.booking_quiz_valid(a jsonb)
returns boolean language sql immutable set search_path to '' as $$
  select coalesce(jsonb_typeof(a) = 'object'
    and a ?& array['posting','role','revenue','prior_services']
    and a - array['posting','role','revenue','prior_services'] = '{}'::jsonb
    and a->>'posting' in ('yes','no')
    and a->>'role' in ('founder','c_suite','operator','freelancer','employee')
    and a->>'revenue' in ('pre_revenue','1k_5k','5k_15k','15k_30k','30k_plus')
    and a->>'prior_services' in ('yes','no'), false)
$$;
grant execute on function public.booking_quiz_valid(jsonb) to anon, authenticated;

-- Booking is open to everyone for now: every finished booking quiz counts as qualified.
create or replace function public.evaluate_qualifier(a jsonb)
 returns jsonb language plpgsql set search_path to '' as $function$
declare r jsonb;rev bigint;q text;raw numeric:=0;maximum numeric:=0;hard boolean:=false;qualified boolean;valid boolean;
begin
 select rules,revision into strict r,rev from public.qualifier_settings where id=true;
 if public.booking_quiz_valid(a) then return jsonb_build_object('rawScore',null,'score',null,'tier','qualified','reason','Website booking quiz: booking open to all','revision',rev);end if;
 if public.linkedin_quiz_valid(a) then return jsonb_build_object('rawScore',null,'score',null,'tier','qualified','reason','LinkedIn intake: booking open to all; no disqualification rules applied','revision',rev);end if;
 valid:=public.quiz_v2_valid(a);
 if not valid then return jsonb_build_object('rawScore',0,'score',1,'tier','disqualified','reason','Missing or incomplete quiz answers','revision',rev);end if;
 for q in select jsonb_object_keys(r->'points') loop
  raw:=raw+coalesce((r->'points'->q->>(a->>q))::numeric,0);
  maximum:=maximum+(select max(value::numeric) from jsonb_each_text(r->'points'->q));
 end loop;
 select exists(select 1 from jsonb_array_elements(r->'immediate_dqs') d where a->>(d->>'question')=d->>'answer') into hard;
 qualified:=not hard and raw>(r->>'cutoff')::numeric;
 return jsonb_build_object('rawScore',raw,'score',case when hard or maximum=0 then 1 else greatest(1,round(raw/maximum*10,1)) end,'tier',case when qualified then 'qualified' else 'disqualified' end,'reason',case when hard then 'Immediate disqualifier' when qualified then 'Above qualification cutoff' else 'At or below qualification cutoff' end,'revision',rev);
end $function$;

do $$ declare d text; begin
 select pg_get_constraintdef(oid) into d from pg_constraint
  where conname = 'leads_quiz_answers_valid' and conrelid = 'public.leads'::regclass;
 alter table public.leads drop constraint leads_quiz_answers_valid;
 execute 'alter table public.leads add constraint leads_quiz_answers_valid check (public.booking_quiz_valid(quiz_answers) or ' || substring(d from 7) || ')';
end $$;

alter table public.leads drop constraint leads_quiz_contact_complete;
alter table public.leads add constraint leads_quiz_contact_complete check (
  quiz_answers is null or (phone_country is not null and (
    public.linkedin_quiz_valid(quiz_answers) or public.booking_quiz_valid(quiz_answers) or instagram is not null)));

create policy public_booking_quiz_capture on public.leads for insert to anon with check (
  source = 'Website' and public.booking_quiz_valid(quiz_answers)
  and status = 'Qualified' and qualification_tier = 'qualified'
  and created_by is null and company is null and email is not null and phone is not null
  and phone_country is not null and char_length(trim(name)) >= 2 and deal_value = 0
  and closed_on is null and no_close_reason is null and deleted_at is null);
