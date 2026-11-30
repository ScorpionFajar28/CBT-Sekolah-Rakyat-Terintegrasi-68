// ============================================================================
// shared-cbt.js - Koneksi Cloud Real-Time Vercel <-> Supabase PostgreSQL
// ============================================================================
// ISI KREDENSIAL SUPABASE ANDA DI BAWAH INI (Dari Supabase: Project Settings -> API)
const SUPABASE_URL = 'https://rsjfkfacbxdjiddansam.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJzamZrZmFjYnhkamlkZGFuc2FtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5ODk0NzgsImV4cCI6MjExMTU2NTQ3OH0._0L4GkSWT9T4cIrFVUu0aJ-ty2wGZJNHsfHfmufwk5k';

const CACHE_KEY = 'CBT_SRT68_SD_TINGGI_V4_6';
const CLASSES_META_KEY = 'CBT_SRT68_SD_TINGGI_V4_5_CLASSES';
const IS_CONFIGURED = SUPABASE_URL.startsWith('https://') && !SUPABASE_URL.includes('GANTI-DENGAN');

const DEFAULT_CLASSES_LIST = [{"idKelas": "KLS-SD-KELAS-4", "namaKelas": "SD Kelas 4", "waliKelasUsername": "SD199912112026211013", "waliKelasName": "Syaipul Tahir, S. Pd., Gr.", "keterangan": "SD Kelas Tinggi"}, {"idKelas": "KLS-SD-KELAS-5", "namaKelas": "SD Kelas 5", "waliKelasUsername": "SD200103122025211029", "waliKelasName": "M. Naimul Masykuri, S.Psi., Gr.", "keterangan": "SD Kelas Tinggi"}, {"idKelas": "KLS-SD-KELAS-6", "namaKelas": "SD Kelas 6", "waliKelasUsername": "SD200007242026212005", "waliKelasName": "Dewa Agung Ayu Parwati, S.Pd., Gr.", "keterangan": "SD Kelas Tinggi"}];

