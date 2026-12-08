/**
 * Tryout TKA SD Negeri 1 Beber — endpoint rekap gabungan Google Sheets.
 *
 * Cara pakai: lihat README.md bagian "Rekap gabungan semua device".
 * Tempel kode ini di Extensions > Apps Script pada Google Sheet rekap,
 * lalu Deploy > New deployment > Web app, Execute as: Me,
 * Who has access: Anyone. Salin URL /exec ke halaman guru webapp.
 */

var SHEET_NAME = 'Rekap';
var HEADERS = ['id', 'tanggal', 'nama', 'kelas', 'mata_pelajaran', 'benar', 'total', 'nilai'];

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Menerima hasil tryout (JSON, dikirim sebagai text/plain agar bebas CORS preflight). */
function doPost(e) {
  try {
    var rec = JSON.parse(e.postData.contents);
    var sheet = getSheet_();

    // Cegah duplikat: bila id sudah ada, jangan tambah baris lagi.
    if (rec.id) {
      var ids = sheet.getRange(2, 1, Math.max(sheet.getLastRow() - 1, 1), 1).getValues();
      for (var i = 0; i < ids.length; i++) {
        if (String(ids[i][0]) === String(rec.id)) {
          return jsonOut_({ ok: true, duplicate: true });
        }
      }
    }

    sheet.appendRow([
      rec.id || '',
      rec.date || new Date().toISOString(),
      rec.name || '',
      rec.class || '',
      rec.subject || '',
      Number(rec.correct) || 0,
      Number(rec.total) || 0,
      Number(rec.score) || 0
    ]);
    return jsonOut_({ ok: true });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}

/** Mengembalikan semua baris rekap sebagai JSON untuk ranking gabungan. */
function doGet() {
  var sheet = getSheet_();
  var values = sheet.getDataRange().getValues();
  var results = [];
  for (var i = 1; i < values.length; i++) {
    var r = values[i];
    if (!r[2] && !r[0]) continue; // baris kosong
    results.push({
      id: String(r[0] || ''),
      date: r[1] instanceof Date ? r[1].toISOString() : String(r[1] || ''),
      name: String(r[2] || ''),
      class: String(r[3] || ''),
      subject: String(r[4] || ''),
      correct: Number(r[5]) || 0,
      total: Number(r[6]) || 0,
      score: Number(r[7]) || 0
    });
  }
  return jsonOut_({ ok: true, results: results });
}
