# swiss-academia-on-ai-risks.github.io

Served at https://airisk.ch/

## Publishing

Every push to `main` publishes the site through GitHub Pages (`.github/workflows/pages.yml`). Only the files the workflow lists go live: `index.html`, the icons, `og-image.png` and `statement.pdf`. Everything else (`demo/`, `signing/`, `pdf-source.html`, the READMEs) stays in the repository only. A new file the page needs must be added to the `cp` line in the workflow.

One-time setup, in the repository's Settings → Pages: set "Source" to "GitHub Actions" and "Custom domain" to `airisk.ch`.

To try the site locally, run `python3 -m http.server` in the repository and open http://localhost:8000/.

## Files

- Signing form (Tally): https://tally.so/r/Gez9Wj – opens as a pop-up from the "Sign the letter" button
- `signing/` – Apps Script for the magic-link confirmation email (setup in `signing/README.md`)
- `index.html` – the open letter page: one page, four languages (tabs at the top; `#de`, `#fr`, `#it` in the link open that language, otherwise the browser language decides). Page labels in other languages are in `I18N` near the end of the file.
- `demo/` – the signing-flow screens with sample data (`?demo` in the URL); the parts are switched on and off with `FEATURES` in `index.html`. Overview: `demo/index.html`. Not published, and `?demo` does nothing on airisk.ch: open the demos on a local copy (http://localhost:8000/demo/). Regenerate the email snapshots there with `node demo/render-emails.js`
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
- [ ] Fill in the signatories, statements and media contacts in `index.html` (see below).
- [ ] Tally form: check the intro and thank-you texts for "before publication" wording.
- [ ] `signing/Code.gs` (confirmation email): currently fine after publication ("counted and published once it is confirmed"); check again if its texts were changed.
- [ ] Email to all signatories announcing the publication: include the link, a note that the QR code is under "Show QR code" on the page, and the email draft to colleagues, asking them to pass it on.

## Adding signatories, statements and media contacts

All three are plain HTML in `index.html`; each list has a commented example above it.

- **Signatories** (`<ul class="list-unstyled sig-list">`): one `<li>` per person, sorted by last name, and remove the placeholder `<li class="muted">`. The role is optional:
  ```html
  <li><span class="sig-name">Firstname Lastname</span> <span class="sig-role">Professor</span> <span class="sig-aff">ETH Zurich</span></li>
  ```
  The search box and the institution filter buttons appear by themselves from two signatories on; the buttons are built from the `sig-aff` texts, so write each institution the same way every time.
- **Statements** ("Why they signed", `<div class="voices-list">`): one `<figure>` per statement. The section and its "Statements" link in the top bar stay hidden while there are none.
  ```html
  <figure><blockquote lang="en">“Statement text.”</blockquote><figcaption><b>Prof. Firstname Lastname</b><span>ETH Zurich</span></figcaption></figure>
  ```
- **Media contacts** (`<ul class="list-unstyled media-list">`): one `<li>` each, and remove the placeholder.
