# Panduan Update — SDM GLN Cerdas

Setiap perubahan yang disimpan (commit) ke branch `main` otomatis tayang di website dalam ±1–2 menit.

## Cara 1 — lewat Claude Code (disarankan)
Buka sesi Claude Code dengan repo `sdmswkgedung-pixel/sdm_gln_cerdas`, lalu tulis permintaan biasa, misalnya:
- "Tambah menu Klaim Alat Bantu Dengar di Bekerja, link ini …, untuk seluruh pegawai"
- "Ganti tenggat di Kalender SDM jadi 10 Januari 2027"
- "Aktifkan Kesiapan Pegawai dalam Menjabat, linknya …"
Claude mengedit, mengetes di browser, lalu menyimpan ke GitHub.

## Cara 2 — edit langsung di github.com
1. Buka repo → folder `data` → `layanan.js` → ikon pensil (Edit).
2. Ubah atau tambah satu blok layanan. Contoh menambah menu:
   ```js
   { name:"Klaim Alat Bantu Dengar", text:"Pengajuan penggantian alat bantu dengar.", who:"Seluruh pegawai", status:"ok", url:"https://..." },
   ```
3. **Perhatikan koma** di antara blok dan tanda kutip `"` di awal-akhir teks. Kurang satu koma = semua menu hilang dari halaman.
4. Klik **Commit changes**. Tunggu 1–2 menit, buka website, cek.
5. Kalau halaman kosong/rusak: buka tab **History** file itu, pilih versi sebelumnya, atau minta Claude memperbaikinya.

## Dokumen baru (PDF/gambar)
1. Unggah ke OneDrive sdm.gln, folder `3. GLN Cerdas_Website`.
2. Share → **People in Waskita Karya** → Can view → Copy link.
3. Tempel link di `data/layanan.js` dan beri `lock:true`.
**Jangan unggah dokumen ke repo GitHub ini** — repo ini publik.

## Isi blok layanan
| Kolom | Isi |
|---|---|
| `name` | Judul kartu |
| `text` | Keterangan singkat |
| `who` | Untuk siapa |
| `status` | `"ok"` aktif · `"draft"` disiapkan (tombol tidak muncul) |
| `url` | Satu tombol "Buka" |
| `links` | Beberapa tombol: `[ { label:"…", url:"…" }, … ]` |
| `lock` | `true` untuk link OneDrive/SharePoint kantor (muncul keterangan gembok) |
Link kosong (`""`) tidak ditampilkan, jadi aman dipakai untuk "link menyusul".

## Penghitung klik & kunjungan
Angka "Dibuka N kali" di kartu dan "Dikunjungi N kali" di kaki halaman berasal dari Google Sheet
"Hitung SDM GLN Cerdas" (akun Google SDM GLN) lewat Apps Script. Cara pasang ada di `tools/hitung-klik.gs`.
- Mengaktifkan: isi `var HITUNG = "https://script.google.com/macros/s/.../exec";` di `data/layanan.js`.
- Mematikan: kosongkan jadi `""`. Angka hilang, website tetap jalan.
- Satu perangkat dihitung sekali per kartu per hari. Yang dikirim hanya kode kartu dan tanggal.
- Kode kartu dibuat dari judulnya; **mengganti judul kartu = hitungan mulai dari nol** (baris lama tetap ada di Sheet).
- Angka di website diperbarui paling cepat 60 detik setelah klik.

- Tab **Ringkasan** di Sheet itu berisi rumus otomatis (kunjungan hari ini, 7 hari, kartu terpopuler, grafik per hari).
  Jangan diketik manual; cukup dibuka. Sebelum peluncuran, hapus baris uji coba di tab Total dan Harian (tab Ringkasan ikut bersih).

## Tambahan kecil di kaki halaman
- **Tanggal "Isi halaman diperbarui terakhir"** diambil otomatis dari tanggal commit terakhir di GitHub. Tidak perlu diubah tangan;
  kalau GitHub tidak bisa dihubungi, baris itu tidak muncul.
- **Pasang di layar utama HP (PWA)**: file `manifest.webmanifest`, `sw.js`, dan ikon di `img/ikon-*.png`.
  Kalau mengganti ikon, ganti keempat PNG sekaligus. Kalau pegawai masih melihat versi lama setelah update besar,
  naikkan `VERSI` di `sw.js` (mis. `sdm-gln-v2`).
- **Tombol "Beri masukan"**: isi `var UMPAN_BALIK = "https://forms.office.com/...";` di `data/layanan.js` dengan tautan
  Microsoft Forms (batasi untuk akun @waskita.co.id). Kosongkan `""` untuk menyembunyikan tombol.
- **Poster QR** (A4) untuk ditempel di kantor/proyek ada di OneDrive SDM GLN, folder "3. GLN Cerdas_Website". Tautannya bit.ly/sdmglnc8.
