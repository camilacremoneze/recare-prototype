const BACK = { x: 4.0, y: 4.9, w: 9.2, h: 4.3 };
const CTA = { x: 5.8, y: 87.8, w: 88.1, h: 6.1 };
const CTA_LOW = { x: 5.8, y: 91.3, w: 88.1, h: 5.9 };
const UNDER_CTA = { x: 35.0, y: 94.6, w: 30.0, h: 2.5 };

const CHIPS = [
  { x: 5.5, y: 44.8, w: 13.0, h: 4.4, value: 'Seam' },
  { x: 18.7, y: 44.8, w: 9.2, h: 4.4, value: 'Zip' },
  { x: 28.2, y: 44.8, w: 15.2, h: 4.4, value: 'Padding' },
  { x: 43.5, y: 44.8, w: 8.6, h: 4.4, value: 'Fit' },
  { x: 52.2, y: 44.8, w: 13.2, h: 4.4, value: 'Other' }
];

const EDIT = { x: 86.0, w: 9.5, h: 4.3 };

const SCREENS = {
  home: {
    label: 'Home',
    step: 'Start',
    alt: 'Repair Finder home screen',
    note: 'Pick an option, then tap Continue.',
    cta: { x: 5.8, y: 85.2, w: 88.1, h: 6.2 },
    hotspots: [
      { x: 5.8, y: 26.8, w: 88.2, h: 8.2, select: 'entry', value: 'scan', label: 'Scan care label' },
      { x: 5.9, y: 36.4, w: 42.6, h: 6.8, select: 'entry', value: 'upload', label: 'Upload a photo' },
      { x: 51.2, y: 36.4, w: 43.0, h: 6.8, select: 'entry', value: 'brand', label: 'Enter brand' },
      { x: 5.8, y: 47.7, w: 88.2, h: 7.1, toast: 'For this test, use Scan, Upload or Enter brand above.', label: 'Recent item: Nano Puff jacket' },
      { x: 5.8, y: 56.6, w: 88.2, h: 4.9, toast: 'For this test, use Scan, Upload or Enter brand above.', label: 'Start with a photo of the damage' },
      { x: 9.0, y: 93.8, w: 17.0, h: 5.0, to: 'home', label: 'Home tab' },
      { x: 41.0, y: 93.8, w: 17.0, h: 5.0, toast: 'Repairs tab is not built in this test.', label: 'Repairs tab' },
      { x: 76.0, y: 93.8, w: 17.0, h: 5.0, toast: 'Profile is not built in this test.', label: 'Profile tab' }
    ]
  },
  scan: {
    label: 'Scan',
    step: 'Step 1 · Scan',
    alt: 'Scan care label screen',
    note: 'Mock scan. Tap Take photo to continue.',
    hotspots: [
      { ...BACK, to: 'home', label: 'Back' },
      { ...CTA, to: 'confirm', label: 'Take photo', primary: true },
      { ...UNDER_CTA, to: 'confirm', label: 'Enter details instead' }
    ]
  },
  confirm: {
    label: 'Confirm',
    step: 'Step 2 · Confirm',
    alt: 'Confirm scan result screen',
    note: 'Tap the small edit label on a row, or Looks right to continue.',
    hotspots: [
      { ...BACK, to: 'scan', label: 'Back' },
      { ...EDIT, y: 37.8, action: 'edit', field: 'Brand', value: 'Patagonia', label: 'Edit brand' },
      { ...EDIT, y: 42.9, action: 'edit', field: 'Item', value: 'Nano Puff Jacket', label: 'Edit item' },
      { ...EDIT, y: 48.2, action: 'edit', field: 'Fabric', value: 'Recycled polyester', label: 'Edit fabric' },
      { ...EDIT, y: 53.4, action: 'edit', field: 'Care', value: 'Machine wash cold', label: 'Edit care' },
      { ...CTA, to: 'describe', label: 'Looks right', primary: true },
      { ...UNDER_CTA, to: 'scan', label: 'Scan again' }
    ]
  },
  describe: {
    label: 'Describe',
    step: 'Step 3 · Describe',
    alt: 'Describe the repair screen',
    note: 'Pick a damage type, then tap See repair options.',
    hotspots: [
      { ...BACK, to: 'confirm', label: 'Back' },
      { x: 5.8, y: 19.9, w: 88.4, h: 23.3, toast: 'Photo upload is mocked in this prototype.', label: 'Damage photo area' },
      ...CHIPS.map(chip => ({ ...chip, select: 'damage', chip: true, dot: false, label: `Damage type: ${chip.value}` })),
      { x: 5.8, y: 49.9, w: 88.4, h: 7.7, toast: 'The note is prefilled for this scenario.', label: 'Damage note' },
      { ...CTA_LOW, to: 'repair', label: 'See repair options', primary: true }
    ]
  },
  repair: {
    label: 'Repair route',
    step: 'Step 4 · Quote',
    alt: 'Repair route screen',
    note: 'Select a route, then tap Continue.',
    html: true,
    hotspots: []
  },
  brand: {
    label: 'Brand route',
    step: 'Step 5 · Route',
    alt: 'Brand repair service screen',
    note: 'Select a repair option, then continue.',
    html: true,
    hotspots: []
  },
  local: {
    label: 'Local repairers',
    step: 'Step 5 · Local',
    alt: 'Local repairers screen',
    note: 'Select a repairer, then request a quote.',
    html: true,
    hotspots: []
  },
  'alt-brand': {
    label: 'Brand alternatives',
    step: 'Alternative',
    alt: 'No brand repair option',
    note: 'No brand option. Here are other ways to keep the item in use.',
    html: true,
    hotspots: []
  },
  'alt-local': {
    label: 'Local alternatives',
    step: 'Alternative',
    alt: 'No local repairers nearby',
    note: 'No local shops. Here are other ways to keep the item in use.',
    html: true,
    hotspots: []
  },
  'alt-none': {
    label: 'Other options',
    step: 'Alternative',
    alt: 'No direct repair match',
    note: 'No direct match. Here are other ways to keep the item in use.',
    html: true,
    hotspots: []
  },
  'alt-noquote': {
    label: 'Quote requested',
    step: 'Alternative',
    alt: 'Quote requested from a local shop',
    note: 'The shop confirms the price after seeing the item.',
    html: true,
    hotspots: []
  },
  'alt-repair-cafe': {
    label: 'Repair café',
    step: 'Alternative',
    alt: 'Repair café option',
    note: 'A community workshop with tools and volunteers.',
    html: true,
    hotspots: []
  },
  'alt-care-guide': {
    label: 'Repair guide',
    step: 'Alternative',
    alt: 'Care and repair guide option',
    note: 'A guided seam repair you can try at home.',
    html: true,
    hotspots: []
  },
  'alt-creative-reuse': {
    label: 'Creative reuse',
    step: 'Alternative',
    alt: 'Creative reuse option',
    note: 'Repurpose, resell or donate instead of replacing.',
    html: true,
    hotspots: []
  },
  'alt-notify': {
    label: 'Notify me',
    step: 'Alternative',
    alt: 'Notify me option',
    note: 'Get a message when a repair option opens.',
    html: true,
    hotspots: []
  },
  'alt-widen': {
    label: 'Widen search',
    step: 'Alternative',
    alt: 'Widen the local search option',
    note: 'Look further than 5 km for a repairer.',
    html: true,
    hotspots: []
  },
  'alt-partner': {
    label: 'Approved partner',
    step: 'Alternative',
    alt: 'Approved repair partner option',
    note: 'Find a brand-approved specialist.',
    html: true,
    hotspots: []
  },
  request: {
    label: 'Request sent',
    step: 'Complete',
    alt: 'Request sent screen',
    note: 'Flow complete. Answer the last question.',
    html: true,
    hotspots: []
  }
};

