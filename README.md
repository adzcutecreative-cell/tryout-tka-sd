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
  - Rekap hasil tryout ditampilkan sebagai **ranking** (peringkat 1–3 ditandai medali), bisa difilter Gabungan / Matematika / Bahasa Indonesia.
  - Rekap bisa **digabung dari semua device** lewat Google Sheets (lihat bagian di bawah); tanpa pengaturan itu rekap hanya lokal di perangkat.
  - Ekspor CSV ranking gabungan dan bank soal (bisa dibuka di Excel/Google Sheets).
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
- PIN dan bank soal hasil impor tersimpan lokal di browser perangkat. Rekap hasil bisa digabung semua device lewat Google Sheets; tanpa endpoint, rekap hanya lokal.

## Cara membuka di laptop

1. Unduh `index.html` dari repo ini (tombol **Code → Download ZIP**, lalu ekstrak), atau clone repo.
2. Klik dua kali `index.html`, akan terbuka di browser (Chrome/Edge/Firefox). Tidak perlu internet, tidak perlu instal apa pun.
3. Siswa mengisi nama dan kelas, memilih Matematika atau Bahasa Indonesia, lalu mengerjakan 30 soal dalam 75 menit.
4. Guru membuka tombol **Halaman Guru**, membuat PIN sendiri saat pertama kali (minimal 6 karakter), lalu bisa melihat pembahasan, rekap hasil, dan ekspor CSV.

## Cara mengakses dari HP

**Cara 1 — lewat link (paling mudah, perlu internet):**
Buka https://adzcutecreative-cell.github.io/tryout-tka-sd/ di browser HP. Tampilannya responsif menyesuaikan layar HP. Link ini yang dibagikan ke siswa.

**Cara 2 — offline di HP:**
1. Kirim file `index.html` ke HP (WhatsApp, kabel USB, atau Google Drive).
2. Buka file tersebut dengan browser HP (Chrome). Jika HP bertanya aplikasi pembuka, pilih Chrome.
3. Setelah terbuka sekali, file bisa dibuka lagi kapan saja tanpa internet dari folder unduhan.

## Rekap gabungan semua device + ranking (Google Sheets)

Agar hasil dari semua laptop/HP siswa terkumpul di satu spreadsheet dan halaman guru bisa menampilkan ranking gabungan, hubungkan webapp ke Google Sheets lewat Google Apps Script. Sekali atur, berlaku untuk semua device.

### Langkah membuat endpoint (sekali saja, oleh guru)

1. Buat Google Sheet baru, misalnya bernama **Rekap Tryout TKA SD**.
2. Di sheet itu buka menu **Extensions → Apps Script**.
3. Hapus isi editor, tempel seluruh isi file [`apps-script.gs`](apps-script.gs) dari repo ini, lalu simpan (ikon disket).
4. Klik **Deploy → New deployment**, pilih type **Web app**.
5. Isi: **Execute as: Me**, **Who has access: Anyone**, lalu klik **Deploy** dan izinkan akses bila diminta.
6. Salin **URL Web App** yang berakhiran `/exec`.

Sheet bernama **Rekap** dan header kolomnya dibuat otomatis saat hasil pertama masuk. Setiap hasil punya id unik, jadi kiriman yang sama tidak tercatat dua kali.

### Menghubungkan webapp ke endpoint

Pilih salah satu:

- **Per device:** buka **Halaman Guru** di tiap laptop/HP, tempel URL `/exec` pada kotak *Rekap Gabungan Semua Device*, klik **Simpan URL**.
- **Satu link untuk semua device (paling praktis):** bagikan link Pages dengan parameter `?api=`, contoh:
  `https://adzcutecreative-cell.github.io/tryout-tka-sd/?api=https://script.google.com/macros/s/XXXX/exec`
  URL endpoint tersimpan otomatis di browser device yang membuka link itu, jadi siswa cukup membuka link tersebut.

Setelah terhubung, setiap siswa selesai tryout hasilnya otomatis terkirim ke spreadsheet (selain tetap tersimpan lokal). Bila pengiriman gagal (misalnya tidak ada internet), nilai siswa tetap tampil dan hasil lokal tidak hilang.

### Melihat ranking gabungan

1. Buka **Halaman Guru**, klik **Muat Rekap Gabungan & Ranking**.
2. Data spreadsheet digabung dengan rekap lokal tanpa duplikat, lalu ditampilkan urut nilai tertinggi.
3. Gunakan tombol **Gabungan / Matematika / Bahasa Indonesia** untuk ranking per mata pelajaran. Peringkat 1–3 ditandai medali.
4. Tombol **Ekspor CSV Rekap** mengunduh ranking yang sedang tampil (termasuk kolom peringkat) untuk dibuka di Excel/Google Sheets.

### Tanpa endpoint

Bila URL endpoint tidak diatur, webapp tetap berjalan penuh: rekap dan ranking hanya dari hasil di perangkat itu sendiri (localStorage), dan tidak ada data yang dikirim ke mana pun.

## Catatan penting soal data

- PIN guru dan soal hasil impor tersimpan di browser perangkat yang dipakai.
- Rekap gabungan tersimpan di Google Sheet milik guru; siapa pun yang memegang URL endpoint bisa membaca/menulis rekap, jadi bagikan link `?api=` hanya ke siswa/peserta tryout, jangan dipublikasikan terbuka.
- Jangan bagikan link repo GitHub ke siswa, karena kode di repo memuat kunci dan pembahasan soal. Bagikan hanya link GitHub Pages.
