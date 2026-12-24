# คลิปโปรโมท 30 วินาที (1080×1920)

อัดจากเกมจริงทีละเฟรมด้วยนาฬิกาจำลอง (ลื่น 30 FPS แม้ไม่มี GPU) · ฟุตเทจและคลิปไม่เก็บใน repo

1. `node scripts/build-www.mjs` แล้วคัดลอกโฟลเดอร์นี้ไปโฟลเดอร์ทำงานชั่วคราว
2. `tr '\n' '\0' < shots.txt | xargs -0 -P 2 -I{} node rec.cjs <www> out {}` (ใช้พร้อมกัน 2 ตัว · 3 ตัวหน่วยความจำไม่พอ)
3. `mkdir cards && node cards.cjs` (ข้อความ + โลโก้) → `bash mix.sh` (ตัดต่อ `edit.py` + เพลง `skyfire_pursuit` + เสียงในเกม)

## Kinetic clips (24 Dec 2026)

`rec2.cjs` records shots (jobs in `q2.txt`, one JSON per line: boss, build or level segments, GM god mode), `edit2.py boss|grow out.mp4` cuts them on the beat with big text, `mix2.py boss|grow final.mp4` adds the game's own music and sounds. `sheet.py` makes contact sheets. Footage stays out of the repo; paths expect the working folder that holds `out/`.
