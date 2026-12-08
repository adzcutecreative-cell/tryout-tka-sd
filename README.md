# Tryout TKA SD Negeri 1 Beber

Webapp tryout Tes Kemampuan Akademik (TKA) jenjang SD untuk **SD Negeri 1 Beber, Kecamatan Beber**. Satu file `index.html` yang berjalan offline dan siap diterbitkan lewat GitHub Pages.

## Fitur

- **Halaman siswa** — hanya menampilkan soal dan nilai akhir.
  - Pilih Matematika atau Bahasa Indonesia.
  - 30 soal acak per tryout dari bank soal 90 soal per mata pelajaran.
  - Komposisi tingkat kognitif: C1 Mengingat 3, C2 Memahami 7, C3 Menerapkan 6, C4 Menganalisis 8, C5 Mengevaluasi 3, C6 Mencipta 3.
  - Timer 75 menit, navigasi nomor soal, tanda ragu-ragu.
  - Bentuk soal: pilihan ganda sederhana, pilihan ganda kompleks (pilih semua jawaban benar), dan kategori Benar/Salah — sesuai kerangka asesmen TKA SD.
- **Halaman guru** — dilindungi PIN yang dibuat sendiri saat pertama kali dibuka (tersimpan di localStorage perangkat).
  - Pembahasan dan kunci seluruh bank soal, dengan jumlah soal per level C1–C6.
  - Rekap hasil tryout (nama, kelas, mata pelajaran, jumlah benar, nilai) dari localStorage.
  - Ekspor CSV rekap hasil dan bank soal (bisa dibuka di Excel/Google Sheets).
  - Impor soal dari CSV spreadsheet.

## Format CSV impor soal

Kolom: `subject,level,topic,type,stimulus,question,options,answer,explanation`

- `options` dipisah tanda `|`, contoh: `10|12|14|16`
- `answer` adalah indeks jawaban benar mulai dari 0, dipisah `;` untuk jawaban lebih dari satu, contoh: `0;2`
- `type`: `pg`, `pgk`, atau `kategori`

## Cara menerbitkan di GitHub Pages

1. Push `index.html` dan `README.md` ke branch `main`.
2. Buka **Settings → Pages**, pilih source branch `main` folder `/ (root)`.
3. Situs terbit di `https://<username>.github.io/tryout-tka-sd/`.

## Catatan

- Soal-soal di bank soal adalah soal latihan orisinal yang disusun mengikuti kerangka asesmen TKA SD (Matematika: bilangan, geometri dan pengukuran, data; Bahasa Indonesia: teks informasi dan fiksi). Ini bukan soal resmi TKA.
- Karena berjalan tanpa server, PIN, bank soal hasil impor, dan rekap hasil tersimpan lokal di browser perangkat yang digunakan. Ekspor CSV secara berkala untuk cadangan rekap.
