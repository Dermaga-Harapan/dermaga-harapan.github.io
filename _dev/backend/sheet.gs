/**
 * Dermaga Harapan: receives one row per finished test and appends it to "Form Responses 1".
 *
 * How to install (once):
 * 1. Open the spreadsheet "Dermaga Harapan Master Sheets" > Extensions > Apps Script.
 * 2. Replace everything in Code.gs with this file and save.
 * 3. Deploy > New deployment > type "Web app".
 *    Execute as: Me. Who has access: Anyone. Deploy, allow the permissions.
 * 4. Copy the Web app URL (ends in /exec) and put it in assets/app/config.js as sheetEndpoint.
 */
const SHEET_NAME = 'Form Responses 1';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const clean = v => String(v == null ? '' : v).replace(/^[=+\-@]/, "'$&").slice(0, 2000);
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