const ORDER = ['home', 'scan', 'confirm', 'describe', 'repair', 'brand', 'local', 'alt-brand', 'alt-local', 'alt-none', 'alt-noquote', 'alt-repair-cafe', 'alt-care-guide', 'alt-creative-reuse', 'alt-notify', 'alt-widen', 'alt-partner', 'request'];

const TASKS = [
  {
    title: 'Understand the app',
    short: 'Understand',
    desc: 'Look at the home screen. In your own words, what do you think this app does?',
    hint: 'Start by tapping “Scan care label”.',
    screens: ['scan', 'confirm', 'describe', 'repair', 'brand', 'local', 'request']
  },
  {
    title: 'Get a repair quote',
    short: 'Quote',
    desc: 'Scan the label, check the item, describe the damage, then see the quote.',
    hint: 'Scan → “Looks right” → “See repair options”.',
    screens: ['repair', 'brand', 'local', 'request']
  },
  {
    title: 'Find cost, repair time and what to send',
    short: 'Details',
    desc: 'Open the brand route and find the cost, the repair time, and what to send.',
    hint: 'Select a route, then tap Continue.',
    screens: ['brand', 'local', 'request']
  }
];

const FORM_URL = String(window.__FORM_URL__ || '').trim();
const screen = document.getElementById('screen');
const screenHtml = document.getElementById('screen-html');
const ctaOverlay = document.getElementById('cta-overlay');
const hotspotLayer = document.getElementById('hotspots');
const toast = document.getElementById('toast');
const hintBubble = document.getElementById('hint-bubble');
const backBtn = document.getElementById('back-btn');
const pageIndex = document.getElementById('page-index');
const pageName = document.getElementById('page-name');
const mockNote = document.getElementById('mock-note');
const introModal = document.getElementById('intro');
const editModal = document.getElementById('edit-modal');
const editTitle = document.getElementById('edit-title');
const editInput = document.getElementById('edit-input');
const finishBanner = document.getElementById('finish-banner');
const feedbackModal = document.getElementById('feedback-modal');
const feedbackFrame = document.getElementById('feedback-frame');
const feedbackNative = document.getElementById('feedback-native');
const feedbackEmpty = document.getElementById('feedback-empty');
const feedbackStatus = document.getElementById('feedback-status');
const feedbackActions = document.getElementById('feedback-actions');
const copyFeedbackBtn = document.getElementById('copy-feedback');
const taskTitle = document.getElementById('task-title');
const taskDesc = document.getElementById('task-desc');
const taskProgress = document.getElementById('task-progress');
const taskHintBtn = document.getElementById('task-hint-btn');
const taskbar = document.getElementById('taskbar');
const moderator = document.getElementById('moderator');

let current = 'home';
let history = ['home'];
let historyIndex = 0;
let toastTimer = null;
let hintTimer = null;
let editField = '';
let lastFocus = null;
let formLoaded = false;
let taskIndex = 0;
let lastFeedback = null;
let homeChoice = 'scan';
let damageType = 'Seam';
let routeChoice = 'brand';
let brandOption = 'mailin';
let localShop = 'stitch';
let localFilter = 'All';
let scenario = 'happy';
let altChoice = 'alt-repair-cafe';

const BRAND_OPTIONS = [
  { id: 'mailin', name: 'Mail-in repair', sub: 'Send it to Patagonia', detail: '€25–40 · 3–4 weeks', cost: '€25–40', time: '3–4 weeks', note: 'Brand confirms' },
  { id: 'store', name: 'Store drop-off', sub: 'Drop off at a partner store', detail: '€18–33 · 2–3 weeks', cost: '€18–33', time: '2–3 weeks', note: 'Brand confirms' },
  { id: 'courier', name: 'Same-day courier', sub: 'Courier picks it up today', detail: '€20–35 · 3–4 weeks', cost: '€20–35', time: '3–4 weeks', note: 'Brand confirms' },
  { id: 'partner', name: 'Brand-approved partner', sub: 'A vetted local specialist', detail: '€22–37 · 1–2 weeks', cost: '€22–37', time: '1–2 weeks', note: 'Brand-approved' }
];

const LOCAL_SHOPS = [
  { id: 'stitch', name: 'Stitch & Seal', tag: 'Seam', meta: '1.2 km · Seam repair · 4.8★', price: 'from €30', time: '1–2 weeks' },
  { id: 'alpine', name: 'Alpine Repairs', tag: 'Technical', meta: '2.4 km · Technical outerwear · 4.7★', price: 'from €35', time: '1 week' },
  { id: 'menders', name: 'The Menders', tag: 'Seam', meta: '3.1 km · Seam repair · 4.6★', price: 'from €28', time: '2 weeks' }
];

const ALT_DETAILS = {
  'alt-repair-cafe': {
    title: 'Repair café',
    pill: 'Community',
    text: 'A community workshop with tools and volunteers who help you fix things.',
    steps: ['Find a repair café near you', 'Bring the jacket and any parts', 'Fix it together, usually free or low cost']
  },
  'alt-care-guide': {
    title: 'Care & repair guide',
    pill: 'At home',
    text: 'A step-by-step guide to a basic seam repair at home.',
    steps: ['Check the seam and fabric', 'Use a matching needle and thread', 'Follow the guided stitch pattern']
  },
  'alt-creative-reuse': {
    title: 'Creative reuse',
    pill: 'Reuse',
    text: 'Keep the jacket in use by repurposing, reselling or donating it instead of replacing it.',
    steps: ['Take a photo and note the condition', 'Try a resale or swap app', 'Donate to a local clothing scheme']
  },
  'alt-notify': {
    title: 'Notify me',
    pill: 'Alerts',
    text: 'Get a message when a repair option opens for this item.',
    steps: ['Save the item and damage', 'Choose email or app alerts', 'We message you when a route opens']
  },
  'alt-widen': {
    title: 'Widen the search',
    pill: 'Search',
    text: 'Look further than 5 km for a repairer who handles technical fabrics.',
    steps: ['Search up to 25 km', 'Check nearby cities', 'Contact shops directly if needed']
  },
  'alt-partner': {
    title: 'Approved partner',
    pill: 'Partner',
    text: 'Look for a brand-approved specialist for this repair.',
    steps: ['Ask the brand for a partner', 'Check the partner’s repair service', 'Request a quote']
  }
};

