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

## Publication day checklist

Signing stays open after publication, but these texts assume "not yet published":

- [ ] `index.html`: replace the yellow "Not yet published" notice (`draft-notice`).
- [ ] `index.html`, `MSG` (en/de/fr/it): `confirmed` says "We will let you know when the letter is published". Change it to something that fits after publication.
- [ ] `index.html`, `TEMPLATE` (en/de/fr/it, the email draft to colleagues): replace "Signatures are being collected now, before the letter is published" with e.g. "It was published on … and has been signed by N academics so far; it remains open for signatures".
- [ ] Fill in the signatories and media contacts in `index.html`.
- [ ] Tally form: check the intro and thank-you texts for "before publication" wording.
- [ ] `signing/Code.gs` (confirmation email): currently fine after publication ("counted and published once it is confirmed"); check again if its texts were changed.
- [ ] Email to all signatories announcing the publication: include the link, a note that the QR code is under "Show QR code" on the page, and the email draft to colleagues, asking them to pass it on.
