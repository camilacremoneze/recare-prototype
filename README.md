# Repair Finder — GitHub Pages prototype

## The tester link

Publish `index.html` as a GitHub Pages site. Testers open one URL, tap through the prototype, then answer the short feedback form at the end. No install, no Figma account, no second link.

Preview locally by opening `publish/index.html` directly in a browser. It is a single 1.4 MB file with all screens inlined. Upload that same file to GitHub Pages.

## How the tester shell works

The prototype guides the tester through three tasks so the session is consistent:

1. **Understand the app** — the tester says what they think it does, picks Scan, Upload or Enter brand, then taps **Continue**.
2. **Get a repair quote** — scan, confirm the item, describe the damage (pick a damage type), then tap **See repair options**.
3. **Find cost, time and what to send** — on the route screen, select **Brand** or **Local**, tap **Continue**, then pick a repair option or repairer and continue.

**Interaction rule:** options on a screen are only selectable; they show a check/selected state but do not navigate. The green button at the bottom is the only way forward, and it adapts to the selection (for example, “Continue with brand” or “Request quote”). Editable fields on Confirm use a small **edit** target instead of making the whole row tappable. The Repair, Brand and Local screens are rebuilt as real HTML rather than screenshots so selection and the changing CTA work properly.

### Situations and alternative paths

The Repair route screen has a **Try a situation (mock)** switcher so testers and the facilitator can explore four paths without leaving the flow:

1. **Happy path** — brand and local options are available with quotes; both can reach the request.
2. **No options** — neither brand nor local can repair it; the app shows repair cafés, guides, creative reuse and a notify option instead of a dead end.
3. **No local shops** — the brand is available but there are no local shops; Local shows alternatives and can point back to the brand.
4. **No quote** — local shops exist but the price is set after review; the local list shows “price on review” and ends at a **Quote requested** screen instead of the happy-path request.

Only a route that is actually available continues to the request. Alternatives are selectable and reversible with Back, so testers can compare paths. Each alternative suggestion (repair café, repair guide, creative reuse, notify me, widen search, approved partner) opens its own detail screen. The **Quote estimate** and **Repair time** cards, and the banner above them, update when you switch between Brand and Local. The **Request sent** screen is dynamic: it shows the chosen route, provider, cost and repair time (for example “Local repair · The Menders”, “from €28”, “2 weeks”).

The shell shows one task at a time with named progress steps (Understand, Quote, Details). The old Forward/skip button is gone, so testers cannot jump ahead; Back and Restart stay available. A **Need a hint?** button reveals the next tap, and a **Facilitator** panel can jump to any screen, turn tap hints on, export feedback, or restart the flow.

At the end, the **Request sent** screen shows the chosen route, provider, cost and repair time, and a **Next: quick questions** button opens the feedback form. The form asks for the participant name, **“Would you continue with a repair?”**, **whether they would miss local repair shops**, **whether they would use the app knowing the other options**, four 1–5 ratings, and two short answers.

Where feedback goes:

- It is saved in `localStorage` on the device that filled it in (`rf_feedback`).
- **Copy my feedback** copies that response as JSON.
- **Create shareable link** encodes the saved response(s) into a URL (`#feedback=...`). Send that link to the facilitator; opening it on the facilitator device imports the responses into that device's `localStorage` and opens the Facilitator panel.
- **Facilitator → Download feedback (N)** exports everything on the current device as a JSON file.
- If `FORM_URL` is set in `build.py`, the Google Form replaces the built-in form and responses go straight to Google Sheets instead.

## Before publishing

Create the Google Form with these questions:

1. Participant name
2. Would you continue with a repair? (Yes / No / Not sure)
3. Would you miss local repair shops if they were not available? (Yes / No / Not sure)
4. Knowing the other repair options, would you use this app next time something breaks? (Yes / No / Not sure)
5. It was easy to understand what the app does. (1–5, where 5 = easiest and 1 = worst)
6. The scan and confirm steps were easy to follow. (1–5, where 5 = easiest and 1 = worst)
7. I understood the repair cost and how long the repair takes. (1–5, where 5 = easiest and 1 = worst)
8. I trust the route and quote enough to continue. (1–5, where 5 = easiest and 1 = worst)
9. What was the most confusing part? (short answer)
10. What would make you trust or use it more? (short answer)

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

## Saving feedback straight to GitHub

The prototype is a static GitHub Pages site, so it cannot write to the repository without a token. A token in `app.js` would be public, so avoid that. Safe options:

- **Share link** (built in): the tester taps **Create shareable link**, sends it to you, and opening it imports the response into your browser's `localStorage`. Then use **Facilitator → Download feedback** and commit the JSON (for example to `feedback.json`).
- **Google Form** (`FORM_URL`): responses go straight to Google Sheets.
- **Automatic repo writes**: add a small serverless endpoint (for example a Cloudflare Worker or Vercel function) that holds a fine-grained GitHub token and commits to one file, then point the form or share button at it. Keep the token on the server, never in the page.

That keeps only the feedback data editable while the prototype itself stays read-only.
