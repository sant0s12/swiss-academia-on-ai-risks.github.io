// Renders the confirmation email from signing/Code.gs with sample data into
// demo/email-<lang>.html, so it can be shown without signing. The confirm button
// leads to the demo of the confirmed page instead of the real confirmation.
//
//   node demo/render-emails.js        (from the repository root)

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
let sent;
const ctx = {
  MailApp: { sendEmail: (o) => { sent = o; } },
  PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'demo', setProperty() {} }) },
  Utilities: { computeHmacSha256Signature: () => [], base64EncodeWebSafe: () => 'DEMO', getUuid: () => 'demo' },
};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'signing', 'Code.gs'), 'utf8'), ctx);

const samples = {
  en: ['Jane', 'Jane Doe', 'jane.doe@example.ch'],
  de: ['Anna', 'Anna Muster', 'anna.muster@example.ch'],
  fr: ['Marie', 'Marie Dupont', 'marie.dupont@example.ch'],
  it: ['Giulia', 'Giulia Rossi', 'giulia.rossi@example.ch'],
};

for (const [lang, [first, name, email]] of Object.entries(samples)) {
  ctx.sendMail_({ email, first, name, statement: '', listing: true, media: false, lang, replacesEarlier: false }, 'demo');
  const realLink = ctx.SITE_URL + '?confirm=demo&t=DEMO#' + lang;
  const html = sent.htmlBody.split(realLink).join('../index.html?demo=confirmed#' + lang);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  fs.writeFileSync(path.join(__dirname, 'email-' + lang + '.html'),
    '<!doctype html>\n<html lang="' + lang + '"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">' +
    '<title>Demo: confirmation email (' + lang + ')</title></head>\n' +
    '<body style="margin:0;padding:24px;background:#fff">\n' +
    '<p style="font:13px sans-serif;color:#555;margin:0 0 16px;padding-bottom:8px;border-bottom:1px solid #ddd">' +
    '<a href="index.html" style="color:#555">← All demos</a> · Snapshot of the confirmation email with sample data<br>' +
    'From: ' + esc(sent.name) + '<br>To: ' + esc(sent.to) + '<br>Subject: <b>' + esc(sent.subject) + '</b></p>\n' +
    html + '\n</body></html>\n');
  console.log('wrote demo/email-' + lang + '.html');
}
