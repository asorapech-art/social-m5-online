/**
 * GitHubAPI.gs — ช่องทางให้หน้าเว็บบน GitHub Pages เรียกใช้ระบบเดิม
 * วิธีใช้: เพิ่มเป็นไฟล์ใหม่ในโปรเจกต์ Apps Script เดิม (ทั้งเล่มเศรษฐศาสตร์และภูมิศาสตร์ ใส่ไฟล์เดียวกันนี้)
 * ไม่ต้องแก้ไฟล์อื่นใด — ใช้ฟังก์ชัน api() ตัวเดิม ชีตเดิม ข้อมูลนักเรียนเดิมทั้งหมด
 * ลิงก์ /exec เดิมยังเปิดใช้งานและตรวจเกียรติบัตร (?verify=) ได้ตามปกติ
 */
function doPost(e) {
  var body;
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'รูปแบบคำขอไม่ถูกต้อง' }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  var raw = api(String(body.action || ''), body.payload || {});
  return ContentService.createTextOutput(raw).setMimeType(ContentService.MimeType.JSON);
}

/** ทดสอบในตัวแก้ไข: กด Run แล้วดู Log ต้องได้ ok:true */
function testGitHubAPI() {
  var res = doPost({ postData: { contents: JSON.stringify({ action: 'config', payload: {} }) } });
  Logger.log(res.getContent().slice(0, 300));
}
