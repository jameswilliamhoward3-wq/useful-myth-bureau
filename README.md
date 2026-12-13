# The Useful Myth Bureau v1.0.1

A free, static browser app that turns a harmless everyday suspicion into a fictional, shareable case file. Type a subject (up to 48 characters), choose one of four departments, choose from 18 pre-filed leads, or press **Surprise Me**. Every case includes a finding, witness note, citizen protocol, exhibit tag, risk classification, case number, and department stamp.

## Run and deploy

Open `index.html` in a current browser, or upload the release files to any static HTTPS host such as Cloudflare Pages. No build, account, API key, external font, analytics script, payment link, backend, or database is required. The app works offline after the files are loaded. Clipboard buttons work best on HTTPS or localhost; the PNG download and print stylesheet also work from a local file.

The **Download PNG** button draws a 1080 × 1350 poster on a local HTML5 Canvas. The URL fragment `#case=...` contains base64url encoded, strictly validated case data. It is not sent to a web server as part of an HTTP request, but anyone with the link can read the encoded subject. Tell users to share only names they are comfortable sharing. No personal data is stored by this app; browser history and any destination where users share a link are outside the app's control. There is no public gallery or moderation queue.

## Coming soon preview

The page previews a Framed-Ready A4 Print Dossier at £7 and a Two-Person Gift Edition at £12. These are planned products, not available for purchase here. The page has no checkout or payment links.

## Verification

The release was checked with Node unit tests covering input limits, 32 findings across four departments, the randomiser, share hash round trips, and malformed inputs. Headless Chromium checked the 390px mobile DOM, a reopened case link, zero page console errors, and a non-blank 1080 × 1350 PNG. The test scripts are retained in the source workspace for audit and are not needed to deploy the static release.

## Creative and assistance disclosure

The case writing, visual design, code, and QA were developed with AI assistance and reviewed by the builder. All case files are fictional humour, not factual claims or advice. No third-party media assets are bundled.
