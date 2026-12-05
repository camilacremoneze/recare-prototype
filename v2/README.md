# Re:Care — Prototype v2

A higher-fidelity, mobile-first clickable prototype. It starts with two captures — the brand/product tag and the care label — or a typed brand, then carries that item through the confirm, quote, route, request, and saved record.

## Open it

Open `index.html` in any modern browser. The first screen explains the three ways to start and what is real versus mock; it appears once per tab, and **Reset this session** brings it back. On a desktop, use the side panel to jump between the four demo situations and the **Draft look** toggle (default on) to compare the draft and clean skins. On a phone, use **Try another situation** on the repair screen.

## Publish it

Upload the `v2` folder to the `recare-prototype` repository so it appears at:

`https://camilacremoneze.github.io/recare-prototype/v2/`

Or upload `publish/v2.html` to the repository root and open:

`https://camilacremoneze.github.io/recare-prototype/v2.html`

## Demo shortcuts

- `#screen=capture` — two-label capture
- `#screen=capture&read=both` — both labels already read
- `#screen=type` — typed-brand entry
- `#screen=manual` — manual details
- `#screen=check&brand=Unknown&item=dog&category=Other` — no-standard check
- `#screen=repair&scenario=happy`
- `#screen=repair&scenario=no-repair`
- `#screen=repair&scenario=no-local`
- `#screen=repair&scenario=no-quote`
- `#screen=saved&demo=1` — saved record
- `#screen=feedback` — in-app survey

## AI / OCR

The sample brand tag and care label are generated in the browser and read with real on-device OCR (Tesseract.js). The app merges brand and product from the first with fabric and care from the second. The same OCR step runs on an uploaded photo; a successful upload opens a prefilled confirm/edit screen so the user can correct the details before continuing. Only the fields read from that photo are filled; the rest stay empty. If the OCR library cannot load or read a label, the demo labels are used as a fallback. The OCR library loads from a CDN, so the demo needs an internet connection; the fallback keeps the flow working offline.

## Manual fallback and check

If a photo does not contain a readable label, choose **Enter the details**. Add the brand, item, and category (Clothing or Footwear; Other is disabled for now). If the brand is unknown, only local repair options appear. The next screen checks the item: clothing and footwear with a recognisable brand or item name get a repair route; anything else gets the **No standard route found** alternatives instead. DIY opens its steps page; the other options are marked for later.

The capture screen is scan-only: scan the brand tag, then the care label or skip care. Upload and type are still available from the home tabs and the unreadable state. After a save, the entry used is disabled until three saves, so the next repair uses a different start; **Reset this session** re-enables all. The type field clears after each save.

## Validation and feedback

The Check item screen shows a short AI check of the brand, item, category, and care, with a reason for each. It is a local validation layer for now, using the same inputs an LLM would; the check UI is ready to point at an LLM endpoint. Footwear gets shoe-specific damage options and a €10 quote adjustment; “Something else” is disabled for later.

Local shops change with the radius: 5 km shows one shop at €32–37, 10 km shows two at €32–37/€27–32, and 15+ km shows three at €32–37/€27–32/€24–29; shoes add €10. Selecting a shop updates the route, price, and request.

The request screen shows how the item gets there and back: drop off free, courier pickup +€10, or mail +€5 with +1 week, with a short path from you to the shop and back.

Records and feedback are stored in `sessionStorage`, so they stay in this tab only; another user opening the link starts fresh. **Copy my feedback** copies it; **Download feedback (JSON)** downloads the current session’s feedback. Use **Reset this session** to clear the current tab.

## What is mocked

The brand data is preset for four brands, and there is no live LLM, payment, or partner data. The flow, state, saved record, feedback export, and session-scoped storage are real.

## Test

Five short sessions, about 10–15 minutes each. Each person saves three records using a different start each time (capture, type, upload), then completes the in-app survey. The survey unlocks after the third save; use **Reset this session** before each session. The test kit is on the Desktop as `ReCare_v2_Test_Kit.docx`.