const DEFAULT_OFFICIAL_SUBJECTS = ["IPAS", "Informatika SD", "Bahasa Inggris SD", "PJOK SD", "Matematika SD", "KKA SD", "Seni Budaya", "Bahasa Indonesia SD", "Pendidikan Pancasila SD", "Pendidikan Agama Islam SD", "Pendidikan Agama Kristen", "Pendidikan Agama Hindu"];
const DEFAULT_OFFICIAL_SUBJECTS_META = {"IPAS": {"code": "20261102", "level": "SD Tinggi (Kelas 4-6)"}, "Informatika SD": {"code": "20261103", "level": "SD Tinggi (Kelas 4-6)"}, "Bahasa Inggris SD": {"code": "20261105", "level": "SD Tinggi (Kelas 4-6)"}, "PJOK SD": {"code": "20261107", "level": "SD Tinggi (Kelas 4-6)"}, "Matematika SD": {"code": "20261109", "level": "SD Tinggi (Kelas 4-6)"}, "KKA SD": {"code": "20261111", "level": "SD Tinggi (Kelas 4-6)"}, "Seni Budaya": {"code": "20261114", "level": "Semua Jenjang"}, "Bahasa Indonesia SD": {"code": "20261116", "level": "SD Tinggi (Kelas 4-6)"}, "Pendidikan Pancasila SD": {"code": "20261118", "level": "SD Tinggi (Kelas 4-6)"}, "Pendidikan Agama Islam SD": {"code": "20261120", "level": "SD Tinggi (Kelas 4-6)"}, "Pendidikan Agama Kristen": {"code": "20261122", "level": "Semua Jenjang"}, "Pendidikan Agama Hindu": {"code": "20261123", "level": "Semua Jenjang"}};
const DEFAULT_GURU_USERS = [{"id": "USR_GURU_199710282026211032", "username": "199710282026211032", "password": "cbt123", "name": "Fajar Jamal, S.T., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_200103272025212044", "username": "200103272025212044", "password": "cbt123", "name": "Ikha Indawati, S.Pd. Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199810282026211021", "username": "199810282026211021", "password": "cbt123", "name": "Dandi Makmur, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_200007242026212005", "username": "200007242026212005", "password": "cbt123", "name": "Dewa Agung Ayu Parwati, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199804032026211016", "username": "199804032026211016", "password": "cbt124", "name": "Rabyeliya Ari Permana, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_200103122025211029", "username": "200103122025211029", "password": "cbt123", "name": "M. Naimul Masykuri, S.Psi., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_200002012025211054", "username": "200002012025211054", "password": "cbt126", "name": "Muhammad Muchlis Zakki Anwar, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199709172025212107", "username": "199709172025212107", "password": "cbt127", "name": "Septi Dwi Alifah, S.Si., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_200004242025212113", "username": "200004242025212113", "password": "cbt128", "name": "Wahdania Rawiona, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199708282025212127", "username": "199708282025212127", "password": "cbt129", "name": "Irmawati, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199907222026212001", "username": "199907222026212001", "password": "cbt130", "name": "Ine Suari, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199907262025212088", "username": "199907262025212088", "password": "cbt131", "name": "Fitriani, S.Pd., Gr", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199511052025212123", "username": "199511052025212123", "password": "cbt132", "name": "Muallimatun Nisa', S. Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199803072025212097", "username": "199803072025212097", "password": "cbt133", "name": "Marni Marlince Lakapu, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199808152025212103", "username": "199808152025212103", "password": "cbt134", "name": "Anggi Agustin Wahyundari, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}];
const DEFAULT_WALI_USERS = [{"id": "USR_WALI_SD199912112026211013", "username": "SD199912112026211013", "password": "cbt1235", "name": "Syaipul Tahir, S. Pd., Gr.", "role": "Wali Kelas", "kelas": "SD Kelas 4", "idKelas": "KLS-SD-KELAS-4", "sesi": "-", "ruang": "-"}, {"id": "USR_WALI_SD200103122025211029", "username": "SD200103122025211029", "password": "cbt1236", "name": "M. Naimul Masykuri, S.Psi., Gr.", "role": "Wali Kelas", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "sesi": "-", "ruang": "-"}, {"id": "USR_WALI_SD200007242026212005", "username": "SD200007242026212005", "password": "cbt1237", "name": "Dewa Agung Ayu Parwati, S.Pd., Gr.", "role": "Wali Kelas", "kelas": "SD Kelas 6", "idKelas": "KLS-SD-KELAS-6", "sesi": "-", "ruang": "-"}];
const DEFAULT_SISWA_USERS = [{"id": "USR_SISWA_20261104", "username": "20261104", "password": "12345604", "name": "M. FADIL RAMADAN", "role": "Siswa", "kelas": "SD Kelas 4", "idKelas": "KLS-SD-KELAS-4", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261105", "username": "20261105", "password": "12345605", "name": "NAHDATUL SURAHMA", "role": "Siswa", "kelas": "SD Kelas 4", "idKelas": "KLS-SD-KELAS-4", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261106", "username": "20261106", "password": "12345606", "name": "NUR AFIFA TOBIRA", "role": "Siswa", "kelas": "SD Kelas 4", "idKelas": "KLS-SD-KELAS-4", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261107", "username": "20261107", "password": "12345607", "name": "SAPUTRA SEPANG", "role": "Siswa", "kelas": "SD Kelas 4", "idKelas": "KLS-SD-KELAS-4", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261108", "username": "20261108", "password": "12345608", "name": "AKBAR SANY", "role": "Siswa", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261109", "username": "20261109", "password": "12345609", "name": "AL FAJRIN", "role": "Siswa", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261110", "username": "20261110", "password": "12345610", "name": "DINDA HERLINA", "role": "Siswa", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261111", "username": "20261111", "password": "12345611", "name": "MISKA JOHANA LIDAN", "role": "Siswa", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261112", "username": "20261112", "password": "12345612", "name": "MUH. AZZAM NUR WAHID S", "role": "Siswa", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261113", "username": "20261113", "password": "12345613", "name": "MUKJIZAT", "role": "Siswa", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261114", "username": "20261114", "password": "12345614", "name": "SAHRUL", "role": "Siswa", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261115", "username": "20261115", "password": "12345615", "name": "SAVAR TURU SEPANG", "role": "Siswa", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261116", "username": "20261116", "password": "12345616", "name": "SRI NABILA", "role": "Siswa", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261117", "username": "20261117", "password": "12345617", "name": "AMIRA SIRAH", "role": "Siswa", "kelas": "SD Kelas 6", "idKelas": "KLS-SD-KELAS-6", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261118", "username": "20261118", "password": "12345618", "name": "LISTI YANI", "role": "Siswa", "kelas": "SD Kelas 6", "idKelas": "KLS-SD-KELAS-6", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261119", "username": "20261119", "password": "12345619", "name": "M. BASO LAMIR", "role": "Siswa", "kelas": "SD Kelas 6", "idKelas": "KLS-SD-KELAS-6", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}, {"id": "USR_SISWA_20261120", "username": "20261120", "password": "12345620", "name": "RISWAN", "role": "Siswa", "kelas": "SD Kelas 6", "idKelas": "KLS-SD-KELAS-6", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}];
const DEFAULT_PROKTOR_USERS = [{"id": "USR_PROK_SDT", "username": "proktor.sd", "password": "123", "name": "Proktor Ruang SD Tinggi", "role": "Proktor", "kelas": "Pengawas SD Tinggi (Kelas 4–6)", "idKelas": "-", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"}];
const DEFAULT_OFFICIAL_QUESTIONS = [{"id": "Q_20261102_01", "type": "PG", "subject": "IPAS", "text": "Salah satu sifat cahaya adalah…", "mediaType": "none", "mediaUrl": "", "options": ["Merambat berbelok-belok", "Merambat lurus", "Tidak dapat dipantulkan", "Hanya merambat dalam air"], "pairs": [], "answer": "Merambat lurus", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_02", "type": "PG", "subject": "IPAS", "text": "Kita dapat melihat benda karena cahaya…", "mediaType": "none", "mediaUrl": "", "options": ["Masuk ke mata setelah dipantulkan oleh benda", "Berhenti di permukaan benda", "Berubah menjadi bunyi", "Selalu menembus semua benda"], "pairs": [], "answer": "Berhenti di permukaan benda", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_03", "type": "PG", "subject": "IPAS", "text": "Bayangan terbentuk di belakang tubuh ketika kita berdiri dibawah sinar matahari karena cahaya…", "mediaType": "none", "mediaUrl": "", "options": ["Dapat merambat lurus dan terhalang benda", "Selalu menembus benda gelap", "Berubah menjadi panas saja", "Tidak dapat bergerak"], "pairs": [], "answer": "Selalu menembus benda gelap", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_04", "type": "PG", "subject": "IPAS", "text": "Spion kendaraan menggunakan cermin cembung karena cermin ini…", "mediaType": "none", "mediaUrl": "", "options": ["Memperbesar bayangan selalu", "Memiliki bidang pandang lebih luas", "Menghasilkan bayangan terbalik selalu", "Menyerap cahaya"], "pairs": [], "answer": "Memiliki bidang pandang lebih luas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_05", "type": "PG", "subject": "IPAS", "text": "Cermin cekung dapat dimanfaatkan pada…", "mediaType": "none", "mediaUrl": "", "options": ["Spion kendaraan", "Kacamata untuk penderita rabun jauh (miopi)", "Kaca jendela bening", "Layar televisi"], "pairs": [], "answer": "Kacamata untuk penderita rabun jauh (miopi)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_06", "type": "PG", "subject": "IPAS", "text": "Bagian mata yang memberi warna pada mata dan mengatur besar kecilnya pupil adalah…", "mediaType": "none", "mediaUrl": "", "options": ["Retina", "Iris", "Saraf mata", "Kornea"], "pairs": [], "answer": "Iris", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_07", "type": "PG", "subject": "IPAS", "text": "Pupil berfungsi untuk…", "mediaType": "none", "mediaUrl": "", "options": ["Mengatur jumlah cahaya yang masuk ke mata", "Menghasilkan air mata", "Meneruskan bunyi ke otak", "Menggerakkan kelopak mata"], "pairs": [], "answer": "Menghasilkan air mata", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_08", "type": "PG", "subject": "IPAS", "text": "Lensa mata membantu…", "mediaType": "none", "mediaUrl": "", "options": ["Memfokuskan cahaya agar bayangan jatuh pada retina", "Melindungi telinga dari bunyi", "Mengatur warna rambut", "Menghasilkan cahaya sendiri"], "pairs": [], "answer": "Melindungi telinga dari bunyi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_09", "type": "PG", "subject": "IPAS", "text": "Bagian bening di bagian depan mata yang membantu membiaskan cahaya adalah…", "mediaType": "none", "mediaUrl": "", "options": ["Kornea", "Retina", "Saraf optik", "Iris"], "pairs": [], "answer": "Retina", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_10", "type": "PG", "subject": "IPAS", "text": "Seseorang dapat melihat benda dekat dengan jelas, tetapi benda jauh tampak kabur. Gangguan ini disebut…", "mediaType": "none", "mediaUrl": "", "options": ["Rabun dekat (hipermetropi)", "Rabun jauh (miopi)", "Buta warna", "Presbiopi"], "pairs": [], "answer": "Rabun jauh (miopi)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_11", "type": "PG", "subject": "IPAS", "text": "Gangguan penglihatan yang menyebabkan seseorang sulit melihat benda dekat disebut…", "mediaType": "none", "mediaUrl": "", "options": ["Miopi", "Hipermetropi", "Buta warna", "Rabun senja"], "pairs": [], "answer": "Hipermetropi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_12", "type": "PG", "subject": "IPAS", "text": "Kebiasaan yang baik untuk menjaga kesehatan mata adalah…", "mediaType": "none", "mediaUrl": "", "options": ["Membaca ditempat gelap", "Menatap layar dari jarak yang sangat dekat", "Membaca dengan pencahayaan cukup", "Mengucek mata dengan tangan kotor"], "pairs": [], "answer": "Menatap layar dari jarak yang sangat dekat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_13", "type": "PG", "subject": "IPAS", "text": "Bunyi dihasilkan oleh benda yang…", "mediaType": "none", "mediaUrl": "", "options": ["Bergetar", "Diam", "Membeku", "Memantulkan cahaya"], "pairs": [], "answer": "Diam", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_14", "type": "PG", "subject": "IPAS", "text": "Bunyi dapat merambat melalui…", "mediaType": "none", "mediaUrl": "", "options": ["Ruang hampa saja", "Benda padat, cair dan gas", "Cahaya saja", "Ruang kosong tanpa zat perantara"], "pairs": [], "answer": "Benda padat, cair dan gas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_15", "type": "PG", "subject": "IPAS", "text": "Saat menempelkan telinga pada meja, ketukan di ujung meja dapat terdengar karena bunyi merambat melalui…", "mediaType": "none", "mediaUrl": "", "options": ["Benda padat", "Ruang hampa", "Cahaya", "Bayangan"], "pairs": [], "answer": "Ruang hampa", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_16", "type": "PG", "subject": "IPAS", "text": "Hewan yang memakan tumbuhan disebut herbivora. Berikut ini yang termasuk hewan herbivora adalah ....", "mediaType": "image", "mediaUrl": "assets/soal/20261102/image3.jpg", "options": ["Harimau", "Kambing", "Elang", "Ular"], "pairs": [], "answer": "Kambing", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_17", "type": "PG", "subject": "IPAS", "text": "Hewan yang memperoleh makanan dengan memangsa hewan lain adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Sapi", "Kelinci", "Singa", "Kambing"], "pairs": [], "answer": "Kelinci", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_18", "type": "PG", "subject": "IPAS", "text": "Dalam rantai makanan, tumbuhan hijau disebut produsen karena ....", "mediaType": "none", "mediaUrl": "", "options": ["Memakan hewan lain", "Dapat membuat makanan sendiri", "Menguraikan bangkai hewan", "Selalu hidup di dalam tanah"], "pairs": [], "answer": "Dapat membuat makanan sendiri", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_19", "type": "PG", "subject": "IPAS", "text": "Berikut ini yang termasuk makhluk hidup sebagai konsumen adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Rumput", "Padi", "Pohon mangga", "Belalang"], "pairs": [], "answer": "Padi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_20", "type": "PG", "subject": "IPAS", "text": "Jamur dan bakteri memiliki peran penting dalam ekosistem, yaitu sebagai ....", "mediaType": "none", "mediaUrl": "", "options": ["Produsen", "Konsumen tingkat pertama", "Dekomposer", "Pemangsa"], "pairs": [], "answer": "Konsumen tingkat pertama", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_21", "type": "PG", "subject": "IPAS", "text": "Perhatikan ilustrasi berikut!<br>Seekor kelinci sedang memakan rumput. Berdasarkan gambar tersebut, kelinci termasuk hewan ....", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0001.jpg", "options": ["Herbivora", "Karnivora", "Omnivora", "Dekomposer"], "pairs": [], "answer": "Karnivora", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_22", "type": "PG", "subject": "IPAS", "text": "Di sebuah sawah terdapat padi, belalang, katak, dan ular. Makhluk hidup yang berperan sebagai produsen adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Katak", "Ular", "Belalang", "Padi"], "pairs": [], "answer": "Ular", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_23", "type": "PG", "subject": "IPAS", "text": "Perhatikan makhluk hidup berikut!<br>Belalang memakan daun tumbuhan untuk memperoleh energi. Dalam rantai makanan, belalang berperan sebagai ....", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0002.jpg", "options": ["Produsen", "Konsumen tingkat pertama", "Dekomposer", "Pengurai"], "pairs": [], "answer": "Konsumen tingkat pertama", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_24", "type": "PG", "subject": "IPAS", "text": "Perhatikan makhluk hidup berikut:<br>Urutan rantai makanan yang benar adalah ....", "mediaType": "image", "mediaUrl": "assets/soal/20261102/image1.jpg", "options": ["Padi", "Tikus", "Ular", "Elang"], "pairs": [], "answer": "Tikus", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_25", "type": "PG", "subject": "IPAS", "text": "Dalam rantai makanan: rumput → belalang → katak → ular, makhluk hidup yang dimakan oleh katak adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Rumput", "Belalang", "Ular", "Jamur"], "pairs": [], "answer": "Belalang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_26", "type": "PG", "subject": "IPAS", "text": "Di suatu padang rumput terjadi kekeringan sehingga jumlah rumput berkurang drastis. Di tempat tersebut terdapat belalang yang memakan rumput dan katak yang memakan belalang.<br>Apa kemungkinan yang terjadi jika rumput semakin sedikit?", "mediaType": "none", "mediaUrl": "", "options": ["Jumlah belalang dapat menurun karena kekurangan makanan.", "Jumlah belalang pasti bertambah banyak.", "Jumlah katak tidak akan terpengaruh.", "Semua hewan berubah menjadi produsen."], "pairs": [], "answer": "Jumlah belalang pasti bertambah banyak.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_27", "type": "PG", "subject": "IPAS", "text": "Perhatikan rantai makanan berikut!<br>Rumput → Belalang → Katak → Ular → Elang<br>Jika jumlah katak berkurang secara drastis, kemungkinan yang terjadi adalah ....", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0003.jpg", "options": ["Jumlah belalang dapat meningkat.", "Jumlah rumput langsung habis karena dimakan ular.", "Jumlah belalang pasti menghilang.", "Jumlah rumput tidak mungkin berubah."], "pairs": [], "answer": "Jumlah rumput langsung habis karena dimakan ular.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_28", "type": "PG", "subject": "IPAS", "text": "Bayangkan dalam suatu lingkungan tidak terdapat jamur dan bakteri pengurai. Banyak daun kering dan bangkai hewan menumpuk di tanah.<br>Apa akibat yang paling mungkin terjadi?", "mediaType": "none", "mediaUrl": "", "options": ["Semua tumbuhan langsung tumbuh lebih subur.", "Tidak ada lagi makhluk hidup yang membutuhkan makanan.", "Sisa makhluk hidup sulit terurai sehingga unsur hara tidak kembali ke tanah dengan baik.", "Semua hewan berubah menjadi pengurai."], "pairs": [], "answer": "Tidak ada lagi makhluk hidup yang membutuhkan makanan.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_29", "type": "PG", "subject": "IPAS", "text": "Sekelompok peserta didik mengamati ekosistem sawah. Mereka menemukan padi, tikus, ular, dan elang.<br>Kelompok tersebut membuat empat diagram rantai makanan. Diagram yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Tikus → Padi → Ular → Elang", "Padi → Tikus → Ular → Elang", "Elang → Ular → Tikus → Padi", "Ular → Elang → Padi → Tikus"], "pairs": [], "answer": "Padi → Tikus → Ular → Elang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261102_30", "type": "PG", "subject": "IPAS", "text": "Di sebuah sawah, petani menggunakan racun secara berlebihan untuk membunuh semua ular karena dianggap mengganggu. Padahal, ular memakan tikus yang merusak tanaman padi.<br>Menurut pendapatmu, tindakan yang paling tepat untuk menjaga keseimbangan ekosistem sawah adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Membunuh semua hewan yang ada di sawah.", "Menggunakan racun sebanyak mungkin.", "Membiarkan tikus berkembang biak tanpa pengendalian.", "Menjaga keberadaan ular sebagai pemangsa alami tikus dan mengendalikan hama secara bijaksana."], "pairs": [], "answer": "Menggunakan racun sebanyak mungkin.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_01", "type": "PG", "subject": "PJOK SD", "text": "Gerakan yang menyebabkan tubuh berpindah dari satu tempat ke tempat lain disebut gerak ....", "mediaType": "none", "mediaUrl": "", "options": ["nonlokomotor", "lokomotor", "manipulatif", "diam"], "pairs": [], "answer": "lokomotor", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_02", "type": "PG", "subject": "PJOK SD", "text": "Contoh pasangan gerakan lokomotor yang benar adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mengayun dan memutar lengan", "menekuk siku dan meliukkan badan", "berjalan dan berlari", "membungkuk dan meregangkan tangan"], "pairs": [], "answer": "berjalan dan berlari", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_03", "type": "PG", "subject": "PJOK SD", "text": "Saat melompat ke depan dengan tolakan satu kaki, tumpuan dilakukan menggunakan ....", "mediaType": "none", "mediaUrl": "", "options": ["satu kaki", "kedua tangan", "punggung", "kedua kaki bersamaan"], "pairs": [], "answer": "satu kaki", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_04", "type": "PG", "subject": "PJOK SD", "text": "Saat meloncat menggunakan kedua kaki, tolakan dilakukan dengan ....", "mediaType": "none", "mediaUrl": "", "options": ["satu tangan", "satu kaki", "kedua tangan", "kedua kaki secara bersamaan"], "pairs": [], "answer": "kedua kaki secara bersamaan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_05", "type": "PG", "subject": "PJOK SD", "text": "Setelah melompat melewati rintangan rendah, cara mendarat yang aman adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mendarat dengan lutut lurus dan kaku", "mendarat sambil menutup mata", "mendarat dengan kedua kaki dan lutut sedikit ditekuk", "mendarat sambil mendorong teman"], "pairs": [], "answer": "mendarat dengan kedua kaki dan lutut sedikit ditekuk", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_06", "type": "PG", "subject": "PJOK SD", "text": "Sebelum melakukan latihan berlari dan melompat, sebaiknya kita ....", "mediaType": "none", "mediaUrl": "", "options": ["melakukan pemanasan", "langsung berlari secepat-cepatnya", "duduk diam sampai lelah", "langsung melakukan pendinginan"], "pairs": [], "answer": "melakukan pemanasan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_07", "type": "PG", "subject": "PJOK SD", "text": "Gerakan berjalan yang dilanjutkan dengan berlari termasuk ....", "mediaType": "none", "mediaUrl": "", "options": ["gerak manipulatif", "kombinasi gerak lokomotor", "gerak nonlokomotor", "gerak tanpa perpindahan"], "pairs": [], "answer": "kombinasi gerak lokomotor", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_08", "type": "PG", "subject": "PJOK SD", "text": "Saat berlari melewati lintasan yang berbelok-belok, siswa harus ....", "mediaType": "none", "mediaUrl": "", "options": ["terus berlari lurus", "berhenti di setiap belokan", "berlari dengan mata tertutup", "mengubah arah sesuai lintasan"], "pairs": [], "answer": "mengubah arah sesuai lintasan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_09", "type": "PG", "subject": "PJOK SD", "text": "Latihan berlari bolak-balik dapat membantu meningkatkan ....", "mediaType": "none", "mediaUrl": "", "options": ["kemampuan menahan napas", "kelenturan jari", "kelincahan bergerak", "kemampuan duduk diam"], "pairs": [], "answer": "kelincahan bergerak", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_10", "type": "PG", "subject": "PJOK SD", "text": "Berjalan sambil mengangkat lutut tinggi-tinggi merupakan ....", "mediaType": "none", "mediaUrl": "", "options": ["variasi gerak berjalan", "gerak melempar benda", "gerak memutar pinggang", "gerak bergantung"], "pairs": [], "answer": "variasi gerak berjalan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_11", "type": "PG", "subject": "PJOK SD", "text": "Ketika akan melompat melewati rintangan, hal yang perlu diperhatikan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["warna sepatu teman", "jarak dan tinggi rintangan", "jumlah penonton di lapangan", "suara musik di sekitar"], "pairs": [], "answer": "jarak dan tinggi rintangan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_12", "type": "PG", "subject": "PJOK SD", "text": "Urutan yang benar saat berlari lalu melompat melewati tali adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mendarat – berlari – melayang – menolak", "melayang – mendarat – berlari – menolak", "menolak – mendarat – berlari – melayang", "berlari – menolak – melayang – mendarat"], "pairs": [], "answer": "berlari – menolak – melayang – mendarat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_13", "type": "PG", "subject": "PJOK SD", "text": "Ketika bersiap mendarat setelah melompat, pandangan sebaiknya diarahkan ke ....", "mediaType": "none", "mediaUrl": "", "options": ["depan, menuju tempat pendaratan", "belakang tubuh", "langit sambil menutup mata", "arah yang berlawanan dengan lompatan"], "pairs": [], "answer": "depan, menuju tempat pendaratan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_14", "type": "PG", "subject": "PJOK SD", "text": "Jika seorang teman masih melewati lintasan rintangan, kita sebaiknya ....", "mediaType": "none", "mediaUrl": "", "options": ["segera menyusul dari belakang", "mendorongnya agar lebih cepat", "menunggu giliran dengan menjaga jarak", "berlari memotong lintasan teman"], "pairs": [], "answer": "menunggu giliran dengan menjaga jarak", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_15", "type": "PG", "subject": "PJOK SD", "text": "Gerakan berlari, kemudian melompat untuk melewati tali termasuk ....", "mediaType": "none", "mediaUrl": "", "options": ["kombinasi gerak nonlokomotor", "kombinasi gerak lokomotor", "gerak manipulatif dengan bola", "gerak diam di tempat"], "pairs": [], "answer": "kombinasi gerak lokomotor", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_16", "type": "PG", "subject": "PJOK SD", "text": "Gerakan yang dilakukan tanpa berpindah tempat disebut gerak ....", "mediaType": "none", "mediaUrl": "", "options": ["lokomotor", "manipulatif", "berpindah arah", "nonlokomotor"], "pairs": [], "answer": "nonlokomotor", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_17", "type": "PG", "subject": "PJOK SD", "text": "Mengayunkan kedua lengan ke depan dan ke belakang sambil berdiri di tempat termasuk gerak ....", "mediaType": "none", "mediaUrl": "", "options": ["nonlokomotor", "lokomotor", "berlari", "meloncat"], "pairs": [], "answer": "nonlokomotor", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_18", "type": "PG", "subject": "PJOK SD", "text": "Saat mengayunkan lengan sejajar bahu, bagian tubuh yang terutama digerakkan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["lutut", "telapak kaki", "lengan", "pergelangan kaki"], "pairs": [], "answer": "lengan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_19", "type": "PG", "subject": "PJOK SD", "text": "Contoh gerakan meliukkan badan yang benar adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["berlari mengelilingi lapangan", "menggerakkan badan ke kiri dan kanan dengan perlahan", "menendang bola ke gawang", "melompat sejauh-jauhnya"], "pairs": [], "answer": "menggerakkan badan ke kiri dan kanan dengan perlahan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_20", "type": "PG", "subject": "PJOK SD", "text": "Ketika memutar pinggang tanpa melangkah, jenis gerak yang dilakukan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["berlari", "berjalan", "meloncat", "nonlokomotor"], "pairs": [], "answer": "nonlokomotor", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_21", "type": "PG", "subject": "PJOK SD", "text": "Permainan kooperatif membantu mengurangi dampak negatif dari aspek ….", "mediaType": "none", "mediaUrl": "", "options": ["Kebersamaan", "kesehatan jasmani", "kompetisi yang berlebihan", "kelincahan tubuh"], "pairs": [], "answer": "kompetisi yang berlebihan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_22", "type": "PG", "subject": "PJOK SD", "text": "Aktivitas keseimbangan sikap lilin dibuat atau dimulai dari sikap semula yaitu ....", "mediaType": "none", "mediaUrl": "", "options": ["berdiri tegak satu kaki", "tidur telungkup di lantai", "tidur telentang di matras", "duduk bersila rileks"], "pairs": [], "answer": "tidur telentang di matras", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_23", "type": "PG", "subject": "PJOK SD", "text": "Saat melakukan sikap lilin, bagian tubuh yang berfungsi membantu menyangga badan dan menjaga keseimbangan di atas matras adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["kedua lengan dan tangan", "kepala bagian atas", "jari-jari kaki kanan", "lutut yang ditekuk"], "pairs": [], "answer": "kedua lengan dan tangan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_24", "type": "PG", "subject": "PJOK SD", "text": "Jika siswa sudah mampu melakukan sikap lilin dasar, tantangan berikutnya yang dapat dilakukan untuk melatih keseimbangan adalah ….", "mediaType": "none", "mediaUrl": "", "options": ["memejamkan mata selama satu jam", "mengangkat panggul lebih tinggi hingga posisi badan lurus ke atas", "melompat tinggi ke udara", "berguling ke arah depan dengan cepat"], "pairs": [], "answer": "mengangkat panggul lebih tinggi hingga posisi badan lurus ke atas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_25", "type": "PG", "subject": "PJOK SD", "text": "Di dalam olahraga bela diri pencak silat terdapat dua jenis gerak dasar utama, yaitu ....", "mediaType": "none", "mediaUrl": "", "options": ["gerak lokomotor dan nonlokomotor", "gerak target dan gerak net", "gerak melayang dan gerak tenggelam", "gerak lambat dan gerak kaku"], "pairs": [], "answer": "gerak lokomotor dan nonlokomotor", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_26", "type": "PG", "subject": "PJOK SD", "text": "Aktivitas melompat yang dilakukan menggunakan kedua kaki yang terbuka lebar dinamakan ….", "mediaType": "none", "mediaUrl": "", "options": ["lompat jauh gaya menggantung", "loncat harimau depan", "lompat tali perorangan", "lompat kangkang"], "pairs": [], "answer": "lompat kangkang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_27", "type": "PG", "subject": "PJOK SD", "text": "Alat bantu utama yang digunakan untuk menumpu dan mendarat dalam aktivitas lompat kangkang secara aman adalah ….", "mediaType": "none", "mediaUrl": "", "options": ["tali karet dan net voli", "tongkat kayu dan bola kasti", "balok titian dan gawang kecil", "bangku/peti lompat dan matras"], "pairs": [], "answer": "bangku/peti lompat dan matras", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_28", "type": "PG", "subject": "PJOK SD", "text": "Posisi kaki tertentu sebagai dasar tumpuan untuk melakukan sikap dan gerakan bela diri pencak silat dinamakan ….", "mediaType": "none", "mediaUrl": "", "options": ["sikap tegak dua", "sikap kuda-kuda", "pukulan lurus depan", "tangkisan atas kepala"], "pairs": [], "answer": "sikap kuda-kuda", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_29", "type": "PG", "subject": "PJOK SD", "text": "Gerakan akhir setelah melewati rintangan pada lompat kangkang dilakukan dengan mendarat menggunakan kedua kaki disertai lutut yang ....", "mediaType": "none", "mediaUrl": "", "options": ["diluruskan dengan kaku", "mengeper untuk meredam benturan", "ditekuk hingga duduk di lantai", "disilangkan ke arah kanan"], "pairs": [], "answer": "mengeper untuk meredam benturan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261107_30", "type": "PG", "subject": "PJOK SD", "text": "Rangkaian gerakan senam ketangkasan yang menggabungkan tiga unsur gerakan sekaligus adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["jalan biasa, langkah rapat, dan ayunan satu lengan", "sikap kapal terbang, lompat kangkang, dan berguling ke samping", "sikap lilin, pukulan lurus, dan tendangan depan", "elakan hadap, tangkisan atas, dan kuda-kuda depan<br><i>— SELAMAT MENGERJAKAN —</i><br><b>LAMPIRAN KHUSUS GURU</b>"], "pairs": [], "answer": "sikap kapal terbang, lompat kangkang, dan berguling ke samping", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_01", "type": "PG", "subject": "Matematika SD", "text": "Lambang bilangan dari delapan ribu tiga ratus dua puluh lima adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["8.235", "8.325", "8.352", "8.523"], "pairs": [], "answer": "8.325", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_02", "type": "PG", "subject": "Matematika SD", "text": "Nilai angka 7 pada bilangan 7.456 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["7", "70", "700", "7.000"], "pairs": [], "answer": "7.000", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_03", "type": "PG", "subject": "Matematika SD", "text": "Bilangan terbesar di bawah ini adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["6.789", "6.879", "6.798", "6.897"], "pairs": [], "answer": "6.897", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_04", "type": "PG", "subject": "Matematika SD", "text": "Urutan bilangan dari yang terkecil adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["2.450, 2.405, 2.540, 2.504", "2.405, 2.450, 2.504, 2.540", "2.540, 2.504, 2.450, 2.405", "2.504, 2.540, 2.405, 2.450"], "pairs": [], "answer": "2.405, 2.450, 2.504, 2.540", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_05", "type": "PG", "subject": "Matematika SD", "text": "Hasil dari 3.475 + 2.315 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["5.680", "5.780", "5.790", "5.890"], "pairs": [], "answer": "5.780", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_06", "type": "PG", "subject": "Matematika SD", "text": "Hasil dari 9.000 − 4.275 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["4.625", "4.725", "4.825", "4.925"], "pairs": [], "answer": "4.725", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_07", "type": "PG", "subject": "Matematika SD", "text": "Hasil dari 125 × 8 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["800", "900", "1.000", "1.200"], "pairs": [], "answer": "1.000", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_08", "type": "PG", "subject": "Matematika SD", "text": "Hasil dari 8.400 : 7 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["1.100", "1.200", "1.300", "1.400"], "pairs": [], "answer": "1.200", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_09", "type": "PG", "subject": "Matematika SD", "text": "Berikut ini yang merupakan faktor dari 24 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["5", "7", "8", "10"], "pairs": [], "answer": "8", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_10", "type": "PG", "subject": "Matematika SD", "text": "Kelipatan 6 yang kelima adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["24", "30", "36", "42"], "pairs": [], "answer": "30", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_11", "type": "PG", "subject": "Matematika SD", "text": "Bilangan yang merupakan faktor dari 36 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["5", "7", "9", "11"], "pairs": [], "answer": "9", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_12", "type": "PG", "subject": "Matematika SD", "text": "Berikut ini yang merupakan bilangan prima adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["9", "13", "15", "21"], "pairs": [], "answer": "13", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_13", "type": "PG", "subject": "Matematika SD", "text": "Faktor persekutuan dari 12 dan 18 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["1, 2, 3, 6", "1, 2, 4, 6", "2, 3, 6, 9", "1, 3, 5, 6"], "pairs": [], "answer": "1, 2, 3, 6", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_14", "type": "PG", "subject": "Matematika SD", "text": "Kelipatan persekutuan terkecil dari 4 dan 6 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["8", "10", "12", "24"], "pairs": [], "answer": "12", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_15", "type": "PG", "subject": "Matematika SD", "text": "FPB dari 16 dan 24 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["4", "6", "8", "12"], "pairs": [], "answer": "8", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_16", "type": "PG", "subject": "Matematika SD", "text": "KPK dari 5 dan 8 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["20", "30", "35", "40"], "pairs": [], "answer": "40", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_17", "type": "PG", "subject": "Matematika SD", "text": "FPB dari 30 dan 45 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["5", "10", "15", "20"], "pairs": [], "answer": "15", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_18", "type": "PG", "subject": "Matematika SD", "text": "KPK dari 6 dan 9 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["18", "24", "36", "54"], "pairs": [], "answer": "18", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_19", "type": "PG", "subject": "Matematika SD", "text": "Ibu memiliki 24 apel dan 36 jeruk. Buah tersebut akan dimasukkan ke dalam beberapa kantong dengan jumlah setiap jenis buah sama banyak. Jumlah kantong terbanyak yang dapat dibuat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["6 kantong", "8 kantong", "12 kantong", "18 kantong"], "pairs": [], "answer": "12 kantong", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_20", "type": "PG", "subject": "Matematika SD", "text": "Lampu merah menyala setiap 4 menit sekali dan lampu hijau menyala setiap 6 menit sekali. Jika keduanya menyala bersama sekarang, keduanya akan menyala bersama lagi setelah ....", "mediaType": "none", "mediaUrl": "", "options": ["8 menit", "10 menit", "12 menit", "24 menit"], "pairs": [], "answer": "12 menit", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_21", "type": "PG", "subject": "Matematika SD", "text": "Pak Andi memiliki 40 pensil dan 60 buku. Barang-barang tersebut akan dibagikan kepada beberapa anak dengan jumlah yang sama. Jumlah anak paling banyak yang dapat menerima pembagian tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["10 anak", "15 anak", "20 anak", "30 anak"], "pairs": [], "answer": "20 anak", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_22", "type": "PG", "subject": "Matematika SD", "text": "KPK dari 12 dan 15 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["30", "45", "60", "90"], "pairs": [], "answer": "60", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_23", "type": "PG", "subject": "Matematika SD", "text": "Perhatikan gambar berikut!<br>Bagian yang diarsir menunjukkan pecahan …….", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0009.jpg", "options": ["<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">1</span><span class=\"cbt-frac-den\">2</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">1</span><span class=\"cbt-frac-den\">3</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">1</span><span class=\"cbt-frac-den\">4</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">3</span><span class=\"cbt-frac-den\">4</span></span>"], "pairs": [], "answer": "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">1</span><span class=\"cbt-frac-den\">4</span></span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_24", "type": "PG", "subject": "Matematika SD", "text": "Perhatikan gambar berikut!<br>Berapa bagian yang diarsir dari seluruh gambar?", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0010.jpg", "options": ["<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">2</span><span class=\"cbt-frac-den\">5</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">3</span><span class=\"cbt-frac-den\">5</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">4</span><span class=\"cbt-frac-den\">5</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">5</span><span class=\"cbt-frac-den\">3</span></span>"], "pairs": [], "answer": "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">3</span><span class=\"cbt-frac-den\">5</span></span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_25", "type": "PG", "subject": "Matematika SD", "text": "Perhatikan gambar berikut!<br>Gambar manakah yang menunjukkan pecahan  <span class=\"cbt-frac\"><span class=\"cbt-frac-num\">1</span><span class=\"cbt-frac-den\">2</span></span> ?", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0011.jpg", "options": ["Gambar A", "Gambar B", "Gambar C", "Semua gambar"], "pairs": [], "answer": "Gambar A", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_26", "type": "PG", "subject": "Matematika SD", "text": "Perhatikan gambar berikut!<br>Gambar berikut menunjukkan sebuah kue yang di bagi menjadi 4 bagian sama besar.<br>Pecahan bagian kue yang diarsir adalah …….", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0012.jpg", "options": ["<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">1</span><span class=\"cbt-frac-den\">4</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">2</span><span class=\"cbt-frac-den\">4</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">3</span><span class=\"cbt-frac-den\">4</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">4</span><span class=\"cbt-frac-den\">4</span></span>"], "pairs": [], "answer": "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">2</span><span class=\"cbt-frac-den\">4</span></span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_27", "type": "PG", "subject": "Matematika SD", "text": "Perhatikan gambar berikut!<br>Bagian yang di arsir pada gambar berikut adalah …..", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0013.jpg", "options": ["<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">1</span><span class=\"cbt-frac-den\">7</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">2</span><span class=\"cbt-frac-den\">7</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">3</span><span class=\"cbt-frac-den\">7</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">5</span><span class=\"cbt-frac-den\">7</span></span>"], "pairs": [], "answer": "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">2</span><span class=\"cbt-frac-den\">7</span></span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_28", "type": "PG", "subject": "Matematika SD", "text": "Perhatikan gambar berikut!<br>Gambar menunjukkan bagian kue yang tersisa setelah dimakan.<br>pecahan kue yang tersisa adalah ……", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0014.jpg", "options": ["<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">2</span><span class=\"cbt-frac-den\">6</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">3</span><span class=\"cbt-frac-den\">6</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">4</span><span class=\"cbt-frac-den\">6</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">5</span><span class=\"cbt-frac-den\">6</span></span>"], "pairs": [], "answer": "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">4</span><span class=\"cbt-frac-den\">6</span></span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_29", "type": "PG", "subject": "Matematika SD", "text": "Perhatikan gambar berikut!<br>Gambar A dan B menunjukkan bagian yang di arsir.<br>Kedua gambar menunjukkan pecahan yang …..", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0015.jpg", "options": ["berbeda", "sama besar", "lebih besar A", "lebih besar B"], "pairs": [], "answer": "sama besar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261109_30", "type": "PG", "subject": "Matematika SD", "text": "Perhatikan gambar berikut!<br>Sebuah coklat dibagi menjadi 8 bagian sama besar. Bagian yang di arsir adalah …", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0016.jpg", "options": ["<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">3</span><span class=\"cbt-frac-den\">8</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">4</span><span class=\"cbt-frac-den\">8</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">5</span><span class=\"cbt-frac-den\">8</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">6</span><span class=\"cbt-frac-den\">8</span></span>"], "pairs": [], "answer": "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">5</span><span class=\"cbt-frac-den\">8</span></span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_01", "type": "PG", "subject": "Seni Budaya", "text": "Seni rupa merupakan karya seni yang dapat dinikmati melalui indra ....", "mediaType": "none", "mediaUrl": "", "options": ["pendengaran dan penciuman", "penglihatan dan memiliki nilai keindahan", "perasa dan pendengaran", "penciuman dan peraba"], "pairs": [], "answer": "penglihatan dan memiliki nilai keindahan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_02", "type": "PG", "subject": "Seni Budaya", "text": "Unsur seni rupa yang merupakan bagian paling kecil dan menjadi awal terbentuknya garis adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["bidang", "warna", "titik", "tekstur"], "pairs": [], "answer": "titik", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_03", "type": "PG", "subject": "Seni Budaya", "text": "Kumpulan titik yang memanjang dan memiliki arah tertentu disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["garis", "bidang", "bentuk", "ruang"], "pairs": [], "answer": "garis", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_04", "type": "PG", "subject": "Seni Budaya", "text": "Berikut ini yang termasuk unsur seni rupa adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["keseimbangan", "kesatuan", "penekanan", "tekstur"], "pairs": [], "answer": "tekstur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_05", "type": "PG", "subject": "Seni Budaya", "text": "Permukaan benda yang memberikan kesan kasar, halus, atau licin disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["warna", "tekstur", "bidang", "bentuk"], "pairs": [], "answer": "tekstur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_06", "type": "PG", "subject": "Seni Budaya", "text": "Prinsip seni rupa yang menunjukkan pengulangan unsur secara teratur sehingga menghasilkan kesan gerak dan irama disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["proporsi", "kesatuan", "ritme", "penekanan"], "pairs": [], "answer": "ritme", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_07", "type": "PG", "subject": "Seni Budaya", "text": "Contoh penerapan ritme dalam kehidupan sehari-hari adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["sebuah meja tanpa hiasan", "susunan ubin lantai yang memiliki pola berulang", "sebuah gelas bening", "sebuah batu yang tidak beraturan"], "pairs": [], "answer": "susunan ubin lantai yang memiliki pola berulang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_08", "type": "PG", "subject": "Seni Budaya", "text": "Pengulangan bentuk, garis, warna, dan ukuran secara teratur dapat menciptakan ....", "mediaType": "none", "mediaUrl": "", "options": ["ritme", "kerusakan", "ketidakteraturan", "kekacauan"], "pairs": [], "answer": "ritme", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_09", "type": "PG", "subject": "Seni Budaya", "text": "Langkah pertama dalam strategi menciptakan gambar dengan ritme adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["memilih warna", "membuat sketsa", "mengamati objek di sekitar", "menyusun pola pengulangan"], "pairs": [], "answer": "mengamati objek di sekitar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_10", "type": "PG", "subject": "Seni Budaya", "text": "Karya seni yang menggunakan prinsip ritme adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["motif batik yang berulang", "kertas kosong", "gambar tanpa pola", "benda yang tidak memiliki hiasan"], "pairs": [], "answer": "motif batik yang berulang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_11", "type": "PG", "subject": "Seni Budaya", "text": "Perbandingan ukuran antara satu bagian dengan bagian lainnya agar terlihat sesuai dan serasi disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["komposisi", "proporsi", "tekstur", "ritme"], "pairs": [], "answer": "proporsi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_12", "type": "PG", "subject": "Seni Budaya", "text": "Cara menyusun atau menata objek dalam bidang gambar agar terlihat seimbang, rapi, dan menarik disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["komposisi", "proporsi", "garis", "bentuk"], "pairs": [], "answer": "komposisi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_13", "type": "PG", "subject": "Seni Budaya", "text": "Dalam menggambar pohon, ukuran batang dan daun harus disesuaikan agar terlihat ....", "mediaType": "none", "mediaUrl": "", "options": ["berbeda warna", "tidak beraturan", "proporsional", "berantakan"], "pairs": [], "answer": "proporsional", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_14", "type": "PG", "subject": "Seni Budaya", "text": "Komposisi yang menempatkan objek sama atau hampir sama pada kedua sisi disebut komposisi ....", "mediaType": "none", "mediaUrl": "", "options": ["asimetris", "simetris", "terpusat", "bebas"], "pairs": [], "answer": "simetris", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_15", "type": "PG", "subject": "Seni Budaya", "text": "Komposisi yang menempatkan objek utama di bagian tengah sehingga menjadi pusat perhatian disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["komposisi simetris", "komposisi asimetris", "komposisi terpusat", "komposisi acak"], "pairs": [], "answer": "komposisi terpusat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_16", "type": "PG", "subject": "Seni Budaya", "text": "Komposisi yang menggunakan objek berbeda tetapi tetap terlihat seimbang disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["simetris", "asimetris", "terpusat", "tidak beraturan"], "pairs": [], "answer": "asimetris", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_17", "type": "PG", "subject": "Seni Budaya", "text": "Salah satu cara menciptakan keseimbangan visual dalam menggambar adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["meletakkan semua objek di satu sisi", "menggunakan ukuran objek secara sembarangan", "mengatur ukuran objek agar sesuai", "menghilangkan semua objek utama"], "pairs": [], "answer": "mengatur ukuran objek agar sesuai", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_18", "type": "PG", "subject": "Seni Budaya", "text": "Langkah pertama dalam menggambar objek sederhana dengan memperhatikan proporsi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["menghapus gambar", "memberikan warna", "mengamati bentuk objek dengan teliti", "menambahkan hiasan"], "pairs": [], "answer": "mengamati bentuk objek dengan teliti", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_19", "type": "PG", "subject": "Seni Budaya", "text": "Makrame merupakan seni membuat karya dengan cara ....", "mediaType": "none", "mediaUrl": "", "options": ["melukis menggunakan cat air", "mengikat atau menyimpulkan tali", "memotong kertas menjadi bentuk tertentu", "menyusun batu menjadi gambar"], "pairs": [], "answer": "mengikat atau menyimpulkan tali", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_20", "type": "PG", "subject": "Seni Budaya", "text": "Berikut ini yang merupakan contoh produk karya seni makrame adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["lukisan pemandangan", "vas bunga dari tanah liat", "gantungan pot tanaman", "patung dari kayu"], "pairs": [], "answer": "gantungan pot tanaman", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_21", "type": "PG", "subject": "Seni Budaya", "text": "Simpul yang merupakan simpul awal dalam proses pembuatan makrame disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["simpul ganda", "simpul kepala", "simpul tunggal", "simpul mati"], "pairs": [], "answer": "simpul kepala", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_22", "type": "PG", "subject": "Seni Budaya", "text": "Proses pembuatan simpul tunggal diawali dengan simpul kepala dan variasinya dapat diputar ke arah ....", "mediaType": "none", "mediaUrl": "", "options": ["atas dan bawah", "depan dan belakang", "kiri dan kanan", "dalam dan luar"], "pairs": [], "answer": "kiri dan kanan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_23", "type": "PG", "subject": "Seni Budaya", "text": "Berikut ini yang termasuk bahan utama dalam pembuatan makrame adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["cat air", "tali katun", "kertas gambar", "pensil warna"], "pairs": [], "answer": "tali katun", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_24", "type": "PG", "subject": "Seni Budaya", "text": "Alat yang digunakan untuk memotong tali saat membuat makrame adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["penggaris", "kuas", "gunting", "pensil"], "pairs": [], "answer": "gunting", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_25", "type": "PG", "subject": "Seni Budaya", "text": "Bahan pelengkap yang dapat digunakan dalam pembuatan karya makrame adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["manik-manik", "cat minyak", "krayon", "spidol"], "pairs": [], "answer": "manik-manik", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_26", "type": "PG", "subject": "Seni Budaya", "text": "<b>Alfajrin</b><b> membuat gambar taman. Ia menggambar dua pohon dengan ukuran yang sama di sisi kiri dan kanan rumah. Susunan tersebut membuat gambar terlihat seimbang. Prinsip komposisi yang digunakan </b><b>Alfajrin</b><b> adalah ....</b>", "mediaType": "none", "mediaUrl": "", "options": ["asimetris", "simetris", "terpusat", "ritme"], "pairs": [], "answer": "simetris", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_27", "type": "PG", "subject": "Seni Budaya", "text": "<b>Azzam</b><b> ingin membuat gambar hiasan dengan pola daun yang berulang. Namun, ia menggambar daun dengan jarak yang tidak teratur sehingga hasilnya terlihat kurang rapi. Hal yang sebaiknya dilakukan </b><b>Azzam</b><b> adalah ....</b>", "mediaType": "none", "mediaUrl": "", "options": ["menghapus seluruh gambar dan menggantinya dengan warna hitam", "memperbesar semua gambar daun", "mengatur pengulangan bentuk dan jarak daun secara teratur", "menggambar daun dengan bentuk berbeda-beda tanpa pola"], "pairs": [], "answer": "mengatur pengulangan bentuk dan jarak daun secara teratur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_28", "type": "PG", "subject": "Seni Budaya", "text": "<b>Fadil</b><b> ingin menggambar sebuah meja dan gelas yang berada di atasnya. Ia menggambar gelas lebih besar daripada meja sehingga terlihat tidak sesuai dengan keadaan sebenarnya. Kesalahan yang dilakukan </b><b>Fadil</b><b> berkaitan dengan prinsip ....</b>", "mediaType": "none", "mediaUrl": "", "options": ["ritme", "proporsi", "tekstur", "warna"], "pairs": [], "answer": "proporsi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_29", "type": "PG", "subject": "Seni Budaya", "text": "<b>Riswan</b><b> ingin membuat gantungan pot tanaman menggunakan teknik makrame. Ia memiliki tali katun, gunting, manik-manik, dan penggaris. Agar dapat menghasilkan karya yang kuat dan menarik, tindakan yang paling tepat adalah ....</b>", "mediaType": "none", "mediaUrl": "", "options": ["memotong tali tanpa mengukur panjangnya", "mengikat tali secara sembarangan tanpa pola", "mengukur tali, membuat simpul dengan benar, dan menambahkan hiasan seperlunya", "menempelkan semua tali menggunakan cat air"], "pairs": [], "answer": "mengukur tali, membuat simpul dengan benar, dan menambahkan hiasan seperlunya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_30", "type": "PG", "subject": "Seni Budaya", "text": "Kelompok siswa <b>SD</b><b> membuat hiasan dinding dari tali. Hasil karya mereka terlihat kurang rapi karena simpul yang dibuat tidak sama dan jarak antarbagian tidak teratur. Agar hasil karya menjadi lebih baik, mereka sebaiknya ....</b>", "mediaType": "none", "mediaUrl": "", "options": ["menggunakan tali sebanyak mungkin", "memperbaiki susunan simpul dan mengatur jarak setiap bagian dengan teratur", "mengganti semua tali dengan kertas", "menambahkan warna sebanyak-banyaknya tanpa memperbaiki simpul<br><b>SELAMAT MENGERJAKAN!</b><br>Jadilah siswa yang kreatif, teliti, dan selalu semangat berkarya."], "pairs": [], "answer": "memperbaiki susunan simpul dan mengatur jarak setiap bagian dengan teratur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_01", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Kata sifat adalah kata yang digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["menunjukkan nama orang", "menerangkan sifat atau keadaan", "menyatakan kegiatan", "menunjukkan tempat"], "pairs": [], "answer": "menerangkan sifat atau keadaan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_02", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Kalimat yang mengandung kata sifat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Rahma membaca buku di kamar.", "Pak Saipul pergi ke kantor pagi hari.", "Udara di pegunungan terasa sejuk.", "Mereka bermain bola di lapangan."], "pairs": [], "answer": "Udara di pegunungan terasa sejuk.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_03", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Ketika mencari arti kata “unik” di kamus, tindakan yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mencari kata berdasarkan urutan abjad", "membaca halaman terakhir terlebih dahulu", "mencari kata yang paling panjang", "menebak arti kata dari bunyinya"], "pairs": [], "answer": "mencari kata berdasarkan urutan abjad", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_04", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Puisi akrostik memiliki ciri khusus, yaitu ....", "mediaType": "none", "mediaUrl": "", "options": ["setiap bait terdiri atas dua baris", "huruf akhir setiap baris membentuk kalimat", "huruf awal setiap baris membentuk kata tertentu", "seluruh baris harus memiliki jumlah kata sama"], "pairs": [], "answer": "huruf awal setiap baris membentuk kata tertentu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_05", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Sinonim kata “giat” adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["malas", "rajin", "lemah", "lambat"], "pairs": [], "answer": "rajin", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_06", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Antonim kata “mendatar” adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["tinggi", "rendah", "menurun", "tegak"], "pairs": [], "answer": "menurun", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_07", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Teks naratif merupakan teks yang ....", "mediaType": "none", "mediaUrl": "", "options": ["menjelaskan ciri-ciri suatu benda", "menceritakan peristiwa atau pengalaman secara runtut", "menyajikan informasi melalui gambar", "memuat langkah-langkah melakukan kegiatan"], "pairs": [], "answer": "menceritakan peristiwa atau pengalaman secara runtut", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_08", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Bagian yang biasanya terdapat dalam teks naratif adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["tokoh, latar, dan alur", "judul, harga, dan ukuran", "bahan, alat, dan langkah", "narasumber, pertanyaan, dan jawaban"], "pairs": [], "answer": "tokoh, latar, dan alur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_09", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Teks biografi berisi ....", "mediaType": "none", "mediaUrl": "", "options": ["petunjuk membuat suatu benda", "riwayat hidup seseorang yang ditulis oleh orang lain", "cerita khayalan tentang hewan", "gambaran suatu tempat secara rinci"], "pairs": [], "answer": "riwayat hidup seseorang yang ditulis oleh orang lain", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_10", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Informasi yang tepat dicari ketika membaca biografi seorang tokoh adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["warna kesukaan seluruh anggota keluarganya", "riwayat hidup dan perjalanan tokoh", "daftar harga barang yang dijual tokoh", "langkah-langkah membuat karya tokoh"], "pairs": [], "answer": "riwayat hidup dan perjalanan tokoh", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_11", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Tujuan teks deskripsi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["menggambarkan objek secara jelas agar pembaca seolah-olah mengalaminya", "menceritakan kejadian berdasarkan urutan waktu", "mengajak pembaca melakukan sesuatu", "menyampaikan percakapan narasumber"], "pairs": [], "answer": "menggambarkan objek secara jelas agar pembaca seolah-olah mengalaminya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_12", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Kalimat yang menggunakan majas metafora adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Wajah Baso bersinar seperti matahari.", "Akbar berlari secepat kilat.", "Ayah adalah tulang punggung keluarga.", "Angin bertiup sangat kencang."], "pairs": [], "answer": "Ayah adalah tulang punggung keluarga.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_13", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Makna ungkapan “bintang kelas” adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["siswa yang suka melihat bintang", "siswa yang berprestasi di kelas", "siswa yang duduk dekat jendela", "siswa yang selalu datang terlambat"], "pairs": [], "answer": "siswa yang berprestasi di kelas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_14", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Kata berimbuhan pe- yang tepat untuk menyebut orang yang membuat barang adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["penbuat", "pembuatan", "pembuat", "pengbuatan"], "pairs": [], "answer": "pembuat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_15", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Kalimat yang termasuk kalimat larangan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Silakan masuk ke ruangan.", "Tolong ambilkan buku itu.", "Jangan mencoret-coret meja sekolah!", "Mari kita membaca bersama."], "pairs": [], "answer": "Jangan mencoret-coret meja sekolah!", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_16", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Hobi adalah kegiatan yang ....", "mediaType": "none", "mediaUrl": "", "options": ["dilakukan karena terpaksa", "disukai dan dilakukan pada waktu luang", "hanya dilakukan untuk memperoleh hadiah", "wajib dilakukan setiap hari oleh semua orang"], "pairs": [], "answer": "disukai dan dilakukan pada waktu luang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_17", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Salah satu manfaat memiliki hobi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mengembangkan bakat dan kreativitas", "menghindari semua tugas sekolah", "membuat seseorang tidak perlu belajar", "mengurangi kesempatan berteman"], "pairs": [], "answer": "mengembangkan bakat dan kreativitas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_18", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Kata dasar “campur” jika mendapat imbuhan me- menjadi ....", "mediaType": "none", "mediaUrl": "", "options": ["mecampur", "memcampur", "mencampur", "menyampur"], "pairs": [], "answer": "mencampur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_19", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Teks prosedur berisi ....", "mediaType": "none", "mediaUrl": "", "options": ["riwayat hidup seseorang", "langkah-langkah melakukan atau membuat sesuatu secara urut", "gambaran suatu tempat", "pendapat penulis tentang suatu masalah"], "pairs": [], "answer": "langkah-langkah melakukan atau membuat sesuatu secara urut", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_20", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Informasi dalam infografik sebaiknya disajikan secara ....", "mediaType": "none", "mediaUrl": "", "options": ["panjang dan berulang", "singkat, padat, dan jelas", "sulit dipahami", "tanpa gambar atau simbol"], "pairs": [], "answer": "singkat, padat, dan jelas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_21", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Perhatikan paragraf berikut!<br>“Saputra gemar berkebun di halaman rumah. Setiap sore, ia menyiram tanaman dan membersihkan rumput liar. Ia juga menanam berbagai jenis bunga. Kegiatan berkebun membuat halaman rumah menjadi indah.”<br>Ide pokok paragraf tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Saputra gemar berkebun di halaman rumah.", "Saputra menyiram tanaman setiap sore.", "Rumput liar harus dibersihkan.", "Halaman rumah Lala sangat luas."], "pairs": [], "answer": "Saputra gemar berkebun di halaman rumah.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_22", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Bacalah paragraf berikut!<br>“Nabila ingin membuat jus alpukat. Pertama, ia menyiapkan alpukat, air, gula, susu, dan blender. Setelah itu, Nabila mengupas alpukat dan memasukkan semua bahan ke dalam blender. Kemudian, ia menyalakan blender hingga halus. Terakhir, jus dituangkan ke dalam gelas.”<br>Jika Nabila langsung menuangkan jus sebelum menyalakan blender, apa akibatnya?", "mediaType": "none", "mediaUrl": "", "options": ["Jus akan menjadi lebih manis.", "Bahan-bahan belum tercampur dan halus.", "Alpukat akan berubah menjadi es.", "Gelas menjadi lebih besar."], "pairs": [], "answer": "Bahan-bahan belum tercampur dan halus.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_23", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Listi membaca biografi seorang tokoh yang sejak kecil rajin belajar, pantang menyerah, dan akhirnya menjadi penulis terkenal. Sikap yang paling tepat diteladani Listi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["ingin terkenal tanpa berusaha", "menyerah ketika mengalami kesulitan", "rajin belajar dan tidak mudah menyerah", "menghindari kegiatan membaca"], "pairs": [], "answer": "rajin belajar dan tidak mudah menyerah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_24", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Perhatikan kalimat berikut!<br>“Perpustakaan sekolah kami luas. Rak-rak bukunya tersusun rapi. Ruangan itu bersih dan memiliki jendela besar sehingga terasa terang.”<br>Mengapa paragraf tersebut termasuk teks deskripsi?", "mediaType": "none", "mediaUrl": "", "options": ["karena menceritakan pengalaman tokoh", "karena menggambarkan keadaan perpustakaan secara terperinci", "karena berisi urutan membuat perpustakaan", "karena berisi larangan di perpustakaan"], "pairs": [], "answer": "karena menggambarkan keadaan perpustakaan secara terperinci", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_25", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Savar berkata, “Kakakku adalah kutu buku.” Berdasarkan konteks percakapan, arti ungkapan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["kakaknya memelihara kutu", "kakaknya gemar membaca buku", "kakaknya menjual buku bekas", "kakaknya tidak suka belajar"], "pairs": [], "answer": "kakaknya gemar membaca buku", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_26", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Miska ingin membuat poster infografik tentang manfaat membaca. Informasi yang paling tepat dimasukkan agar mudah dipahami adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["cerita panjang tentang pengalaman Rani sejak kecil", "paragraf berisi seluruh isi buku yang pernah dibaca", "judul menarik, gambar buku, dan beberapa manfaat membaca secara singkat", "daftar nama semua siswa di sekolah"], "pairs": [], "answer": "judul menarik, gambar buku, dan beberapa manfaat membaca secara singkat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_27", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Saat membuat kue, Ibu meminta Amira mengaduk adonan hingga rata. Kata “mengaduk” menunjukkan ....", "mediaType": "none", "mediaUrl": "", "options": ["nama orang yang membuat kue", "kegiatan yang dilakukan", "alat untuk membuat kue", "hasil akhir dari kegiatan"], "pairs": [], "answer": "kegiatan yang dilakukan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_28", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Bacalah paragraf berikut!<br>“Usaha minuman milik Pak Sahrul semakin dikenal. Ia selalu menjaga kebersihan, menggunakan bahan berkualitas, dan melayani pembeli dengan ramah. Karena itu, banyak pelanggan datang kembali.”<br>Ide pokok paragraf tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Pak Sahrul menjual berbagai jenis makanan.", "Pak Sahrul menjaga kualitas usaha sehingga semakin dikenal.", "Pelanggan Pak Sahrul tidak suka minuman.", "Kebersihan hanya penting bagi pembeli."], "pairs": [], "answer": "Pak Sahrul menjaga kualitas usaha sehingga semakin dikenal.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_29", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Dinda ingin menulis puisi akrostik dengan kata “BUKU”. Agar sesuai dengan ciri puisi akrostik, ia harus ....", "mediaType": "none", "mediaUrl": "", "options": ["mengakhiri setiap baris dengan huruf B, U, K, U", "memulai setiap baris secara berurutan dengan huruf B, U, K, U", "menulis empat paragraf yang sama panjang", "menggunakan kata “buku” pada setiap kalimat"], "pairs": [], "answer": "memulai setiap baris secara berurutan dengan huruf B, U, K, U", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261116_30", "type": "PG", "subject": "Bahasa Indonesia SD", "text": "Perhatikan paragraf berikut!<br>“Pasar sekolah ramai dikunjungi saat bazar. Siswa menjual makanan dan kerajinan hasil karya sendiri. Mereka belajar menawarkan barang, melayani pembeli, dan menghitung uang. Kegiatan ini memberi pengalaman berwirausaha bagi siswa.”<br>Kalimat yang paling tepat menjadi ide pokok paragraf adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Pasar sekolah ramai dikunjungi saat bazar.", "Siswa menjual makanan dan kerajinan.", "Mereka belajar menghitung uang.", "Bazar memberi pengalaman berwirausaha bagi siswa."], "pairs": [], "answer": "Bazar memberi pengalaman berwirausaha bagi siswa.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_01", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Puasa yang wajib dilaksanakan oleh setiap muslim yang memenuhi syarat pada bulan Ramadan disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Puasa Senin-Kamis", "Puasa Ramadan", "Puasa Syawal", "Puasa Arafah"], "pairs": [], "answer": "Puasa Ramadan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_02", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Berikut ini yang termasuk puasa sunnah adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Puasa Ramadan", "Puasa Nazar", "Puasa Senin-Kamis", "Puasa Kafarat"], "pairs": [], "answer": "Puasa Senin-Kamis", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_03", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Puasa wajib yang dilakukan karena seseorang telah bernazar disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Puasa Syawal", "Puasa Arafah", "Puasa Daud", "Puasa Nazar"], "pairs": [], "answer": "Puasa Nazar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_04", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Puasa sunnah yang dilaksanakan pada tanggal 9 Zulhijah disebut puasa ....", "mediaType": "none", "mediaUrl": "", "options": ["Asyura", "Arafah", "Syawal", "Senin-Kamis"], "pairs": [], "answer": "Arafah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_05", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Puasa enam hari pada bulan Syawal hukumnya ....", "mediaType": "none", "mediaUrl": "", "options": ["Wajib", "Makruh", "Sunnah", "Haram"], "pairs": [], "answer": "Sunnah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_06", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Rukun iman berjumlah ....", "mediaType": "none", "mediaUrl": "", "options": ["4", "5", "6", "7"], "pairs": [], "answer": "6", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_07", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Rukun iman yang pertama adalah beriman kepada ....", "mediaType": "none", "mediaUrl": "", "options": ["Malaikat Allah", "Allah SWT", "Kitab-kitab Allah", "Rasul Allah"], "pairs": [], "answer": "Allah SWT", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_08", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Beriman kepada malaikat Allah merupakan rukun iman yang ke ....", "mediaType": "none", "mediaUrl": "", "options": ["Satu", "Dua", "Tiga", "Empat"], "pairs": [], "answer": "Dua", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_09", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Kitab suci Al-Qur&#x27;an diturunkan kepada Nabi ....", "mediaType": "none", "mediaUrl": "", "options": ["Musa a.s.", "Isa a.s.", "Ibrahim a.s.", "Muhammad SAW"], "pairs": [], "answer": "Muhammad SAW", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_10", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Rukun iman yang kelima adalah beriman kepada ....", "mediaType": "none", "mediaUrl": "", "options": ["Hari akhir", "Rasul Allah", "Qadha dan qadar", "Kitab-kitab Allah"], "pairs": [], "answer": "Hari akhir", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_11", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Nabi Muhammad SAW dilahirkan pada tahun ....", "mediaType": "none", "mediaUrl": "", "options": ["Tahun Gajah", "Tahun Hijrah", "Tahun Masehi", "Tahun Badar"], "pairs": [], "answer": "Tahun Gajah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_12", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Nabi Muhammad SAW dilahirkan di kota ....", "mediaType": "none", "mediaUrl": "", "options": ["Madinah", "Makkah", "Thaif", "Palestina"], "pairs": [], "answer": "Makkah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_13", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Ayah Nabi Muhammad SAW bernama ....", "mediaType": "none", "mediaUrl": "", "options": ["Abu Thalib", "Abdul Muthalib", "Abdullah", "Abu Lahab"], "pairs": [], "answer": "Abdullah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_14", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Ibu yang menyusui Nabi Muhammad SAW ketika masih kecil adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Aminah", "Halimah As-Sa&#x27;diyah", "Khadijah", "Fatimah"], "pairs": [], "answer": "Halimah As-Sa&#x27;diyah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_15", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Setelah ibunya wafat, Nabi Muhammad SAW diasuh oleh kakeknya yang bernama ....", "mediaType": "none", "mediaUrl": "", "options": ["Abu Thalib", "Abdullah", "Abu Bakar", "Abdul Muthalib"], "pairs": [], "answer": "Abdul Muthalib", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_16", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Sifat wajib Allah SWT berjumlah ....", "mediaType": "none", "mediaUrl": "", "options": ["10", "15", "20", "25"], "pairs": [], "answer": "20", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_17", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Sifat Wujud bagi Allah SWT artinya ....", "mediaType": "none", "mediaUrl": "", "options": ["Kekal", "Ada", "Berkuasa", "Mengetahui"], "pairs": [], "answer": "Ada", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_18", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Allah SWT memiliki sifat Qidam yang artinya ....", "mediaType": "none", "mediaUrl": "", "options": ["Terdahulu", "Kekal", "Berbeda dengan makhluk", "Berdiri sendiri"], "pairs": [], "answer": "Terdahulu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_19", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Sifat wajib Allah SWT yang berarti Maha Mengetahui adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Qudrat", "Iradat", "Ilmu", "Hayat"], "pairs": [], "answer": "Ilmu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_20", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Allah SWT memiliki sifat Qudrat yang artinya ....", "mediaType": "none", "mediaUrl": "", "options": ["Mendengar", "Melihat", "Berfirman", "Berkuasa"], "pairs": [], "answer": "Berkuasa", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_21", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Huruf hijaiyah yang ditulis bersambung akan membentuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Angka", "Kata atau kalimat", "Gambar", "Simbol"], "pairs": [], "answer": "Kata atau kalimat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_22", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Jumlah huruf hijaiyah yang dikenal dalam pembelajaran Al-Qur&#x27;an adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["26", "27", "28", "30"], "pairs": [], "answer": "28", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_23", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Bacaan mad tabi&#x27;i dibaca panjang selama ....", "mediaType": "none", "mediaUrl": "", "options": ["1 harakat", "2 harakat", "4 harakat", "6 harakat"], "pairs": [], "answer": "2 harakat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_24", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Berikut ini yang termasuk huruf mad adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["ا و ي", "ب ت ث", "ج ح خ", "د ذ ر"], "pairs": [], "answer": "ا و ي", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_25", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Pada lafaz قَالَ terdapat bacaan mad tabi&#x27;i karena ....", "mediaType": "none", "mediaUrl": "", "options": ["Ada huruf alif setelah fathah", "Ada huruf wau setelah kasrah", "Ada huruf ya setelah dammah", "Ada huruf sukun setelah fathah"], "pairs": [], "answer": "Ada huruf alif setelah fathah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_26", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Rukun Islam berjumlah ....", "mediaType": "none", "mediaUrl": "", "options": ["4", "5", "6", "7"], "pairs": [], "answer": "5", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_27", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Rukun Islam yang pertama adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Salat", "Puasa", "Mengucapkan dua kalimat syahadat", "Membayar zakat"], "pairs": [], "answer": "Mengucapkan dua kalimat syahadat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_28", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Salat wajib dilaksanakan sebanyak .... dalam sehari semalam.", "mediaType": "none", "mediaUrl": "", "options": ["3 waktu", "4 waktu", "5 waktu", "6 waktu"], "pairs": [], "answer": "5 waktu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_29", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Ibadah puasa wajib dilaksanakan oleh umat Islam pada bulan ....", "mediaType": "none", "mediaUrl": "", "options": ["Muharam", "Ramadan", "Syawal", "Rajab"], "pairs": [], "answer": "Ramadan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261120_30", "type": "PG", "subject": "Pendidikan Agama Islam SD", "text": "Rukun Islam yang kelima adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Membayar zakat", "Melaksanakan salat", "Berpuasa Ramadan", "Menunaikan ibadah haji bagi yang mampu"], "pairs": [], "answer": "Menunaikan ibadah haji bagi yang mampu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261118_01", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Perhatikan gambar simbol sila Pancasila berikut ini!<br>Gambar simbol bintang di atas merupakan lambang dari sila Pancasila yang ke- ....", "mediaType": "none", "mediaUrl": "", "options": ["satu", "dua", "tiga", "empat"], "pairs": [], "answer": "satu", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261118_02", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Bunyi sila kedua Pancasila adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Ketuhanan Yang Maha Esa", "Kemanusiaan yang adil dan beradab", "Persatuan Indonesia", "Keadilan sosial bagi seluruh rakyat Indonesia"], "pairs": [], "answer": "Kemanusiaan yang adil dan beradab", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261118_03", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Perhatikan gambar lambang sila ketiga Pancasila berikut ini!<br>Nama gambar yang menjadi lambang sila ketiga Pancasila di atas adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["rantai emas", "kepala banteng", "pohon beringin", "padi dan kapas"], "pairs": [], "answer": "pohon beringin", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261118_04", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Aturan atau ketentuan yang berlaku dalam kehidupan bermasyarakat disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["norma", "hak", "sanksi", "kewajiban"], "pairs": [], "answer": "norma", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261118_05", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Perhatikan gambar rambu lalu lintas berikut!<br>Rambu pada gambar di atas merupakan contoh aturan di jalan raya yang berarti kendaraan dilarang ....", "mediaType": "none", "mediaUrl": "", "options": ["berhenti", "parkir", "belok kanan", "masuk"], "pairs": [], "answer": "parkir", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261118_06", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Segala sesuatu yang harus kita lakukan dengan penuh rasa tanggung jawab disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["hak", "kewajiban", "keinginan", "hadiah"], "pairs": [], "answer": "kewajiban", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261118_07", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Salah satu contoh kewajiban siswa di lingkungan sekolah adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mendapatkan nilai ulangan dari guru", "menggunakan fasilitas perpustakaan sekolah", "mematuhi tata tertib yang berlaku di sekolah", "mendapatkan perlindungan dan rasa aman di kelas"], "pairs": [], "answer": "mematuhi tata tertib yang berlaku di sekolah", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261118_08", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Semboyan negara Indonesia yang tertulis pada pita yang dicengkeram oleh burung Garuda Pancasila adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Tut Wuri Handayani", "Bhinneka Tunggal Ika", "Ing Ngarsa Sung Tuladha", "Bersatu Kita Teguh"], "pairs": [], "answer": "Bhinneka Tunggal Ika", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261118_09", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Rumah adat Tongkonan berasal dari provinsi ....", "mediaType": "none", "mediaUrl": "", "options": ["Sumatera Barat", "Jawa Tengah", "Sulawesi Selatan", "Papua"], "pairs": [], "answer": "Sulawesi Selatan", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261118_10", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Jumlah provinsi yang ada di wilayah Negara Kesatuan Republik Indonesia saat ini adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["34 provinsi", "36 provinsi", "37 provinsi", "38 provinsi"], "pairs": [], "answer": "34 provinsi", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261118_11", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Tanggal 1 Juni diperingati oleh bangsa Indonesia setiap tahunnya sebagai hari ....", "mediaType": "none", "mediaUrl": "", "options": ["Kesaktian Pancasila", "Lahir Pancasila", "Pramuka", "Sumpah Pemuda"], "pairs": [], "answer": "Lahir Pancasila", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261118_12", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Perhatikan gambar simbol sila keempat Pancasila berikut ini!<br>Nilai utama yang terkandung dalam sila keempat Pancasila yang berlambang kepala banteng di atas adalah ....", "mediaType": "image", "mediaUrl": "assets/soal/20261118/image1.png", "options": ["ketuhanan", "kemanusiaan", "persatuan", "kerakyatan dan musyawarah"], "pairs": [], "answer": "ketuhanan", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261118_13", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Beribadah sesuai dengan agama dan kepercayaan masing-masing merupakan pengamalan<br>Pancasila sila ke- ....", "mediaType": "none", "mediaUrl": "", "options": ["satu", "dua", "tiga", "empat"], "pairs": [], "answer": "satu", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261118_14", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Norma yang bersumber dari hati nurani manusia tentang perbuatan baik dan buruk disebut<br>norma ....", "mediaType": "none", "mediaUrl": "", "options": ["agama", "kesopanan", "kesusilaan", "hukum"], "pairs": [], "answer": "agama", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261118_15", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Perhatikan ilustrasi perilaku sopan santun berikut ini!<br>Mencium tangan dan berpamitan kepada orang tua sebelum berangkat ke sekolah merupakan contoh pelaksanaan norma ....", "mediaType": "image", "mediaUrl": "assets/soal/20261118/image4.png", "options": ["hukum", "kesopanan", "agama", "negara"], "pairs": [], "answer": "hukum", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261118_16", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Bunyi sila pertama Pancasila adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Ketuhanan Yang Maha Esa", "Kemanusiaan yang adil dan beradab", "Persatuan Indonesia", "Keadilan sosial bagi seluruh rakyat Indonesia"], "pairs": [], "answer": "Ketuhanan Yang Maha Esa", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261118_17", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Alat musik tradisional kecapi yang terbuat dari berasal dari daerah ....", "mediaType": "none", "mediaUrl": "", "options": ["Sulawesi Selatan", "Jawa Timur", "Bali", "Aceh"], "pairs": [], "answer": "Sulawesi Selatan", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261118_18", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Perhatikan gambar kegiatan warga berikut ini!<br>Bekerja bersama-sama secara sukarela untuk mencapai tujuan bersama seperti pada gambar disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["persaingan", "gotong royong", "perdebatan", "perlombaan"], "pairs": [], "answer": "persaingan", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261118_19", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Sikap saling menghormati dan menghargai perbedaan agama antarumat beragama disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["egois", "toleransi", "kerja sama", "rapat"], "pairs": [], "answer": "egois", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261118_20", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Lembaga pemerintahan yang memimpin wilayah kabupaten disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Gubernur", "Wali Kota", "Bupati", "Camat"], "pairs": [], "answer": "Bupati", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261118_21", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Perhatikan gambar lambang sila kelima Pancasila berikut ini!<br>Gambar padi dan kapas di atas melambangkan kebutuhan pokok seluruh rakyat Indonesia, yaitu ....", "mediaType": "image", "mediaUrl": "assets/soal/20261118/image6.png", "options": ["papan dan kendaraan", "pangan dan sandang", "pendidikan dan kesehatan", "rumah dan pekerjaan"], "pairs": [], "answer": "pangan dan sandang", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261118_22", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Bunyi sila ketiga Pancasila adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Ketuhanan Yang Maha Esa", "Kemanusiaan yang adil dan beradab", "Persatuan Indonesia", "Keadilan sosial bagi seluruh rakyat Indonesia"], "pairs": [], "answer": "Persatuan Indonesia", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261118_23", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Perhatikan ilustrasi kegiatan musyawarah di kelas berikut!<br>Apabila dalam musyawarah tidak tercapai kata mufakat, maka pengambilan keputusan dapat dilakukan dengan cara pemungutan suara terbanyak yang disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["aklamasi", "diskusi", "voting", "kampanye"], "pairs": [], "answer": "voting", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261118_24", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Lembaga pemerintahan yang memimpin wilayah desa disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Gubernur", "Kepala Desa", "Bupati", "Camat"], "pairs": [], "answer": "Kepala Desa", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261118_25", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Perhatikan ilustrasi hak anak di rumah berikut ini!<br>Berikut ini yang termasuk hak seorang anak di lingkungan keluarga adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["membantu ibu membersihkan kamar tidur", "menghormati nasihat ayah dan ibu", "mendapatkan kasih sayang dan perhatian orang tua", "mengerjakan tugas pekerjaan rumah dari sekolah"], "pairs": [], "answer": "mendapatkan kasih sayang dan perhatian orang tua", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261118_26", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Sanksi yang diberikan kepada pelanggar norma hukum bersifat ....", "mediaType": "none", "mediaUrl": "", "options": ["bebas dan sukarela", "tegas dan memaksa", "hanya berupa teguran lisan", "tidak berlaku untuk umum"], "pairs": [], "answer": "tegas dan memaksa", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261118_27", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Segala sesuatu yang didapatkan setelah memenuhi kewajiban disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["hak", "kewajiban", "keinginan", "hadiah"], "pairs": [], "answer": "kewajiban", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261118_28", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Arti dari semboyan Bhinneka Tunggal Ika adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["bersatu kita teguh bercerai kita runtuh", "berbeda-beda tetapi tetap satu jua", "maju terus pantang mundur", "sekali merdeka tetap merdeka"], "pairs": [], "answer": "berbeda-beda tetapi tetap satu jua", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261118_29", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Contoh perilaku mencintai produk dalam negeri adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["bangga memakai pakaian batik buatan pengrajin orang Indonesia", "selalu membeli mainan dari luar negeri", "mengejek kerajinan tangan buatan daerah lain", "malu menggunakan bahasa Indonesia saat berbicara"], "pairs": [], "answer": "bangga memakai pakaian batik buatan pengrajin orang Indonesia", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261118_30", "type": "PG", "subject": "Pendidikan Pancasila SD", "text": "Membiasakan hidup beriman dan dekat kepada Tuhan Yang Maha Esa merupakan pengamalan nilai Pancasila sila ke- ....", "mediaType": "none", "mediaUrl": "", "options": ["dua", "tiga", "empat", "satu"], "pairs": [], "answer": "satu", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261105_01", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Perhatikan gambar berikut!<br>Apa kegiatan yang dilakukan anak pada gambar tersebut?", "mediaType": "image", "mediaUrl": "assets/soal/20261105/image3.png", "options": ["Sleeping", "Reading", "Running", "Cooking"], "pairs": [], "answer": "Reading", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261105_02", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Perhatikan gambar berikut!<br>Kata kerja verb-ing yang sesuai dengan gambar adalah ....", "mediaType": "image", "mediaUrl": "assets/soal/20261105/image4.png", "options": ["Eating", "Drinking", "Writing", "Swimming"], "pairs": [], "answer": "Eating", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261105_03", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Bentuk verb-ing yang tepat dari kata kerja write adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Writeing", "Writting", "Writing", "Writed"], "pairs": [], "answer": "Writing", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261105_04", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Bentuk verb-ing dari kata kerja swim adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Swimning", "Swimming", "Swimmed", "Swim"], "pairs": [], "answer": "Swimming", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261105_05", "type": "PG", "subject": "Bahasa Inggris SD", "text": "​Perhatikan kalimat berikut! \"My mother is cooking.\" Apa arti kalimat tersebut?", "mediaType": "none", "mediaUrl": "", "options": ["Ibu saya sedang memasak.", "Ibu saya sedang tidur.", "Ibu saya sedang membaca.", "Ibu saya sedang bermain."], "pairs": [], "answer": "Ibu saya sedang memasak.", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261105_06", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Perhatikan gambar berikut!<br>Kalimat yang tepat untuk menggambarkan kegiatan pada gambar adalah ....", "mediaType": "image", "mediaUrl": "assets/soal/20261105/image5.png", "options": ["She is sleeping.", "She is eating.", "She is sweeping.", "She is singing."], "pairs": [], "answer": "She is sweeping.", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261105_07", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Lengkapilah kalimat berikut! \"They are	football in the field.\"", "mediaType": "none", "mediaUrl": "", "options": ["play", "plays", "playing", "played"], "pairs": [], "answer": "playing", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261105_08", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Perhatikan gambar berikut!<br>Kalimat yang tepat untuk menggambarkan aktivitas anak tersebut adalah ....", "mediaType": "image", "mediaUrl": "assets/soal/20261105/image6.png", "options": ["He is eating.", "He is drinking.", "He is reading.", "He is running."], "pairs": [], "answer": "He is drinking.", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261105_09", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Angka 50 dalam Bahasa Inggris adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Fifteen", "Fifty", "Five", "Fifty one"], "pairs": [], "answer": "Fifty", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261105_10", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Bagaimana penulisan angka 65 dalam Bahasa Inggris?", "mediaType": "none", "mediaUrl": "", "options": ["Sixty five", "Sixteen five", "Fifty six", "Sixty five teen"], "pairs": [], "answer": "Sixty five", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261105_11", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Angka seventy eight jika ditulis dalam bentuk angka adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["68", "87", "78", "77"], "pairs": [], "answer": "78", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261105_12", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Angka setelah 89 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Eighty eight", "Ninety", "Ninety one", "Seventy nine"], "pairs": [], "answer": "Ninety", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261105_13", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Perhatikan gambar berikut!<br>Berapakah jumlah bintang yang ada pada gambar tersebut dalam Bahasa Inggris?", "mediaType": "image", "mediaUrl": "assets/soal/20261105/image7.png", "options": ["Fifty", "Sixty", "Seventy", "Eighty"], "pairs": [], "answer": "Seventy", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261105_14", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Di dalam sebuah kotak terdapat 100 pensil. Bahasa Inggris dari 100 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Ninety", "Eighty", "One hundred", "One thousand"], "pairs": [], "answer": "One hundred", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261105_15", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Bahasa Inggris dari \"dapur\" adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bedroom", "Bathroom", "Kitchen", "Living room"], "pairs": [], "answer": "Kitchen", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261105_16", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Ruangan yang digunakan untuk tidur disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Kitchen", "Bedroom", "Bathroom", "Garage"], "pairs": [], "answer": "Bedroom", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261105_17", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Jika dapur berada di samping ruang makan, kalimat Bahasa Inggris yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["The kitchen is beside the dining room.", "The kitchen is under the dining room.", "The kitchen is in the dining room.", "The kitchen is behind the dining room."], "pairs": [], "answer": "The kitchen is beside the dining room.", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261105_18", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Jika kamar mandi berada di antara kamar tidur dan dapur, kata depan yang tepat untuk melengkapi kalimat berikut adalah ....<br>\"The bathroom is	the bedroom and the kitchen.\"", "mediaType": "none", "mediaUrl": "", "options": ["Behind", "In front of", "Between", "Beside"], "pairs": [], "answer": "Between", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261105_19", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Arti dari kalimat \"The bedroom is behind the living room\" adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Kamar tidur berada di depan ruang tamu.", "Kamar tidur berada di belakang ruang tamu.", "Kamar tidur berada di samping ruang tamu.", "Kamar tidur berada di dalam ruang tamu."], "pairs": [], "answer": "Kamar tidur berada di belakang ruang tamu.", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261105_20", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Lengkapilah kalimat berikut!<br>\"The living room is	the bedroom.\"<br>Artinya: Ruang tamu berada di depan kamar tidur.", "mediaType": "none", "mediaUrl": "", "options": ["Behind", "Between", "Beside", "In front of"], "pairs": [], "answer": "In front of", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261105_21", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Jika ruang makan berada di belakang ruang tamu, bagaimana kalimat Bahasa Inggris yang tepat?", "mediaType": "none", "mediaUrl": "", "options": ["The dining room is beside the living room.", "The dining room is under the living room.", "The dining room is behind the living room.", "The dining room is in the living room."], "pairs": [], "answer": "The dining room is behind the living room.", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261105_22", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Perhatikan kalimat berikut!<br>\"The bathroom is between the kitchen and the bedroom.\" Apa arti kata between pada kalimat tersebut?", "mediaType": "none", "mediaUrl": "", "options": ["Di depan", "Di belakang", "Di antara", "Di samping"], "pairs": [], "answer": "Di antara", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261105_23", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Arti ungkapan every morning adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Setiap malam", "Setiap pagi", "Setiap sore", "Setiap minggu"], "pairs": [], "answer": "Setiap pagi", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261105_24", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Bahasa Inggris dari kegiatan \"menyikat gigi\" adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Brush my teeth", "Wash my clothes", "Take a bath", "Make my bed"], "pairs": [], "answer": "Brush my teeth", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261105_25", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Perhatikan kalimat berikut! \"I take a bath every morning.\" Apa arti kalimat tersebut?", "mediaType": "none", "mediaUrl": "", "options": ["Saya makan setiap pagi.", "Saya tidur setiap pagi.", "Saya mandi setiap pagi.", "Saya belajar setiap pagi."], "pairs": [], "answer": "Saya mandi setiap pagi.", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261105_26", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Perhatikan percakapan berikut!<br>Teacher: \"What do you do every morning?\" Student: \".	\"<br>Jawaban yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["I am ten years old.", "I brush my teeth.", "My name is Andi.", "I like apples."], "pairs": [], "answer": "I brush my teeth.", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261105_27", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Perhatikan kalimat berikut!<br>\"My father watches TV every night.\" Kapan ayah menonton televisi?", "mediaType": "none", "mediaUrl": "", "options": ["Every morning", "Every afternoon", "Every day", "Every night"], "pairs": [], "answer": "Every night", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261105_28", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Lengkapilah kalimat berikut!<br>\"I	my homework every afternoon.\"", "mediaType": "none", "mediaUrl": "", "options": ["do", "does", "doing", "did"], "pairs": [], "answer": "do", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261105_29", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Perhatikan percakapan berikut! Rina: \"What do you do every night?\" Siti: \".	\"<br>Jawaban yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["I go to school.", "I have breakfast.", "I sleep at night.", "I play football every morning."], "pairs": [], "answer": "I sleep at night.", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261105_30", "type": "PG", "subject": "Bahasa Inggris SD", "text": "Bacalah teks berikut!<br>\"My name is Budi. Every morning, I wake up at five o'clock. I take a bath and have breakfast. Every afternoon, I do my homework. Every night, I study and go to bed at nine o'clock.\"<br>Berdasarkan teks tersebut, kegiatan yang dilakukan Budi setiap sore adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Take a bath", "Have breakfast", "Do homework", "Go to bed"], "pairs": [], "answer": "Do homework", "weight": 10, "explanation": "Kunci jawaban: C."}];

