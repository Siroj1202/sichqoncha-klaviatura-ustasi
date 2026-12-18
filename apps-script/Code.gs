/**
 * "Sichqoncha va klaviatura ustasi" o‘yini natijalarini Google Jadvalga yozadi.
 * O‘rnatish: README.md dagi "Google Jadval" bo‘limiga qarang.
 *
 * Jadvalda 2 ta varaq paydo bo‘ladi:
 *   Natijalar: har bir bosqich natijasi (xom ma’lumot)
 *   Reyting:   har bir o‘quvchining umumiy natijasi (har bosqichning eng yaxshi urinishi hisoblanadi)
 */
var SECRET = '';            // game config.js dagi SHEET_KEY bilan bir xil qiling (bo‘sh bo‘lsa tekshirilmaydi)
var SHEET = 'Natijalar';
var RATING = 'Reyting';
var HEAD = ['id', 'vaqt', 'ism', 'sinf', 'pc', 'bosqich', 'nom', 'yulduz', 'xato', 'soniya', 'otkazildi'];

function doGet() {
  return ContentService.createTextOutput('Natijalar xizmati ishlayapti').setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var d = JSON.parse(e.postData.contents);
    if (SECRET && d.key !== SECRET) return out_({ ok: false, error: 'key' });
    var recs = Array.isArray(d.recs) ? d.recs : [];
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
    if (sh.getLastRow() === 0) { sh.appendRow(HEAD); sh.setFrozenRows(1); }
    var n = sh.getLastRow();
    var seen = {};
    if (n > 1) sh.getRange(2, 1, n - 1, 1).getValues().forEach(function (r) { seen[String(r[0])] = 1; });
    var rows = [];
    recs.forEach(function (r) {
      var id = clean_(r && r.id, 40);
      if (!id || seen[id]) return;          // takroriy yuborishdan himoya
      seen[id] = 1;
      var t = new Date(r.t);
      rows.push([id, isNaN(t) ? new Date() : t, clean_(r.ism, 60), clean_(r.sinf, 12), clean_(r.pc, 12),
        num_(r.bosqich, 0, 99), clean_(r.nom, 40), num_(r.yulduz, 0, 3), num_(r.xato, 0, 9999), num_(r.soniya, 0, 86400), num_(r.ot, 0, 1)]);
    });
    if (rows.length) sh.getRange(sh.getLastRow() + 1, 1, rows.length, HEAD.length).setValues(rows);
    rebuild_(ss, sh);
    return out_({ ok: true, added: rows.length });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clean_(v, max) { v = String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').trim().slice(0, max); return /^[=+\-@]/.test(v) ? "'" + v : v; }
function num_(v, a, b) { v = Number(v); return isNaN(v) ? a : Math.max(a, Math.min(b, Math.round(v))); }

function rebuild_(ss, sh) {
  var rt = ss.getSheetByName(RATING) || ss.insertSheet(RATING);
  rt.clearContents();
  rt.appendRow(['Ism', 'Sinf', 'Tugatgan bosqichlar', 'Jami yulduz', 'Jami xato', 'Jami vaqt (soniya)', 'Oxirgi faollik']);
  rt.setFrozenRows(1);
  var n = sh.getLastRow();
  if (n < 2) return;
  var out = aggregate(sh.getRange(2, 1, n - 1, HEAD.length).getValues());
  if (out.length) rt.getRange(2, 1, out.length, 7).setValues(out);
}

/** rows: [id, vaqt, ism, sinf, pc, bosqich, nom, yulduz, xato, soniya, otkazildi] */
function aggregate(rows) {
  var people = {};
  rows.forEach(function (r) {
    var ism = String(r[2] || '').trim(), sinf = String(r[3] || '').trim();
    if (!ism) return;
    var key = ism.toLowerCase() + '|' + sinf.toLowerCase();
    var p = people[key] || (people[key] = { ism: ism, sinf: sinf, lv: {}, last: 0 });
    var t = new Date(r[1]).getTime() || 0;
    if (t > p.last) p.last = t;
    var cand = { y: Number(r[7]) || 0, e: Number(r[8]) || 0, s: Number(r[9]) || 0 };
    var b = r[5], cur = p.lv[b];
    if (!cur || cand.y > cur.y || (cand.y === cur.y && (cand.e < cur.e || (cand.e === cur.e && cand.s < cur.s)))) p.lv[b] = cand;
  });
  var out = Object.keys(people).map(function (k) {
    var p = people[k], y = 0, e = 0, s = 0, done = 0;
    Object.keys(p.lv).forEach(function (b) { var c = p.lv[b]; y += c.y; e += c.e; s += c.s; if (c.y > 0) done++; });
    return [p.ism, p.sinf, done, y, e, s, p.last ? new Date(p.last) : ''];
  });
  out.sort(function (a, b) { return b[3] - a[3] || a[4] - b[4] || a[5] - b[5]; });
  return out;
}