const SCENARIOS = {
  happy: {
    label: 'Happy path',
    brand: 'available',
    local: 'available',
    note: 'Brand and local options are available, with quotes.'
  },
  none: {
    label: 'No options',
    brand: 'none',
    local: 'none',
    note: 'No brand or local option is available for this item.'
  },
  nolocal: {
    label: 'No local shops',
    brand: 'available',
    local: 'none',
    note: 'The brand can repair it, but there are no local shops nearby.'
  },
  noquote: {
    label: 'No quote',
    brand: 'none',
    local: 'noquote',
    note: 'Local shops are available, but the price is set after review.'
  }
};

function embeddedFormUrl(url) {
  if (!url) return '';
  if (url.includes('docs.google.com/forms') && !url.includes('embedded=true')) {
    return url + (url.includes('?') ? '&' : '?') + 'embedded=true';
  }
  return url;
}

function preload() {
  Object.values(window.__IMAGES__ || {}).forEach(src => {
    const image = new Image();
    image.src = src;
  });
}

function navigate(id, record = true, source = 'app') {
  if (!SCREENS[id]) return;
  hideToast();
  hideHint();
  if (record) {
    history = history.slice(0, historyIndex + 1);
    if (history[history.length - 1] !== id) history.push(id);
    historyIndex = history.length - 1;
  }
  render(id);
  if (source === 'app') completeTasksFor(id);
}

function render(id) {
  current = id;
  const data = SCREENS[id];
  pageIndex.textContent = 'Screen';
  pageName.textContent = data.label;
  mockNote.textContent = data.note;
  hotspotLayer.innerHTML = '';
  ctaOverlay.hidden = true;

  if (data.html) {
    screen.hidden = true;
    screenHtml.hidden = false;
    screenHtml.innerHTML = '';
    renderHtmlScreen(id, screenHtml);
  } else {
    screenHtml.hidden = true;
    screenHtml.innerHTML = '';
    screen.hidden = false;
    screen.src = window.__IMAGES__[id] || '';
    screen.alt = data.alt;

    data.hotspots.forEach(hotspot => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'hotspot'
        + (hotspot.text ? ' link-hotspot' : '')
        + (hotspot.primary ? ' primary' : '')
        + (hotspot.select ? ' selectable' : '')
        + (hotspot.chip ? ' chip-hotspot' : '')
        + (selectionActive(hotspot) ? ' selected' : '')
        + (hotspot.dot === false ? ' no-dot' : '');
      button.style.left = `${hotspot.x}%`;
      button.style.top = `${hotspot.y}%`;
      button.style.width = `${hotspot.w}%`;
      button.style.height = `${hotspot.h}%`;
      button.dataset.select = hotspot.select || '';
      button.dataset.value = hotspot.value || '';
      button.setAttribute('aria-label', hotspot.label || 'Prototype action');
      button.title = hotspot.label || '';
      if (hotspot.text) button.textContent = hotspot.text;
      else if (hotspot.chip) button.textContent = hotspot.value;
      if (hotspot.primary) {
        const tag = document.createElement('span');
        tag.className = 'next-tag';
        tag.textContent = 'Next';
        button.appendChild(tag);
      }
      button.addEventListener('click', event => {
        markTapped(button, event);
        handleHotspot(hotspot);
      });
      hotspotLayer.appendChild(button);
    });

    setupCtaOverlay(id);
    screen.classList.remove('is-entering');
    void screen.offsetWidth;
    screen.classList.add('is-entering');
  }

  backBtn.disabled = historyIndex <= 0;
  finishBanner.hidden = true;
  updateTaskbar();
}

function selectionActive(hotspot) {
  if (!hotspot.select) return false;
  if (hotspot.select === 'entry') return homeChoice === hotspot.value;
  if (hotspot.select === 'damage') return damageType === hotspot.value;
  return false;
}

function setSelection(group, value) {
  if (group === 'entry') homeChoice = value;
  if (group === 'damage') damageType = value;
  document.querySelectorAll('.hotspot.selectable').forEach(button => {
    button.classList.toggle('selected', selectionActive({
      select: button.dataset.select,
      value: button.dataset.value
    }));
  });
  updateCtaOverlay();
}

function setupCtaOverlay(id) {
  if (id !== 'home' || !SCREENS.home.cta) {
    ctaOverlay.hidden = true;
    return;
  }
  const cta = SCREENS.home.cta;
  ctaOverlay.style.left = `${cta.x}%`;
  ctaOverlay.style.top = `${cta.y}%`;
  ctaOverlay.style.width = `${cta.w}%`;
  ctaOverlay.style.height = `${cta.h}%`;
  ctaOverlay.hidden = false;
  updateCtaOverlay();
}

function updateCtaOverlay() {
  if (current !== 'home') {
    ctaOverlay.hidden = true;
    return;
  }
  const labels = {
    scan: 'Continue with scan',
    upload: 'Continue with photo',
    brand: 'Continue with brand'
  };
  ctaOverlay.innerHTML = `${labels[homeChoice]} <span aria-hidden="true">→</span>`;
}

function statusBarHtml() {
  return '<div class="app-status"><span>9:41</span><span class="status-icons"><span class="wifi">···</span><span class="battery"></span></span></div>';
}

function optionButton(attr, value, title, sub, selected) {
  return `<button class="option-card${selected ? ' selected' : ''}" data-${attr}="${value}" role="radio" aria-checked="${selected}">`
    + '<span class="option-mark" aria-hidden="true"></span>'
    + `<span class="option-main"><strong>${title}</strong><small>${sub}</small></span>`
    + '</button>';
}

function renderHtmlScreen(id, root) {
  if (id === 'repair') renderRepair(root);
  else if (id === 'brand') renderBrand(root);
  else if (id === 'local') renderLocal(root);
  else if (id === 'alt-brand') renderAltBrand(root);
  else if (id === 'alt-local') renderAltLocal(root);
  else if (id === 'alt-none') renderAltNone(root);
  else if (id === 'alt-noquote') renderAltNoquote(root);
  else if (ALT_DETAILS[id]) renderAltDetail(root, id);
  else if (id === 'request') renderRequest(root);
}

function routeState(route) {
  const active = SCENARIOS[scenario] || SCENARIOS.happy;
  return route === 'brand' ? active.brand : active.local;
}

function routeCard(value, title, sub, selected, status, state) {
  const badge = state === 'available' ? 'available' : state === 'noquote' ? 'noquote' : 'none';
  return `<button class="option-card${selected ? ' selected' : ''}${state === 'available' ? '' : ' unavailable'}" data-route="${value}" role="radio" aria-checked="${selected}">`
    + '<span class="option-mark" aria-hidden="true"></span>'
    + `<span class="option-main"><span class="option-title-row"><strong>${title}</strong><span class="status-badge ${badge}">${status}</span></span><small>${sub}</small></span>`
    + '</button>';
}