(function bootstrapV37Defaults() {
  try {
    const existingList = JSON.parse(localStorage.getItem('CBT_MAPEL_LIST_V1_SDT') || 'null');
    if (!Array.isArray(existingList) || existingList.length < 10) {
      localStorage.setItem('CBT_MAPEL_LIST_V1_SDT', JSON.stringify(DEFAULT_OFFICIAL_SUBJECTS));
    }
    const existingMeta = JSON.parse(localStorage.getItem('CBT_MAPEL_META_V1_SDT') || 'null') || {};
    localStorage.setItem('CBT_MAPEL_META_V1_SDT', JSON.stringify({ ...DEFAULT_OFFICIAL_SUBJECTS_META, ...existingMeta }));
  } catch (e) {}
})();


function loadSavedClassesMeta() {
  try {
    const rawStr = localStorage.getItem(CLASSES_META_KEY);
    if (rawStr !== null) {
      const raw = JSON.parse(rawStr);
      if (Array.isArray(raw)) return raw;
    }
  } catch (e) {}
  return [];
}

let DB_CACHE = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null') || {
  settings: {
    examTitle: 'ASAS CBT SRT 68 — SD Tinggi (Kelas 4–6)',
    subject: "IPAS",
    durationMinutes: 90,
    activeToken: 'SDT2026',
    shuffleQuestions: true,
    shuffleOptions: true,
    showReviewAfterSubmit: true,
    maxViolations: 3,
    subjectsList: [...DEFAULT_OFFICIAL_SUBJECTS],
    subjectsMeta: { ...DEFAULT_OFFICIAL_SUBJECTS_META }
  },
  classesList: loadSavedClassesMeta(),
  users: [
    {
      id: 'USR_ADMIN_1',
      username: 'admin',
      password: '123',
      name: 'Administrator Utama',
      role: 'Admin',
      kelas: "Panitia SD Tinggi (Kelas 4–6)",
      idKelas: '-',
      sesi: '-',
      ruang: '-'
    },
    {"id": "USR_ADMIN_FAJAR", "username": "Fajar", "password": "123", "name": "Fajar Jamal, S.T., Gr.", "role": "Admin", "kelas": "Admin & Proktor SD Tinggi (Kelas 4–6)", "idKelas": "-", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SD Tinggi"},
    ...DEFAULT_PROKTOR_USERS,
    ...DEFAULT_GURU_USERS,
    ...DEFAULT_WALI_USERS,
    ...DEFAULT_SISWA_USERS
  ],
  questions: [...DEFAULT_OFFICIAL_QUESTIONS],
  sessionsList: [{"id": "S_SDT_20261130_01", "name": "Sesi 1", "examDate": "2026-11-30", "examDay": "Senin", "start": "07:30", "end": "09:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SDT_20261130_02", "name": "Sesi 2", "examDate": "2026-11-30", "examDay": "Senin", "start": "09:30", "end": "11:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SDT_20261201_03", "name": "Sesi 1", "examDate": "2026-12-01", "examDay": "Selasa", "start": "07:00", "end": "08:30", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SDT_20261201_04", "name": "Sesi 2", "examDate": "2026-12-01", "examDay": "Selasa", "start": "08:30", "end": "10:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SDT_20261202_05", "name": "Sesi 1", "examDate": "2026-12-02", "examDay": "Rabu", "start": "07:30", "end": "09:30", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SDT_20261202_06", "name": "Sesi 2", "examDate": "2026-12-02", "examDay": "Rabu", "start": "10:00", "end": "11:30", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SDT_20261203_07", "name": "Sesi 1", "examDate": "2026-12-03", "examDay": "Kamis", "start": "07:30", "end": "09:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SDT_20261203_08", "name": "Sesi 2", "examDate": "2026-12-03", "examDay": "Kamis", "start": "09:30", "end": "11:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SDT_20261204_09", "name": "Sesi 1", "examDate": "2026-12-04", "examDay": "Jumat", "start": "07:30", "end": "09:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SDT_20261204_10", "name": "Sesi 2", "examDate": "2026-12-04", "examDay": "Jumat", "start": "09:30", "end": "11:00", "kelasAkses": "ALL", "activeSubjects": []}],
  roomsList: [{"id": "R_SDT_1", "name": "Ruang Ujian SD Tinggi", "capacity": 30, "note": "Khusus SD Kelas 4, 5 & 6", "kelasAkses": "ALL"}],
  sessions: {"20261104": {"studentId": "20261104", "name": "M. FADIL RAMADAN", "kelas": "SD Kelas 4", "idKelas": "KLS-SD-KELAS-4", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261105": {"studentId": "20261105", "name": "NAHDATUL SURAHMA", "kelas": "SD Kelas 4", "idKelas": "KLS-SD-KELAS-4", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261106": {"studentId": "20261106", "name": "NUR AFIFA TOBIRA", "kelas": "SD Kelas 4", "idKelas": "KLS-SD-KELAS-4", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261107": {"studentId": "20261107", "name": "SAPUTRA SEPANG", "kelas": "SD Kelas 4", "idKelas": "KLS-SD-KELAS-4", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261108": {"studentId": "20261108", "name": "AKBAR SANY", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261109": {"studentId": "20261109", "name": "AL FAJRIN", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261110": {"studentId": "20261110", "name": "DINDA HERLINA", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261111": {"studentId": "20261111", "name": "MISKA JOHANA LIDAN", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261112": {"studentId": "20261112", "name": "MUH. AZZAM NUR WAHID S", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261113": {"studentId": "20261113", "name": "MUKJIZAT", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261114": {"studentId": "20261114", "name": "SAHRUL", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261115": {"studentId": "20261115", "name": "SAVAR TURU SEPANG", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261116": {"studentId": "20261116", "name": "SRI NABILA", "kelas": "SD Kelas 5", "idKelas": "KLS-SD-KELAS-5", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261117": {"studentId": "20261117", "name": "AMIRA SIRAH", "kelas": "SD Kelas 6", "idKelas": "KLS-SD-KELAS-6", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261118": {"studentId": "20261118", "name": "LISTI YANI", "kelas": "SD Kelas 6", "idKelas": "KLS-SD-KELAS-6", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261119": {"studentId": "20261119", "name": "M. BASO LAMIR", "kelas": "SD Kelas 6", "idKelas": "KLS-SD-KELAS-6", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261120": {"studentId": "20261120", "name": "RISWAN", "kelas": "SD Kelas 6", "idKelas": "KLS-SD-KELAS-6", "ruang": "Ruang Ujian SD Tinggi", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}}
};

if (DB_CACHE && DB_CACHE.settings) {
  DB_CACHE.settings.maxViolations = 3;
}
if (!Array.isArray(DB_CACHE.classesList)) {
  DB_CACHE.classesList = loadSavedClassesMeta();
}
if (DB_CACHE && Array.isArray(DB_CACHE.users)) {
  if (!DB_CACHE.users.some(u => u.username === 'admin')) {
    DB_CACHE.users.unshift({
      id: 'USR_ADMIN_1',
      username: 'admin',
      password: '123',
      name: 'Administrator Utama',
      role: 'Admin',
      kelas: 'Panitia Ujian',
      idKelas: '-',
      sesi: '-',
      ruang: '-'
    });
  }
}

function generateCbtToken(len = 6) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let token = '';
  for (let i = 0; i < len; i++) token += chars[Math.floor(Math.random() * chars.length)];
  return token;
}

function sbHeaders(extra = {}) {
  return {
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    ...extra
  };
}

// Pengunci operasi mutasi cloud agar polling 3 detik tidak menimpa data yang baru dihapus/diubah
let _pendingCloudOps = 0;
let _lastMutationAt = 0;
let _mutationVersion = 0;
let _lastFlushedVersion = 0;
let _isFullSyncInFlight = false;
let _isSessionSyncInFlight = false;
let _isProctorSyncInFlight = false;

function trackCloudOp(promise) {
  _pendingCloudOps++;
  _lastMutationAt = Date.now();
  return Promise.resolve(promise).finally(() => {
    _pendingCloudOps = Math.max(0, _pendingCloudOps - 1);
    _lastMutationAt = Date.now();
  });
}

// Ambil seluruh baris dari tabel Supabase secara bertahap (mengatasi limit bawaan 1000 baris PostgREST)
async function sbFetchAll(table, queryParams = 'select=*', pageSize = 1000) {
  const allRows = [];
  let from = 0;

  while (true) {
    const to = from + pageSize - 1;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${queryParams}`, {
      headers: sbHeaders({
        'Range-Unit': 'items',
        'Range': `${from}-${to}`
      })
    });

    if (!res.ok) {
      if (res.status === 416) break;
      throw new Error(`Gagal memuat ${table} (HTTP ${res.status})`);
    }

    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;

    allRows.push(...batch);
    if (batch.length < pageSize) break;
    from += pageSize;
  }

  return allRows;
}

// Sinkronisasi seluruh data dari Supabase PostgreSQL ke memori browser
async function syncFromMySQL(callback) {
  if (!IS_CONFIGURED) {
    console.warn('Supabase belum dikonfigurasi di shared-cbt.js. Berjalan dalam mode lokal sementara.');
    if (typeof callback === 'function') callback(DB_CACHE);
    return;
  }

  if (_isFullSyncInFlight || _cloudSaveTimer !== null || _pendingCloudOps > 0 || (Date.now() - _lastMutationAt) < 2000) return;
  _isFullSyncInFlight = true;
  const startMutationVersion = _mutationVersion;

  try {
    const [setRows, usrRows, queRows, sesRows] = await Promise.all([
      sbFetchAll('cbt_settings', 'id=eq.1&select=*'),
      sbFetchAll('cbt_users', 'select=*&order=created_at.asc,id.asc'),
      sbFetchAll('cbt_questions', 'select=*&order=created_at.asc,id.asc'),
      sbFetchAll('cbt_sessions', 'select=*&order=student_id.asc')
    ]);

    // Ambil cbt_classes jika tabel tersedia
    let classesList = loadSavedClassesMeta();
    try {
      const clsRows = await sbFetchAll('cbt_classes', 'select=*&order=created_at.asc,id_kelas.asc');
      if (Array.isArray(clsRows)) {
        classesList = clsRows.map(c => ({
          idKelas: c.id_kelas,
          namaKelas: c.nama_kelas,
          waliKelasUsername: c.wali_kelas_username || '-',
          waliKelasName: c.wali_kelas_name || '-',
          keterangan: c.keterangan || '-'
        }));
        try { localStorage.setItem(CLASSES_META_KEY, JSON.stringify(classesList)); } catch (e) {}
      }
    } catch (e) {}

    // Ambil cbt_exam_spaces (Sesi & Ruang Ujian)
    const savedMeta = JSON.parse(localStorage.getItem('CBT_SESI_RUANG_META_V1_SDT') || 'null');
    let sessionsList = (savedMeta && Array.isArray(savedMeta.sessionsList))
      ? savedMeta.sessionsList.map(s => ({ ...s, kelasAkses: s.kelasAkses || 'ALL' }))
      : DB_CACHE.sessionsList;
    let roomsList = (savedMeta && Array.isArray(savedMeta.roomsList))
      ? savedMeta.roomsList.map(r => ({ ...r, kelasAkses: r.kelasAkses || 'ALL' }))
      : DB_CACHE.roomsList;

    try {
      const spcRows = await sbFetchAll('cbt_exam_spaces', 'select=*&order=created_at.asc,id.asc');
      if (Array.isArray(spcRows) && spcRows.length > 0) {
          const dbSessions = spcRows.filter(x => x.category === 'SESSION').map(x => {
            let parsedSubjects = Array.isArray(x.active_subjects) ? x.active_subjects : [];
            if (parsedSubjects.length === 0 && typeof x.note === 'string' && x.note.startsWith('MAPEL:')) {
              try { parsedSubjects = JSON.parse(x.note.slice(6)); } catch (e) {}
            }
            const localSess = (savedMeta?.sessionsList || []).find(ls => ls.id === x.id || ls.name === x.name);
            if (parsedSubjects.length === 0 && localSess && Array.isArray(localSess.activeSubjects)) {
              parsedSubjects = localSess.activeSubjects;
            }
            const eDate = x.exam_date || (localSess?.examDate || '');
            const eDay = x.exam_day || getIndonesianDayName(eDate) || (localSess?.examDay || '');
            return {
              id: x.id,
              name: x.name,
              examDate: eDate,
              examDay: eDay,
              start: x.start_time || '07:30',
              end: x.end_time || '09:30',
              kelasAkses: x.kelas_akses || 'ALL',
              activeSubjects: parsedSubjects
            };
          });
          const dbRooms = spcRows.filter(x => x.category === 'ROOM').map(x => ({
            id: x.id,
            name: x.name,
            capacity: Number(x.capacity || 36),
            note: x.note || '-',
            kelasAkses: x.kelas_akses || 'ALL'
          }));
          if (dbSessions.length > 0) sessionsList = dbSessions;
          if (dbRooms.length > 0) roomsList = dbRooms;
          try { localStorage.setItem('CBT_SESI_RUANG_META_V1_SDT', JSON.stringify({ sessionsList, roomsList })); } catch (e) {}
      }
    } catch (e) {}

    const sRow = setRows[0] || {};
    if (!setRows || setRows.length === 0) {
      sbUpsert('cbt_settings', {
        id: 1,
        exam_title: DB_CACHE.settings.examTitle,
        subject: DB_CACHE.settings.subject,
        active_subjects: getGlobalActiveSubjects(DB_CACHE),
        subjects_meta: getSubjectsMetaMap(DB_CACHE),
        duration_minutes: DB_CACHE.settings.durationMinutes,
        active_token: DB_CACHE.settings.activeToken,
        shuffle_questions: DB_CACHE.settings.shuffleQuestions,
        shuffle_options: DB_CACHE.settings.shuffleOptions,
        show_review_after_submit: DB_CACHE.settings.showReviewAfterSubmit,
        max_violations: 3,
        subjects_list: getAllSubjectsList(DB_CACHE),
        updated_at: new Date().toISOString()
      });
    }
    const parsedDbSubjects = Array.isArray(sRow.subjects_list)
      ? sRow.subjects_list
      : (typeof sRow.subjects_list === 'string' ? (() => { try { return JSON.parse(sRow.subjects_list); } catch(e) { return []; } })() : []);
    const parsedDbActiveSubjects = Array.isArray(sRow.active_subjects)
      ? sRow.active_subjects
      : (typeof sRow.active_subjects === 'string' ? (() => { try { return JSON.parse(sRow.active_subjects); } catch(e) { return []; } })() : []);
    if (parsedDbActiveSubjects.length > 0) {
      DB_CACHE.settings.activeSubjects = parsedDbActiveSubjects;
      localStorage.setItem('CBT_ACTIVE_MAPELS_V1_SDT', JSON.stringify(parsedDbActiveSubjects));
    }
    const parsedDbSubjectsMeta = (sRow.subjects_meta && typeof sRow.subjects_meta === 'object')
      ? sRow.subjects_meta
      : (typeof sRow.subjects_meta === 'string' ? (() => { try { return JSON.parse(sRow.subjects_meta); } catch(e) { return {}; } })() : {});
    if (parsedDbSubjectsMeta && Object.keys(parsedDbSubjectsMeta).length > 0) {
      DB_CACHE.settings.subjectsMeta = parsedDbSubjectsMeta;
      try { localStorage.setItem('CBT_MAPEL_META_V1_SDT', JSON.stringify(parsedDbSubjectsMeta)); } catch (e) {}
    }
    const mergedMapelList = parsedDbSubjects.length > 0
      ? Array.from(new Set(parsedDbSubjects.filter(Boolean)))
      : Array.from(new Set([...DEFAULT_OFFICIAL_SUBJECTS, ...(sRow.subject ? [sRow.subject] : [])])).filter(Boolean);
    if (mergedMapelList.length > 0) {
      try { localStorage.setItem('CBT_MAPEL_LIST_V1_SDT', JSON.stringify(mergedMapelList)); } catch (e) {}
    }

    const sessionsMap = {};
    (sesRows || []).forEach(r => {
      sessionsMap[r.student_id] = {
        studentId: r.student_id,
        name: r.name,
        kelas: r.kelas,
        idKelas: r.id_kelas || resolveIdKelasFromName(r.kelas, classesList),
        ruang: r.ruang,
        status: r.status,
        progress: Number(r.progress || 0),
        violations: Number(r.violations || 0),
        violationLogs: r.violation_logs || [],
        extraMinutes: Number(r.extra_minutes || 0),
        broadcastMsg: r.broadcast_msg || '',
        unblockToken: r.unblock_token || (DB_CACHE.sessions[r.student_id]?.unblockToken || ''),
        answers: r.answers || {},
        essayScores: r.essay_scores || {},
        autoScore: Number(r.auto_score || 0),
        essayScore: Number(r.essay_score || 0),
        finalScore: Number(r.final_score || 0),
        submittedAt: r.submitted_at || null,
        subjectResults: r.subject_results || {}
      };
    });

    // Jika terjadi perubahan/penghapusan lokal saat fetch cloud berlangsung, batalkan penimpaan agar data yang dihapus tidak muncul lagi
    if (_mutationVersion !== startMutationVersion || _cloudSaveTimer !== null || _pendingCloudOps > 0) {
      return;
    }

    DB_CACHE = {
      settings: {
        examTitle: sRow.exam_title || DB_CACHE.settings.examTitle,
        subject: sRow.subject || DB_CACHE.settings.subject,
        activeSubjects: parsedDbActiveSubjects.length > 0
          ? parsedDbActiveSubjects
          : getGlobalActiveSubjects(DB_CACHE),
        subjectsMeta: (parsedDbSubjectsMeta && Object.keys(parsedDbSubjectsMeta).length > 0)
          ? parsedDbSubjectsMeta
          : getSubjectsMetaMap(DB_CACHE),
        durationMinutes: Number(sRow.duration_minutes || 45),
        activeToken: sRow.active_token || 'CBT2026',
        shuffleQuestions: sRow.shuffle_questions !== false,
        shuffleOptions: sRow.shuffle_options !== false,
        showReviewAfterSubmit: sRow.show_review_after_submit !== false,
        maxViolations: 3,
        subjectsList: mergedMapelList.length > 0 ? mergedMapelList : getAllSubjectsList(DB_CACHE)
      },
      classesList,
      users: (() => {
        const mappedCloudUsers = (usrRows || []).map(u => {
          const localUser = (DB_CACHE.users || []).find(x => x.id === u.id || x.username === u.username);
          const savedPhotos = getSavedUserPhotosMap();
          const resolvedPhoto = u.photo_url || savedPhotos[u.username] || (localUser && localUser.photoUrl) || '';
          return {
            id: u.id, username: u.username, password: u.password,
            name: u.name, role: u.role, kelas: u.kelas,
            idKelas: u.role === 'Guru'
              ? (u.id_kelas || '-')
              : (u.id_kelas || resolveIdKelasFromName(u.kelas, classesList)),
            sesi: u.sesi, ruang: u.ruang,
            photoUrl: resolvedPhoto
          };
        });
        if (!mappedCloudUsers.some(x => x.username === 'admin')) {
          mappedCloudUsers.unshift({
            id: 'USR_ADMIN_1', username: 'admin', password: '123',
            name: 'Administrator Utama', role: 'Admin', kelas: 'Panitia Ujian',
            idKelas: '-', sesi: '-', ruang: '-'
          });
        }
        return mappedCloudUsers;
      })(),
      questions: Array.isArray(queRows)
        ? queRows.map(q => ({
            id: q.id, type: q.type, subject: q.subject, text: q.text,
            mediaType: q.media_type || 'none', mediaUrl: q.media_url || '',
            options: q.options || [], pairs: q.pairs || [],
            answer: q.answer, weight: Number(q.weight || 10), explanation: q.explanation || ''
          }))
        : [],
      sessionsList,
      roomsList,
      sessions: sessionsMap
    };

    DB_LAST_SYNCED_SNAPSHOT = JSON.parse(JSON.stringify(DB_CACHE));
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(DB_CACHE)); } catch (e) {}
    if (typeof callback === 'function') callback(DB_CACHE);

    // Mode bersih tanpa auto-seed dummy (V2.5)
  } catch (err) {
    console.warn('Sinkronisasi Supabase tertunda:', err);
  } finally {
    _isFullSyncInFlight = false;
  }
}

// Sinkronisasi ringan khusus 1 sesi siswa (hanya kolom kontrol — hemat >85% egress untuk 100+ peserta)
async function syncSessionOnly(studentId, callback) {
  if (!IS_CONFIGURED || !studentId) {
    if (typeof callback === 'function') callback(DB_CACHE.sessions[studentId] || null);
    return;
  }
  if (_isSessionSyncInFlight || _cloudSaveTimer !== null || _pendingCloudOps > 0) return;
  _isSessionSyncInFlight = true;
  try {
    const cols = 'student_id,name,kelas,id_kelas,ruang,status,extra_minutes,broadcast_msg,unblock_token,violations';
    const res = await fetch(`${SUPABASE_URL}/rest/v1/cbt_sessions?student_id=eq.${encodeURIComponent(studentId)}&select=${cols}`, { headers: sbHeaders() });
    if (!res.ok) return;
    const rows = await res.json();
    if (Array.isArray(rows) && rows.length > 0) {
      const r = rows[0];
      const existing = DB_CACHE.sessions[studentId] || {};
      const merged = {
        ...existing,
        studentId: r.student_id,
        name: r.name,
        kelas: r.kelas,
        idKelas: r.id_kelas || existing.idKelas || '-',
        ruang: r.ruang,
        status: r.status,
        extraMinutes: Number(r.extra_minutes || 0),
        broadcastMsg: r.broadcast_msg || '',
        unblockToken: r.unblock_token || (DB_CACHE.sessions[r.student_id]?.unblockToken || ''),
        violations: Math.max(Number(r.violations || 0), Number(existing.violations || 0))
      };
      DB_CACHE.sessions[studentId] = merged;
      DB_LAST_SYNCED_SNAPSHOT.sessions = DB_LAST_SYNCED_SNAPSHOT.sessions || {};
      DB_LAST_SYNCED_SNAPSHOT.sessions[studentId] = JSON.parse(JSON.stringify(merged));
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(DB_CACHE)); } catch (e) {}
      if (typeof callback === 'function') callback(merged);
    }
  } catch (err) {
    console.warn('Polling sesi siswa tertunda:', err);
  } finally {
    _isSessionSyncInFlight = false;
  }
}

// Sinkronisasi ringan seluruh sesi ujian + token untuk layar Proktor (tanpa mengunduh JSONB jawaban)
async function syncSessionsForProctor(callback) {
  if (!IS_CONFIGURED) {
    if (typeof callback === 'function') callback(DB_CACHE);
    return;
  }
  if (_isProctorSyncInFlight || _cloudSaveTimer !== null || _pendingCloudOps > 0 || (Date.now() - _lastMutationAt) < 2000) return;
  _isProctorSyncInFlight = true;
  const startMutationVersion = _mutationVersion;
  try {
    const proctorCols = 'student_id,name,kelas,id_kelas,ruang,status,progress,violations,violation_logs,extra_minutes,broadcast_msg,unblock_token,auto_score,essay_score,final_score,submitted_at';
    const [setRows, sesRows] = await Promise.all([
      sbFetchAll('cbt_settings', 'id=eq.1&select=active_token,duration_minutes,max_violations'),
      sbFetchAll('cbt_sessions', `select=${proctorCols}&order=student_id.asc`)
    ]);
    if (_mutationVersion !== startMutationVersion || _cloudSaveTimer !== null || _pendingCloudOps > 0) return;
    if (setRows && setRows[0]) {
      DB_CACHE.settings.activeToken = setRows[0].active_token || DB_CACHE.settings.activeToken;
      DB_CACHE.settings.durationMinutes = Number(setRows[0].duration_minutes || DB_CACHE.settings.durationMinutes);
      DB_CACHE.settings.maxViolations = Number(setRows[0].max_violations || DB_CACHE.settings.maxViolations);
    }
    const classesList = getClassesList(DB_CACHE);
    const sessionsMap = {};
    (sesRows || []).forEach(r => {
      const prevLocal = (DB_CACHE.sessions || {})[r.student_id] || {};
      sessionsMap[r.student_id] = {
        studentId: r.student_id,
        name: r.name,
        kelas: r.kelas,
        idKelas: r.id_kelas || resolveIdKelasFromName(r.kelas, classesList),
        ruang: r.ruang,
        status: r.status,
        progress: Number(r.progress || 0),
        violations: Number(r.violations || 0),
        violationLogs: r.violation_logs || [],
        extraMinutes: Number(r.extra_minutes || 0),
        broadcastMsg: r.broadcast_msg || '',
        unblockToken: r.unblock_token || prevLocal.unblockToken || '',
        answers: prevLocal.answers || {},
        essayScores: prevLocal.essayScores || {},
        autoScore: Number(r.auto_score || 0),
        essayScore: Number(r.essay_score || 0),
        finalScore: Number(r.final_score || 0),
        submittedAt: r.submitted_at || null,
        subjectResults: prevLocal.subjectResults || {}
      };
    });
    DB_CACHE.sessions = sessionsMap;
    DB_LAST_SYNCED_SNAPSHOT = JSON.parse(JSON.stringify(DB_CACHE));
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(DB_CACHE)); } catch (e) {}
    if (typeof callback === 'function') callback(DB_CACHE);
  } catch (err) {
    console.warn('Polling proktor tertunda:', err);
  } finally {
    _isProctorSyncInFlight = false;
  }
}

let DB_LAST_SYNCED_SNAPSHOT = JSON.parse(JSON.stringify(DB_CACHE));
let _cloudSaveTimer = null;

function getDB() {
  return DB_CACHE;
}

function getSavedUserPhotosMap() {
  try {
    return JSON.parse(localStorage.getItem('CBT_USER_PHOTOS_V1') || '{}');
  } catch (e) {
    return {};
  }
}

function setSavedUserPhoto(username, photoUrl) {
  if (!username) return;
  const map = getSavedUserPhotosMap();
  if (photoUrl) {
    map[username] = photoUrl;
  } else {
    delete map[username];
  }
  localStorage.setItem('CBT_USER_PHOTOS_V1', JSON.stringify(map));
}

async function sbUpsert(table, payload, keepalive = false) {
  if (!IS_CONFIGURED) return;
  return trackCloudOp((async () => {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: 'POST',
      headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
      body: JSON.stringify(payload),
      keepalive
    });
    if (!res.ok && table === 'cbt_users' && payload && Object.prototype.hasOwnProperty.call(payload, 'photo_url')) {
      const fallbackPayload = { ...payload };
      delete fallbackPayload.photo_url;
      await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: 'POST',
        headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(fallbackPayload),
        keepalive
      });
    }
    if (!res.ok && table === 'cbt_sessions' && payload && Object.prototype.hasOwnProperty.call(payload, 'unblock_token')) {
      const fallbackSess = { ...payload };
      delete fallbackSess.unblock_token;
      await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: 'POST',
        headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(fallbackSess),
        keepalive
      });
    }
    if (!res.ok && table === 'cbt_settings' && payload && (Object.prototype.hasOwnProperty.call(payload, 'active_subjects') || Object.prototype.hasOwnProperty.call(payload, 'subjects_meta'))) {
      const fallbackNoExtra = { ...payload };
      delete fallbackNoExtra.active_subjects;
      delete fallbackNoExtra.subjects_meta;
      const res2 = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: 'POST',
        headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(fallbackNoExtra),
        keepalive
      });
      if (!res2.ok && Object.prototype.hasOwnProperty.call(fallbackNoExtra, 'subjects_list')) {
        const fallbackMinimal = { ...fallbackNoExtra };
        delete fallbackMinimal.subjects_list;
        await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
          method: 'POST',
          headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
          body: JSON.stringify(fallbackMinimal),
          keepalive
        });
      }
      return;
    }
    if (!res.ok && table === 'cbt_settings' && payload && Object.prototype.hasOwnProperty.call(payload, 'subjects_list')) {
      const fallbackSettings = { ...payload };
      delete fallbackSettings.subjects_list;
      await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: 'POST',
        headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(fallbackSettings),
        keepalive
      });
    }
  } catch (e) {
    console.error(`Gagal menyimpan ke Supabase (${table}):`, e);
  }
  })());
}

async function sbDelete(table, filterQuery) {
  if (!IS_CONFIGURED) return;
  return trackCloudOp((async () => {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${filterQuery}`, {
        method: 'DELETE',
        headers: sbHeaders({ 'Prefer': 'return=minimal' })
      });
      if (!res.ok) {
        console.error(`Supabase menolak DELETE pada ${table} (${filterQuery}): HTTP ${res.status}`);
      }
    } catch (e) {
      console.error(`Gagal menghapus dari Supabase (${table}):`, e);
    }
  })());
}

async function sbPatch(table, filterQuery, payload, keepalive = false) {
  if (!IS_CONFIGURED || !payload || Object.keys(payload).length === 0) return;
  return trackCloudOp((async () => {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${filterQuery}`, {
        method: 'PATCH',
        headers: sbHeaders({ 'Prefer': 'return=minimal' }),
        body: JSON.stringify(payload),
        keepalive
      });
      if (!res.ok && table === 'cbt_sessions' && Object.prototype.hasOwnProperty.call(payload, 'unblock_token')) {
        const fallbackPayload = { ...payload };
        delete fallbackPayload.unblock_token;
        await fetch(`${SUPABASE_URL}/rest/v1/${table}?${filterQuery}`, {
          method: 'PATCH',
          headers: sbHeaders({ 'Prefer': 'return=minimal' }),
          body: JSON.stringify(fallbackPayload),
          keepalive
        });
      }
    } catch (e) {
      console.error(`Gagal PATCH ke Supabase (${table}):`, e);
    }
  })());
}

async function sbUpsertBatch(table, rows, keepalive = false, chunkSize = 50) {
  if (!IS_CONFIGURED || !Array.isArray(rows) || rows.length === 0) return;
  if (rows.length === 1) {
    return sbUpsert(table, rows[0], keepalive);
  }
  for (let i = 0; i < rows.length; i += chunkSize) {
    const chunk = rows.slice(i, i + chunkSize);
    await trackCloudOp((async () => {
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
          method: 'POST',
          headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
          body: JSON.stringify(chunk),
          keepalive
        });
        if (!res.ok) {
          for (const row of chunk) {
            await sbUpsert(table, row, keepalive);
          }
        }
      } catch (e) {
        console.error(`Gagal batch upsert ke Supabase (${table}):`, e);
      }
    })());
  }
}

function flushCloudSave(keepalive = false) {
  if (_cloudSaveTimer !== null) {
    clearTimeout(_cloudSaveTimer);
    _cloudSaveTimer = null;
  }
  if (!IS_CONFIGURED) return;
  if (_lastFlushedVersion === _mutationVersion) return;

  const db = DB_CACHE;
  const prev = DB_LAST_SYNCED_SNAPSHOT || {};

  // 1. Settings (termasuk subjects_list)
  const currentSubjectsList = Array.isArray(db.settings.subjectsList) ? db.settings.subjectsList : getAllSubjectsList(db);
  if (JSON.stringify(prev.settings) !== JSON.stringify(db.settings) || JSON.stringify(prev.settings?.subjectsList) !== JSON.stringify(currentSubjectsList)) {
    sbUpsert('cbt_settings', {
      id: 1,
      exam_title: db.settings.examTitle,
      subject: db.settings.subject,
      duration_minutes: db.settings.durationMinutes,
      active_token: db.settings.activeToken,
      shuffle_questions: db.settings.shuffleQuestions,
      shuffle_options: db.settings.shuffleOptions,
      show_review_after_submit: db.settings.showReviewAfterSubmit,
      max_violations: db.settings.maxViolations,
      subjects_list: currentSubjectsList,
      active_subjects: getGlobalActiveSubjects(db),
      subjects_meta: getSubjectsMetaMap(db),
      updated_at: new Date().toISOString()
    }, keepalive);
  }

  // 2. Users (Batch Upsert — hemat koneksi saat impor massal)
  const prevUsersMap = new Map((prev.users || []).map(u => [u.id, u]));
  const currUserIds = new Set((db.users || []).map(u => u.id));
  const changedUsers = [];
  (db.users || []).forEach(u => {
    const oldU = prevUsersMap.get(u.id);
    if (!oldU || JSON.stringify(oldU) !== JSON.stringify(u)) {
      changedUsers.push({
        id: u.id,
        username: u.username,
        password: u.password,
        name: u.name,
        role: u.role,
        kelas: u.kelas || '-',
        id_kelas: u.idKelas || '-',
        sesi: u.sesi || '-',
        ruang: u.ruang || '-',
        photo_url: u.photoUrl || ''
      });
    }
  });
  if (changedUsers.length > 0) sbUpsertBatch('cbt_users', changedUsers, keepalive);
  prevUsersMap.forEach((_, id) => {
    if (!currUserIds.has(id)) sbDelete('cbt_users', `id=eq.${encodeURIComponent(id)}`);
  });

  // 3. Questions (Batch Upsert — hemat koneksi saat impor bank soal)
  const prevQMap = new Map((prev.questions || []).map(q => [q.id, q]));
  const currQIds = new Set((db.questions || []).map(q => q.id));
  const changedQuestions = [];
  (db.questions || []).forEach(q => {
    const oldQ = prevQMap.get(q.id);
    if (!oldQ || JSON.stringify(oldQ) !== JSON.stringify(q)) {
      changedQuestions.push({
        id: q.id,
        type: q.type,
        subject: q.subject || db.settings.subject,
        text: q.text,
        media_type: q.mediaType || 'none',
        media_url: q.mediaUrl || '',
        options: q.options || [],
        pairs: q.pairs || [],
        answer: q.answer,
        weight: q.weight || 10,
        explanation: q.explanation || ''
      });
    }
  });
  if (changedQuestions.length > 0) sbUpsertBatch('cbt_questions', changedQuestions, keepalive);
  prevQMap.forEach((_, id) => {
    if (!currQIds.has(id)) sbDelete('cbt_questions', `id=eq.${encodeURIComponent(id)}`);
  });

  // 4. Sessions (Partial PATCH untuk update agar hemat bandwidth & anti-konflik antara Siswa vs Proktor)
  const sessionFieldMap = [
    ['name', 'name'],
    ['kelas', 'kelas'],
    ['idKelas', 'id_kelas'],
    ['ruang', 'ruang'],
    ['status', 'status'],
    ['progress', 'progress'],
    ['violations', 'violations'],
    ['violationLogs', 'violation_logs'],
    ['extraMinutes', 'extra_minutes'],
    ['broadcastMsg', 'broadcast_msg'],
    ['unblockToken', 'unblock_token'],
    ['answers', 'answers'],
    ['essayScores', 'essay_scores'],
    ['autoScore', 'auto_score'],
    ['essayScore', 'essay_score'],
    ['finalScore', 'final_score'],
    ['submittedAt', 'submitted_at'],
    ['subjectResults', 'subject_results']
  ];
  Object.keys(db.sessions || {}).forEach(sid => {
    const oldS = (prev.sessions || {})[sid];
    const newS = db.sessions[sid];
    if (!oldS) {
      sbUpsert('cbt_sessions', {
        student_id: newS.studentId,
        name: newS.name,
        kelas: newS.kelas || '-',
        id_kelas: newS.idKelas || '-',
        ruang: newS.ruang || '-',
        status: newS.status || 'Siap Ujian',
        progress: newS.progress || 0,
        violations: newS.violations || 0,
        violation_logs: newS.violationLogs || [],
        extra_minutes: newS.extraMinutes || 0,
        broadcast_msg: newS.broadcastMsg || '',
        unblock_token: newS.unblockToken || '',
        answers: newS.answers || {},
        essay_scores: newS.essayScores || {},
        auto_score: newS.autoScore || 0,
        essay_score: newS.essayScore || 0,
        final_score: newS.finalScore || 0,
        submitted_at: newS.submittedAt || null,
        subject_results: newS.subjectResults || {},
        updated_at: new Date().toISOString()
      }, keepalive);
    } else {
      const patchPayload = {};
      for (const [jsKey, dbCol] of sessionFieldMap) {
        if (JSON.stringify(oldS[jsKey]) !== JSON.stringify(newS[jsKey])) {
          patchPayload[dbCol] = newS[jsKey] !== undefined ? newS[jsKey] : null;
        }
      }
      if (Object.keys(patchPayload).length > 0) {
        patchPayload.updated_at = new Date().toISOString();
        sbPatch('cbt_sessions', `student_id=eq.${encodeURIComponent(sid)}`, patchPayload, keepalive);
      }
    }
  });
  Object.keys(prev.sessions || {}).forEach(sid => {
    if (!db.sessions || !Object.prototype.hasOwnProperty.call(db.sessions, sid)) {
      sbDelete('cbt_sessions', `student_id=eq.${encodeURIComponent(sid)}`);
    }
  });

  // 5. Classes (cbt_classes — Batch Upsert)
  if (Array.isArray(db.classesList)) {
    const prevClsMap = new Map((prev.classesList || []).map(c => [c.idKelas, c]));
    const currClsIds = new Set(db.classesList.map(c => c.idKelas));
    const changedClasses = [];
    db.classesList.forEach(c => {
      const oldC = prevClsMap.get(c.idKelas);
      if (!oldC || JSON.stringify(oldC) !== JSON.stringify(c)) {
        changedClasses.push({
          id_kelas: c.idKelas,
          nama_kelas: c.namaKelas,
          wali_kelas_username: c.waliKelasUsername || '-',
          wali_kelas_name: c.waliKelasName || '-',
          keterangan: c.keterangan || '-'
        });
      }
    });
    if (changedClasses.length > 0) sbUpsertBatch('cbt_classes', changedClasses, keepalive);
    prevClsMap.forEach((_, idK) => {
      if (!currClsIds.has(idK)) sbDelete('cbt_classes', `id_kelas=eq.${encodeURIComponent(idK)}`);
    });
  }

  // 6. Exam Spaces (cbt_exam_spaces — Batch Upsert)
  if (Array.isArray(db.sessionsList) || Array.isArray(db.roomsList)) {
    const prevSpaceIds = new Set([
      ...(prev.sessionsList || []).map(s => s.id),
      ...(prev.roomsList || []).map(r => r.id)
    ]);
    const currSpaceIds = new Set([
      ...(db.sessionsList || []).map(s => s.id),
      ...(db.roomsList || []).map(r => r.id)
    ]);
    const changedSpaces = [];

    (db.sessionsList || []).forEach(s => {
      const oldS = (prev.sessionsList || []).find(x => x.id === s.id);
      if (!oldS || JSON.stringify(oldS) !== JSON.stringify(s)) {
        const subjs = Array.isArray(s.activeSubjects) ? s.activeSubjects : [];
        changedSpaces.push({
          id: s.id,
          category: 'SESSION',
          name: s.name,
          exam_date: s.examDate || null,
          exam_day: s.examDay || getIndonesianDayName(s.examDate) || null,
          start_time: s.start,
          end_time: s.end,
          capacity: 0,
          note: subjs.length > 0 ? ('MAPEL:' + JSON.stringify(subjs)) : '-',
          kelas_akses: s.kelasAkses || 'ALL'
        });
      }
    });

    (db.roomsList || []).forEach(r => {
      const oldR = (prev.roomsList || []).find(x => x.id === r.id);
      if (!oldR || JSON.stringify(oldR) !== JSON.stringify(r)) {
        changedSpaces.push({
          id: r.id,
          category: 'ROOM',
          name: r.name,
          start_time: null,
          end_time: null,
          capacity: Number(r.capacity || 36),
          note: r.note || '-',
          kelas_akses: r.kelasAkses || 'ALL'
        });
      }
    });

    if (changedSpaces.length > 0) sbUpsertBatch('cbt_exam_spaces', changedSpaces, keepalive);
    prevSpaceIds.forEach(idSpc => {
      if (!currSpaceIds.has(idSpc)) sbDelete('cbt_exam_spaces', `id=eq.${encodeURIComponent(idSpc)}`);
    });
  }

  _lastFlushedVersion = _mutationVersion;
  DB_LAST_SYNCED_SNAPSHOT = JSON.parse(JSON.stringify(db));
}

function saveDB(db, options = {}) {
  _mutationVersion++;
  _lastMutationAt = Date.now();
  DB_CACHE = db;
  if (Array.isArray(db.classesList)) {
    try { localStorage.setItem(CLASSES_META_KEY, JSON.stringify(db.classesList)); } catch (e) {}
  }
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(db)); } catch (e) {}
  if (!IS_CONFIGURED) return;

  const debounceMs = Number(options.debounceMs || 0);
  if (debounceMs > 0) {
    if (_cloudSaveTimer !== null) clearTimeout(_cloudSaveTimer);
    _cloudSaveTimer = setTimeout(() => {
      _cloudSaveTimer = null;
      flushCloudSave(false);
    }, debounceMs);
  } else {
    flushCloudSave(false);
  }
}

// Pastikan perubahan tertunda langsung terkirim saat tab ditutup/berpindah
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => flushCloudSave(true));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushCloudSave(true);
  });
}

// ============================================================================
// HELPER MASTER KELAS, ID KELAS & WALI KELAS
// ============================================================================
function getClassesList(db = getDB()) {
  if (Array.isArray(db.classesList)) return db.classesList;
  return loadSavedClassesMeta();
}

function resolveIdKelasFromName(namaKelas, classesList = getClassesList()) {
  if (!namaKelas || namaKelas === '-') return '-';
  const found = classesList.find(c => c.namaKelas.toLowerCase() === String(namaKelas).trim().toLowerCase());
  return found ? found.idKelas : '-';
}

function parseSubjectsString(rawStr) {
  if (!rawStr || rawStr === '-') return [];
  if (Array.isArray(rawStr)) {
    return rawStr.map(s => String(s || '').trim()).filter(s => s && s !== '-');
  }
  return String(rawStr)
    .split(/[,;|]+/)
    .map(s => s.trim())
    .filter(s => s && s !== '-');
}

function getAllSubjectsList(db = getDB()) {
  const saved = JSON.parse(localStorage.getItem('CBT_MAPEL_LIST_V1_SDT') || 'null');
  const set = new Set([
    ...(typeof DEFAULT_OFFICIAL_SUBJECTS !== 'undefined' ? DEFAULT_OFFICIAL_SUBJECTS : []),
    ...(Array.isArray(saved) ? saved : [])
  ]);
  if (db.settings && db.settings.subject) set.add(db.settings.subject);
  if (Array.isArray(db.settings?.subjectsList)) {
    db.settings.subjectsList.forEach(m => { if (m) set.add(m); });
  }
  (db.questions || []).forEach(q => { if (q.subject) set.add(q.subject); });
  (db.users || []).forEach(u => {
    if (u.role === 'Guru' && u.kelas && u.kelas !== '-') {
      parseSubjectsString(u.kelas).forEach(m => set.add(m));
    }
    if ((u.role === 'Guru' || u.role === 'Wali Kelas') && u.subject && u.subject !== '-') {
      parseSubjectsString(u.subject).forEach(m => set.add(m));
    }
  });
  Object.values(db.sessions || {}).forEach(s => {
    if (s.subjectResults) {
      Object.keys(s.subjectResults).forEach(m => set.add(m));
    }
  });
  return Array.from(set);
}

function inferJenjangFromClassName(namaKelas) {
  const info = parseStudentGradeInfo(namaKelas);
  if (info.gradeNum !== null) {
    if (info.gradeNum >= 1 && info.gradeNum <= 3) return 'SD Rendah (Kelas 1-3)';
    if (info.gradeNum >= 4 && info.gradeNum <= 6) return 'SD Tinggi (Kelas 4-6)';
    if (info.gradeNum === 7) return 'SMP Kelas 7';
    if (info.gradeNum === 8) return 'SMP Kelas 8';
    if (info.gradeNum === 9) return 'SMP Kelas 9';
    if (info.gradeNum >= 10 && info.gradeNum <= 12) return 'SMK (Kelas 10-12)';
  }
  if (info.jenjang === 'SD') return 'SD (Semua Kelas 1-6)';
  if (info.jenjang === 'SMP') return 'SMP (Kelas 7-9)';
  if (info.jenjang === 'SMK') return 'SMK (Kelas 10-12)';
  return '';
}

function getWaliHeldSubjects(clsOrIdKelas, db = getDB()) {
  const classes = getClassesList(db);
  const clsObj = (typeof clsOrIdKelas === 'object' && clsOrIdKelas !== null)
    ? clsOrIdKelas
    : classes.find(c => c.idKelas === clsOrIdKelas);
  if (!clsObj) return [];

  const held = new Set(parseSubjectsString(clsObj.waliMapelList || []));
  const waliUser = (db.users || []).find(u =>
    u.role === 'Wali Kelas' && (
      (clsObj.waliKelasUsername && u.username === clsObj.waliKelasUsername) ||
      (clsObj.idKelas && u.idKelas === clsObj.idKelas)
    )
  );
  if (waliUser && waliUser.subject && waliUser.subject !== '-') {
    parseSubjectsString(waliUser.subject).forEach(m => held.add(m));
  }
  return Array.from(held);
}

function getClassSubjectsList(clsOrIdKelas, db = getDB()) {
  const allSubjects = getAllSubjectsList(db);
  const classes = getClassesList(db);
  const clsObj = (typeof clsOrIdKelas === 'object' && clsOrIdKelas !== null)
    ? clsOrIdKelas
    : classes.find(c => c.idKelas === clsOrIdKelas);

  if (!clsObj) return allSubjects;

  const heldByWali = getWaliHeldSubjects(clsObj, db);
  const explicitClassMapels = parseSubjectsString(clsObj.subjectsList || []);

  // Jika admin sudah menetapkan daftar mapel khusus pada kelas ini
  if (explicitClassMapels.length > 0) {
    const merged = new Set(explicitClassMapels);
    heldByWali.forEach(m => merged.add(m));
    return Array.from(merged);
  }

  // Cocokkan berdasarkan jenjang kelas atau nama kelas
  const levelHint = (clsObj.jenjang && clsObj.jenjang !== '-' && clsObj.jenjang !== 'Semua Jenjang')
    ? clsObj.jenjang
    : (clsObj.namaKelas || '');

  if (!levelHint || levelHint === '-') {
    return allSubjects;
  }

  const matched = allSubjects.filter(subj => doesSubjectMatchStudentClass(subj, levelHint, db));
  const resultSet = new Set(matched.length > 0 ? matched : allSubjects);
  heldByWali.forEach(m => resultSet.add(m));
  return Array.from(resultSet);
}

function getStudentsByClassId(idKelas, db = getDB()) {
  const classes = getClassesList(db);
  const clsObj = classes.find(c => c.idKelas === idKelas);
  const targetNamaKelas = clsObj ? clsObj.namaKelas.toLowerCase() : '';

  const siswaUsers = (db.users || []).filter(u => {
    if (u.role !== 'Siswa') return false;
    if (u.idKelas && u.idKelas === idKelas) return true;
    if (targetNamaKelas && u.kelas && u.kelas.toLowerCase() === targetNamaKelas) return true;
    return false;
  });

  const seenIds = new Set();
  const result = [];

  siswaUsers.forEach(u => {
    seenIds.add(u.username);
    const sess = (db.sessions || {})[u.username] || {
      studentId: u.username,
      name: u.name,
      kelas: u.kelas,
      idKelas: u.idKelas || idKelas,
      ruang: u.ruang || '-',
      status: 'Belum Ujian',
      answers: {},
      essayScores: {},
      subjectResults: {}
    };
    result.push({
      studentId: u.username,
      name: u.name,
      kelas: u.kelas || (clsObj ? clsObj.namaKelas : '-'),
      idKelas: u.idKelas || idKelas,
      session: sess
    });
  });

  Object.values(db.sessions || {}).forEach(s => {
    if (seenIds.has(s.studentId)) return;
    const matchById = s.idKelas && s.idKelas === idKelas;
    const matchByName = targetNamaKelas && s.kelas && s.kelas.toLowerCase() === targetNamaKelas;
    if (matchById || matchByName) {
      seenIds.add(s.studentId);
      result.push({
        studentId: s.studentId,
        name: s.name,
        kelas: s.kelas,
        idKelas: s.idKelas || idKelas,
        session: s
      });
    }
  });

  return result;
}

// Helper: Hitung Nilai Akhir Skala 100 = (Total Poin Didapat / Total Poin Keseluruhan) x 100
function computeNormalizedFinalScore(earnedPoints, maxPoints) {
  const earned = Number(earnedPoints || 0);
  const total = Number(maxPoints || 0);
  if (total <= 0) return 0;
  return Math.round(((earned / total) * 100) * 100) / 100;
}

// Helper: Hitung & Ambil Rekap Nilai per Mata Pelajaran untuk setiap peserta
function getStudentSubjectMetrics(session, subjectName, db = getDB()) {
  const defaultSubj = db.settings?.subject || 'Informatika & Literasi Digital';
  const subjQuestions = (db.questions || []).filter(q => (q.subject || defaultSubj) === subjectName);

  const savedRes = (session.subjectResults && session.subjectResults[subjectName]) || null;
  const answers = session.answers || {};
  const essayScores = session.essayScores || {};

  let autoScore = 0;
  let essayScore = 0;
  let maxPoints = 0;
  let answeredCount = 0;

function isCbtAnswerCorrect(q, userRawAns) {
  if (!q) return false;
  const ans = String(userRawAns || '').trim();
  if (!ans) return false;
  if (q.type === 'ISIAN') {
    return stripHtmlToPlainText(ans).toLowerCase() === stripHtmlToPlainText(q.answer || '').toLowerCase();
  }
  if (q.type === 'PGK') {
    const userSet = Array.from(new Set(ans.split('||').map(x => normalizeAnswerValue(x)).filter(Boolean))).sort();
    const keySet = Array.from(new Set(String(q.answer || '').split('||').map(x => normalizeAnswerValue(x)).filter(Boolean))).sort();
    if (keySet.length === 0 || userSet.length !== keySet.length) return false;
    return userSet.every((val, idx) => val === keySet[idx]);
  }
  return normalizeAnswerValue(ans) === normalizeAnswerValue(q.answer);
}

  subjQuestions.forEach(q => {
    const w = Number(q.weight || 0);
    maxPoints += w;
    const ans = (answers[q.id] || '').trim();
    if (ans) answeredCount++;
    if (q.type === 'ESAI') {
      essayScore += Number(essayScores[q.id] || 0);
    } else if (ans) {
      if (isCbtAnswerCorrect(q, ans)) autoScore += w;
    }
  });

  if (subjQuestions.length > 0 && (answeredCount > 0 || essayScore > 0)) {
    const isCurrentActiveSubj = (db.settings?.subject === subjectName);
    const status = savedRes?.status || (isCurrentActiveSubj ? session.status : 'Selesai');
    const submittedAt = savedRes?.submittedAt || (isCurrentActiveSubj ? session.submittedAt : null);
    const earnedPoints = autoScore + essayScore;
    const finalScore = computeNormalizedFinalScore(earnedPoints, maxPoints);
    return {
      subject: subjectName,
      questionCount: subjQuestions.length,
      answeredCount,
      autoScore,
      essayScore,
      earnedPoints,
      maxPoints,
      finalScore,
      status,
      submittedAt
    };
  }

  if (savedRes) {
    const sAuto = Number(savedRes.autoScore || 0);
    const sEssay = Number(savedRes.essayScore || 0);
    const sEarned = savedRes.earnedPoints != null ? Number(savedRes.earnedPoints) : (sAuto + sEssay);
    const sMax = savedRes.maxPoints != null ? Number(savedRes.maxPoints) : maxPoints;
    const sFinal = sMax > 0
      ? computeNormalizedFinalScore(sEarned, sMax)
      : Number(savedRes.finalScore || 0);
    return {
      subject: subjectName,
      questionCount: subjQuestions.length,
      answeredCount: savedRes.answeredCount || 0,
      autoScore: sAuto,
      essayScore: sEssay,
      earnedPoints: sEarned,
      maxPoints: sMax,
      finalScore: sFinal,
      status: savedRes.status || 'Selesai',
      submittedAt: savedRes.submittedAt || null
    };
  }

  const isCurrentActiveSubj = (db.settings?.subject === subjectName);
  return {
    subject: subjectName,
    questionCount: subjQuestions.length,
    answeredCount: 0,
    autoScore: 0,
    essayScore: 0,
    earnedPoints: 0,
    maxPoints,
    finalScore: 0,
    status: isCurrentActiveSubj ? (session.status || 'Siap Ujian') : 'Belum Ujian',
    submittedAt: null
  };
}

function downloadCSV(filename, rows) {
  const csvContent = rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

// Helper Navigasi Dinamis Berdasarkan Peran Login (Admin / Guru / Wali Kelas / Proktor)
function getStaffAuth() {
  try {
    return JSON.parse(sessionStorage.getItem('CBT_STAFF_AUTH') || 'null');
  } catch (e) {
    return null;
  }
}

function logoutStaff() {
  const auth = getStaffAuth();
  const nama = auth ? auth.name : 'Pengguna';
  showCBTConfirm({
    type: 'warning',
    title: 'Konfirmasi Keluar (Logout)',
    message: `Apakah Anda yakin ingin keluar dari sesi akun "${nama}"?`,
    confirmText: 'Ya, Keluar Sekarang',
    cancelText: 'Batal'
  }).then(ok => {
    if (!ok) return;
    sessionStorage.removeItem('CBT_STAFF_AUTH');
    showCBTNotification('info', 'Berhasil Keluar', 'Sesi Anda telah diakhiri. Mengalihkan ke Portal Login...', 2000);
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 900);
  });
}

function applyRoleNavigation(activeFile) {
  const navEl = document.querySelector('.top-nav');
  const navLinksEl = document.querySelector('.top-nav .nav-links');
  if (!navEl || !navLinksEl) return;

  document.body.classList.add('has-sidebar');
  const auth = getStaffAuth();

  if (auth && auth.role === 'Guru') {
    const dbNow = getDB();
    const liveUser = (dbNow.users || []).find(u => u.id === auth.id || u.username === auth.username);
    const savedPhotos = getSavedUserPhotosMap();
    const photoSrc = (liveUser && liveUser.photoUrl) || auth.photoUrl || savedPhotos[auth.username] || '';
    const initials = (auth.name || 'GR')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(w => w[0].toUpperCase())
      .join('');
    const avatarHtml = photoSrc
      ? `<img src="${photoSrc}" alt="Foto ${auth.name}" class="sidebar-avatar">`
      : `<div class="sidebar-avatar">${initials || '<i class="fa-solid fa-user-tie"></i>'}</div>`;

    const guruMapels = parseSubjectsString((liveUser && liveUser.kelas) || auth.subject);
    const guruJenjang = parseSubjectsString((liveUser && liveUser.idKelas) || auth.idKelas);
    const mapelDisplay = guruMapels.length > 0
      ? guruMapels.map(m => `<div style="margin-top:2px;">• <strong style="color:#fff;">${m}</strong></div>`).join('')
      : '';
    const jenjangDisplay = guruJenjang.length > 0
      ? `<div style="margin-top:0.4rem; padding-top:0.35rem; border-top:1px dashed rgba(255,255,255,0.28);"><i class="fa-solid fa-layer-group" style="margin-right:5px;"></i>Kelas Mengajar:<br><strong style="color:#fde047;">${guruJenjang.join(', ')}</strong></div>`
      : '';
    const profileCard = `
      <div class="sidebar-profile-card">
        <div class="sidebar-profile-top">
          ${avatarHtml}
          <div style="min-width:0; flex:1;">
            <div style="font-weight:700; color:#fff; font-size:0.8rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${auth.name}</div>
            <div style="font-size:0.69rem; color:#fbcfe8;">NIP/User: ${auth.username}</div>
          </div>
        </div>
        ${guruMapels.length > 0 ? `<div><i class="fa-solid fa-book-bookmark" style="margin-right:5px;"></i>Mapel Guru (${guruMapels.length}):${mapelDisplay}</div>` : ''}
        ${jenjangDisplay}
      </div>
    `;
    navLinksEl.innerHTML = `
      ${profileCard}
      <a href="2a-mata-pelajaran.html" class="${activeFile === '2a-mata-pelajaran.html' ? 'active' : ''}"><i class="fa-solid fa-book-bookmark"></i><span>Input Mata Pelajaran</span></a>
      <a href="2-bank-soal.html" class="${activeFile === '2-bank-soal.html' ? 'active' : ''}"><i class="fa-solid fa-file-circle-question"></i><span>Buat Soal & Bank Soal</span></a>
      <a href="5-penilaian-analisis.html" class="${activeFile === '5-penilaian-analisis.html' ? 'active' : ''}"><i class="fa-solid fa-chart-column"></i><span>Penilaian & Rekap Nilai</span></a>
      <a href="7-pengaturan-guru.html" class="${activeFile === '7-pengaturan-guru.html' ? 'active' : ''}"><i class="fa-solid fa-user-gear"></i><span>Pengaturan Guru</span></a>
      <a href="8-panduan-alur.html" class="${activeFile === '8-panduan-alur.html' ? 'active' : ''}"><i class="fa-solid fa-circle-question"></i><span>Panduan & Alur CBT</span></a>
      <a href="#" class="logout-link" onclick="logoutStaff(); return false;"><i class="fa-solid fa-right-from-bracket"></i><span>Keluar (${auth.name})</span></a>
    `;
  } else if (auth && auth.role === 'Wali Kelas') {
    const dbNow = getDB();
    const classesNow = getClassesList(dbNow);
    const liveWali = (dbNow.users || []).find(u => u.username === auth.username);
    const matchedCls = classesNow.find(c => c.waliKelasUsername === auth.username)
      || classesNow.find(c => c.idKelas === (liveWali ? liveWali.idKelas : auth.idKelas));
    const idKls = matchedCls ? matchedCls.idKelas : ((liveWali && liveWali.idKelas) || auth.idKelas || '-');
    const nmKls = matchedCls ? matchedCls.namaKelas : ((liveWali && liveWali.kelas) || auth.kelas || auth.subject || 'Belum Ditugaskan');
    const waliInfo = `<div style="font-size:0.74rem; color:#fbcfe8; padding:0.5rem 0.75rem; background:rgba(219,39,119,0.38); border-radius:8px; margin-bottom:0.45rem;"><i class="fa-solid fa-id-badge" style="margin-right:6px;"></i>Wali Kelas (${auth.name}):<br><strong style="color:#fff;">${nmKls}</strong><br><span style="font-size:0.7rem; color:#fde047;">ID Kelas: ${idKls}</span></div>`;
    navLinksEl.innerHTML = `
      ${waliInfo}
      <a href="6-rekap-wali-kelas.html" class="${activeFile === '6-rekap-wali-kelas.html' ? 'active' : ''}"><i class="fa-solid fa-chalkboard-user"></i><span>Rekap Mapel Wali Kelas</span></a>
      <a href="8-panduan-alur.html" class="${activeFile === '8-panduan-alur.html' ? 'active' : ''}"><i class="fa-solid fa-circle-question"></i><span>Panduan & Alur CBT</span></a>
      <a href="#" class="logout-link" onclick="logoutStaff(); return false;"><i class="fa-solid fa-right-from-bracket"></i><span>Keluar (${auth.name})</span></a>
    `;
  } else {
    const labelOut = auth ? `Keluar (${auth.name})` : 'Portal Login';
    navLinksEl.innerHTML = `
      <a href="1-manajemen-data-pengguna.html" class="${activeFile === '1-manajemen-data-pengguna.html' ? 'active' : ''}"><i class="fa-solid fa-users-gear"></i><span>Data, Kelas & Pengguna</span></a>
      <a href="2a-mata-pelajaran.html" class="${activeFile === '2a-mata-pelajaran.html' ? 'active' : ''}"><i class="fa-solid fa-book-bookmark"></i><span>Input Mata Pelajaran</span></a>
      <a href="2-bank-soal.html" class="${activeFile === '2-bank-soal.html' ? 'active' : ''}"><i class="fa-solid fa-file-circle-question"></i><span>Buat Soal & Bank Soal</span></a>
      <a href="3-ujian-peserta.html" class="${activeFile === '3-ujian-peserta.html' ? 'active' : ''}"><i class="fa-solid fa-laptop-file"></i><span>Ujian Peserta</span></a>
      <a href="4-proctoring-pengawas.html" class="${activeFile === '4-proctoring-pengawas.html' ? 'active' : ''}"><i class="fa-solid fa-shield-halved"></i><span>Proctoring</span></a>
      <a href="5-penilaian-analisis.html" class="${activeFile === '5-penilaian-analisis.html' ? 'active' : ''}"><i class="fa-solid fa-chart-column"></i><span>Penilaian & Analisis</span></a>
      <a href="6-rekap-wali-kelas.html" class="${activeFile === '6-rekap-wali-kelas.html' ? 'active' : ''}"><i class="fa-solid fa-chalkboard-user"></i><span>Rekap Wali Kelas</span></a>
      <a href="8-panduan-alur.html" class="${activeFile === '8-panduan-alur.html' ? 'active' : ''}"><i class="fa-solid fa-circle-question"></i><span>Panduan & Alur CBT</span></a>
      <a href="#" class="logout-link" onclick="logoutStaff(); return false;"><i class="fa-solid fa-right-from-bracket"></i><span>${labelOut}</span></a>
    `;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const refreshAllViews = () => {
    if (typeof renderUsers === 'function') renderUsers();
    if (typeof renderClassesTable === 'function') renderClassesTable();
    if (typeof populateSesiAndRoomSelects === 'function') populateSesiAndRoomSelects();
    if (typeof renderSesiAndRooms === 'function') renderSesiAndRooms();
    const activeElId = document.activeElement ? document.activeElement.id : '';
    const isEditingCfg = ['cfgTitle', 'cfgDuration', 'cfgShuffleQ', 'cfgShuffleOpt'].includes(activeElId);
    if (typeof loadConfig === 'function' && !isEditingCfg) loadConfig();
    if (typeof populateMapelDropdowns === 'function') populateMapelDropdowns(true);
    if (typeof renderMapelTable === 'function') renderMapelTable();
    if (typeof renderQuestions === 'function') renderQuestions();
    if (typeof renderProctoring === 'function') renderProctoring();
    if (typeof renderGrades === 'function') renderGrades();
    if (typeof renderItemAnalysis === 'function') renderItemAnalysis();
    if (typeof renderWaliKelasRekap === 'function') renderWaliKelasRekap();
  };
  const currentPath = (window.location.pathname || '').toLowerCase();
  const isExamPage = currentPath.includes('3-ujian-peserta');
  const isProctorPage = currentPath.includes('4-proctoring-pengawas');
  const isLoginPage = currentPath.endsWith('/') || currentPath.includes('index.html');

  // Halaman ujian, proctoring, dan login mengelola sinkronisasinya sendiri agar tidak terjadi double-fetch
  if (!isExamPage && !isProctorPage && !isLoginPage) {
    syncFromMySQL(refreshAllViews);
    // Polling hemat server Supabase (setiap 30 detik & otomatis jeda saat tab tidak aktif)
    setInterval(() => {
      if (!document.hidden) syncFromMySQL(refreshAllViews);
    }, 30000);
  }
});

// ============================================================================
// HAK AKSES ADMIN & AKSES SEMUA KELAS UNTUK RUANG UJIAN & SESI UJIAN
// ============================================================================
function isCurrentUserAdmin() {
  const auth = getStaffAuth();
  return !!(auth && auth.role === 'Admin');
}

function getAllAvailableClasses(db = getDB()) {
  const classSet = new Set();
  getClassesList(db).forEach(c => {
    if (c.namaKelas && c.namaKelas !== '-') classSet.add(c.namaKelas.trim());
  });
  (db.users || []).forEach(u => {
    if (u.role === 'Siswa' && u.kelas && u.kelas !== '-') classSet.add(u.kelas.trim());
  });
  Object.values(db.sessions || {}).forEach(s => {
    if (s.kelas && s.kelas !== '-') classSet.add(s.kelas.trim());
  });
  return Array.from(classSet).sort();
}

function canClassAccessRoomOrSession(item, studentKelas) {
  if (!item) return true;
  const akses = item.kelasAkses || 'ALL';
  if (akses === 'ALL' || akses === 'Semua Kelas') return true;
  if (Array.isArray(akses)) return akses.includes('ALL') || akses.includes(studentKelas);
  return String(akses).split(',').map(x => x.trim()).includes(studentKelas);
}


// ============================================================================
// SISTEM NOTIFIKASI TOAST MODERN (OTOMATIS MENGGANTIKAN ALERT STANDAR)
// ============================================================================
function showCBTNotification(type = 'info', title = 'Informasi', message = '', duration = 4200) {
  const renderToast = () => {
    let container = document.getElementById('cbt-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'cbt-toast-container';
      document.body.appendChild(container);
    }

    const icons = {
      success: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
      warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
      error: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`,
      info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`
    };

    const toast = document.createElement('div');
    toast.className = `cbt-toast ${type}`;
    toast.style.setProperty('--duration', `${duration}ms`);

    toast.innerHTML = `
      <div class="cbt-toast-icon">${icons[type] || icons.info}</div>
      <div class="cbt-toast-body">
        <div class="cbt-toast-title">${title}</div>
        ${message ? `<div class="cbt-toast-msg">${message}</div>` : ''}
      </div>
      <button class="cbt-toast-close" aria-label="Tutup">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      <div class="cbt-toast-progress"></div>
    `;

    const removeToast = () => {
      if (toast.classList.contains('closing')) return;
      toast.classList.add('closing');
      setTimeout(() => toast.remove(), 350);
    };

    toast.querySelector('.cbt-toast-close').addEventListener('click', removeToast);

    let remaining = duration;
    let start = Date.now();
    let timer = setTimeout(removeToast, remaining);

    toast.addEventListener('mouseenter', () => {
      clearTimeout(timer);
      remaining -= Date.now() - start;
    });

    toast.addEventListener('mouseleave', () => {
      start = Date.now();
      timer = setTimeout(removeToast, remaining);
    });

    container.appendChild(toast);
  };

  if (document.body) {
    renderToast();
  } else {
    window.addEventListener('DOMContentLoaded', renderToast, { once: true });
  }
}

window.alert = function(rawMessage) {
  const msg = String(rawMessage || '');
  const lower = msg.toLowerCase();

  let type = 'info';
  let title = 'Informasi Sistem';

  if (
    lower.includes('diblokir') ||
    lower.includes('ditolak') ||
    lower.includes('salah') ||
    lower.includes('tidak valid') ||
    lower.includes('tidak sesuai') ||
    lower.includes('tidak dibuka') ||
    lower.includes('kosong') ||
    lower.includes('gagal')
  ) {
    type = 'error';
    title = 'Akses / Validasi Gagal';
  } else if (
    lower.includes('peringatan') ||
    lower.includes('minimal harus') ||
    lower.includes('harus lebih') ||
    lower.includes('sudah terdaftar') ||
    lower.includes('sudah digunakan') ||
    lower.includes('tuliskan isi') ||
    lower.includes('waktu ujian telah habis')
  ) {
    type = 'warning';
    title = 'Perhatian';
  } else if (
    lower.includes('berhasil') ||
    lower.includes('diperbarui') ||
    lower.includes('ditambahkan') ||
    lower.includes('disimpan') ||
    lower.includes('terkirim') ||
    lower.includes('dirilis') ||
    lower.includes('dibuka') ||
    lower.includes('selesai') ||
    lower.includes('dikonfirmasi')
  ) {
    type = 'success';
    title = 'Berhasil';
  }

  const duration = (type === 'error' || type === 'warning') ? 5200 : 4000;
  showCBTNotification(type, title, msg, duration);
};


// ============================================================================
// DIALOG KONFIRMASI MODERN
// ============================================================================
function showCBTConfirm({
  type = 'danger',
  title = 'Konfirmasi Tindakan',
  message = 'Apakah Anda yakin ingin melanjutkan?',
  confirmText = 'Ya, Lanjutkan',
  cancelText = 'Batal'
} = {}) {
  return new Promise((resolve) => {
    const icons = {
      danger: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`,
      warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>`,
      info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`
    };

    const backdrop = document.createElement('div');
    backdrop.className = 'cbt-modal-backdrop';
    backdrop.innerHTML = `
      <div class="cbt-modal-box" role="dialog" aria-modal="true">
        <div class="cbt-modal-icon ${type}">${icons[type] || icons.info}</div>
        <div class="cbt-modal-title">${title}</div>
        <div class="cbt-modal-msg">${message}</div>
        <div class="cbt-modal-actions">
          <button type="button" class="cbt-modal-btn cancel" id="cbtModalCancel">${cancelText}</button>
          <button type="button" class="cbt-modal-btn ${type}" id="cbtModalConfirm">${confirmText}</button>
        </div>
      </div>
    `;

    const closeModal = (result) => {
      document.removeEventListener('keydown', onKeyDown);
      backdrop.classList.add('closing');
      setTimeout(() => {
        backdrop.remove();
        resolve(result);
      }, 190);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal(false);
    };

    backdrop.querySelector('#cbtModalCancel').addEventListener('click', () => closeModal(false));
    backdrop.querySelector('#cbtModalConfirm').addEventListener('click', () => closeModal(true));
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(false);
    });
    document.addEventListener('keydown', onKeyDown);

    document.body.appendChild(backdrop);
    backdrop.querySelector('#cbtModalConfirm').focus();
  });
}


// ============================================================================
// UTILITAS IMPOR & TEMPLAT MICROSOFT WORD (.DOCX) TANPA DEPENDENSI EKSTERNAL
// ============================================================================
function _cbtCrc32(bytes) {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc & 1) ? ((crc >>> 1) ^ 0xEDB88320) : (crc >>> 1);
    }
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function _cbtXmlEscape(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Membuat & mengunduh file Microsoft Word (.docx) valid berisi tabel terformat
 */
function downloadDOCX(filename, docTitle, docSubtitle, headers, rows) {
  const enc = new TextEncoder();

  const headerCellsXml = headers.map(h => `
    <w:tc>
      <w:tcPr>
        <w:shd w:val="clear" w:color="auto" w:fill="831843"/>
        <w:tcMar>
          <w:top w:w="100" w:type="dxa"/><w:bottom w:w="100" w:type="dxa"/>
          <w:left w:w="120" w:type="dxa"/><w:right w:w="120" w:type="dxa"/>
        </w:tcMar>
      </w:tcPr>
      <w:p><w:r><w:rPr><w:b/><w:color w:val="FFFFFF"/><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">${_cbtXmlEscape(h)}</w:t></w:r></w:p>
    </w:tc>`).join('');

  const dataRowsXml = rows.map(r => {
    const cellsXml = headers.map((_, idx) => {
      const val = r[idx] !== undefined ? r[idx] : '';
      return `
      <w:tc>
        <w:tcPr>
          <w:tcMar>
            <w:top w:w="80" w:type="dxa"/><w:bottom w:w="80" w:type="dxa"/>
            <w:left w:w="120" w:type="dxa"/><w:right w:w="120" w:type="dxa"/>
          </w:tcMar>
        </w:tcPr>
        <w:p><w:r><w:rPr><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">${_cbtXmlEscape(val)}</w:t></w:r></w:p>
      </w:tc>`;
    }).join('');
    return `<w:tr>${cellsXml}</w:tr>`;
  }).join('');

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    <w:p>
      <w:r>
        <w:rPr><w:b/><w:color w:val="831843"/><w:sz w:val="28"/></w:rPr>
        <w:t>${_cbtXmlEscape(docTitle)}</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:rPr><w:i/><w:color w:val="475569"/><w:sz w:val="19"/></w:rPr>
        <w:t>${_cbtXmlEscape(docSubtitle)}</w:t>
      </w:r>
    </w:p>
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="5000" w:type="pct"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:left w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:bottom w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:right w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:insideH w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
          <w:insideV w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        </w:tblBorders>
      </w:tblPr>
      <w:tr>${headerCellsXml}</w:tr>
      ${dataRowsXml}
    </w:tbl>
    <w:p/>
    <w:sectPr>
      <w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>
      <w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720"/>
    </w:sectPr>
  </w:body>
</w:document>`;

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

  const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  const files = [
    { name: '[Content_Types].xml', data: enc.encode(contentTypesXml) },
    { name: '_rels/.rels', data: enc.encode(relsXml) },
    { name: 'word/document.xml', data: enc.encode(documentXml) }
  ];

  const blob = _cbtBuildZipBlob(files, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename.endsWith('.docx') ? filename : filename + '.docx';
  link.click();
}

function _cbtBuildZipBlob(files, mimeType) {
  const enc = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  files.forEach(f => {
    const nameBytes = enc.encode(f.name);
    const crc = _cbtCrc32(f.data);
    const size = f.data.length;

    const lfh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lfh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    lfh.set(nameBytes, 30);

    localParts.push(lfh, f.data);

    const cdh = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(cdh.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    cdh.set(nameBytes, 46);

    centralParts.push(cdh);
    offset += lfh.length + size;
  });

  const cdOffset = offset;
  const cdSize = centralParts.reduce((acc, b) => acc + b.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, cdOffset, true);
  ev.setUint16(20, 0, true);

  return new Blob([...localParts, ...centralParts, eocd], { type: mimeType });
}

function _cbtExcelColName(colIdxZeroBased) {
  let n = colIdxZeroBased + 1;
  let name = '';
  while (n > 0) {
    const rem = (n - 1) % 26;
    name = String.fromCharCode(65 + rem) + name;
    n = Math.floor((n - 1) / 26);
  }
  return name;
}

/**
 * Membuat & mengunduh file Microsoft Excel (.xlsx) valid tanpa dependensi eksternal
 */
function downloadXLSX(filename, sheetName, headers, rows) {
  const enc = new TextEncoder();
  const safeSheetName = String(sheetName || 'Data')
    .replace(/[\\/?*\[\]:]/g, ' ')
    .trim()
    .slice(0, 31) || 'Data';

  const colWidths = headers.map((h, cIdx) => {
    let maxLen = String(h || '').length;
    rows.forEach(r => {
      const val = r[cIdx] !== undefined && r[cIdx] !== null ? String(r[cIdx]) : '';
      if (val.length > maxLen) maxLen = val.length;
    });
    return Math.min(48, Math.max(12, maxLen + 4));
  });

  const colsXml = colWidths.map((w, idx) =>
    `<col min="${idx + 1}" max="${idx + 1}" width="${w}" customWidth="1"/>`
  ).join('');

  const headerCellsXml = headers.map((h, cIdx) => {
    const ref = `${_cbtExcelColName(cIdx)}1`;
    return `<c r="${ref}" t="inlineStr" s="1"><is><t>${_cbtXmlEscape(h)}</t></is></c>`;
  }).join('');

  const dataRowsXml = rows.map((r, rIdx) => {
    const rowNum = rIdx + 2;
    const styleIdx = (rIdx % 2 === 1) ? '3' : '2';
    const cellsXml = headers.map((_, cIdx) => {
      const ref = `${_cbtExcelColName(cIdx)}${rowNum}`;
      const rawVal = r[cIdx];
      if (typeof rawVal === 'number' && Number.isFinite(rawVal)) {
        return `<c r="${ref}" s="${styleIdx}"><v>${rawVal}</v></c>`;
      }
      const strVal = rawVal !== undefined && rawVal !== null ? String(rawVal) : '';
      return `<c r="${ref}" t="inlineStr" s="${styleIdx}"><is><t xml:space="preserve">${_cbtXmlEscape(strVal)}</t></is></c>`;
    }).join('');
    return `<row r="${rowNum}" ht="20" customHeight="1">${cellsXml}</row>`;
  }).join('');

  const lastColRef = _cbtExcelColName(Math.max(0, headers.length - 1));
  const lastRowNum = Math.max(1, rows.length + 1);
  const dimensionRef = `A1:${lastColRef}${lastRowNum}`;

  const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <dimension ref="${dimensionRef}"/>
  <sheetViews>
    <sheetView workbookViewId="0">
      <pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>
    </sheetView>
  </sheetViews>
  <sheetFormatPr defaultRowHeight="20"/>
  <cols>${colsXml}</cols>
  <sheetData>
    <row r="1" ht="24" customHeight="1">${headerCellsXml}</row>
    ${dataRowsXml}
  </sheetData>
  <autoFilter ref="${dimensionRef}"/>
</worksheet>`;

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="2">
    <font><sz val="11"/><name val="Calibri"/><color rgb="FF1E293B"/></font>
    <font><b/><sz val="11"/><name val="Calibri"/><color rgb="FFFFFFFF"/></font>
  </fonts>
  <fills count="4">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF831843"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFDF2F8"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFCBD5E1"/></left>
      <right style="thin"><color rgb="FFCBD5E1"/></right>
      <top style="thin"><color rgb="FFCBD5E1"/></top>
      <bottom style="thin"><color rgb="FFCBD5E1"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="4">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">
      <alignment horizontal="center" vertical="center" wrapText="1"/>
    </xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1">
      <alignment vertical="center"/>
    </xf>
    <xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1">
      <alignment vertical="center"/>
    </xf>
  </cellXfs>
</styleSheet>`;

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${_cbtXmlEscape(safeSheetName)}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`;

  const workbookRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

  const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;

  const files = [
    { name: '[Content_Types].xml', data: enc.encode(contentTypesXml) },
    { name: '_rels/.rels', data: enc.encode(rootRelsXml) },
    { name: 'xl/workbook.xml', data: enc.encode(workbookXml) },
    { name: 'xl/_rels/workbook.xml.rels', data: enc.encode(workbookRelsXml) },
    { name: 'xl/styles.xml', data: enc.encode(stylesXml) },
    { name: 'xl/worksheets/sheet1.xml', data: enc.encode(sheetXml) }
  ];

  const blob = _cbtBuildZipBlob(files, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename.endsWith('.xlsx') ? filename : filename + '.xlsx';
  link.click();
}

/**
 * Membaca file .docx di browser (mendukung tabel Word maupun paragraf teks)
 */
async function parseDocxFile(file) {
  if (!file || !file.name.toLowerCase().endsWith('.docx')) {
    throw new Error('Format file harus berupa dokumen Microsoft Word (.docx).');
  }
  const buf = await file.arrayBuffer();
  const bytes = new Uint8Array(buf);
  const view = new DataView(buf);

  // Cari End of Central Directory (0x06054b50) dari belakang
  let eocdPos = -1;
  const minPos = Math.max(0, bytes.length - 65557);
  for (let i = bytes.length - 22; i >= minPos; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdPos = i;
      break;
    }
  }
  if (eocdPos < 0) {
    throw new Error('File .docx tidak valid atau rusak (struktur ZIP tidak ditemukan).');
  }

  const totalEntries = view.getUint16(eocdPos + 10, true);
  let cdPos = view.getUint32(eocdPos + 16, true);
  const dec = new TextDecoder('utf-8');
  let docXmlBytes = null;
  let compressionMethod = 0;

  for (let i = 0; i < totalEntries; i++) {
    if (cdPos + 46 > bytes.length || view.getUint32(cdPos, true) !== 0x02014b50) break;
    const method = view.getUint16(cdPos + 10, true);
    const compSize = view.getUint32(cdPos + 20, true);
    const nameLen = view.getUint16(cdPos + 28, true);
    const extraLen = view.getUint16(cdPos + 30, true);
    const commentLen = view.getUint16(cdPos + 32, true);
    const lfhOffset = view.getUint32(cdPos + 42, true);

    const entryName = dec.decode(bytes.subarray(cdPos + 46, cdPos + 46 + nameLen));
    if (entryName === 'word/document.xml') {
      const lfhNameLen = view.getUint16(lfhOffset + 26, true);
      const lfhExtraLen = view.getUint16(lfhOffset + 28, true);
      const dataStart = lfhOffset + 30 + lfhNameLen + lfhExtraLen;
      docXmlBytes = bytes.subarray(dataStart, dataStart + compSize);
      compressionMethod = method;
      break;
    }
    cdPos += 46 + nameLen + extraLen + commentLen;
  }

  if (!docXmlBytes) {
    throw new Error('Konten dokumen (word/document.xml) tidak ditemukan di dalam file .docx.');
  }

  let xmlText = '';
  if (compressionMethod === 0) {
    xmlText = dec.decode(docXmlBytes);
  } else if (compressionMethod === 8) {
    const ds = new DecompressionStream('deflate-raw');
    const writer = ds.writable.getWriter();
    writer.write(docXmlBytes);
    writer.close();
    const decompressedBuf = await new Response(ds.readable).arrayBuffer();
    xmlText = dec.decode(decompressedBuf);
  } else {
    throw new Error('Metode kompresi ZIP pada file .docx tidak didukung.');
  }

  const xmlDoc = new DOMParser().parseFromString(xmlText, 'application/xml');
  const getParaText = (pNode) => {
    const texts = [];
    const walker = xmlDoc.createTreeWalker(pNode, NodeFilter.SHOW_ELEMENT, null);
    let node = walker.nextNode();
    while (node) {
      const ln = node.localName;
      if (ln === 't') texts.push(node.textContent || '');
      else if (ln === 'tab') texts.push('\t');
      else if (ln === 'br' || ln === 'cr') texts.push('\n');
      node = walker.nextNode();
    }
    return texts.join('').trim();
  };

  // Ekstrak seluruh tabel (<w:tbl>)
  const tables = [];
  const tblNodes = Array.from(xmlDoc.getElementsByTagName('*')).filter(n => n.localName === 'tbl');
  tblNodes.forEach(tbl => {
    const rows = [];
    const trNodes = Array.from(tbl.childNodes).filter(n => n.localName === 'tr');
    trNodes.forEach(tr => {
      const cells = [];
      const tcNodes = Array.from(tr.childNodes).filter(n => n.localName === 'tc');
      tcNodes.forEach(tc => {
        const pNodes = Array.from(tc.childNodes).filter(n => n.localName === 'p');
        const cellText = pNodes.map(getParaText).filter(Boolean).join('\n').trim();
        cells.push(cellText);
      });
      if (cells.some(c => c !== '')) rows.push(cells);
    });
    if (rows.length > 0) tables.push(rows);
  });

  // Ekstrak paragraf di luar tabel (<w:body> > <w:p>)
  const bodyNode = Array.from(xmlDoc.getElementsByTagName('*')).find(n => n.localName === 'body');
  const paragraphs = [];
  if (bodyNode) {
    Array.from(bodyNode.childNodes).forEach(n => {
      if (n.localName === 'p') {
        const txt = getParaText(n);
        if (txt) paragraphs.push(txt);
      }
    });
  }

  return { tables, paragraphs };
}

/**
 * Toggle tampilkan / sembunyikan password pada kolom input
 */
function togglePasswordVisibility(inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  if (btnEl) {
    btnEl.setAttribute('aria-label', isHidden ? 'Sembunyikan password' : 'Lihat password');
    btnEl.setAttribute('title', isHidden ? 'Sembunyikan password' : 'Lihat password');
    const icon = btnEl.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-eye', !isHidden);
      icon.classList.toggle('fa-eye-slash', isHidden);
    }
  }
}


// ============================================================================
// HELPER KONTEN KAYA (EDITOR WORD, RUMUS MATEMATIKA & KOMPRESI GAMBAR)
// ============================================================================
function sanitizeCbtRichHtml(rawHtml) {
  if (rawHtml === null || rawHtml === undefined) return '';
  const str = String(rawHtml);
  // Jika teks biasa tanpa tag HTML, pertahankan baris baru
  if (!/<[a-z][\s\S]*>/i.test(str)) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br>');
  }
  const tpl = document.createElement('template');
  tpl.innerHTML = str;

  // Hapus elemen berbahaya
  tpl.content.querySelectorAll('script, style, iframe, object, embed, form, input, button, link, meta').forEach(el => el.remove());

  // Bersihkan atribut event handler (onclick, onerror, onload, dll.)
  tpl.content.querySelectorAll('*').forEach(el => {
    Array.from(el.attributes).forEach(attr => {
      const name = attr.name.toLowerCase();
      const val = (attr.value || '').trim().toLowerCase();
      if (name.startsWith('on') || val.startsWith('javascript:')) {
        el.removeAttribute(attr.name);
      }
    });
    if (el.tagName === 'IMG') {
      el.classList.add('cbt-img-zoomable');
    }
  });

  return tpl.innerHTML;
}

function stripHtmlToPlainText(htmlStr) {
  if (!htmlStr) return '';
  const div = document.createElement('div');
  div.innerHTML = String(htmlStr);
  return (div.textContent || div.innerText || '').replace(/\s+/g, ' ').trim();
}

function normalizeAnswerValue(val) {
  if (!val) return '';
  return String(val)
    .replace(/contenteditable="true"/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function compressImageFileToDataUrl(file, maxWidth = 900, quality = 0.82) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      return reject(new Error('File harus berupa gambar (JPG, PNG, WebP, GIF, atau SVG).'));
    }
    // SVG langsung baca sebagai Data URL tanpa rasterisasi
    if (file.type === 'image/svg+xml') {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Gagal membaca file SVG.'));
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxWidth) {
          h = Math.round((h * maxWidth) / w);
          w = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        const outType = (file.type === 'image/png' && file.size < 180000) ? 'image/png' : 'image/jpeg';
        const dataUrl = canvas.toDataURL(outType, quality);
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('File gambar tidak dapat diproses.'));
      img.src = ev.target.result;
    };
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });
}

