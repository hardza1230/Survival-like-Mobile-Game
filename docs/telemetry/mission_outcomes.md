# Mission outcomes in run_stats

Mission reporting still uses mode=event, result=mission_end and the existing play-stat consent gate. No schema change or live backfill is needed.

- data.outcome = done, cash_out, partial, failed, timeout, death, or end (abandoned / displaced without a clear).
- data.reason distinguishes the cause of partial outcomes: trial_failed, timeout, or end. A failed Trial with an empty pot has outcome=failed.
- data.how remains done/death/end for older queries; only a full clear has data.ok=true. A deliberate Trial cash-out retains the regular progression and rewards, but is not a full clear. A lost Trial only pays what remains of the current pot, with no normal clear payout or Hunger.
- data.src describes the game context (story, side, delve, recipe, bounty, or rift); data.path further identifies stacked, boss, or oven Golem paths where applicable. data.stage_index preserves zero-based C1-1 even when older shape exposes a null top-level stage.
- data.sec is play-clock time since the objective started. data.sugar records Sugar credited by the objective's terminal payout, including any Trial pot; it is not a full accounting of pickups made during play. data.rw is the regular reward kind when applicable and is omitted as null on non-clear losses.
- data.bot identifies QA rows; exclude them for player metrics. Treat older rows missing data.outcome as legacy, because they could label timeouts as wins and omit stacked/Golem outcomes. An interrupted app process with no run cleanup cannot guarantee a terminal event, and there is no offer/start denominator here.

The regression suite runs production methods in isolation and checks partial rewards, Trial defeat vs cash-out vs clear, stack reentrancy on death, one event per outcome, correct origin, and tutorial exclusion. It does not insert test rows into the live project.
