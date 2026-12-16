# AI Workbench — Digital Edition

## Project layout

- `index.html` — all HTML and CSS in one file (CSS is inside the embedded `<style>` block).
- `script.js` — separate JavaScript, including the 30-page eBook content and reader functionality.
- `sw.js` — optional service worker for caching the static site on HTTPS or localhost.
- `manifest.webmanifest` — installable web-app metadata.
- `assets/favicon.svg` — local site icon.

There is no separate CSS file, no QR image, and no Firebase/database dependency.

## Run

1. Extract the ZIP while preserving the folder structure.
2. Open `index.html` in a modern browser.
3. Enter access key `80826` in the access card.
4. A 2-second opening animation plays, then the full-screen book reader opens at page 01.

The UPI ID shown is `8860638177@fam`. The listed edition price is ₹200. A static page cannot verify a UPI transfer. The welcome notification says **Access granted** and does not claim a payment has been received.

## Reader behaviour

- The reader replaces the landing page; the price and payment card are not visible while reading.
- Every accepted access key opens page 01 after the opening animation.
- Refreshing the browser returns to the cover/access page. Access is intentionally not persisted.
- Notes, bookmarks, visited-page progress and font size are saved in this browser using local storage.
- The reader has 30 individual reading pages, search, contents navigation, previous/next controls, adjustable text size, notes and print/save-as-PDF support.
- On mobile, the contents menu opens as a slide-in drawer. On laptop/desktop, the contents list stays in the left sidebar.

## Offline use

The HTML, CSS, JavaScript, book content and icons are local. Direct `file://` opening works for reading. Service-worker caching and installable PWA behaviour require HTTPS or localhost. For first-time offline installation, open the hosted site once while online so the browser can cache its files.

## Payment and security limitations

This is a static front-end reading gate. The access key is included in JavaScript and can be inspected by anyone who receives the files. It is not secure paid-content protection. No transaction is checked, no payment receipt is generated, and the site does not claim ₹200 has been paid. For real paid access, implement a payment provider with server-side transaction verification and grant access only after the provider confirms success.
