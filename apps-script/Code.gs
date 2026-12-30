// Paste into script.google.com, then Deploy > New deployment > Web app.
// Execute as: Me. Who has access: Anyone.
const TO = 'mohamedidirrami@gmail.com';

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d._honey) return reply(true);
  if (!d.name || !d.email || !d.message) return reply(false);
  const mail = {
    to: TO,
    replyTo: d.email,
    subject: 'Portfolio: ' + String(d._subject).slice(0, 150),
    body: 'From: ' + d.name + ' <' + d.email + '>\n\n' + String(d.message).slice(0, 5000),
  };
  if (d.file && /^image\/(png|jpeg|webp)$/.test(d.file.type) && d.file.data.length < 7e6) {
    mail.attachments = [Utilities.newBlob(Utilities.base64Decode(d.file.data), d.file.type, d.file.name)];
  }
  MailApp.sendEmail(mail);
  return reply(true);
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