function repairCta() {
  const brand = routeState('brand');
  const local = routeState('local');
  if (brand === 'none' && local === 'none') return { label: 'See alternatives', to: 'alt-none' };
  if (routeChoice === 'brand') {
    if (brand === 'available') return { label: 'Continue with brand', to: 'brand' };
    return { label: 'See brand alternatives', to: 'alt-brand' };
  }
  if (local === 'available') return { label: 'Continue with local', to: 'local' };
  if (local === 'noquote') return { label: 'See local shops', to: 'local' };
  return { label: 'See local alternatives', to: 'alt-local' };
}

function setScenario(id) {
  if (!SCENARIOS[id]) return;
  scenario = id;
  const active = SCENARIOS[id];
  if (active.local === 'noquote') routeChoice = 'local';
  else if (active.brand === 'available') routeChoice = 'brand';
  else if (active.local === 'available') routeChoice = 'local';
  else routeChoice = 'brand';
  render(current);
}

function suggestionCard(title, text) {
  return `<div class="suggestion"><strong>${title}</strong><small>${text}</small></div>`;
}

function altOptionFromDetail(id) {
  const detail = ALT_DETAILS[id];
  return { id, title: detail.title, text: detail.text };
}

function altOptionButton(option, selected) {
  return `<button class="option-card${selected ? ' selected' : ''}" data-alt="${option.id}" role="radio" aria-checked="${selected}">`
    + '<span class="option-mark" aria-hidden="true"></span>'
    + `<span class="option-main"><strong>${option.title}</strong><small>${option.text}</small></span>`
    + '</button>';
}

function altFrame(root, { title, lede, options, pill }) {
  if (!options.length) return;
  let selected = options.find(item => item.id === altChoice);
  if (!selected) {
    selected = options[0];
    altChoice = selected.id;
  }
  const ctaLabel = selected.cta || `Open ${selected.title}`;

  root.innerHTML = `
    ${statusBarHtml()}
    <header class="app-head">
      <button class="icon-btn" data-act="back" aria-label="Back">‹</button>
      <span class="app-title">${title}</span>
      <span class="pill">${pill || 'Alternatives'}</span>
    </header>
    <div class="app-body">
      <h1>${lede.heading}</h1>
      <p class="lede">${lede.text}</p>
      <div class="option-list" role="radiogroup" aria-label="Alternative options">
        ${options.map(option => altOptionButton(option, option.id === selected.id)).join('')}
      </div>
      <p class="fine">Choose one option, then tap the green button. Only an available repair route continues to a request.</p>
    </div>
    <footer class="app-cta">
      <button class="cta-btn" data-act="continue">${ctaLabel} →</button>
      <button class="cta-link" data-act="back-to-repair">Back to repair options</button>
    </footer>`;

  root.querySelectorAll('[data-alt]').forEach(button => {
    button.addEventListener('click', () => { altChoice = button.dataset.alt; render(current); });
  });
  root.querySelector('[data-act="back"]').addEventListener('click', back);
  root.querySelector('[data-act="continue"]').addEventListener('click', () => {
    navigate(selected.to || selected.id);
  });
  root.querySelector('[data-act="back-to-repair"]').addEventListener('click', () => navigate('repair'));
}

function renderAltDetail(root, id) {
  const detail = ALT_DETAILS[id] || ALT_DETAILS['alt-repair-cafe'];
  root.innerHTML = `
    ${statusBarHtml()}
    <header class="app-head">
      <button class="icon-btn" data-act="back" aria-label="Back">‹</button>
      <span class="app-title">${detail.title}</span>
      <span class="pill">${detail.pill || 'Options'}</span>
    </header>
    <div class="app-body">
      <h1>${detail.title}</h1>
      <p class="lede">${detail.text}</p>
      <div class="section-title">What happens</div>
      <ul class="checklist">
        ${detail.steps.map(step => `<li>${step}</li>`).join('')}
      </ul>
      <p class="fine">This is a mock next step for the prototype.</p>
    </div>
    <footer class="app-cta">
      <button class="cta-btn" data-act="continue">Back to options →</button>
      <button class="cta-link" data-act="back-to-repair">Back to repair options</button>
    </footer>`;

  root.querySelector('[data-act="back"]').addEventListener('click', back);
  root.querySelector('[data-act="continue"]').addEventListener('click', back);
  root.querySelector('[data-act="back-to-repair"]').addEventListener('click', () => navigate('repair'));
}

function repairBanner() {
  const brand = routeState('brand');
  const local = routeState('local');
  if (brand === 'none' && local === 'none') {
    return { strong: 'No direct match', text: 'Here are other ways to keep this jacket in use.' };
  }
  if (routeChoice === 'brand') {
    if (brand === 'available') return { strong: 'Brand repair', text: 'A seam repair is a standard fix for this jacket.' };
    return { strong: 'No brand option', text: 'The brand does not publish a repair for this damage. See alternatives.' };
  }
  if (local === 'available') return { strong: 'Local repair', text: 'Local shops can review it. Price after review.' };
  if (local === 'noquote') return { strong: 'Local repair · no quote', text: 'Local shops can review it. Price is set after review.' };
  return { strong: 'No local shops', text: 'No local shops nearby. See alternatives.' };
}

function quoteStats() {
  const brand = routeState('brand');
  const local = routeState('local');
  if (brand === 'none' && local === 'none') {
    return { label: 'Price', estimate: 'Not listed', estimateNote: 'No route yet', time: 'Ask a shop', timeNote: 'Varies' };
  }
  if (routeChoice === 'brand') {
    if (brand === 'available') {
      const option = BRAND_OPTIONS.find(item => item.id === brandOption) || BRAND_OPTIONS[0];
      const known = option.cost !== 'Not listed';
      return {
        label: known ? 'Quote estimate' : 'Price',
        estimate: option.cost,
        estimateNote: known ? 'Brand confirms' : 'Ask the store',
        time: option.time,
        timeNote: 'After review'
      };
    }
    return { label: 'Price', estimate: 'Not listed', estimateNote: 'No brand option', time: 'Ask a shop', timeNote: 'Varies' };
  }
  if (local === 'available') {
    return { label: 'Quote estimate', estimate: 'from €28', estimateNote: 'Local shop', time: '1–2 weeks', timeNote: 'After review' };
  }
  if (local === 'noquote') {
    return { label: 'Price', estimate: 'After review', estimateNote: 'Local shop', time: '1–2 weeks', timeNote: 'After review' };
  }
  return { label: 'Price', estimate: 'Not listed', estimateNote: 'No local shops', time: 'Ask a shop', timeNote: 'Varies' };
}