function openCbtImageZoom(src) {
  if (!src) return;
  let lb = document.getElementById('cbtGlobalLightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'cbtGlobalLightbox';
    lb.className = 'cbt-lightbox';
    lb.innerHTML = '<img id="cbtGlobalLightboxImg" src="" alt="Perbesar Gambar">';
    lb.onclick = () => { lb.style.display = 'none'; };
    document.body.appendChild(lb);
  }
  document.getElementById('cbtGlobalLightboxImg').src = src;
  lb.style.display = 'flex';
}


function getSubjectsMetaMap(db = getDB()) {
  let localMeta = {};
  try {
    localMeta = JSON.parse(localStorage.getItem('CBT_MAPEL_META_V1_SDT') || '{}') || {};
  } catch (e) {
    localMeta = {};
  }
  const dbMeta = (db.settings && typeof db.settings.subjectsMeta === 'object' && db.settings.subjectsMeta)
    ? db.settings.subjectsMeta
    : {};
  return { ...(typeof DEFAULT_OFFICIAL_SUBJECTS_META !== 'undefined' ? DEFAULT_OFFICIAL_SUBJECTS_META : {}), ...localMeta, ...dbMeta };
}

function parseStudentGradeInfo(studentKelas) {
  const raw = String(studentKelas || '').trim();
  const upper = raw.toUpperCase();
  let gradeNum = null;

  // Match Roman numerals VII, VIII, IX, X, XI, XII or digits 1..12
  if (/IX/.test(upper)) gradeNum = 9;
  else if (/VIII/.test(upper)) gradeNum = 8;
  else if (/VII/.test(upper)) gradeNum = 7;
  else if (/XII/.test(upper)) gradeNum = 12;
  else if (/XI/.test(upper)) gradeNum = 11;
  else if (/X/.test(upper) && !/IX/.test(upper)) gradeNum = 10;
  else {
    const m = upper.match(/(?:KELAS\s*)?(\d{1,2})/);
    if (m) gradeNum = parseInt(m[1], 10);
  }

  let jenjang = 'UNKNOWN';
  if (upper.includes('SMK') || upper.includes('SMA') || (gradeNum !== null && gradeNum >= 10 && gradeNum <= 12)) {
    jenjang = 'SMK';
  } else if (upper.includes('SMP') || upper.includes('MTS') || (gradeNum !== null && gradeNum >= 7 && gradeNum <= 9)) {
    jenjang = 'SMP';
  } else if (upper.includes('SD') || upper.includes('MI') || (gradeNum !== null && gradeNum >= 1 && gradeNum <= 6)) {
    jenjang = 'SD';
  }

  return { raw, upper, gradeNum, jenjang };
}

