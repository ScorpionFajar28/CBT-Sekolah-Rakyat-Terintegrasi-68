-- ============================================================================
-- SEED BAGIAN 1: PENGATURAN, KELAS, PENGGUNA & SESI — SD Tinggi (Kelas 4–6)
-- Total: 3 Kelas | 3 Wali Kelas | 15 Guru | 17 Siswa | 1 Proktor | 10 Sesi
-- Jalankan di Supabase -> SQL Editor -> New Query -> Run (setelah supabase-schema.sql)
-- ============================================================================

INSERT INTO public.cbt_settings (id, exam_title, subject, duration_minutes, active_token, subjects_list, active_subjects, subjects_meta) VALUES (
  1, 'ASAS CBT SRT 68 — SD Tinggi (Kelas 4–6)', 'IPAS', 90, 'SDT2026',
  '["IPAS", "Informatika SD", "Bahasa Inggris SD", "PJOK SD", "Matematika SD", "KKA SD", "Seni Budaya", "Bahasa Indonesia SD", "Pendidikan Pancasila SD", "Pendidikan Agama Islam SD", "Pendidikan Agama Kristen", "Pendidikan Agama Hindu"]'::jsonb,
  '["IPAS"]'::jsonb,
  '{"IPAS": {"code": "20261102", "level": "SD Tinggi (Kelas 4-6)"}, "Informatika SD": {"code": "20261103", "level": "SD Tinggi (Kelas 4-6)"}, "Bahasa Inggris SD": {"code": "20261105", "level": "SD Tinggi (Kelas 4-6)"}, "PJOK SD": {"code": "20261107", "level": "SD Tinggi (Kelas 4-6)"}, "Matematika SD": {"code": "20261109", "level": "SD Tinggi (Kelas 4-6)"}, "KKA SD": {"code": "20261111", "level": "SD Tinggi (Kelas 4-6)"}, "Seni Budaya": {"code": "20261114", "level": "Semua Jenjang"}, "Bahasa Indonesia SD": {"code": "20261116", "level": "SD Tinggi (Kelas 4-6)"}, "Pendidikan Pancasila SD": {"code": "20261118", "level": "SD Tinggi (Kelas 4-6)"}, "Pendidikan Agama Islam SD": {"code": "20261120", "level": "SD Tinggi (Kelas 4-6)"}, "Pendidikan Agama Kristen": {"code": "20261122", "level": "Semua Jenjang"}, "Pendidikan Agama Hindu": {"code": "20261123", "level": "Semua Jenjang"}}'::jsonb
) ON CONFLICT (id) DO UPDATE SET exam_title=EXCLUDED.exam_title, subject=EXCLUDED.subject, active_token=EXCLUDED.active_token, subjects_list=EXCLUDED.subjects_list, active_subjects=EXCLUDED.active_subjects, subjects_meta=EXCLUDED.subjects_meta;

-- Master Kelas
INSERT INTO public.cbt_classes (id_kelas, nama_kelas, wali_kelas_username, wali_kelas_name, keterangan) VALUES
  ('KLS-SD-KELAS-4', 'SD Kelas 4', 'SD199912112026211013', 'Syaipul Tahir, S. Pd., Gr.', 'SD Kelas Tinggi'),
  ('KLS-SD-KELAS-5', 'SD Kelas 5', 'SD200103122025211029', 'M. Naimul Masykuri, S.Psi., Gr.', 'SD Kelas Tinggi'),
  ('KLS-SD-KELAS-6', 'SD Kelas 6', 'SD200007242026212005', 'Dewa Agung Ayu Parwati, S.Pd., Gr.', 'SD Kelas Tinggi')
ON CONFLICT (id_kelas) DO UPDATE SET nama_kelas=EXCLUDED.nama_kelas, wali_kelas_username=EXCLUDED.wali_kelas_username, wali_kelas_name=EXCLUDED.wali_kelas_name, keterangan=EXCLUDED.keterangan;

