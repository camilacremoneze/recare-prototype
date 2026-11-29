# Repair Finder — GitHub Pages prototype

## The tester link

Publish `index.html` as a GitHub Pages site. Testers open one URL, tap through the prototype, then answer the short feedback form at the end. No install, no Figma account, no second link.

Preview locally by opening `publish/index.html` directly in a browser. It is a single 1.4 MB file with all screens inlined. Upload that same file to GitHub Pages.

## Before publishing

Create the Google Form with these questions:

1. Participant ID or initials (optional)
2. It was easy to understand what the app does. (1–5)
3. The scan and confirm steps were easy to follow. (1–5)
4. I understood the repair cost and time. (1–5)
5. I trust the route and quote enough to continue. (1–5)
6. What was the most confusing part? (short answer)
7. What would make you trust or use it more? (short answer)

Settings: anyone with the link, no sign-in, no email collection. In Responses, link to Google Sheets.

Get the embed URL from **Send → Embed** or use:

`https://docs.google.com/forms/d/e/FORM_ID/viewform?embedded=true`

Put that URL in `FORM_URL` in `build.py`, then run:

```sh
python3 build.py
```

## Publish on GitHub Pages

1. Create a new public GitHub repository, for example `repair-finder-prototype`.
2. Upload `publish/index.html` to the repository root, keeping the filename `index.html`.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/ (root)**, then **Save**.
6. Wait 1–2 minutes. The link will be:

`https://YOUR-USERNAME.github.io/repair-finder-prototype/`

Open the link on a phone before sharing it. The page is public, so use participant IDs or initials only.

## Tester message

> Open this link on your phone: LINK
> Tap through the Repair Finder mock, then answer 7 quick questions at the end. About 5 minutes. Everything is mocked.
