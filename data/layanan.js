/* =====================================================================
   DAFTAR LAYANAN SDM GLN CERDAS  —  file yang paling sering diubah
   ---------------------------------------------------------------------
   Tiap layanan = satu blok { ... }, dipisah KOMA.
   name   : judul kartu
   text   : keterangan singkat
   who    : untuk siapa
   status : "ok" (aktif) | "draft" (disiapkan, tombol tidak muncul)
   url    : link tujuan (satu tombol "Buka"), ATAU
   links  : beberapa tombol: [ { label:"...", url:"..." }, ... ]
   lock   : true  -> tampil keterangan "Dibuka dengan akun @waskita.co.id"
            (pakai untuk link OneDrive/SharePoint/Forms kantor)
   url "panel:xxx" membuka panel di halaman (struktur, tanya, kalender, west).
   Panduan lengkap: PANDUAN-UPDATE.md
   ===================================================================== */

/* Link OneDrive akun sdm.gln (folder "3. GLN Cerdas_Website"), dibagikan
   ke "People in Waskita Karya" — hanya bisa dibuka akun @waskita.co.id. */
var OD = {
  onboarding: "https://ptwaskita-my.sharepoint.com/:b:/g/personal/sdm_gln_waskita_co_id/IQD6VjLyra0zSanU1P1MKfupAULA4CIeUT_DsWxn2z7YI94?e=TRqoNw",
  akhlak:     "https://ptwaskita-my.sharepoint.com/:b:/g/personal/sdm_gln_waskita_co_id/IQCHl-gpBTCDTZ_sfpbgVMNGAbXgZhl94pyl0lnQW-s2WlQ?e=EnNBwV",
  kacamata:   "https://ptwaskita-my.sharepoint.com/:b:/g/personal/sdm_gln_waskita_co_id/IQCGjGUV_hXATp7KHyCHVbfBATqBs10LnnNA5Do6N7tzCQc?e=1x0uIm",
  petaProvinsi: "https://ptwaskita-my.sharepoint.com/:b:/g/personal/sdm_gln_waskita_co_id/IQDMsD-e8h8RRppft2MDc9jpAeum3OPcQqULem-aCqCN17k?e=lsbGet",  /* Peta per Provinsi.pdf */
  gayaHasil:    "https://ptwaskita-my.sharepoint.com/:b:/g/personal/sdm_gln_waskita_co_id/IQAZ47gssSDARZZcoiNyr67GAVSlrCzSl6ShpzCPhZ6xcKk?e=u1qqss"   /* Hasil Gaya Kerja - Kantor Divisi.pdf */
};

/* Penghitung klik & kunjungan. Isi dengan Web app URL Apps Script (akhiran /exec),
   cara pasang ada di tools/hitung-klik.gs. Kosongkan ("") untuk mematikan. */
/* Tautan formulir masukan pegawai (Microsoft Forms, khusus akun @waskita.co.id).
   Kosongkan ("") untuk menyembunyikan tombol "Beri masukan" di kaki halaman. */
var UMPAN_BALIK = "https://forms.cloud.microsoft/r/ZT98JYYVN4";

var HITUNG = "https://script.google.com/macros/s/AKfycbwMsFcBvhxFsrz_2TcP5Jyx-qPcUKyOmm7t13X7Hr1IplBrwHhgr6XToOuqwncooC7S/exec";

