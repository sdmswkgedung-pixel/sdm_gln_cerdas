# SDM GLN Cerdas

Portal layanan SDM & Umum Divisi Gedung & Luar Negeri, PT Waskita Karya (Persero) Tbk.

Website: https://sdmswkgedung-pixel.github.io/sdm_gln_cerdas/
Link pendek untuk pegawai: https://bit.ly/sdmglnc8 (akun Bitly SDM GLN; tujuan tidak bisa diubah di paket gratis, jadi jangan ganti nama repo ini)

| File | Isi |
|---|---|
| `index.html` | Tampilan halaman, panel Struktur / Tanya SDM / Kalender. Jarang diubah. |
| `data/layanan.js` | **Daftar menu/layanan.** File yang paling sering diubah. |
| `PANDUAN-UPDATE.md` | Cara mengubah isi website untuk tim SDM. |

Dokumen (materi onboarding, AKHLAK, kacamata, peta pegawai, hasil gaya kerja) **tidak disimpan di repo ini**.
Semuanya ada di OneDrive sdm.gln@waskita.co.id, folder `3. GLN Cerdas_Website`, dan hanya bisa dibuka dengan akun @waskita.co.id.
Repo ini publik: jangan menaruh dokumen, data pribadi, atau daftar nama di sini.

## Jaga malam otomatis (GitHub Actions)
Tiap tanggal 1, workflow **Jaga malam** (`.github/workflows/jaga-malam.yml`) menjalankan `tools/cek-link.js`:
membuka semua link di `data/layanan.js` dan `index.html`, lalu membaca daftar tanggal di `tools/tenggat.txt`.
Kalau ada link mati atau tanggal sudah lewat, workflow membuat **Issue** di repo ini (tab Issues) dan run-nya merah.
- Bisa dijalankan kapan saja: tab **Actions** → Jaga malam → **Run workflow**.
- Yang **tidak** terdeteksi: link OneDrive/Forms yang berubah jadi minta login (tetap menjawab 200). Itu dicek manual di browser.
- GitHub mematikan jadwal otomatis bila repo tidak ada commit selama 60 hari. Kalau tab Actions menampilkan peringatan itu, klik **Enable workflow**.
- Setiap menulis tanggal baru di website, tambahkan barisnya di `tools/tenggat.txt`.

## 5 pertanyaan sebelum minta perubahan ke Claude
Supaya hasilnya tetap benar walau yang meminta bukan pemilik repo, jawab dulu lima hal ini di permintaan:
1. **Siapa pemakainya?** Seluruh pegawai, kantor divisi, personil proyek, atau jabatan tertentu.
2. **Apa sumber aturannya?** Nomor SK/SE/surat MSDM, atau tangkapan layar aplikasi. Tanpa sumber, Claude tidak boleh mengarang ketentuan.
3. **Dokumennya publik atau perlu login?** Publik boleh link biasa; dokumen kepegawaian wajib OneDrive sdm.gln + `lock:true`.
4. **Sampai kapan teksnya berlaku?** Tanggal tenggat atau tahun berlaku, supaya masuk `tools/tenggat.txt`.
5. **Siapa yang approve?** Pengajuan di WEST, berkas fisik, atau tidak perlu approve.
