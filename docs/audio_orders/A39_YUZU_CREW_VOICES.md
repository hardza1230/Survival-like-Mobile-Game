# A39 — เสียงสหาย Yuzu (ElevenLabs v4)

สถานะ: ✅ ผูกแล้ว v8.3.160 · เจ้าของสั่ง 14 ธ.ค. 2026 ("ทำเสียงสำหรับลูกน้องของ Yuzu ด้วย eleven labs v4") · เลือก "สหาย 4 ตัว × 4 จังหวะ"

สร้างด้วย `scripts/generate-audio-a39-yuzu-crew.py` (eleven_v4 TTS → ตรวจ scribe_v1 STT → แพ็ก 32k mono 24 kHz −21.5 LUFS) · ต้นฉบับ/ledger อยู่ `assets/incoming/audio_a39/` · ไฟล์เกม `assets/audio/acting/vo_<kind>_crew_<ev>.mp3`

เสียง: Pomelo / Lime / Blood Orange ใช้เสียงออกแบบเดิมจาก A08 · Yuzling ใช้เสียง premade "Jessica" (สดใส)

| ตัว | hi (ออกมา) | cmd (สั่งท่า · 50%) | sync (Unique In Sync) | evo (วิวัฒน์) |
|---|---|---|---|---|
| yuzling | Yuzling is here! | Chomp chomp chomp! | Together with Yuzu! | Look, I got bigger! |
| pomelo | Pomelo, on guard. | Pomelo smash! | Shields up, little one. | Thicker peel. Stronger me. |
| lime | Lime, ready to shoot. | Zest volley! | Aim... and fire! | Sharper eyes now. |
| bloodorange | Blood Orange is brewing. | Taste this spell! | Grand infusion! | My magic grows. |

Runtime: `A39_CREW` + `CrewVoice` (src/05) · โหลดเมื่อใช้ · เว้น 9 วิต่อตัว (ยกเว้น evo) · ไม่พูดทับ VoiceActing/DuoVoice · hooks ใน src/26 (`yuzuEnsure`, `yuzuCommandLand`, In Sync, `yuzuEvolveFx`)
