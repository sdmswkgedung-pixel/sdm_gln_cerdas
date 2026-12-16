// Jaga malam bulanan: cek link mati dan tanggal yang hampir/sudah lewat.
// Dijalankan GitHub Actions (lihat .github/workflows/jaga-malam.yml) atau manual:  node tools/cek-link.js
// Batas: hanya mendeteksi link yang MATI (404/500/tidak bisa dihubungi).
// Link Forms/OneDrive yang berubah jadi "minta login" selalu menjawab 200, jadi tidak terdeteksi di sini.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const files = ["data/layanan.js", "index.html"];
const urls = new Set();
for (const f of files) {
  const txt = fs.readFileSync(path.join(root, f), "utf8");
  for (const m of txt.matchAll(/https?:\/\/[^\s"'<>)]+/g)) {
    const u = m[0].replace(/[.,;]+$/, "");
    if (/fonts\.g(oogleapis|static)\.com|w3\.org|github\.com\/sdmswkgedung|github\.io/.test(u)) continue;
    urls.add(u);
  }
}

// Host yang menolak pengecekan otomatis (403/406) walau link hidup: catat sebagai "tidak bisa dicek", bukan mati.
const TOLAK_OTOMATIS = /tinyurl\.com|linktr\.ee|api\.github\.com/;   // tinyurl 403, linktr.ee 406 dari server GitHub; api.github.com 403 tanpa User-Agent (dipakai browser untuk tanggal pembaruan)

async function cek(u) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    let r = await fetch(u, { method: "GET", redirect: "follow", signal: ctrl.signal,
      headers: { "user-agent": "Mozilla/5.0 (jaga-malam SDM GLN Cerdas)" } });
    return { u, status: r.status, final: r.url };
  } catch (e) {
    return { u, status: 0, err: String(e.cause && e.cause.code || e.message) };
  } finally { clearTimeout(t); }
}

(async () => {
  const hasil = await Promise.all([...urls].map(cek));
  const mati = [], ragu = [];
  for (const h of hasil) {
    const ok = h.status >= 200 && h.status < 400;
    if (ok) continue;
    if ((h.status === 403 || h.status === 406) && TOLAK_OTOMATIS.test(h.u)) ragu.push(h); else mati.push(h);
  }

  // Tanggal: tools/tenggat.txt, format  YYYY-MM-DD | keterangan | di mana teksnya
  const tgl = fs.readFileSync(path.join(root, "tools/tenggat.txt"), "utf8")
    .split("\n").map(s => s.trim()).filter(s => s && !s.startsWith("#"))
    .map(s => s.split("|").map(x => x.trim()));
  const hariIni = new Date(); hariIni.setHours(0,0,0,0);
  const lewat = [], dekat = [];
  for (const [d, ket, lokasi] of tgl) {
    const t = new Date(d + "T00:00:00");
    const selisih = Math.round((t - hariIni) / 86400000);
    if (selisih < 0) lewat.push(`${d} (${-selisih} hari lalu): ${ket} — ${lokasi}`);
    else if (selisih <= 30) dekat.push(`${d} (${selisih} hari lagi): ${ket} — ${lokasi}`);
  }

  const baris = [];
  baris.push(`Dicek ${hariIni.toISOString().slice(0,10)} · ${urls.size} link · ${tgl.length} tanggal`);
  baris.push("");
  baris.push(mati.length ? `## LINK MATI (${mati.length})` : "## Link: semua hidup");
  for (const h of mati) baris.push(`- ${h.u} → ${h.status || h.err}`);
  if (ragu.length) { baris.push(""); baris.push(`## Tidak bisa dicek otomatis (cek manual di browser)`); for (const h of ragu) baris.push(`- ${h.u} → ${h.status}`); }
  baris.push("");
  baris.push(lewat.length ? `## TANGGAL SUDAH LEWAT, teks di website harus diganti (${lewat.length})` : "## Tanggal: tidak ada yang lewat");
  for (const s of lewat) baris.push(`- ${s}`);
  if (dekat.length) { baris.push(""); baris.push("## Tanggal dalam 30 hari ke depan"); for (const s of dekat) baris.push(`- ${s}`); }

  const laporan = baris.join("\n");
  console.log(laporan);
  fs.writeFileSync(path.join(root, "laporan-jaga-malam.md"), laporan + "\n");
  if (mati.length || lewat.length) process.exit(1);
})();
