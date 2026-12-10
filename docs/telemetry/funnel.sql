-- Play events (run_stats) · run in the Supabase SQL Editor as the project owner.
-- 1) First-session funnel plus later Support adoption. Uses session-linked telemetry
-- introduced in v8.3.131; legacy rows are not mixed into this cohort. Install IDs
-- represent devices, not accounts. The 7-day column is observed so far, not D7 retention;
-- recent sessions have not had their full 7 days. Timestamps reflect receipt (offline queues can lag).
with first_sessions as (
  select distinct on (install_id) install_id, data->>'ftue_session' as session_id,
         created_at as began, data->>'tut' as tutorial_done_at_open
  from run_stats
  where mode='event' and result='session' and install_id<>'unknown'
    and nullif(data->>'ftue_session','') is not null and data->>'qa_bot' is distinct from 'true'
  order by install_id, created_at, id
), cohort as (
  select * from first_sessions
  where began >= now() - interval '30 days' and tutorial_done_at_open='false'
), milestones(ord, step) as (values
  (1,'Opened game'), (2,'Finished tutorial'), (3,'Started real C1-1'),
  (4,'Cleared C1-1'), (5,'Started C1-2'), (6,'Cleared C1-2'),
  (7,'Called Support for the first time'), (8,'Cleared Chapter 1')
), reached as (
  select c.install_id, true as first_10m, 1 as ord from cohort c
  union all
  select c.install_id,
         (e.data->>'ftue_session'=c.session_id and
          (case when e.data->>'ftue_sec' ~ '^[0-9]{1,9}$' then (e.data->>'ftue_sec')::int end) between 0 and 600),
         case
           when e.mode='event' and e.result='tutorial_done' then 2
           when e.mode='event' and e.result='stage_start' and e.stage='C1-1'
             and e.data->>'tutorial'='false' and e.data->>'run_mode'='story' then 3
           when e.mode='story' and e.result='win' and e.stage='C1-1' then 4
           when e.mode='event' and e.result='stage_start' and e.stage='C1-2'
             and e.data->>'tutorial'='false' and e.data->>'run_mode'='story' then 5
           when e.mode='story' and e.result='win' and e.stage='C1-2' then 6
           when e.mode='event' and e.result='support_first_call' then 7
           when e.mode='story' and e.result='win' and e.stage='C1-5' then 8
         end
  from cohort c join run_stats e on e.install_id=c.install_id
    and e.created_at>=c.began and e.created_at<c.began+interval '7 days'
  where e.result in ('tutorial_done','stage_start','win','support_first_call')
    and nullif(e.data->>'ftue_session','') is not null
    and e.data->>'qa_bot' is distinct from 'true'
)
select m.step,
       count(distinct r.install_id) filter (where r.first_10m) as players_in_first_10m,
       count(distinct r.install_id) as players_observed_within_7d
from milestones m left join reached r on r.ord=m.ord
group by m.ord, m.step order by m.ord;

-- 2) Where players stop: last event of each install not seen for 2+ days
select last_result, last_stage, count(*) as players from (
  select distinct on (install_id) install_id, result as last_result, coalesce(stage, data->>'s') as last_stage, created_at
  from run_stats order by install_id, created_at desc) t
where created_at < now() - interval '2 days' group by 1,2 order by 3 desc limit 30;

-- 3) Deaths and quits per stage
select stage, result, count(*) from run_stats where mode<>'event' and result in ('dead','quit','win')
group by 1,2 order by 1,2;

-- 4) Rewarded ads: watched / closed early / no ad, by place
select data->>'where' as place, data->>'r' as result, count(*) from run_stats
where result='ad' group by 1,2 order by 1,2;

-- 5) Pillar 1 (docs/GAME_PILLARS.md): % of players who reach the Endgame
--    reached = cleared C3-5, or played any Endgame run (delve / pinnacle / rift), or opened the Delve map / Endgame / Depths screens
with p as (
  select install_id,
    bool_or(result='session') as opened,
    bool_or(mode='story' and stage='C1-5' and result='win') as ch1,
    bool_or(mode='story' and stage='C2-5' and result='win') as ch2,
    bool_or(mode='story' and stage='C3-5' and result='win') as ch3,
    bool_or(mode in ('delve','pinnacle','rift')
         or (result='screen' and data->>'s' in ('atlas','endgame','dig'))) as endgame_seen
  from run_stats where created_at > now() - interval '30 days' group by install_id)
select count(*) filter (where opened) as opened_game,
  count(*) filter (where ch1) as cleared_ch1,
  count(*) filter (where ch2) as cleared_ch2,
  count(*) filter (where ch3) as cleared_ch3,
  count(*) filter (where ch3 or endgame_seen) as reached_endgame,
  round(100.0 * count(*) filter (where ch3 or endgame_seen) / nullif(count(*) filter (where opened), 0), 1) as pct_reached_endgame
from p;

-- 6) Endgame farming: per player — Delve runs, deepest depth, days they came back to farm
select install_id,
  count(*) as endgame_runs,
  max((data->>'depth')::int) as deepest_delve,
  count(distinct created_at::date) as farm_days,
  max(created_at)::date as last_seen
from run_stats
where mode in ('delve','pinnacle','rift') and created_at > now() - interval '30 days'
group by install_id order by farm_days desc, deepest_delve desc nulls last limit 50;

-- 7) v8.3.96 Why players press Quit early: what was on screen (data.ui) · move=null means they never moved
select stage, data->'ui'->>'sec' as sec, data->'ui'->>'move' as first_move_sec, data->'ui'->>'banner' as banner,
  data->'ui'->>'ruby' as ruby_talking, data->'ui'->>'deal' as deal_panel, data->'ui'->>'mission' as mission, data->'ui'->>'fps' as fps, v
from run_stats where result='quit' and data ? 'ui' order by created_at desc limit 50;