-- Akun Pengguna (Admin, Proktor, Guru, Wali Kelas, Siswa)
INSERT INTO public.cbt_users (id, username, password, name, role, kelas, id_kelas, sesi, ruang) VALUES
  ('USR_ADMIN_1', 'admin', '123', 'Administrator Utama', 'Admin', 'Panitia SD Tinggi (Kelas 4–6)', '-', '-', '-'),
  ('USR_ADMIN_FAJAR', 'Fajar', '123', 'Fajar Jamal, S.T., Gr.', 'Admin', 'Admin & Proktor SD Tinggi (Kelas 4–6)', '-', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_PROK_SDT', 'proktor.sd', '123', 'Proktor Ruang SD Tinggi', 'Proktor', 'Pengawas SD Tinggi (Kelas 4–6)', '-', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_GURU_199710282026211032', '199710282026211032', 'cbt123', 'Fajar Jamal, S.T., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_200103272025212044', '200103272025212044', 'cbt123', 'Ikha Indawati, S.Pd. Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199810282026211021', '199810282026211021', 'cbt123', 'Dandi Makmur, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_200007242026212005', '200007242026212005', 'cbt123', 'Dewa Agung Ayu Parwati, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199804032026211016', '199804032026211016', 'cbt124', 'Rabyeliya Ari Permana, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_200103122025211029', '200103122025211029', 'cbt123', 'M. Naimul Masykuri, S.Psi., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_200002012025211054', '200002012025211054', 'cbt126', 'Muhammad Muchlis Zakki Anwar, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199709172025212107', '199709172025212107', 'cbt127', 'Septi Dwi Alifah, S.Si., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_200004242025212113', '200004242025212113', 'cbt128', 'Wahdania Rawiona, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199708282025212127', '199708282025212127', 'cbt129', 'Irmawati, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199907222026212001', '199907222026212001', 'cbt130', 'Ine Suari, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199907262025212088', '199907262025212088', 'cbt131', 'Fitriani, S.Pd., Gr', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199511052025212123', '199511052025212123', 'cbt132', 'Muallimatun Nisa'', S. Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199803072025212097', '199803072025212097', 'cbt133', 'Marni Marlince Lakapu, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199808152025212103', '199808152025212103', 'cbt134', 'Anggi Agustin Wahyundari, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_WALI_SD199912112026211013', 'SD199912112026211013', 'cbt1235', 'Syaipul Tahir, S. Pd., Gr.', 'Wali Kelas', 'SD Kelas 4', 'KLS-SD-KELAS-4', '-', '-'),
  ('USR_WALI_SD200103122025211029', 'SD200103122025211029', 'cbt1236', 'M. Naimul Masykuri, S.Psi., Gr.', 'Wali Kelas', 'SD Kelas 5', 'KLS-SD-KELAS-5', '-', '-'),
  ('USR_WALI_SD200007242026212005', 'SD200007242026212005', 'cbt1237', 'Dewa Agung Ayu Parwati, S.Pd., Gr.', 'Wali Kelas', 'SD Kelas 6', 'KLS-SD-KELAS-6', '-', '-'),
  ('USR_SISWA_20261104', '20261104', '12345604', 'M. FADIL RAMADAN', 'Siswa', 'SD Kelas 4', 'KLS-SD-KELAS-4', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261105', '20261105', '12345605', 'NAHDATUL SURAHMA', 'Siswa', 'SD Kelas 4', 'KLS-SD-KELAS-4', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261106', '20261106', '12345606', 'NUR AFIFA TOBIRA', 'Siswa', 'SD Kelas 4', 'KLS-SD-KELAS-4', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261107', '20261107', '12345607', 'SAPUTRA SEPANG', 'Siswa', 'SD Kelas 4', 'KLS-SD-KELAS-4', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261108', '20261108', '12345608', 'AKBAR SANY', 'Siswa', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261109', '20261109', '12345609', 'AL FAJRIN', 'Siswa', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261110', '20261110', '12345610', 'DINDA HERLINA', 'Siswa', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261111', '20261111', '12345611', 'MISKA JOHANA LIDAN', 'Siswa', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261112', '20261112', '12345612', 'MUH. AZZAM NUR WAHID S', 'Siswa', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261113', '20261113', '12345613', 'MUKJIZAT', 'Siswa', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261114', '20261114', '12345614', 'SAHRUL', 'Siswa', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261115', '20261115', '12345615', 'SAVAR TURU SEPANG', 'Siswa', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261116', '20261116', '12345616', 'SRI NABILA', 'Siswa', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261117', '20261117', '12345617', 'AMIRA SIRAH', 'Siswa', 'SD Kelas 6', 'KLS-SD-KELAS-6', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261118', '20261118', '12345618', 'LISTI YANI', 'Siswa', 'SD Kelas 6', 'KLS-SD-KELAS-6', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261119', '20261119', '12345619', 'M. BASO LAMIR', 'Siswa', 'SD Kelas 6', 'KLS-SD-KELAS-6', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi'),
  ('USR_SISWA_20261120', '20261120', '12345620', 'RISWAN', 'Siswa', 'SD Kelas 6', 'KLS-SD-KELAS-6', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SD Tinggi')
ON CONFLICT (username) DO UPDATE SET password=EXCLUDED.password, name=EXCLUDED.name, role=EXCLUDED.role, kelas=EXCLUDED.kelas, id_kelas=EXCLUDED.id_kelas, sesi=EXCLUDED.sesi, ruang=EXCLUDED.ruang;

-- Sesi & Ruang Ujian
INSERT INTO public.cbt_exam_spaces (id, category, name, exam_date, exam_day, start_time, end_time, capacity, note, kelas_akses, active_subjects) VALUES
  ('S_SDT_20261130_01', 'SESSION', 'Sesi 1', '2026-11-30', 'Senin', '07:30', '09:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SDT_20261130_02', 'SESSION', 'Sesi 2', '2026-11-30', 'Senin', '09:30', '11:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SDT_20261201_03', 'SESSION', 'Sesi 1', '2026-12-01', 'Selasa', '07:00', '08:30', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SDT_20261201_04', 'SESSION', 'Sesi 2', '2026-12-01', 'Selasa', '08:30', '10:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SDT_20261202_05', 'SESSION', 'Sesi 1', '2026-12-02', 'Rabu', '07:30', '09:30', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SDT_20261202_06', 'SESSION', 'Sesi 2', '2026-12-02', 'Rabu', '10:00', '11:30', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SDT_20261203_07', 'SESSION', 'Sesi 1', '2026-12-03', 'Kamis', '07:30', '09:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SDT_20261203_08', 'SESSION', 'Sesi 2', '2026-12-03', 'Kamis', '09:30', '11:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SDT_20261204_09', 'SESSION', 'Sesi 1', '2026-12-04', 'Jumat', '07:30', '09:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SDT_20261204_10', 'SESSION', 'Sesi 2', '2026-12-04', 'Jumat', '09:30', '11:00', 0, '-', 'ALL', '[]'::jsonb),
  ('R_SDT_1', 'ROOM', 'Ruang Ujian SD Tinggi', NULL, NULL, NULL, NULL, 30, 'Khusus SD Kelas 4, 5 & 6', 'ALL', '[]'::jsonb)
ON CONFLICT (id) DO UPDATE SET name=EXCLUDED.name, exam_date=EXCLUDED.exam_date, exam_day=EXCLUDED.exam_day, start_time=EXCLUDED.start_time, end_time=EXCLUDED.end_time, capacity=EXCLUDED.capacity, note=EXCLUDED.note, kelas_akses=EXCLUDED.kelas_akses;

-- Inisialisasi Sesi Ujian Peserta (17 Siswa - Status Siap Ujian)
INSERT INTO public.cbt_sessions (student_id, name, kelas, id_kelas, ruang, status) VALUES
  ('20261104', 'M. FADIL RAMADAN', 'SD Kelas 4', 'KLS-SD-KELAS-4', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261105', 'NAHDATUL SURAHMA', 'SD Kelas 4', 'KLS-SD-KELAS-4', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261106', 'NUR AFIFA TOBIRA', 'SD Kelas 4', 'KLS-SD-KELAS-4', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261107', 'SAPUTRA SEPANG', 'SD Kelas 4', 'KLS-SD-KELAS-4', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261108', 'AKBAR SANY', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261109', 'AL FAJRIN', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261110', 'DINDA HERLINA', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261111', 'MISKA JOHANA LIDAN', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261112', 'MUH. AZZAM NUR WAHID S', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261113', 'MUKJIZAT', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261114', 'SAHRUL', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261115', 'SAVAR TURU SEPANG', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261116', 'SRI NABILA', 'SD Kelas 5', 'KLS-SD-KELAS-5', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261117', 'AMIRA SIRAH', 'SD Kelas 6', 'KLS-SD-KELAS-6', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261118', 'LISTI YANI', 'SD Kelas 6', 'KLS-SD-KELAS-6', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261119', 'M. BASO LAMIR', 'SD Kelas 6', 'KLS-SD-KELAS-6', 'Ruang Ujian SD Tinggi', 'Siap Ujian'),
  ('20261120', 'RISWAN', 'SD Kelas 6', 'KLS-SD-KELAS-6', 'Ruang Ujian SD Tinggi', 'Siap Ujian')
ON CONFLICT (student_id) DO UPDATE SET name=EXCLUDED.name, kelas=EXCLUDED.kelas, id_kelas=EXCLUDED.id_kelas, ruang=EXCLUDED.ruang;
