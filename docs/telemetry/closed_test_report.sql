-- Closed test report (v8.3.192) · read only · how to read it: docs/telemetry/CLOSED_TEST_REPORT.md
-- Change start_at to the first day of the test (Bangkok time). One result table: section / item / players / value.
-- Counts only installs that opened the phone app (data.native = true) for the first time on or after start_at:
-- browser visits, QA bots, store test devices, the owner's models and phones that played before the test are left out.
with params as (
  select timestamp '2026-12-25 00:00' at time zone 'Asia/Bangkok' as start_at,
         array['CPH2203','HEY2-W09']::text[] as own_models   -- the owner's phone and tablet (seen in the data before the test)
), ev as (
  select r.*, (r.created_at at time zone 'Asia/Bangkok')::date as d, coalesce(r.mode,'') = 'event' as is_ev
  from public.run_stats r where r.install_id is not null and r.install_id <> 'unknown'
), phones as (
  select e.install_id, min(e.d) as d0, max(e.d) as d_last,
         -- Google's store checks run the app on emulators / old test phones: opened, never finished a stage
         coalesce(bool_or(e.data#>>'{device,ua}' ~* 'sdk_gphone|emulator'), false)
           or (e.install_id !~ '^[0-9a-f]{8}-[0-9a-f]{4}-' and not coalesce(bool_or(not e.is_ev), false)) as robot,
         coalesce(bool_or(exists (select 1 from unnest(p.own_models) m where e.data#>>'{device,ua}' like '%' || m || '%')), false) as own
  from ev e cross join params p
  group by e.install_id, p.start_at
  having min(e.created_at) >= p.start_at and bool_or(e.data->>'native' = 'true')
     and not coalesce(bool_or(e.data->>'qa_bot' = 'true'), false)
), who as (select * from phones where not robot and not own
), x as (select e.*, w.d0 from ev e join who w using (install_id)
), days as (select distinct install_id, d, d0 from x
), today as (select (now() at time zone 'Asia/Bangkok')::date as t
), pday as (  -- one row per player per active day
  select k.install_id, k.d,
         coalesce(sum(x.sec) filter (where not x.is_ev and x.result in ('win','dead','quit')), 0) / 60.0 as mins,
         count(*) filter (where not x.is_ev and x.result in ('win','dead','quit')) as runs,
         count(*) filter (where x.result = 'ad' and x.data->>'r' = 'rewarded') as ads
  from days k join x using (install_id, d) group by 1, 2
), steps(ord, step) as (values (1,'Opened the app'),(2,'Finished or skipped tutorial'),(3,'Started a real stage'),(4,'Cleared C1-1'),
  (5,'Cleared C1-2'),(6,'Cleared C1-3'),(7,'Cleared C1-4'),(8,'Cleared Chapter 1'),(9,'Cleared Chapter 2'),(10,'Cleared Chapter 3')
), hit as (
  select install_id, 1 as ord from who
  union select install_id, 2 from x where result = 'tutorial_done'
  union select install_id, 3 from x where result = 'stage_start' and data->>'tutorial' = 'false'
  union select install_id, case stage when 'C1-1' then 4 when 'C1-2' then 5 when 'C1-3' then 6 when 'C1-4' then 7
                                      when 'C1-5' then 8 when 'C2-5' then 9 when 'C3-5' then 10 end
        from x where mode = 'story' and result = 'win'
), stops as (
  select distinct on (x.install_id) x.install_id, x.result, coalesce(x.stage, x.data->>'s', '') as at_place
  from x join who w using (install_id) cross join today
  where w.d_last < t - 1 order by x.install_id, x.created_at desc, x.id desc
), rep as (
  select 1 as s, 0 as o, 'Overview' as section, 'Players (phones)' as item, count(*) as players, null::text as value from who
  union all select 1, 4, 'Overview', 'Left out: looks like a store test device', count(*), null from phones where robot
  union all select 1, 5, 'Overview', 'Left out: owner phone or tablet', count(*), null from phones where own and not robot
  union all select 1, 1, 'Overview', 'Played at least one stage', count(distinct install_id), null from pday where runs > 0
  union all select 1, 2, 'Overview', 'Minutes in stages per active day (median)', count(distinct install_id), round((percentile_cont(.5) within group (order by mins))::numeric, 1)::text from pday
  union all select 1, 3, 'Overview', 'Stages per active day (average)', count(distinct install_id), round(avg(runs), 1)::text from pday
  -- day N = the Nth calendar day after the first day; only players whose day N is already over are counted
  union all select 2, n, 'Retention', 'Day ' || n, count(w.install_id),
      count(k.install_id) || ' came back = ' || coalesce(round(100.0 * count(k.install_id) / nullif(count(w.install_id), 0))::text, '-') || '%'
    from (values (1),(3),(7),(14)) g(n) cross join today left join who w on w.d0 + n < t
    left join days k on k.install_id = w.install_id and k.d = w.d0 + n group by n
  union all select 3, (d - date '2026-01-01'), 'Per day', d::text, count(*), count(*) filter (where d = d0) || ' new' from days group by d
  union all select 4, 0, 'Ads', 'Ads watched per player per active day', count(distinct install_id), round(avg(ads), 2)::text from pday
  union all select 4, 1, 'Ads', 'Players who watched at least one', count(distinct install_id), sum(ads)::text || ' ads' from pday where ads > 0
  union all select 4, 2, 'Ads', regexp_replace(coalesce(data->>'where', '?'), '\s*\(\+[^)]*\)', ''), count(distinct install_id),
      count(*) filter (where data->>'r' = 'rewarded') || ' watched / ' || count(*) filter (where data->>'r' = 'skipped') || ' closed early / ' || count(*) filter (where data->>'r' = 'failed') || ' no ad'
    from x where result = 'ad' group by 4
  union all select 5, st.ord, 'Funnel', st.step, count(h.install_id), coalesce(round(100.0 * count(h.install_id) / nullif((select count(*) from who), 0))::text, '-') || '%'
    from steps st left join hit h on h.ord = st.ord group by st.ord, st.step
  union all select 6, (row_number() over (order by count(*) desc))::int, 'Last thing before leaving (2+ days away)', trim(result || ' ' || at_place), count(*), null from stops group by result, at_place
  union all select 7, 0, 'Stages', coalesce(stage, '?') || ' star ' || greatest(coalesce(diff, 1), 1), count(distinct install_id),
      count(*) || ' runs / ' || round(100.0 * count(*) filter (where result = 'win') / count(*)) || '% win / ' || count(*) filter (where result = 'dead') || ' dead / ' || count(*) filter (where result = 'quit') || ' quit'
    from x where mode = 'story' and result in ('win','dead','quit') group by 4
  union all select 8, 0, 'Problems', result, count(distinct install_id), count(*) || ' times' from x where result in ('gfx_lost','stage_art_failed') group by result
  union all select 9, 0, 'Versions', coalesce(v, '?'), count(distinct install_id), null from x group by v
)
select section, item, players, value from rep order by s, o, item;
