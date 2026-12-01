# A24 — Ruby เสียงพากย์ใหม่: เรื่องร่าง 4 "Seedbearers" · ใบสั่งเสียง

สถานะ: ✅ ผูกแล้ว v8.3.59 · ชุด Eleven v4 แพ็กแทนแล้ว v8.3.60 · 9 ไฟล์ที่ถูกเร่ง + `vo_story_s00_1` สั่งอัดใหม่ใน **A28 ส่วน B**
เครื่องมือ: **ElevenLabs TTS** ใช้ **เสียง Ruby เดิมของ A07** (voice ID ใน `assets/incoming/audio_voice_acting/VOICES.json` key `ruby`) · ห้ามสร้างเสียงใหม่ · ห้ามใช้เสียงสร้างด้วยโค้ด
เรื่อง: `docs/STORY_CANON.md` (ร่าง 4)

## รูปแบบไฟล์ (เหมือน A07/A13)
- MP3 mono 44.1 kHz 128 kbps · peak ≤ −1 dBTP · ตัดเงียบต้นไฟล์ ≤ 60 ms · ยาว ≤ 5.5 วิ
- นิสัย Ruby: ภูตแยมทับทิม ร่าเริง ห่วงใย เล่าเรื่องอบอุ่น
- ข้อความใน MANIFEST ต้อง **ตรงตัวอักษร** กับคอลัมน์ "บท" · ใช้ `’` ไม่ใช่ `'`
- ส่งที่ `assets/incoming/audio_story4/` + `MANIFEST.json` (`key`, `text`, `role:"ruby"`, `duration` ms) · ไฟล์ทับ key เดิม (ชื่อไฟล์เดียวกัน)

## รายการ (11 key · ชุดแรก v8.3.40)
| key | ที่เล่น | บท |
|---|---|---|
| `vo_ruby_story_01` | เริ่ม C1-2 ครั้งแรก | The Empress is beaten! Grandma’s recipes are down these pipes. |
| `vo_ruby_story_02` | เริ่ม C1-3 ครั้งแรก | So hot! This machine burns stolen flavor. Every spark is someone’s memory. |
| `vo_ruby_story_03` | เริ่ม C1-4 ครั้งแรก | The frozen mochi here were people once. Let’s bring their flavor home! |
| `vo_ruby_story_04` | เริ่ม C1-5 ครั้งแรก | A Crown root drinks this kitchen. Let’s cut it! |
| ~~`vo_story_s01_11`~~ | ยกเลิก v8.3.43 (คอมิก s01 เลิกใช้) | — |
| `vo_story_s06_2` | คอมิกฮีโร่ Mint ช็อต 2 | A sprout of the Heart Seed drifts down to them. |
| `vo_story_s07_2` | คอมิกฮีโร่ Cocoa ช็อต 2 | A sprout of the Heart Seed drifts down to them. |
| `vo_story_s08_2` | คอมิกฮีโร่ Taro ช็อต 2 | A sprout of the Heart Seed drifts down to them. |
| `vo_story_s09_2` | คอมิกฮีโร่ Yuzu ช็อต 2 | A sprout of the Heart Seed drifts down to them. |
| `vo_story_s15_2` | คอมิก C3-3 กระจก | In one mirror, a family laughs in the royal kitchen. Everyone here was someone once. |
| `vo_story_s16_3` | คอมิกตอนจบ ช็อต 3 | Together, the Seedbearers plant the Heart Seed at the roots. |

> s06–s09 ใช้บทเดียวกัน อัดครั้งเดียวแล้วคัดลอกเป็น 4 key ได้ (รวมเป็น 11 key จาก 8 บทจริง)

## โน้ตสำหรับ AI ที่ผูกเสียง
- แทนไฟล์เดิมใน `assets/audio/acting/` แล้วแก้ `text`/`duration` ใน `A07_CATALOG` ให้ตรง · เพิ่ม `vo_story_s01_11`
- ลบ key ที่อัดแล้วออกจาก `REVOICE` ใน `tests/story-motion-art.test.cjs`
- แพ็กตามมาตรฐาน wire-art §2b (เสียงพูด 48k โมโน)