function doesSubjectMatchStudentClass(subjectName, studentKelas, db = getDB()) {
  if (!studentKelas || String(studentKelas).trim() === '' || String(studentKelas).trim() === '-') {
    return true;
  }
  const metaMap = getSubjectsMetaMap(db);
  const info = metaMap[subjectName] || {};
  const targetLevel = String(info.level || 'Semua Jenjang').trim();
  const normLevel = targetLevel.toLowerCase();

  if (!targetLevel || normLevel === 'semua jenjang' || normLevel === 'all') {
    return true;
  }

  const st = parseStudentGradeInfo(studentKelas);

  // Specific SMP grades
  if (normLevel === 'smp kelas 7' || normLevel.includes('kelas 7)')) {
    return st.gradeNum === 7 || (st.gradeNum === null && st.upper.includes('7'));
  }
  if (normLevel === 'smp kelas 8' || normLevel.includes('kelas 8)')) {
    return st.gradeNum === 8 || (st.gradeNum === null && st.upper.includes('8'));
  }
  if (normLevel === 'smp kelas 9' || normLevel.includes('kelas 9)')) {
    return st.gradeNum === 9 || (st.gradeNum === null && st.upper.includes('9'));
  }

  // General SMP (Kelas 7-9)
  if (normLevel.startsWith('smp')) {
    return st.jenjang === 'SMP' || (st.gradeNum !== null && st.gradeNum >= 7 && st.gradeNum <= 9);
  }

  // SD Rendah (Kelas 1-3)
  if (normLevel.includes('sd rendah') || normLevel.includes('1-3')) {
    return (st.gradeNum !== null && st.gradeNum >= 1 && st.gradeNum <= 3);
  }

  // SD Tinggi (Kelas 4-6)
  if (normLevel.includes('sd tinggi') || normLevel.includes('4-6')) {
    return (st.gradeNum !== null && st.gradeNum >= 4 && st.gradeNum <= 6);
  }

  // General SD (Semua Kelas 1-6)
  if (normLevel.startsWith('sd')) {
    return st.jenjang === 'SD' || (st.gradeNum !== null && st.gradeNum >= 1 && st.gradeNum <= 6);
  }

  // SMK / Kejuruan
  if (normLevel.startsWith('smk') || normLevel.includes('kejuruan')) {
    return st.jenjang === 'SMK' || (st.gradeNum !== null && st.gradeNum >= 10 && st.gradeNum <= 12);
  }

  return true;
}