var STAGES = [
  { id:"masuk", n:"01", title:"Masuk", desc:"Untuk pegawai baru: fresh graduate/ODP dan personil proyek.",
    items:[
      { name:"Materi Onboarding Pegawai Baru", text:"Pengenalan Divisi GLN: struktur, hak dan kewajiban, cuti dan BPJS, fasilitas, aturan kerja, penilaian, dan administrasi WEST.", who:"Pegawai baru", status:"ok", lock:true, url:OD.onboarding },
      { name:"Struktur Organisasi GLN", text:"Susunan pimpinan, departemen, dan Cabang Luar Negeri di Divisi Gedung & Luar Negeri.", who:"Seluruh pegawai", status:"ok", url:"panel:struktur" }
    ]},
  { id:"bekerja", n:"02", title:"Bekerja", desc:"Pengajuan dan administrasi sehari-hari.",
    items:[
      { name:"Kehadiran, Cuti & Lembur di WEST", text:"Diajukan sendiri oleh pegawai di WEST: Clock In/Out, Absence (izin), Dispensasi Presensi, Cuti Online, dan Overtime (lembur, khusus pegawai OS staf). Alur langkah demi langkah ada di tombol Alur Presensi.", who:"Seluruh pegawai", status:"ok", links:[ { label:"Alur Presensi di WEST", url:"panel:west", title:"Alur Presensi di WEST" }, { label:"Unduh aplikasi WEST", url:"https://linktr.ee/sdm.gedung" } ] },
      { name:"Perjalanan Dinas: STPD & LHPD", text:"Pastikan IM atau SK sudah ada, isi STPD dan pesan tiket sebelum berangkat, lalu isi LHPD paling lambat 1–2 minggu setelah kembali. Berkas SPPD terdiri atas 7 dokumen, termasuk Formulir SPPD dan kuitansi dari Bagian Umum, seluruhnya bertanda tangan basah. Rinciannya ada pada tombol Alur.", who:"Pegawai kantor", status:"ok", links:[ { label:"Alur STPD & LHPD", url:"panel:stpd", title:"Alur STPD & LHPD" }, { label:"Isi STPD & order tiket", url:"https://bit.ly/Ordertiketgedung" }, { label:"Isi LHPD", url:"https://bit.ly/LHPD-Gedung", lock:true } ] },
      { name:"PTJ Taksi Online & Moda Lainnya", text:"Pertanggungjawaban biaya taksi online dan moda lainnya untuk keperluan dinas. Isi satu form per perjalanan satu arah, paling lambat 30 hari sejak tanggal perjalanan. Langkah dan ketentuan buktinya ada pada tombol Alur.", who:"Pegawai kantor", status:"ok", links:[ { label:"Alur PTJ Taksi Online", url:"panel:taksi", title:"Alur PTJ Taksi Online & Moda Lainnya" }, { label:"Isi PTJ Taksi Online", url:"panel:taksicek", title:"Cek dulu sebelum isi PTJ Taksi Online" } ] },
      { name:"Reimbursement PTJ Jamuan", kata:"reimbursment reimburse rembes konsumsi makan", text:"Pengajuan penggantian biaya jamuan beserta pertanggungjawabannya: satu PDF gabungan kuitansi, Ikhtisar, dan bukti, paling lambat 7 hari sejak tanggal kuitansi. Biaya taksi online atau moda lainnya diajukan lewat PTJ Taksi Online & Moda Lainnya. Langkahnya ada pada tombol Alur.", who:"Pegawai kantor", status:"ok", links:[ { label:"Alur Reimbursement PTJ", url:"panel:jamuan", title:"Alur Reimbursement PTJ Jamuan" }, { label:"Isi Reimbursement PTJ", url:"panel:jamuancek", title:"Cek dulu sebelum isi Reimbursement PTJ Jamuan" } ] },
      { name:"Penggunaan Kendaraan Operasional Kantor", text:"Diisi setelah diantar oleh Pilot pulang pergi, dijemput, maupun di-drop.", who:"Pegawai kantor", kata:"mobil kantor sopir driver pengemudi antar jemput kendaraan dinas pilot", status:"ok", url:"https://bit.ly/glncerdas" }
    ]},
  { id:"berkembang", n:"03", title:"Berkembang", desc:"Kenali gaya kerja Anda dan tingkatkan kompetensi.",
    note:"<strong>Tentang tes gaya kerja.</strong> Hasil tes hanya diketahui Anda dan tim SDM. Tes ini dipakai untuk saling memahami cara kerja dalam tim, bukan dasar penempatan atau promosi.",
    items:[
      { name:"Tugas & Tanggung Jawab Jabatan", kata:"tugas dan tanggung jawab tupoksi jobdesk uraian jabatan", text:"Pedoman Tugas & Tanggung Jawab 2024. Ada di kumpulan link Kebijakan & Pedoman GLN Cerdas.", who:"Seluruh pegawai", status:"ok", url:"https://linktr.ee/hcm.buildingdiv" },
      { name:"WeLearn GLN Cerdas", text:"Panduan, login, dan kendala WeLearn, reset password email, aplikasi WEST, template & virtual background.", who:"Seluruh pegawai", status:"ok", url:"https://linktr.ee/sdm.gedung" },
      { name:"Gaya Kerja & Kolaborasi Tim", text:"Tes khusus gaya kerja dan kolaborasi tim untuk pegawai kantor divisi. Pegawai mengisi 1 kali, masa 6 bulan.", who:"Kantor divisi", status:"ok", links:[ { label:"Isi Tes", url:"https://tinyurl.com/gakerkotimglnc" }, { label:"Lihat Hasil Divisi & Departemen", url:OD.gayaHasil, lock:true } ] },
      { name:"Tes MBTI", text:"Tes pilihan ganda dua opsi. Hasil dikirim otomatis ke email Anda. Hanya bisa diisi satu kali. Ada undangan di email @waskita.co.id.", who:"Jabatan proyek", status:"ok", url:"https://tinyurl.com/mbtiglncerdas" },
      { name:"Kesiapan Pegawai dalam Menjabat", text:"Pengisian bagi pegawai yang akan diusulkan menjabat, beserta rekap jumlah yang sudah mengisi, lulus, dan belum lulus. Ada email ke alamat email pegawai @waskita.co.id.", who:"Pegawai yang akan diusulkan menjabat", status:"draft", url:"" }
    ]},
  { id:"info", n:"04", title:"Pusat Informasi", desc:"Kumpulan link dan informasi dari tim SDM GLN. Pilih menurut topik yang Anda cari.",
    items:[
      { name:"Tanya SDM", text:"Pertanyaan yang sering muncul dan tempat menemukan jawabannya: PKB, AKHLAK, klaim, password SAP dan email, WeLearn, WEST.", who:"Seluruh pegawai", status:"ok", url:"panel:tanya" },
      { name:"Kalender SDM", text:"Tenggat yang perlu diingat: klaim kacamata & alat bantu dengar awal Desember dan Penilaian AKHLAK sekitar 15 Desember, tiap tahun (tanggal pasti lewat surat MSDM).", who:"Seluruh pegawai", status:"ok", url:"panel:kalender" },
      { name:"Kebijakan & Pedoman GLN Cerdas", text:"PKB 2025–2027, Pedoman Tugas & Tanggung Jawab, Kebijakan Waskita, PW terbaru.", who:"Seluruh pegawai", status:"ok", url:"https://linktr.ee/hcm.buildingdiv" },
      { name:"AKHLAK & KPI Individu", text:"Panduan pengisian Self Report AKHLAK dan KPI Individu & PKP, serta penjelasan manfaat penilaian AKHLAK bagi pegawai.", who:"Seluruh pegawai", status:"ok", links:[
          { label:"Panduan AKHLAK & KPI", url:"https://linktr.ee/hcm.buildingdiv" },
          { label:"Apa Manfaatnya buat SAYA", url:OD.akhlak, lock:true } ] },
      { name:"SAP GLN Cerdas", text:"Materi modul, ketentuan, EUT, instalasi, dan reset password SAP.", who:"Pengguna SAP", status:"ok", url:"https://linktr.ee/gedungcerdas" },
      { name:"Lapangan GLN Cerdas", text:"PW, Pedoman Tugas & Tanggung Jawab, dan materi untuk personil lapangan.", who:"Personil proyek", status:"ok", url:"https://linktr.ee/sdmdgcerdas" },
      { name:"Legal GLN Cerdas", text:"PW Kontrak & Klaim, regulasi jasa konstruksi, materi kontrak dan klaim.", who:"Personil proyek & kantor divisi", status:"ok", url:"https://linktr.ee/glncerdas" },
      { name:"Alur dan Ketentuan Reimbursement Kacamata & Alat Bantu Dengar", kata:"reimbursment reimburse rembes klaim kacamata", text:"Langkah pengajuan, berkas wajib menurut SE 67/2025, plafon per Plan jabatan (SK 136/2026), batas waktu, dan ketentuan PT/PTT. 4 halaman, diperbarui Desember 2026.", who:"Seluruh pegawai", status:"ok", lock:true, url:OD.kacamata },
      { name:"Peta Pegawai Proyek GLN", text:"Peta sebaran pegawai proyek GLN per provinsi, jumlah pegawai Kantor Divisi, dan daftar nama proyek. Tanpa nama pegawai. Peta terbuka di tab baru; tutup tab tersebut untuk kembali ke halaman ini.", who:"Seluruh pegawai", status:"ok", links:[
          { label:"Peta & Daftar Proyek per Provinsi", url:OD.petaProvinsi, lock:true } ] }
    ]}
];
