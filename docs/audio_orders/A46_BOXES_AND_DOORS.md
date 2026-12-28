# A46 — เสียงเปิดกล่องหลายระดับ + เสียงไปห้องถัดไป

สถานะ: 🟢 ผูกแล้ว v8.3.258 (ElevenLabs `eleven_text_to_sound_v3` · เทคเดียว · รอเจ้าของฟังบนมือถือ) · เจ้าของสั่ง 28 ธ.ค. 2026
- สร้าง `scripts/generate-audio-a46.py` · แพ็ก `scripts/pack-audio-a46.py` (64k โมโน) · prompt และต้นฉบับ `assets/incoming/audio_a46/`
- เล่นผ่าน `Sfx.a46(name,vol,gap,rate)` ใน `src/02-audio.js` · คืน `false` = ใช้เสียงเดิม

| คีย์ | ใช้ตอน |
|---|---|
| `sfx_a46_box_smash1` … `3` | ทุบกล่องครั้งที่ 1–3 (หนักขึ้น) |
| `sfx_a46_box_up1` … `3` | แสงกล่องเปลี่ยนเป็น Rare / Epic / Legendary และจังหวะพลิกเป็นของดีกว่า |
| `sfx_a46_box_open_common` / `rare` / `epic` / `legend` | กล่องเปิด ตามความหายากของชิ้นที่ได้ |
| `sfx_a46_door_dirt` / `pipe` / `belt` / `ice` / `oven` | ทางไปห้องถัดไปเปิด ใน C1-1 / C1-2 / C1-3 / C1-4 / C1-5 |
