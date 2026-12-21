/**
 * Or Olam — Optional Google Doc Auto-Append Bridge
 * ------------------------------------------------
 * Setup (takes ~2 minutes):
 * 1. Create a new Google Doc in your Google account named "Or Olam Reflections".
 * 2. Open that Google Doc → Extensions → Apps Script.
 * 3. Delete any starter code, paste this entire file, and save.
 * 4. Click Deploy → New deployment → Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone (keep the generated URL private!)
 * 5. Copy the Web App URL (ends in /exec).
 * 6. Open Or Olam on iPhone → tap the gear icon (Sync & Backup) → paste the URL and save.
 *
 * Never commit your private /exec URL into a public GitHub repository.
 */

function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents);
    var doc = DocumentApp.getActiveDocument();
    var body = doc.getBody();

    var header = (payload.hebrewDate || 'Sacred Day') +
      '  |  ' + (payload.gregorianDate || '') +
      '  |  ' + (payload.sefirahName || '') +
      '  |  Presence: ' + (payload.mood || '');

    var h = body.appendParagraph(header);
    h.setHeading(DocumentApp.ParagraphHeading.HEADING3);

    if (payload.parasha) {
      var pLine = body.appendParagraph('Parasha: ' + payload.parasha);
      pLine.editAsText().setItalic(true);
    }

    if (payload.gratitude) {
      var g = body.appendParagraph('Gratitude: ' + payload.gratitude);
      g.editAsText().setBold(0, 9, true);
    }

    if (payload.note) {
      body.appendParagraph(payload.note);
    }

    body.appendHorizontalRule();
    doc.saveAndClose();

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: 'Or Olam Google Doc Sync' }))
    .setMimeType(ContentService.MimeType.JSON);
}
