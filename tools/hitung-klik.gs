/**
 * Penghitung klik & kunjungan SDM GLN Cerdas  —  Google Apps Script
 * ------------------------------------------------------------------
 * Cara pasang (sekali saja, ±5 menit, pakai akun Google SDM GLN):
 *  1. Buka script.google.com → Proyek baru (atau dari Sheet: Extensions → Apps Script).
 *  2. Hapus isi Code.gs, tempel seluruh file ini, Ctrl+S. Spreadsheet dibuat otomatis
 *     di Drive saat pertama dipanggil ("Hitung SDM GLN Cerdas").
 *  3. Deploy → New deployment → ikon gerigi → Web app.
 *     Execute as: Me.   Who has access: Anyone.   Deploy → Authorize → Allow.
 *  4. Salin "Web app URL" (akhiran /exec) dan tempel ke data/layanan.js: var HITUNG = "...";
 *  Setiap mengubah script ini: Deploy → Manage deployments → Edit → Version: New → Deploy.
 *
 * Yang disimpan: hanya kode kartu dan tanggal. Tanpa nama, NIP, atau IP.
 * Sheet "Total": kode | jumlah            Sheet "Harian": tanggal | kode | jumlah
 * Kode "__kunjungan" = kunjungan halaman.
 */
function doGet(e) {
  var p = (e && e.parameter) || {};
  var a = p.a || "get";
  var out;
  if (a === "hit" || a === "view") {
    var k = a === "view" ? "__kunjungan" : String(p.k || "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 60);
    if (!k) return jawab({ ok: false });
    tambah_(k);
    out = { ok: true };
  } else {
    out = baca_();
  }
  return jawab(out);
}

function jawab(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Spreadsheet-nya: yang menempel pada script (bila dibuat dari Sheet), atau
// dibuat otomatis di Drive dengan nama "Hitung SDM GLN Cerdas" lalu id-nya disimpan.
function buku_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (ss) return ss;
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty("SHEET_ID");
  if (id) { try { return SpreadsheetApp.openById(id); } catch (e) {} }
  ss = SpreadsheetApp.create("Hitung SDM GLN Cerdas");
  props.setProperty("SHEET_ID", ss.getId());
  return ss;
}

function sheet_(nama, header) {
  var ss = buku_();
  var sh = ss.getSheetByName(nama);
  if (!sh) { sh = ss.insertSheet(nama); sh.appendRow(header); sh.setFrozenRows(1); }
  return sh;
}

function tambah_(k) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var tgl = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");
    naik_(sheet_("Total", ["kode", "jumlah"]), [k], 1);
    naik_(sheet_("Harian", ["tanggal", "kode", "jumlah"]), [tgl, k], 2);
    CacheService.getScriptCache().remove("data");
  } finally { lock.releaseLock(); }
}

// Cari baris yang kolom kuncinya cocok; tambah 1 di kolom jumlah, atau buat baris baru.
// Sheet mengubah "2026-12-16" menjadi tanggal; kembalikan ke teks agar bisa dibandingkan.
function teks_(v) {
  return v instanceof Date ? Utilities.formatDate(v, "Asia/Jakarta", "yyyy-MM-dd") : String(v);
}

function naik_(sh, kunci, kolomJumlah) {
  var n = sh.getLastRow();
  if (n > 1) {
    var rows = sh.getRange(2, 1, n - 1, kolomJumlah + 1).getValues();
    for (var i = 0; i < rows.length; i++) {
      var cocok = true;
      for (var j = 0; j < kunci.length; j++) if (teks_(rows[i][j]) !== kunci[j]) { cocok = false; break; }
      if (cocok) { sh.getRange(i + 2, kolomJumlah + 1).setValue(Number(rows[i][kolomJumlah]) + 1); return; }
    }
  }
  sh.appendRow(kunci.concat([1]));
}

function baca_() {
  var cache = CacheService.getScriptCache();
  var c = cache.get("data");
  if (c) return JSON.parse(c);
  var tgl = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");
  var klik = {}, total = 0, hariIni = 0;
  var shT = sheet_("Total", ["kode", "jumlah"]);
  var nT = shT.getLastRow();
  if (nT > 1) shT.getRange(2, 1, nT - 1, 2).getValues().forEach(function (r) {
    if (r[0] === "__kunjungan") total = Number(r[1]); else klik[r[0]] = Number(r[1]);
  });
  var shH = sheet_("Harian", ["tanggal", "kode", "jumlah"]);
  var nH = shH.getLastRow();
  if (nH > 1) shH.getRange(2, 1, nH - 1, 3).getValues().forEach(function (r) {
    if (teks_(r[0]) === tgl && r[1] === "__kunjungan") hariIni += Number(r[2]);
  });
  var out = { klik: klik, kunjungan: { total: total, hariIni: hariIni }, tanggal: tgl };
  cache.put("data", JSON.stringify(out), 60);   // dibaca ulang paling cepat tiap 60 detik
  return out;
}