function renderRepair(root) {
  const brand = routeState('brand');
  const local = routeState('local');
  const brandSelected = routeChoice === 'brand';
  const cta = repairCta();
  const stats = quoteStats();

  const headings = {
    happy: 'Good news —<br>it can be repaired.',
    nolocal: 'The brand can<br>repair it.',
    noquote: 'Local shops can<br>help with this.',
    none: 'No direct match —<br>yet.'
  };
  const ledes = {
    happy: 'Choose a route, then tap Continue.',
    nolocal: 'The brand is available. No local shops nearby.',
    noquote: 'Local shops are available. Price after review.',
    none: 'Neither brand nor local repair is available. See other options.'
  };
  const banner = repairBanner();
  const brandOptionData = BRAND_OPTIONS.find(item => item.id === brandOption) || BRAND_OPTIONS[0];
  const brandSub = brand === 'available'
    ? `Patagonia · ${brandOptionData.name} · ${brandOptionData.cost} · ${brandOptionData.time}`
    : 'No published repair for this damage';
  const localSub = local === 'available'
    ? '3 nearby · from €28 · 1–2 weeks'
    : local === 'noquote'
      ? '3 nearby · price on review'
      : 'No shops available within 5 km';
  const brandStatus = brand === 'available' ? 'Available' : 'No option';
  const localStatus = local === 'available' ? 'Available' : local === 'noquote' ? 'No quote' : 'None nearby';

  const scenarioChips = Object.entries(SCENARIOS).map(([id, item]) => (
    `<button class="chip${scenario === id ? ' selected' : ''}" data-scenario="${id}">${item.label}</button>`
  )).join('');

  root.innerHTML = `
    ${statusBarHtml()}
    <header class="app-head">
      <button class="icon-btn" data-act="back" aria-label="Back">‹</button>
      <span class="app-title">Repair route</span>
      <span class="pill">Quote</span>
    </header>
    <div class="app-body">
      <h1>${headings[scenario] || headings.happy}</h1>
      <p class="lede">${ledes[scenario] || ledes.happy}</p>
      <div class="status-banner${scenario === 'none' ? ' no-match' : ''}"><strong>${banner.strong}</strong><span>${banner.text}</span></div>
      <div class="stat-grid">
        <div class="stat"><span>${stats.label}</span><strong>${stats.estimate}</strong><small>${stats.estimateNote}</small></div>
        <div class="stat"><span>Repair time</span><strong>${stats.time}</strong><small>${stats.timeNote}</small></div>
      </div>
      <div class="scenario-block">
        <span class="scenario-label">Try a situation (mock)</span>
        <div class="chip-row">${scenarioChips}</div>
        <p class="scenario-note">${SCENARIOS[scenario].note} Only an available route continues to the request.</p>
      </div>
      <div class="section-title">Choose a route</div>
      <div class="option-list" role="radiogroup" aria-label="Repair route">
        ${routeCard('brand', 'Brand repair service', brandSub, brandSelected, brandStatus, brand)}
        ${routeCard('local', 'Local repairers', localSub, !brandSelected, localStatus, local)}
      </div>
      <p class="fine">Prices are estimates. Local shop data is mocked.</p>
    </div>
    <footer class="app-cta">
      <button class="cta-btn" data-act="continue">${cta.label} →</button>
    </footer>`;

  root.querySelectorAll('[data-route]').forEach(button => {
    button.addEventListener('click', () => { routeChoice = button.dataset.route; render(current); });
  });
  root.querySelectorAll('[data-scenario]').forEach(button => {
    button.addEventListener('click', () => setScenario(button.dataset.scenario));
  });
  root.querySelector('[data-act="back"]').addEventListener('click', back);
  root.querySelector('[data-act="continue"]').addEventListener('click', () => navigate(cta.to));
}

function renderBrand(root) {
  if (routeState('brand') === 'none') {
    renderAltBrand(root);
    return;
  }
  const option = BRAND_OPTIONS.find(item => item.id === brandOption) || BRAND_OPTIONS[0];
  root.innerHTML = `
    ${statusBarHtml()}
    <header class="app-head">
      <button class="icon-btn" data-act="back" aria-label="Back">‹</button>
      <span class="app-title">Brand route</span>
      <span class="pill">Patagonia</span>
    </header>
    <div class="app-body">
      <h1>Patagonia repair service</h1>
      <div class="tag-row"><span class="tag">Brand-approved</span><span class="tag alt">Mail-in</span></div>
      <div class="stat-grid">
        <div class="stat"><span>Cost</span><strong>${option.cost}</strong><small>${option.note}</small></div>
        <div class="stat"><span>Repair time</span><strong>${option.time}</strong><small>After review</small></div>
      </div>
      <div class="section-title">Choose a repair option</div>
      <div class="option-list" role="radiogroup" aria-label="Repair option">
        ${BRAND_OPTIONS.map(item => optionButton(
          'option', item.id, item.name,
          `${item.sub} · ${item.detail}`,
          brandOption === item.id
        )).join('')}
      </div>
      <div class="section-title">What happens next</div>
      <div class="steps">
        ${['Send', 'Review', 'Repair', 'Return'].map((step, index) => `<span class="step"><b>${index + 1}</b>${step}</span>`).join('')}
      </div>
      <div class="section-title">What to send</div>
      <ul class="checklist">
        <li>Jacket, clean and dry</li>
        <li>Printed repair form</li>
        <li>Proof of purchase, if available</li>
      </ul>
      <p class="source">Source: Patagonia repair page · 29 Nov 2026. Mock data.</p>
    </div>
    <footer class="app-cta">
      <button class="cta-btn" data-act="continue">Start repair request →</button>
    </footer>`;

  root.querySelectorAll('[data-option]').forEach(button => {
    button.addEventListener('click', () => { brandOption = button.dataset.option; render(current); });
  });
  root.querySelector('[data-act="back"]').addEventListener('click', back);
  root.querySelector('[data-act="continue"]').addEventListener('click', () => navigate('request'));
}

