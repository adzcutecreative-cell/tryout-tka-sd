# Tryout TKA SD Negeri 1 Beber

Webapp tryout Tes Kemampuan Akademik (TKA) jenjang SD untuk **SD Negeri 1 Beber, Kecamatan Beber**. Satu file `index.html`, responsif di laptop dan HP, terbit di GitHub Pages:

**https://adzcutecreative-cell.github.io/tryout-tka-sd/**

Link Pages di atas yang dibagikan ke siswa. Jangan bagikan link repo ini ke siswa, karena kode di repo memuat kunci dan pembahasan soal.

## Fitur

- **Halaman siswa** — hanya menampilkan soal dan nilai akhir.
  - Pilih Matematika atau Bahasa Indonesia, isi nama dan kelas.
  - 30 soal acak per tryout dari bank soal 90 soal per mata pelajaran, urutan soal dan pilihan jawaban diacak.
  - Komposisi tingkat kognitif per 30 soal: C1 Mengingat 3, C2 Memahami 7, C3 Menerapkan 6, C4 Menganalisis 8, C5 Mengevaluasi 3, C6 Mencipta 3.
  - Timer 75 menit, navigasi nomor soal, tanda ragu-ragu.
  - Bentuk soal: pilihan ganda sederhana, pilihan ganda kompleks (pilih semua jawaban benar), dan kategori Benar/Salah, sesuai kerangka asesmen TKA SD.
- **Halaman guru** — dilindungi PIN yang dibuat sendiri saat pertama kali dibuka (minimal 6 karakter, tersimpan di browser perangkat).
  - Pembahasan dan kunci seluruh bank soal, dengan jumlah soal per level C1–C6.
  - **Livescore ala livescore CASN** — panel LIVE di halaman guru yang **otomatis refresh tiap 15 detik** (ada hitung mundur dan bar progres), menampilkan total hasil masuk, jumlah peserta, nilai tertinggi, rata-rata, dan jam terakhir diperbarui. Hasil yang baru masuk ditandai badge "+N hasil baru" dan barisnya menyala hijau. Ada tombol **Refresh Sekarang** dan **Jeda/Lanjutkan Livescore**. Livescore berhenti saat keluar dari halaman guru dan tidak refresh saat tab browser tidak aktif.
  - Rekap hasil **gabungan dari semua device** lewat Google Sheets, ditampilkan sebagai **ranking** urut nilai tertinggi (peringkat 1–3 ditandai medali), filter Gabungan / Matematika / Bahasa Indonesia.
  - Ekspor CSV ranking dan bank soal (bisa dibuka di Excel/Google Sheets).
  - Impor soal dari CSV spreadsheet.

## Rekap gabungan semua device

Endpoint Google Sheets sudah tertanam di webapp, jadi hasil tryout dari laptop dan HP mana pun otomatis terkirim ke spreadsheet rekap guru. Guru cukup membuka **Halaman Guru** dan masuk PIN — **livescore langsung aktif dan ranking diperbarui otomatis tiap 15 detik** tanpa perlu klik apa pun. Tombol **Muat Rekap Gabungan & Ranking** tetap ada untuk memuat manual.

Bila pengiriman gagal (misalnya tidak ada internet), nilai siswa tetap tampil dan hasil tetap tersimpan lokal di perangkat itu.

### Membuat endpoint sendiri (bila memakai spreadsheet lain)

1. Buat Google Sheet baru, buka menu **Extensions → Apps Script**.
2. Hapus seluruh isi editor, tempel isi file [`apps-script.gs`](apps-script.gs). **Penting:** tempel sebagai kode tingkat atas, jangan di dalam `function myFunction() { ... }`, karena fungsi `doGet` dan `doPost` harus berdiri sendiri.
3. Simpan, lalu **Deploy → New deployment**, type **Web app**, **Execute as: Me**, **Who has access: Anyone**.
4. Salin URL yang berakhiran `/exec` (bukan `/dev`, URL `/dev` hanya bisa dibuka pemilik akun).
5. Tempel URL itu di kotak *Rekap Gabungan Semua Device* pada halaman guru, atau bagikan link Pages dengan parameter `?api=URL`.

Sheet bernama **Rekap** dan header kolomnya dibuat otomatis saat hasil pertama masuk. Setiap hasil punya id unik sehingga tidak tercatat dua kali.

## Cara membuka di laptop

- **Online:** buka https://adzcutecreative-cell.github.io/tryout-tka-sd/ di browser.
- **Offline:** unduh `index.html` dari repo ini (**Code → Download ZIP**, ekstrak), lalu klik dua kali file-nya. Tidak perlu instal apa pun. Rekap gabungan hanya terkirim bila ada internet.

## Cara mengakses dari HP

- **Online (paling mudah):** buka link Pages di browser HP, tampilannya responsif menyesuaikan layar.
- **Offline:** kirim file `index.html` ke HP (WhatsApp, kabel USB, atau Google Drive), lalu buka dengan browser HP (Chrome).

## Format CSV impor soal

Kolom: `subject,level,topic,type,stimulus,question,options,answer,explanation`

- `options` dipisah tanda `|`, contoh: `10|12|14|16`
- `answer` adalah indeks jawaban benar mulai dari 0, dipisah `;` untuk jawaban lebih dari satu, contoh: `0;2`
- `type`: `pg`, `pgk`, atau `kategori`

## Catatan

- Soal di bank soal adalah soal latihan orisinal yang disusun mengikuti kerangka asesmen TKA SD (Matematika: bilangan, geometri dan pengukuran, data; Bahasa Indonesia: teks informasi dan fiksi). Ini bukan soal resmi TKA.
- PIN guru dan soal hasil impor tersimpan di browser perangkat yang dipakai. Rekap gabungan tersimpan di Google Sheet milik guru.
- Siapa pun yang memegang URL endpoint bisa membaca/menulis rekap, jadi jangan publikasikan URL endpoint secara terbuka.
