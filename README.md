# ASAS CBT SRT 68 — SD Tinggi (Kelas 4–6) (V4.5)

Aplikasi CBT khusus jenjang **SD Tinggi (Kelas 4–6)** untuk mempermudah pengawasan Proktor, pemisahan akses siswa, serta rekap nilai Wali Kelas.

## Ringkasan Data Terintegrasi
- **Kelas:** SD Kelas 4, SD Kelas 5, SD Kelas 6 (3 kelas)
- **Jumlah Siswa:** 17 peserta
- **Wali Kelas:** 3 akun
- **Guru:** 15 akun
- **Akun Proktor Khusus:** `proktor.sd` / password `123`
- **Akun Admin:** `admin` / `123` dan `Fajar` / `123`
- **Token Default:** `SDT2026`
- **Jadwal Sesi:** 10 sesi ujian + 1 ruang (`Ruang Ujian SD Tinggi`)
- **Bank Soal:** 12 mata pelajaran (240 butir soal + 21 file gambar)
- **Rumus Penilaian:** `Nilai Akhir = (Total Poin Didapat / Poin Keseluruhan) × 100`

## Cara Deploy (Supabase + Vercel / GitHub)
1. Buat project Supabase khusus untuk **SD Tinggi (Kelas 4–6)** (agar database terpisah dari 3 jenjang lainnya).
2. Buka **Supabase -> Project Settings -> API**, salin `Project URL` dan `anon public key`, lalu masukkan ke baris 5–6 file **`shared-cbt.js`**.
3. Buka **Supabase -> SQL Editor -> New Query**, jalankan berurutan:
   - `supabase-schema.sql`
   - `seed-1-master-1-sd-tinggi.sql`
   - Semua file `seed-2-soal-1-sd-tinggi-bagian-*.sql` (1 file)
4. Unggah seluruh folder ini ke repositori GitHub dan hubungkan ke **Vercel** (1 project Vercel per jenjang).