function renderLocal(root) {
  const state = routeState('local');
  if (state === 'none') {
    renderAltLocal(root);
    return;
  }
  const noquote = state === 'noquote';
  const shops = LOCAL_SHOPS.filter(shop => localFilter === 'All' || shop.tag === localFilter);
  if (!shops.some(shop => shop.id === localShop)) localShop = shops[0] ? shops[0].id : '';
  const selected = LOCAL_SHOPS.find(shop => shop.id === localShop);
  root.innerHTML = `
    ${statusBarHtml()}
    <header class="app-head">
      <button class="icon-btn" data-act="back" aria-label="Back">‹</button>
      <span class="app-title">Local repairers</span>
      <span class="pill">5 km</span>
    </header>
    <div class="app-body">
      <h1>${shops.length} repairer${shops.length === 1 ? '' : 's'} near you</h1>
      <p class="lede">Specialists who work with technical fabrics.</p>
      ${noquote ? '<div class="status-banner"><strong>No quote yet</strong><span>Prices are set after the shop sees the item.</span></div>' : ''}
      <div class="chip-row" role="group" aria-label="Filter by specialty">
        ${['All', 'Seam', 'Technical'].map(filter => `<button class="chip${localFilter === filter ? ' selected' : ''}" data-filter="${filter}">${filter}</button>`).join('')}
      </div>
      <div class="option-list" role="radiogroup" aria-label="Local repairer">
        ${shops.map(shop => optionButton(
          'shop', shop.id, shop.name,
          `${shop.meta} · ${noquote ? 'price on review' : shop.price} · ${shop.time}`,
          localShop === shop.id
        )).join('')}
      </div>
      <p class="selected-note">Selected: <strong>${selected ? selected.name : 'none'}</strong></p>
      <p class="fine">${noquote
        ? 'This shop confirms the price after seeing the item. Shop details are mock for this test.'
        : 'Prices are estimates. Each repairer confirms after seeing the item. Shop details are mock for this test.'}</p>
    </div>
    <footer class="app-cta">
      <button class="cta-btn" data-act="continue"${selected ? '' : ' disabled'}>${selected ? 'Request quote' : 'Choose a repairer'} →</button>
    </footer>`;

  root.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => { localFilter = button.dataset.filter; render(current); });
  });
  root.querySelectorAll('[data-shop]').forEach(button => {
    button.addEventListener('click', () => { localShop = button.dataset.shop; render(current); });
  });
  root.querySelector('[data-act="back"]').addEventListener('click', back);
  root.querySelector('[data-act="continue"]').addEventListener('click', () => {
    if (!localShop) return;
    navigate(noquote ? 'alt-noquote' : 'request');
  });
}

function renderAltBrand(root) {
  const local = routeState('local');
  const options = [];
  if (local !== 'none') {
    options.push({
      id: 'local',
      title: 'Local repairers',
      text: local === 'noquote' ? '3 nearby · price on review' : '3 nearby · from €28 · 1–2 weeks',
      to: 'local',
      cta: local === 'noquote' ? 'See local shops' : 'See local repairers'
    });
  } else {
    options.push(altOptionFromDetail('alt-repair-cafe'));
  }
  options.push(
    altOptionFromDetail('alt-care-guide'),
    altOptionFromDetail('alt-creative-reuse'),
    altOptionFromDetail('alt-notify')
  );

  altFrame(root, {
    title: 'Brand alternatives',
    pill: 'Patagonia',
    lede: {
      heading: 'No brand repair<br>for this item.',
      text: 'Patagonia does not publish a repair for this damage. Choose another way to keep it in use.'
    },
    options
  });
}

function renderAltLocal(root) {
  const brand = routeState('brand');
  const options = [];
  if (brand === 'available') {
    options.push({
      id: 'brand',
      title: 'Brand mail-in',
      text: 'Patagonia · €25–40 · 3–4 weeks',
      to: 'brand',
      cta: 'See brand route'
    });
  } else {
    options.push(altOptionFromDetail('alt-partner'));
  }
  options.push(
    altOptionFromDetail('alt-widen'),
    altOptionFromDetail('alt-repair-cafe'),
    altOptionFromDetail('alt-creative-reuse')
  );

  altFrame(root, {
    title: 'Local alternatives',
    pill: '5 km',
    lede: {
      heading: 'No repairers<br>nearby — yet.',
      text: 'There are no local shops within 5 km for this repair. Choose what you want to try instead.'
    },
    options
  });
}

function renderAltNone(root) {
  altFrame(root, {
    title: 'Other options',
    pill: 'No match',
    lede: {
      heading: 'No direct match —<br>here are options.',
      text: 'Neither the brand nor local shops can fix this right now. Choose another way to keep the jacket in use.'
    },
    options: [
      altOptionFromDetail('alt-repair-cafe'),
      altOptionFromDetail('alt-care-guide'),
      altOptionFromDetail('alt-creative-reuse'),
      altOptionFromDetail('alt-notify')
    ]
  });
}

function renderAltNoquote(root) {
  const shop = LOCAL_SHOPS.find(item => item.id === localShop) || LOCAL_SHOPS[0];
  root.innerHTML = `
    ${statusBarHtml()}
    <header class="app-head">
      <button class="icon-btn" data-act="back" aria-label="Back">‹</button>
      <span class="app-title">Quote requested</span>
      <span class="pill">${shop.name}</span>
    </header>
    <div class="app-body">
      <h1>Quote requested.</h1>
      <p class="lede">${shop.name} will confirm the price after seeing the item.</p>
      <div class="summary-card">
        <div><span>Item</span><strong>Nano Puff Jacket</strong></div>
        <div><span>Shop</span><strong>${shop.name}</strong></div>
        <div><span>Price</span><strong>After review</strong></div>
        <div><span>Repair time</span><strong>${shop.time}</strong></div>
      </div>
      <div class="steps">
        ${['Shop reviews', 'Sends quote', 'You decide'].map((step, index) => `<span class="step"><b>${index + 1}</b>${step}</span>`).join('')}
      </div>
      <div class="suggestion"><strong>No payment yet</strong><small>You only pay if you accept the quote.</small></div>
    </div>
    <footer class="app-cta">
      <button class="cta-btn" data-act="continue">Back to repair options →</button>
      <button class="cta-link" data-act="other-options">See other options</button>
    </footer>`;

  root.querySelector('[data-act="back"]').addEventListener('click', back);
  root.querySelector('[data-act="continue"]').addEventListener('click', () => navigate('repair'));
  root.querySelector('[data-act="other-options"]').addEventListener('click', () => navigate('alt-none'));
}

function renderRequest(root) {
  const brandOptionData = BRAND_OPTIONS.find(item => item.id === brandOption) || BRAND_OPTIONS[0];
  const shop = LOCAL_SHOPS.find(item => item.id === localShop) || LOCAL_SHOPS[0];
  const isLocal = routeChoice === 'local';
  const provider = isLocal ? shop.name : 'Patagonia';
  const routeLabel = isLocal ? `Local repair · ${shop.name}` : `Brand repair · ${brandOptionData.name}`;
  const cost = isLocal ? shop.price : brandOptionData.cost;
  const time = isLocal ? shop.time : brandOptionData.time;

  root.innerHTML = `
    ${statusBarHtml()}
    <header class="app-head">
      <button class="icon-btn" data-act="close" aria-label="Close">×</button>
      <span class="app-title">Request</span>
      <span class="pill">Sent</span>
    </header>
    <div class="app-body request-body">
      <div class="success-badge" aria-hidden="true">✓</div>
      <h1>Request sent</h1>
      <p class="lede">${provider} will confirm within 2 working days.</p>
      <div class="summary-card">
        <div><span>Item</span><strong>Nano Puff Jacket</strong></div>
        <div><span>Route</span><strong>${routeLabel}</strong></div>
        <div><span>Cost</span><strong>${cost}</strong></div>
        <div><span>Repair time</span><strong>${time}</strong></div>
        <div><span>Reference</span><strong>RF-2048</strong></div>
      </div>
      <div class="section-title">Progress</div>
      <div class="steps">
        ${['Sent', 'Review', 'Repair', 'Return'].map((step, index) => `<span class="step"><b>${index + 1}</b>${step}</span>`).join('')}
      </div>
      <p class="fine">Tracking appears here after the item is received.</p>
    </div>
    <footer class="app-cta">
      <button class="cta-btn" data-act="feedback">Next: quick questions →</button>
      <button class="cta-link" data-act="home">Back to home</button>
    </footer>`;

  root.querySelector('[data-act="close"]').addEventListener('click', () => navigate('home'));
  root.querySelector('[data-act="home"]').addEventListener('click', () => navigate('home'));
  root.querySelector('[data-act="feedback"]').addEventListener('click', openFeedback);
}