function getGlobalActiveSubjects(db = getDB()) {
  const savedActive = JSON.parse(localStorage.getItem('CBT_ACTIVE_MAPELS_V1_SDT') || 'null');
  if (Array.isArray(db.settings?.activeSubjects) && db.settings.activeSubjects.length > 0) {
    return db.settings.activeSubjects;
  }
  if (Array.isArray(savedActive) && savedActive.length > 0) {
    return savedActive;
  }
  const fallback = db.settings?.subject || 'Informatika & Literasi Digital';
  return [fallback];
}

function getIndonesianDayName(dateStr) {
  if (!dateStr) return '';
  const parts = String(dateStr).split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return '';
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  return days[d.getDay()] || '';
}

function formatIndonesianDate(dateStr) {
  if (!dateStr) return '';
  const parts = String(dateStr).split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return dateStr;
  const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  return `${String(parts[2]).padStart(2, '0')} ${months[parts[1] - 1] || ''} ${parts[0]}`;
}

function formatSessionScheduleLabel(s) {
  if (!s) return '-';
  const dayName = s.examDay || getIndonesianDayName(s.examDate);
  const dateFmt = s.examDate ? formatIndonesianDate(s.examDate) : '';
  const datePart = dayName && dateFmt ? ` - ${dayName}, ${dateFmt}` : (dateFmt ? ` - ${dateFmt}` : '');
  return `${s.name}${datePart} (${s.start} - ${s.end})`;
}

