# Re:Care — Prototype v2

A higher-fidelity, mobile-first clickable prototype. It starts with a care label or a typed brand, then carries that item through the confirm, quote, route, request, and saved record.

## Open it

Open `index.html` in any modern browser. On a desktop, use the side panel to jump between the four demo situations. On a phone, use **Try another situation** on the repair screen.

## Publish it

Upload the `v2` folder to the `recare-prototype` repository so it appears at:

`https://camilacremoneze.github.io/recare-prototype/v2/`

Or upload `publish/v2.html` to the repository root and open:

`https://camilacremoneze.github.io/recare-prototype/v2.html`

## Demo shortcuts

- `#screen=scan&scanned=1` — label already read
- `#screen=type` — typed-brand entry
- `#screen=repair&scenario=happy`
- `#screen=repair&scenario=no-repair`
- `#screen=repair&scenario=no-local`
- `#screen=repair&scenario=no-quote`
- `#screen=saved&demo=1` — saved record
- `#screen=feedback` — in-app survey

## AI / OCR

The sample label is generated in the browser and read with real on-device OCR (Tesseract.js). The same OCR step runs on an uploaded photo. If the OCR library cannot load or read the label, the demo item is used as a fallback. The OCR library loads from a CDN, so the demo needs an internet connection; the fallback keeps the flow working offline.

## What is mocked

The brand data is preset for four brands, and there is no live LLM, payment, or partner data. The flow, state, and saved record are real.

## Test

Five short sessions, about 10 minutes each. The test kit is on the Desktop as `ReCare_v2_Test_Kit.docx`.