function markTapped(button, event) {
  const rect = button.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.left = `${event.clientX - rect.left}px`;
  ripple.style.top = `${event.clientY - rect.top}px`;
  button.appendChild(ripple);
  setTimeout(() => ripple.remove(), 520);
}

function back() {
  if (historyIndex <= 0) return;
  historyIndex -= 1;
  hideToast();
  hideHint();
  render(history[historyIndex]);
}

function handleHotspot(hotspot) {
  if (hotspot.select) {
    setSelection(hotspot.select, hotspot.value);
  } else if (hotspot.to) {
    navigate(hotspot.to);
  } else if (hotspot.action === 'edit') {
    openEdit(hotspot);
  } else if (hotspot.action === 'feedback') {
    openFeedback();
  } else if (hotspot.toast) {
    showToast(hotspot.toast);
  }
}

function completeTasksFor(id) {
  let advanced = false;
  while (taskIndex < TASKS.length && TASKS[taskIndex].screens.includes(id)) {
    taskIndex += 1;
    advanced = true;
  }
  if (advanced) {
    updateTaskbar();
    flashTaskbar();
  }
}

function flashTaskbar() {
  taskbar.classList.remove('flash');
  void taskbar.offsetWidth;
  taskbar.classList.add('flash');
}

function updateTaskbar() {
  const total = TASKS.length;
  const done = taskIndex >= total;
  taskTitle.textContent = done ? 'One last question' : TASKS[taskIndex].title;
  taskDesc.textContent = done
    ? (current === 'request' ? 'Request sent. Answer the quick questions to finish.' : 'Finish the flow to answer the last question.')
    : TASKS[taskIndex].desc;
  taskHintBtn.hidden = done;

  taskProgress.innerHTML = '';
  TASKS.forEach((task, i) => {
    if (i > 0) {
      const line = document.createElement('span');
      line.className = 'task-line' + (i <= taskIndex ? ' done' : '');
      taskProgress.appendChild(line);
    }
    const step = document.createElement('span');
    step.className = 'task-step'
      + (i < taskIndex ? ' done' : '')
      + (i === taskIndex && !done ? ' current' : '');
    step.innerHTML = `<span class="task-mark">${i < taskIndex ? '✓' : ''}</span>${task.short}`;
    taskProgress.appendChild(step);
  });
}

function showHint() {
  const task = TASKS[Math.min(taskIndex, TASKS.length - 1)];
  if (!task || taskIndex >= TASKS.length) return;
  hintBubble.textContent = task.hint;
  hintBubble.hidden = false;
  hintBubble.classList.add('show');
  clearTimeout(hintTimer);
  hintTimer = setTimeout(hideHint, 4500);
}