## ชุดที่ 2 (v8.3.43 · บทเปิดใหม่ s00 แทน s01 ที่ Strawberry ตกครัว · 10 key)
| key | ที่เล่น | บท |
|---|---|---|
| `vo_story_s00_2` | บทเปิด ช็อต 2 | One hungry winter, the First Planter set a Crown on the First Tree and wished: “Let no one ever be hungry again.” |
| `vo_story_s00_3` | บทเปิด ช็อต 3 | The Crown granted the wish the wrong way. In one night, everyone became mochi — and mochi never need to eat. |
| `vo_story_s00_4` | บทเปิด ช็อต 4 | So the Crown ate for them. It ate their flavor — their memories, their names, who they were. |
| `vo_story_s00_5` | บทเปิด ช็อต 5 | The more it ate, the hungrier it grew — until its hunger came alive: The Great Hunger. |
| `vo_story_s00_6` | บทเปิด ช็อต 6 | Hundreds of years later, almost no flavor is left. Now the Hunger’s roots reach for the First Tree itself. |
| `vo_story_s00_7` | บทเปิด ช็อต 7 | Deep among the roots, a seed that slept for centuries wakes up — the Heart Seed. |
| `vo_story_s00_8` | บทเปิด ช็อต 8 | It splits into tiny sprouts of light. Each one flies off to find someone still brave. |
| `vo_story_s00_9` | บทเปิด ช็อต 9 | Where a sprout lands, a curse breaks. Those it chooses become people again — the Seedbearers. |
| `vo_story_s00_10` | บทเปิด ช็อต 10 (Ruby พูดเอง) | “I’m Ruby. Grandma, the royal cook, made me from her last jar of jam to guard this Seed. You must be the Keeper — let’s choose our first Seedbearer!” |
| `vo_ruby_book_1_3` | สมุด Ruby ตอน 1 หน้า 3 | Today the Heart Seed woke and sent out its sprouts. One of them found you — you’re a person again! |

> ทุกบรรทัดใช้เสียง Ruby เดิม (s00 เดิมก็เป็นเสียง Ruby เล่า) · ยาวได้ถึง 7 วิ

## ชุดที่ 3 (v8.3.48 · แก้จุดแปลกในเรื่อง · 5 key)
| key | เสียง | บท |
|---|---|---|
| `vo_ruby_story_00` | Ruby · เริ่ม C1-1 ครั้งแรก | The Hunger’s nearest root starts below this pantry. Let’s clear the nest first! |
| `vo_ruby_story_14` | Ruby · เริ่ม C3-5 ครั้งแรก | This is the First Tree. Thank you for bringing me this far, Keeper. |
| `vo_story_s17_2` | Ruby · คอมิก Delve ช็อต 2 | The way down is open. Together, the Seedbearers step into the Delve. |
| `vo_b01_fight_3` | เสียงบอส C1-1 (Empress) เดิม | You will not win, seedling! |
| `vo_b14_fight_3` | เสียงบอส C3-4 (Seedwarden) เดิม | Give up, seedling! |

## ชุดที่ 4 (30 พ.ย. · ภาพปิดงานเลี้ยง s16 ช่อง 8 · 1 key · เล่นเมื่อผูกใบ 102)
| key | เสียง | บท |
|---|---|---|
| `vo_story_s16_8` | Ruby · ตอนจบ ช่อง 8 | That night, the whole kingdom ate together — and every flavor was home. |

## ส่งมอบ
- วันที่ 30 พ.ย. 2026 · ส่ง 26 ไฟล์ที่ assets/incoming/audio_story4/ พร้อม MANIFEST, PROMPTS, QA_REPORT และ AUDITION
- ไม่นับ vo_story_s01_11 ที่ยกเลิกแล้ว · เสียงหน่อ s06–s09 ใช้ต้นฉบับเดียวตามใบสั่ง

## หมายเหตุ v8.3.61 (30 พ.ย.) · ยกเลิกเพดานความยาว
- ไฟล์ชุด v4 ถูกเร่งความเร็ว (postTempo สูงสุด 1.6×) เพื่อให้ไม่เกิน 5.5/7 วิ ตามใบนี้ → ฟังเร่ง/ท้ายประโยคเหมือนโดนตัด
- ตั้งแต่ v8.3.61 ฉาก cinematic **รอจนเสียงจบเอง** → **ไม่ต้องจำกัดความยาวและห้ามเร่งความเร็ว** (พูดตามจังหวะปกติ ยาวได้ ~12 วิ)
- ถ้าอัดใหม่: ให้ทำซ้ำเฉพาะไฟล์ที่ QA_REPORT มี `postTempo` (vo_ruby_story_02, vo_story_s15_2, vo_story_s00_2, _3, _6, _9, _10) หรือที่ชนเพดาน (vo_story_s00_4, _5)
