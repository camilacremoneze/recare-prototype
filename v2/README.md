# Re:Care — Prototype v2

A higher-fidelity, mobile-first clickable prototype. It starts with two captures — the brand/product tag and the care label — or a typed brand, then carries that item through the confirm, quote, route, request, and saved record.

## Open it

Open `index.html` in any modern browser. On a desktop, use the side panel to jump between the four demo situations. On a phone, use **Try another situation** on the repair screen.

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

The sample brand tag and care label are generated in the browser and read with real on-device OCR (Tesseract.js). The app merges brand and product from the first with fabric and care from the second. The same OCR step runs on an uploaded photo. If the OCR library cannot load or read a label, the demo labels are used as a fallback. The OCR library loads from a CDN, so the demo needs an internet connection; the fallback keeps the flow working offline.

## Manual fallback and check

If a photo does not contain a readable label, choose **Enter the details**. Add the brand, item, and category (Clothing, Footwear, or Other). The next screen checks the item: clothing and footwear with a recognisable brand or item name get a repair route; anything else gets the **No standard route found** alternatives instead.

## What is mocked

The brand data is preset for four brands, and there is no live LLM, payment, or partner data. The flow, state, and saved record are real.

## Test

Five short sessions, about 10–15 minutes each. Each person captures the brand tag and care label (or skips care), saves three records (for example, a happy path, a no-repair alternative, and a local or no-quote route), then completes the in-app survey. The survey unlocks after the third save; use **Reset the demo** before each session. The test kit is on the Desktop as `ReCare_v2_Test_Kit.docx`.
