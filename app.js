const BACK = { x: 4.0, y: 4.9, w: 9.2, h: 4.3 };
const CTA = { x: 5.8, y: 87.8, w: 88.1, h: 6.1 };
const CTA_LOW = { x: 5.8, y: 91.3, w: 88.1, h: 5.9 };
const UNDER_CTA = { x: 35.0, y: 94.6, w: 30.0, h: 2.5 };

const SCREENS = {
  home: {
    label: 'Home',
    step: 'Start',
    alt: 'Repair Finder home screen',
    note: 'Tap inside the phone. Use Back if you get lost.',
    hotspots: [
      { x: 5.8, y: 26.8, w: 88.2, h: 8.2, to: 'scan', label: 'Scan care label', primary: true },
      { x: 5.9, y: 36.4, w: 42.6, h: 6.8, to: 'confirm', label: 'Upload a photo' },
      { x: 51.2, y: 36.4, w: 43.0, h: 6.8, to: 'confirm', label: 'Enter brand' },
      { x: 5.8, y: 47.7, w: 88.2, h: 7.1, toast: 'For this test, start by scanning the care label.', label: 'Recent item: Nano Puff jacket' },
      { x: 5.8, y: 56.6, w: 88.2, h: 4.9, toast: 'For this test, start by scanning the care label.', label: 'Start with a photo of the damage' },
      { x: 9.0, y: 93.8, w: 17.0, h: 5.0, to: 'home', label: 'Home tab' },
      { x: 41.0, y: 93.8, w: 17.0, h: 5.0, toast: 'Repairs tab is not built in this test.', label: 'Repairs tab' },
      { x: 76.0, y: 93.8, w: 17.0, h: 5.0, toast: 'Profile is not built in this test.', label: 'Profile tab' }
    ]
  },
  scan: {
    label: 'Scan',
    step: 'Step 1 · Scan',
    alt: 'Scan care label screen',
    note: 'Mock scan. Tap the photo button to continue.',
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
    note: 'Mock data. Tap a field to edit it.',
    hotspots: [
      { ...BACK, to: 'scan', label: 'Back' },
      { x: 5.8, y: 37.8, w: 88.4, h: 4.3, action: 'edit', field: 'Brand', value: 'Patagonia', label: 'Edit brand' },
      { x: 5.8, y: 42.9, w: 88.4, h: 4.3, action: 'edit', field: 'Item', value: 'Nano Puff Jacket', label: 'Edit item' },
      { x: 5.8, y: 48.2, w: 88.4, h: 4.3, action: 'edit', field: 'Fabric', value: 'Recycled polyester', label: 'Edit fabric' },
      { x: 5.8, y: 53.4, w: 88.4, h: 4.3, action: 'edit', field: 'Care', value: 'Machine wash cold', label: 'Edit care' },
      { ...CTA, to: 'describe', label: 'Looks right', primary: true },
      { ...UNDER_CTA, to: 'scan', label: 'Scan again' }
    ]
  },
  describe: {
    label: 'Describe',
    step: 'Step 3 · Describe',
    alt: 'Describe the repair screen',
    note: 'Mock photo and note. Tap See repair options.',
    hotspots: [
      { ...BACK, to: 'confirm', label: 'Back' },
      { x: 5.8, y: 19.9, w: 88.4, h: 23.3, toast: 'Photo upload is mocked in this prototype.', label: 'Damage photo area' },
      { x: 5.8, y: 45.1, w: 63.0, h: 3.8, toast: 'Damage type is prefilled for this scenario.', label: 'Damage type' },
      { x: 5.8, y: 49.9, w: 88.4, h: 7.7, toast: 'The note is prefilled for this scenario.', label: 'Damage note' },
      { ...CTA_LOW, to: 'repair', label: 'See repair options', primary: true }
    ]
  },
  repair: {
    label: 'Repair route',
    step: 'Step 4 · Quote',
    alt: 'Repair route screen',
    note: 'Mock quote. Open the brand route to continue.',
    hotspots: [
      { ...BACK, to: 'describe', label: 'Back' },
      { x: 5.8, y: 41.2, w: 88.4, h: 9.3, to: 'brand', label: 'Brand repair service', dot: false },
      { ...CTA_LOW, to: 'brand', label: 'See brand route', primary: true },
      { x: 5.8, y: 56.0, w: 88.4, h: 5.0, to: 'local', text: 'Or compare a local repairer (mock)', label: 'Compare local repairers' }
    ]
  },
  brand: {
    label: 'Brand route',
    step: 'Step 5 · Route',
    alt: 'Brand repair service screen',
    note: 'Mock brand route. Start a repair request.',
    hotspots: [
      { ...BACK, to: 'repair', label: 'Back' },
      { ...CTA, to: 'request', label: 'Start repair request', primary: true },
      { ...UNDER_CTA, to: 'repair', label: 'Back to options' }
    ]
  },
  local: {
    label: 'Local shops',
    step: 'Local · later',
    alt: 'Local repairers screen',
    note: 'Mock local quotes. This is a later feature.',
    hotspots: [
      { ...BACK, to: 'repair', label: 'Back' },
      { ...CTA, to: 'request', label: 'Request quotes', primary: true },
      { ...UNDER_CTA, to: 'brand', label: 'Compare with brand route' }
    ]
  },
  request: {
    label: 'Request sent',
    step: 'Complete',
    alt: 'Request sent screen',
    note: 'Flow complete. Answer the last question.',
    hotspots: [
      { ...BACK, to: 'home', label: 'Close' },
      { ...CTA, action: 'feedback', label: 'Track repair' },
      { ...UNDER_CTA, to: 'home', label: 'Back to home' }
    ]
  }
};

const ORDER = ['home', 'scan', 'confirm', 'describe', 'repair', 'brand', 'local', 'request'];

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
    title: 'Find cost, time and what to send',
    short: 'Details',
    desc: 'Open the brand route and find the cost, the turnaround, and what to send.',
    hint: 'On the quote screen, tap “See brand route”.',
    screens: ['brand', 'local', 'request']
  }
];

const FORM_URL = String(window.__FORM_URL__ || '').trim();
const screen = document.getElementById('screen');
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
  screen.src = window.__IMAGES__[id] || '';
  screen.alt = data.alt;
  pageIndex.textContent = 'Screen';
  pageName.textContent = data.label;
  mockNote.textContent = data.note;
  hotspotLayer.innerHTML = '';

  data.hotspots.forEach(hotspot => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'hotspot' + (hotspot.text ? ' link-hotspot' : '') + (hotspot.primary ? ' primary' : '') + (hotspot.dot === false ? ' no-dot' : '');
    button.style.left = `${hotspot.x}%`;
    button.style.top = `${hotspot.y}%`;
    button.style.width = `${hotspot.w}%`;
    button.style.height = `${hotspot.h}%`;
    button.setAttribute('aria-label', hotspot.label || 'Prototype action');
    button.title = hotspot.label || '';
    if (hotspot.text) button.textContent = hotspot.text;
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

  backBtn.disabled = historyIndex <= 0;
  finishBanner.hidden = id !== 'request';
  if (id === 'request') {
    setTimeout(() => finishBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 250);
  }
  screen.classList.remove('is-entering');
  void screen.offsetWidth;
  screen.classList.add('is-entering');
  updateTaskbar();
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
  if (hotspot.to) {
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
    decision: (document.querySelector('input[name="fb-decision"]:checked') || {}).value || 'not answered'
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
  if (!event.target.closest('.hotspot')) {
    showToast('Tap a highlighted option to continue.');
  }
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
