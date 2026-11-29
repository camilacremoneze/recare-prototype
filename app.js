const SCREENS = {
  home: {
    label: 'Home',
    step: 'Start',
    alt: 'Repair Finder home screen',
    note: 'Tap inside the phone. Use Back if you get lost.',
    hotspots: [
      { x: 5.5, y: 27.2, w: 88.5, h: 7.6, to: 'scan', label: 'Scan care label', primary: true },
      { x: 5.5, y: 36.4, w: 42.0, h: 7.8, to: 'confirm', label: 'Upload a photo' },
      { x: 50.5, y: 36.4, w: 43.5, h: 7.8, to: 'confirm', label: 'Enter brand' },
      { x: 5.5, y: 47.6, w: 88.5, h: 7.2, to: 'repair', label: 'Recent item: Nano Puff jacket' },
      { x: 5.5, y: 56.4, w: 88.5, h: 5.6, to: 'describe', label: 'Start with a photo of the damage' },
      { x: 7.0, y: 93.8, w: 18.0, h: 5.0, to: 'home', label: 'Home tab' },
      { x: 41.0, y: 93.8, w: 18.0, h: 5.0, toast: 'Repairs tab is not built in this test.', label: 'Repairs tab' },
      { x: 75.0, y: 93.8, w: 20.0, h: 5.0, toast: 'Profile is not built in this test.', label: 'Profile tab' }
    ]
  },
  scan: {
    label: 'Scan',
    step: 'Step 1 · Scan',
    alt: 'Scan care label screen',
    note: 'Mock scan. Tap the photo button to continue.',
    hotspots: [
      { x: 3.5, y: 4.4, w: 12.0, h: 5.8, to: 'home', label: 'Back' },
      { x: 5.5, y: 88.4, w: 88.5, h: 4.9, to: 'confirm', label: 'Take photo', primary: true },
      { x: 34.0, y: 95.2, w: 32.0, h: 2.6, to: 'confirm', label: 'Enter details instead' }
    ]
  },
  confirm: {
    label: 'Confirm',
    step: 'Step 2 · Confirm',
    alt: 'Confirm scan result screen',
    note: 'Mock data. Tap a field to edit it.',
    hotspots: [
      { x: 3.5, y: 4.4, w: 12.0, h: 5.8, to: 'scan', label: 'Back' },
      { x: 4.0, y: 38.7, w: 90.0, h: 5.1, action: 'edit', field: 'Brand', value: 'Patagonia', label: 'Edit brand' },
      { x: 4.0, y: 44.9, w: 90.0, h: 5.1, action: 'edit', field: 'Item', value: 'Nano Puff Jacket', label: 'Edit item' },
      { x: 4.0, y: 51.1, w: 90.0, h: 5.1, action: 'edit', field: 'Fabric', value: 'Recycled polyester', label: 'Edit fabric' },
      { x: 4.0, y: 57.3, w: 90.0, h: 5.1, action: 'edit', field: 'Care', value: 'Machine wash cold', label: 'Edit care' },
      { x: 5.5, y: 87.6, w: 88.5, h: 4.9, to: 'describe', label: 'Looks right', primary: true },
      { x: 34.0, y: 95.2, w: 32.0, h: 2.6, to: 'scan', label: 'Scan again' }
    ]
  },
  describe: {
    label: 'Describe',
    step: 'Step 3 · Describe',
    alt: 'Describe the repair screen',
    note: 'Mock photo and note. Tap See repair options.',
    hotspots: [
      { x: 3.5, y: 4.4, w: 12.0, h: 5.8, to: 'confirm', label: 'Back' },
      { x: 5.5, y: 20.0, w: 88.5, h: 21.0, toast: 'Photo upload is mocked in this prototype.', label: 'Damage photo area' },
      { x: 5.5, y: 42.8, w: 88.5, h: 5.2, toast: 'Damage type is prefilled for this scenario.', label: 'Damage type' },
      { x: 5.5, y: 49.8, w: 88.5, h: 8.6, toast: 'The note is prefilled for this scenario.', label: 'Damage note' },
      { x: 5.5, y: 88.2, w: 88.5, h: 5.2, to: 'repair', label: 'See repair options', primary: true }
    ]
  },
  repair: {
    label: 'Repair route',
    step: 'Step 4 · Quote',
    alt: 'Repair route screen',
    note: 'Mock quote. Open the brand route to continue.',
    hotspots: [
      { x: 3.5, y: 4.4, w: 12.0, h: 5.8, to: 'describe', label: 'Back' },
      { x: 5.5, y: 42.2, w: 88.5, h: 10.6, to: 'brand', label: 'Brand repair service' },
      { x: 5.5, y: 88.0, w: 88.5, h: 5.0, to: 'brand', label: 'See brand route', primary: true },
      { x: 5.5, y: 62.8, w: 88.5, h: 5.2, to: 'local', text: 'Or compare a local repairer (mock)', label: 'Compare local repairers' }
    ]
  },
  brand: {
    label: 'Brand route',
    step: 'Step 5 · Route',
    alt: 'Brand repair service screen',
    note: 'Mock brand route. Start a repair request.',
    hotspots: [
      { x: 3.5, y: 4.4, w: 12.0, h: 5.8, to: 'repair', label: 'Back' },
      { x: 5.5, y: 87.4, w: 88.5, h: 5.3, to: 'request', label: 'Start repair request', primary: true },
      { x: 34.0, y: 95.2, w: 32.0, h: 2.6, to: 'repair', label: 'Back to options' }
    ]
  },
  local: {
    label: 'Local shops',
    step: 'Local · later',
    alt: 'Local repairers screen',
    note: 'Mock local quotes. This is a later feature.',
    hotspots: [
      { x: 3.5, y: 4.4, w: 12.0, h: 5.8, to: 'repair', label: 'Back' },
      { x: 5.5, y: 89.4, w: 88.5, h: 5.0, to: 'request', label: 'Request quotes', primary: true },
      { x: 34.0, y: 95.2, w: 32.0, h: 2.6, to: 'brand', label: 'Compare with brand route' }
    ]
  },
  request: {
    label: 'Request sent',
    step: 'Complete',
    alt: 'Request sent screen',
    note: 'Flow complete. Answer the last question.',
    hotspots: [
      { x: 3.5, y: 4.4, w: 12.0, h: 5.8, to: 'home', label: 'Close' },
      { x: 5.5, y: 89.4, w: 88.5, h: 5.0, action: 'decision', label: 'Track repair' },
      { x: 34.0, y: 95.2, w: 32.0, h: 2.6, to: 'home', label: 'Back to home' }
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
const decisionModal = document.getElementById('decision-modal');
const decisionNote = document.getElementById('decision-note');
const feedbackModal = document.getElementById('feedback-modal');
const feedbackFrame = document.getElementById('feedback-frame');
const feedbackNative = document.getElementById('feedback-native');
const feedbackEmpty = document.getElementById('feedback-empty');
const feedbackStatus = document.getElementById('feedback-status');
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
let decisionShown = false;
let decision = '';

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
  if (id === 'request' && taskIndex >= TASKS.length) maybeAskDecision();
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
    button.className = 'hotspot' + (hotspot.text ? ' link-hotspot' : '') + (hotspot.primary ? ' primary' : '');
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
  } else if (hotspot.action === 'decision') {
    showDecision();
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
    if (taskIndex >= TASKS.length) {
      setTimeout(() => {
        if (current === 'request') maybeAskDecision();
      }, 900);
    }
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
    ? 'Would you continue with a repair? Finish the flow to answer.'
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

function maybeAskDecision() {
  if (decisionShown) return;
  decisionShown = true;
  showDecision();
}

function showDecision() {
  if (decision) {
    decisionNote.hidden = false;
    decisionNote.textContent = `Recorded: ${decision}.`;
  } else {
    decisionNote.hidden = true;
  }
  openModal(decisionModal, document.getElementById('decision-yes'));
}

function recordDecision(value) {
  decision = value;
  try {
    sessionStorage.setItem('rf_decision', value);
  } catch (error) {
    void error;
  }
  decisionNote.hidden = false;
  decisionNote.textContent = `Recorded: ${value}. Thank you.`;
  setTimeout(() => {
    closeModal(decisionModal);
    openFeedback();
  }, 650);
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
  feedbackStatus.textContent = '';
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
    decision: decision || 'not answered'
  };
  try {
    const existing = JSON.parse(localStorage.getItem('rf_feedback') || '[]');
    existing.push(entry);
    localStorage.setItem('rf_feedback', JSON.stringify(existing));
  } catch (error) {
    feedbackStatus.textContent = 'Could not save on this device. Please tell the facilitator.';
    return;
  }
  feedbackNative.querySelectorAll('input, select, textarea, button').forEach(el => {
    el.disabled = true;
  });
  feedbackStatus.textContent = 'Saved. Thank you — you can close this tab.';
  updateExportCount();
}

function resetFeedbackForm() {
  const form = document.getElementById('feedback-native');
  form.reset();
  form.querySelectorAll('input, select, textarea, button').forEach(el => {
    el.disabled = false;
  });
  feedbackStatus.textContent = '';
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
  decisionShown = false;
  decision = '';
  history = ['home'];
  historyIndex = 0;
  current = 'home';
  hideToast();
  hideHint();
  closeModal(editModal);
  closeModal(decisionModal);
  closeModal(feedbackModal);
  resetFeedbackForm();
  try {
    sessionStorage.removeItem('rf_decision');
  } catch (error) {
    void error;
  }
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
document.getElementById('back-btn').addEventListener('click', back);
document.getElementById('reset-btn').addEventListener('click', restartTest);
document.getElementById('reset-test').addEventListener('click', restartTest);
document.getElementById('task-hint-btn').addEventListener('click', showHint);
document.getElementById('decision-yes').addEventListener('click', () => recordDecision('Yes, would continue'));
document.getElementById('decision-no').addEventListener('click', () => recordDecision('No or not sure'));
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
    if (!decisionModal.hidden) closeModal(decisionModal);
    if (!introModal.hidden) closeIntro();
    if (!moderator.hidden) toggleModerator();
  }
});

try {
  if (sessionStorage.getItem('rf_intro_seen') === '1') introModal.hidden = true;
  const saved = sessionStorage.getItem('rf_decision');
  if (saved) decision = saved;
} catch (error) {
  void error;
}

buildFacilitator();
updateExportCount();
preload();
render('home');

if (!introModal.hidden) {
  setTimeout(() => document.getElementById('intro-start').focus(), 0);
}
