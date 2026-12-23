// docs/telemetry/closed_test_report.sql reads these names from run_stats; a rename in the game must not silently empty the report.
const fs=require('fs'),assert=require('assert');const R=f=>fs.readFileSync(__dirname+'/../'+f,'utf8'),src=R('game.js'),sql=R('docs/telemetry/closed_test_report.sql');
for(const e of ['tutorial_done','stage_start','ad','gfx_lost','stage_art_failed']){assert.ok(src.includes("Tele.ev('"+e+"'"),'game sends '+e);assert.ok(sql.includes("'"+e+"'"),'report reads '+e);}
assert.ok(/Tele\.ev\('session',\{native:/.test(src)&&sql.includes("data->>'native'"));assert.ok(/Tele\.ev\('ad',\{where:label\|\|'',r,/.test(src)&&/tutorial:training/.test(src)&&/ftueContext\(\)[\s\S]{0,400}qa_bot:/.test(src)&&/device:\(\(\)=>/.test(src));
assert.ok(!/\b(insert|update|delete|drop|alter|create|truncate|grant)\b/i.test(sql.replace(/--.*$/gm,'')),'read only');
console.log('Closed test report: event names match the game, read only passed');