function hideHint() {
  clearTimeout(hintTimer);
  hintBubble.classList.remove('show');
  hintBubble.hidden = true;
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function hideToast() {
  clearTimeout(toastTimer);
  toast.classList.remove('show');
}

function openModal(modal, focusTarget) {
  lastFocus = document.activeElement;
  modal.hidden = false;
  if (focusTarget) setTimeout(() => focusTarget.focus(), 0);
}

function closeModal(modal) {
  modal.hidden = true;
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}

function openIntro() {
  openModal(introModal, document.getElementById('intro-start'));
}

function closeIntro() {
  introModal.hidden = true;
  try {
    sessionStorage.setItem('rf_intro_seen', '1');
  } catch (error) {
    void error;
  }
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}

function openEdit(hotspot) {
  editField = hotspot.field;
  editTitle.textContent = `Edit ${hotspot.field.toLowerCase()}`;
  editInput.value = hotspot.value;
  openModal(editModal, editInput);
  setTimeout(() => editInput.select(), 30);
}

function closeEdit() {
  closeModal(editModal);
  editField = '';
}

function saveEdit() {
  const field = editField;
  closeEdit();
  if (field) showToast(`${field} updated in the mock.`);
}

function openFeedback() {
  if (!lastFeedback) {
    feedbackStatus.textContent = '';
    feedbackActions.hidden = true;
  }
  if (FORM_URL) {
    if (!formLoaded) {
      feedbackFrame.src = embeddedFormUrl(FORM_URL);
      formLoaded = true;
    }
    feedbackFrame.hidden = false;
    feedbackNative.hidden = true;
    feedbackEmpty.hidden = true;
  } else {
    feedbackFrame.hidden = true;
    feedbackNative.hidden = false;
    feedbackEmpty.hidden = true;
  }
  openModal(feedbackModal, document.getElementById('feedback-close'));
}

function closeFeedback() {
  closeModal(feedbackModal);
}

function submitFeedback(event) {
  event.preventDefault();
  const entry = {
    ts: new Date().toISOString(),
    participant: document.getElementById('fb-id').value.trim(),
    understand: document.getElementById('fb-understand').value,
    scan: document.getElementById('fb-scan').value,
    cost: document.getElementById('fb-cost').value,
    trust: document.getElementById('fb-trust').value,
    confusing: document.getElementById('fb-confusing').value.trim(),
    trustMore: document.getElementById('fb-trust-more').value.trim(),
    decision: (document.querySelector('input[name="fb-decision"]:checked') || {}).value || 'not answered',
    missLocal: (document.querySelector('input[name="fb-miss-local"]:checked') || {}).value || 'not answered',
    useWithOptions: (document.querySelector('input[name="fb-use-options"]:checked') || {}).value || 'not answered'
  };
  try {
    const existing = JSON.parse(localStorage.getItem('rf_feedback') || '[]');
    existing.push(entry);
    localStorage.setItem('rf_feedback', JSON.stringify(existing));
  } catch (error) {
    feedbackStatus.textContent = 'Could not save on this device. Please tell the facilitator.';
    return;
  }
  lastFeedback = entry;
  feedbackNative.querySelectorAll('input, select, textarea, button').forEach(el => {
    el.disabled = true;
  });
  feedbackStatus.textContent = 'Saved on this device. Copy it and send it to the facilitator so they can record it.';
  feedbackActions.hidden = false;
  updateExportCount();
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (fallbackError) {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

async function copyFeedback() {
  if (!lastFeedback) return;
  const ok = await copyText(JSON.stringify(lastFeedback, null, 2));
  feedbackStatus.textContent = ok
    ? 'Copied. Paste it into the message or email to the facilitator.'
    : 'Copy failed. Tap “Create shareable link” or use Facilitator → Download feedback.';
}

function encodeFeedback(rows) {
  return btoa(unescape(encodeURIComponent(JSON.stringify(rows)))).replace(/=+$/, '');
}

function decodeFeedback(value) {
  const padded = value + '==='.slice((value.length + 3) % 4);
  return JSON.parse(decodeURIComponent(escape(atob(padded))));
}

async function makeShareLink() {
  const rows = getFeedback();
  if (!rows.length) {
    feedbackStatus.textContent = 'No feedback saved yet.';
    return;
  }
  const base = location.href.split('#')[0];
  const url = `${base}#feedback=${encodeFeedback(rows)}`;
  document.getElementById('share-link').value = url;
  document.getElementById('link-box').hidden = false;
  const ok = await copyText(url);
  feedbackStatus.textContent = ok
    ? 'Link ready and copied. Send it to the facilitator — opening it adds this feedback to their device.'
    : 'Link ready. Copy it below and send it to the facilitator.';
}

async function copyLink() {
  const value = document.getElementById('share-link').value;
  if (!value) return;
  const ok = await copyText(value);
  feedbackStatus.textContent = ok ? 'Link copied.' : 'Select the link and copy it manually.';
}

function importFromHash() {
  const prefix = '#feedback=';
  if (!location.hash.startsWith(prefix)) return;
  try {
    const parsed = decodeFeedback(location.hash.slice(prefix.length));
    const incoming = Array.isArray(parsed) ? parsed : [parsed];
    const rows = getFeedback();
    let added = 0;
    incoming.forEach(item => {
      if (item && item.ts && !rows.some(row => row.ts === item.ts)) {
        rows.push(item);
        added += 1;
      }
    });
    localStorage.setItem('rf_feedback', JSON.stringify(rows));
    updateExportCount();
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch (error) {
      void error;
    }
    closeFeedback();
    closeEdit();
    introModal.hidden = true;
    taskIndex = 0;
    history = ['home'];
    historyIndex = 0;
    render('home');
    toggleModerator();
    setTimeout(() => {
      showToast(added
        ? `Imported ${added} feedback response${added === 1 ? '' : 's'} from the link.`
        : 'This feedback was already saved on this device.');
    }, 500);
  } catch (error) {
    showToast('This feedback link could not be read.');
  }
}

function resetFeedbackForm() {
  const form = document.getElementById('feedback-native');
  form.reset();
  form.querySelectorAll('input, select, textarea, button').forEach(el => {
    el.disabled = false;
  });
  feedbackStatus.textContent = '';
  feedbackActions.hidden = true;
  document.getElementById('link-box').hidden = true;
  document.getElementById('share-link').value = '';
  lastFeedback = null;
}

function getFeedback() {
  try {
    return JSON.parse(localStorage.getItem('rf_feedback') || '[]');
  } catch (error) {
    return [];
  }
}

function updateExportCount() {
  const button = document.getElementById('export-results');
  if (button) button.textContent = `Download feedback (${getFeedback().length})`;
}

function exportResults() {
  const rows = getFeedback();
  if (!rows.length) {
    showToast('No feedback saved on this device yet.');
    return;
  }
  const blob = new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `repair-finder-feedback-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function restartTest() {
  taskIndex = 0;
  history = ['home'];
  historyIndex = 0;
  current = 'home';
  hideToast();
  hideHint();
  closeModal(editModal);
  closeModal(feedbackModal);
  resetFeedbackForm();
  render('home');
  openIntro();
}

function toggleHints() {
  const on = document.body.classList.toggle('hints-on');
  document.body.classList.toggle('hints-off', !on);
  document.getElementById('hints-toggle').textContent = `Show tap hints: ${on ? 'on' : 'off'}`;
}

function toggleModerator() {
  moderator.hidden = !moderator.hidden;
  const btn = document.getElementById('facilitator-btn');
  btn.setAttribute('aria-pressed', String(!moderator.hidden));
  if (!moderator.hidden) updateExportCount();
}

function buildFacilitator() {
  const wrap = document.getElementById('screen-buttons');
  ORDER.forEach(id => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = SCREENS[id].label;
    button.addEventListener('click', () => navigate(id, true, 'facilitator'));
    wrap.appendChild(button);
  });
}

document.getElementById('intro-start').addEventListener('click', closeIntro);
document.getElementById('help-btn').addEventListener('click', openIntro);
document.getElementById('feedback-btn').addEventListener('click', openFeedback);
document.getElementById('feedback-close').addEventListener('click', closeFeedback);
document.getElementById('feedback-native').addEventListener('submit', submitFeedback);
copyFeedbackBtn.addEventListener('click', copyFeedback);
document.getElementById('back-btn').addEventListener('click', back);
document.getElementById('reset-btn').addEventListener('click', restartTest);
document.getElementById('reset-test').addEventListener('click', restartTest);
document.getElementById('task-hint-btn').addEventListener('click', showHint);
document.getElementById('finish-feedback').addEventListener('click', openFeedback);
document.getElementById('make-link').addEventListener('click', makeShareLink);
document.getElementById('copy-link').addEventListener('click', copyLink);
document.getElementById('phone').addEventListener('click', event => {
  if (event.target.closest('.hotspot') || event.target.closest('#screen-html')) return;
  showToast('Tap a highlighted option to continue.');
});
ctaOverlay.addEventListener('click', event => {
  event.stopPropagation();
  if (current !== 'home') return;
  navigate(homeChoice === 'scan' ? 'scan' : 'confirm');
});
screenHtml.addEventListener('click', event => {
  event.stopPropagation();
});
document.getElementById('facilitator-btn').addEventListener('click', toggleModerator);
document.getElementById('moderator-close').addEventListener('click', toggleModerator);
document.getElementById('hints-toggle').addEventListener('click', toggleHints);
document.getElementById('export-results').addEventListener('click', exportResults);

document.getElementById('edit-cancel').addEventListener('click', closeEdit);
document.getElementById('edit-save').addEventListener('click', saveEdit);
editInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') saveEdit();
});

editModal.addEventListener('click', event => {
  if (event.target === editModal) closeEdit();
});

feedbackModal.addEventListener('click', event => {
  if (event.target === feedbackModal) closeFeedback();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (!editModal.hidden) closeEdit();
    if (!feedbackModal.hidden) closeFeedback();
    if (!introModal.hidden) closeIntro();
    if (!moderator.hidden) toggleModerator();
  }
});

try {
  if (sessionStorage.getItem('rf_intro_seen') === '1') introModal.hidden = true;
} catch (error) {
  void error;
}

window.addEventListener('hashchange', importFromHash);

buildFacilitator();
updateExportCount();
importFromHash();
preload();
render('home');

if (!introModal.hidden) {
  setTimeout(() => document.getElementById('intro-start').focus(), 0);
}
