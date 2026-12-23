-- v8.3.191 ปุ่ม Delete Account ในแอป (กฎ Google Play) · รันใน Supabase โปรเจกต์ mochi-mayhem
-- ลบได้เฉพาะของตัวเอง: บัญชี = auth.uid() ของคนที่ล็อกอินอยู่ (ส่ง id คนอื่นมาไม่ได้) · สถิติ = รหัสสุ่มของเครื่อง (UUID · อ่านจากภายนอกไม่ได้)
-- ลบแถวใน auth.users → game_saves (และ leaderboard ถ้าเปิดใช้) หายตามด้วย ON DELETE CASCADE
-- รายงานปัญหาเก่าที่มีภาพหน้าจอ: ล้างข้อมูลทั้งหมด เหลือแค่ที่อยู่ไฟล์ภาพ kind='delete_shot' ให้เจ้าของลบไฟล์ใน Storage (ลบไฟล์ด้วย SQL ไม่ได้)
create or replace function public.delete_my_account(p_install text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := auth.uid(); v_runs int := 0; v_reports int := 0; v_shots int := 0; v_user int := 0;
begin
  if p_install is not null and char_length(p_install) between 19 and 64 then
    delete from public.run_stats where install_id = p_install; get diagnostics v_runs = row_count;
    delete from public.qa_reports where install_id = p_install and shot is null; get diagnostics v_reports = row_count;
    update public.qa_reports set install_id = 'deleted', v = null, kind = 'delete_shot', note = null,
      stage = null, hero = null, path = null, state = null, data = null where install_id = p_install; get diagnostics v_shots = row_count;
  end if;
  if v_uid is not null then
    delete from auth.users where id = v_uid; get diagnostics v_user = row_count;
  end if;
  return jsonb_build_object('ok', true, 'account', v_user = 1, 'runs', v_runs, 'reports', v_reports + v_shots);
end $$;
revoke all on function public.delete_my_account(text) from public;
grant execute on function public.delete_my_account(text) to anon, authenticated;
create index if not exists run_stats_install on public.run_stats (install_id);
