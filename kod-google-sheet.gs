// Pilihan: terima ringkasan pelajar dalam Google Sheet.
// 1. Buka Google Sheet > Extensions > Apps Script, tampal kod ini.
// 2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
// 3. Salin URL ke SHEET_URL di baris atas src/enjin.js, kemudian jalankan bina.py.
// Sesiapa yang ada URL ini boleh menghantar data, jadi anggap ia sebagai bahan rujukan, bukan markah rasmi.
function doPost(e) {
  const d = JSON.parse(e.postData.contents), s = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const teks = x => "'" + String(x || '').slice(0, 60);
  if (s.getLastRow() === 0) s.appendRow(['Masa', 'Nama panggilan', 'Kelas', 'Kesilapan', 'Kiraan']);
  Object.keys(d.mist || {}).slice(0, 30).forEach(k => s.appendRow([new Date(), teks(d.nama), teks(d.kelas), teks(k), Number(d.mist[k]) || 0]));
  return ContentService.createTextOutput('ok');
}
