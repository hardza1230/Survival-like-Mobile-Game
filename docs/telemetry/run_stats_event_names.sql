-- Apply before deploying the FTUE build if the database is still on the original
-- 8-character result constraint. It rejected existing names like tutorial_done too.
-- This changes only the length cap, not grants, RLS, stored rows, or telemetry opt-in.
begin;
alter table public.run_stats drop constraint if exists run_stats_result_check;
alter table public.run_stats add constraint run_stats_result_check
  check (char_length(result) <= 40);
commit;
