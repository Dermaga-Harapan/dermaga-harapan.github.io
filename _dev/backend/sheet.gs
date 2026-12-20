/**
 * Dermaga Harapan: receives one row per finished test and appends it to "Form Responses 1".
 * A row with type "pick" (which recommended major fits the student's dream best, from the results page)
 * goes to its own tab, "Pilihan Rekomendasi", made with its header row the first time.
 *
 * How to install (once):
 * 1. Open the spreadsheet "Dermaga Harapan Master Sheets" > Extensions > Apps Script.
 * 2. Replace everything in Code.gs with this file and save.
 * 3. Deploy > New deployment > type "Web app".
 *    Execute as: Me. Who has access: Anyone. Deploy, allow the permissions.
 * 4. Copy the Web app URL (ends in /exec) and put it in assets/app/config.js as sheetEndpoint.
 */
const SHEET_NAME = 'Form Responses 1';
const PICK_SHEET = 'Pilihan Rekomendasi';
const PICK_HEAD = ['Waktu', 'No. sertifikat', 'Nama', 'Sekolah', 'Kelas', 'Cita-cita', 'Pilihan (0 = belum ada)', 'Jurusan yang dipilih', 'Rekomendasi 1', 'Rekomendasi 2', 'Rekomendasi 3'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const clean = v => String(v == null ? '' : v).replace(/^[=+\-@]/, "'$&").slice(0, 2000);
    if (d.type === 'pick') {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      let ps = ss.getSheetByName(PICK_SHEET);
      if (!ps) { ps = ss.insertSheet(PICK_SHEET); ps.appendRow(PICK_HEAD); ps.setFrozenRows(1); }
      ps.appendRow([d.timestamp, d.cert, d.name, d.school, d.grade, d.dream, d.pick, d.picked, d.rec1, d.rec2, d.rec3].map(clean));
      return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
    }
    const row = [d.timestamp, d.name, d.school, d.grade, d.learning, d.field, d.major, d.badge, d.strength, d.id];
    (d.answers || []).slice(0, 40).forEach(a => { row.push(a[0], a[1]); });
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    sh.appendRow(row.map(clean));
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
