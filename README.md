# swiss-academia-on-ai-risks.github.io

Served at https://swiss-academia-on-ai-risks.github.io/

- Signing form (Tally): https://tally.so/r/Gez9Wj – opens as a pop-up from the "Sign the letter" button
- `signing/` – Apps Script for the magic-link confirmation email (setup in `signing/README.md`)
- `index.html` – the open letter page (style modelled on ai-security-letter.org)
- `demo/` – previews of features that are built but switched off (`FEATURES` in `index.html`); `?demo` in the URL switches them on for one visit. Overview: `demo/index.html`. Regenerate the email snapshots there with `node demo/render-emails.js`
- `statement.pdf` – downloadable, printable PDF (QR code links to the site)
- `pdf-source.html` – source for the PDF. Regenerate with:

```
google-chrome --headless --no-pdf-header-footer --print-to-pdf=statement.pdf "file://$PWD/pdf-source.html"
```
