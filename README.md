# Repair Finder — GitHub Pages prototype

## The tester link

Publish `index.html` as a GitHub Pages site. Testers open one URL, tap through the prototype, then answer the short feedback form at the end. No install, no Figma account, no second link.

Preview locally by opening `publish/index.html` directly in a browser. It is a single 1.4 MB file with all screens inlined. Upload that same file to GitHub Pages.

## How the tester shell works

The prototype guides the tester through three tasks so the session is consistent:

1. **Understand the app** — the tester says what they think it does, then taps Scan.
2. **Get a repair quote** — scan, confirm the item, describe the damage, see the quote.
3. **Find cost, time and what to send** — open the brand route and read the details.

The shell shows one task at a time with named progress steps (Understand, Quote, Details). The old Forward/skip button is gone, so testers cannot jump ahead; Back and Restart stay available. A **Need a hint?** button reveals the next tap, and a **Facilitator** panel can jump to any screen, turn tap hints on, export feedback, or restart the flow.

At the end, the **Request sent** screen stays visible and a **Next: quick questions** button opens the feedback form. The form includes **“Would you continue with a repair?”** plus the ratings and short answers.

Where feedback goes:

- It is saved in `localStorage` on the device that filled it in (`rf_feedback`).
- **Copy my feedback** copies that response as JSON.
- **Create shareable link** encodes the saved response(s) into a URL (`#feedback=...`). Send that link to the facilitator; opening it on the facilitator device imports the responses into that device's `localStorage` and opens the Facilitator panel.
- **Facilitator → Download feedback (N)** exports everything on the current device as a JSON file.
- If `FORM_URL` is set in `build.py`, the Google Form replaces the built-in form and responses go straight to Google Sheets instead.

## Before publishing

Create the Google Form with these questions:

1. Participant ID or initials (optional)
2. Would you continue with a repair? (Yes / No / Not sure)
3. It was easy to understand what the app does. (1–5)
4. The scan and confirm steps were easy to follow. (1–5)
5. I understood the repair cost and time. (1–5)
6. I trust the route and quote enough to continue. (1–5)
7. What was the most confusing part? (short answer)
8. What would make you trust or use it more? (short answer)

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
> You will see three short tasks. Use the Repair Finder mock the way you normally would, then answer a few quick questions at the end. About 4–5 minutes. Everything is mocked.