function getSessionActiveSubjects(sesiLabel, db = getDB(), studentKelas = null) {
  const savedMeta = JSON.parse(localStorage.getItem('CBT_SESI_RUANG_META_V1_SDT') || 'null');
  const sessionsList = (savedMeta && Array.isArray(savedMeta.sessionsList) && savedMeta.sessionsList.length > 0)
    ? savedMeta.sessionsList
    : (db.sessionsList || []);

  const norm = String(sesiLabel || '').trim().toLowerCase();
  const matchedSesi = sessionsList.find(s => {
    const labelWithDate = formatSessionScheduleLabel(s).toLowerCase();
    const legacyLabel = `${s.name} (${s.start} - ${s.end})`.toLowerCase();
    return labelWithDate === norm || legacyLabel === norm || String(s.name || '').trim().toLowerCase() === norm;
  });

  let rawSubjects = [];
  if (matchedSesi && Array.isArray(matchedSesi.activeSubjects) && matchedSesi.activeSubjects.length > 0) {
    rawSubjects = matchedSesi.activeSubjects;
  } else {
    rawSubjects = getGlobalActiveSubjects(db);
  }

  if (studentKelas && String(studentKelas).trim() !== '' && String(studentKelas).trim() !== '-') {
    return rawSubjects.filter(subj => doesSubjectMatchStudentClass(subj, studentKelas, db));
  }
  return rawSubjects;
}


function isClassAllowedInAccess(kelasAkses, studentKelas) {
  if (!kelasAkses || kelasAkses === 'ALL' || kelasAkses === 'Semua Kelas') return true;
  if (!studentKelas) return false;
  const norm = s => String(s || '').trim().toLowerCase();
  const target = norm(studentKelas);
  const allowed = Array.isArray(kelasAkses)
    ? kelasAkses.map(norm)
    : String(kelasAkses).split(',').map(norm).filter(Boolean);
  return allowed.includes('all') || allowed.includes('semua kelas') || allowed.includes(target);
}
