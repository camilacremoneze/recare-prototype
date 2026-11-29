const SCREENS = {
  home: {
    label: 'Home',
    alt: 'Repair Finder home screen',
    note: 'Mock: tap a dashed area to start.',
    hotspots: [
      { x: 5.5, y: 26.0, w: 88.5, h: 6.8, to: 'scan', label: 'Scan care label' },
      { x: 5.5, y: 36.2, w: 42.0, h: 8.2, to: 'confirm', label: 'Upload a photo' },
      { x: 50.5, y: 36.2, w: 43.5, h: 8.2, to: 'confirm', label: 'Enter brand' },
      { x: 5.5, y: 47.5, w: 88.5, h: 7.5, to: 'repair', label: 'Recent item: Nano Puff jacket' },
      { x: 5.5, y: 56.0, w: 88.5, h: 6.0, to: 'describe', label: 'Start with a photo of the damage' },
      { x: 7.0, y: 93.8, w: 18.0, h: 5.0, to: 'home', label: 'Home tab' },
      { x: 41.0, y: 93.8, w: 18.0, h: 5.0, toast: 'Repairs tab is not built in this test.', label: 'Repairs tab' },
      { x: 75.0, y: 93.8, w: 20.0, h: 5.0, toast: 'Profile is not built in this test.', label: 'Profile tab' }
    ]
  },
  scan: {
    label: 'Scan',
    alt: 'Scan care label screen',
    note: 'Mock scan. Tap Take photo to continue.',
    hotspots: [
      { x: 5.0, y: 5.0, w: 9.0, h: 4.8, to: 'home', label: 'Back' },
      { x: 5.5, y: 88.5, w: 88.5, h: 4.8, to: 'confirm', label: 'Take photo' },
      { x: 35.0, y: 94.4, w: 30.0, h: 2.2, to: 'confirm', label: 'Enter details instead' }
    ]
  },
  confirm: {
    label: 'Confirm',
    alt: 'Confirm scan result screen',
    note: 'Mock data. Tap a field to edit it.',
    hotspots: [
      { x: 5.0, y: 5.0, w: 9.0, h: 4.8, to: 'scan', label: 'Back' },
      { x: 4.0, y: 38.8, w: 90.0, h: 5.1, action: 'edit', field: 'Brand', value: 'Patagonia', label: 'Edit brand' },
      { x: 4.0, y: 45.0, w: 90.0, h: 5.1, action: 'edit', field: 'Item', value: 'Nano Puff Jacket', label: 'Edit item' },
      { x: 4.0, y: 51.2, w: 90.0, h: 5.1, action: 'edit', field: 'Fabric', value: 'Recycled polyester', label: 'Edit fabric' },
      { x: 4.0, y: 57.4, w: 90.0, h: 5.1, action: 'edit', field: 'Care', value: 'Machine wash cold', label: 'Edit care' },
      { x: 5.5, y: 87.6, w: 88.5, h: 4.8, to: 'describe', label: 'Looks right' },
      { x: 35.0, y: 94.3, w: 30.0, h: 2.2, to: 'scan', label: 'Scan again' }
    ]
  },
  describe: {
    label: 'Describe',
    alt: 'Describe the repair screen',
    note: 'Mock photo and note. Tap See repair options.',
    hotspots: [
      { x: 5.0, y: 5.0, w: 9.0, h: 4.8, to: 'confirm', label: 'Back' },
      { x: 5.5, y: 20.0, w: 88.5, h: 21.0, toast: 'Photo upload is mocked in this prototype.', label: 'Damage photo area' },
      { x: 5.5, y: 42.8, w: 88.5, h: 5.2, toast: 'Damage type is prefilled for this scenario.', label: 'Damage type' },
      { x: 5.5, y: 49.8, w: 88.5, h: 8.6, toast: 'The note is prefilled for this scenario.', label: 'Damage note' },
      { x: 5.5, y: 88.2, w: 88.5, h: 5.2, to: 'repair', label: 'See repair options' }
    ]
  },
  repair: {
    label: 'Repair route',
    alt: 'Repair route screen',
    note: 'Mock quote. Choose the brand route or the local mock.',
    hotspots: [
      { x: 5.0, y: 5.0, w: 9.0, h: 4.8, to: 'describe', label: 'Back' },
      { x: 5.5, y: 42.0, w: 88.5, h: 11.2, to: 'brand', label: 'Brand repair service' },
      { x: 5.5, y: 88.0, w: 88.5, h: 5.0, to: 'brand', label: 'See brand route' },
      { x: 5.5, y: 62.8, w: 88.5, h: 5.2, to: 'local', text: 'Or compare a local repairer (mock)', label: 'Compare local repairers' }
    ]
  },
  brand: {
    label: 'Brand route',
    alt: 'Brand repair service screen',
    note: 'Mock brand route. Start a repair request.',
    hotspots: [
      { x: 5.0, y: 5.0, w: 9.0, h: 4.8, to: 'repair', label: 'Back' },
      { x: 5.5, y: 87.4, w: 88.5, h: 5.2, to: 'request', label: 'Start repair request' },
      { x: 35.0, y: 94.4, w: 30.0, h: 2.2, to: 'repair', label: 'Back to options' }
    ]
  },
  local: {
    label: 'Local shops',
    alt: 'Local repairers screen',
    note: 'Mock local quotes. Request quotes to continue.',
    hotspots: [
      { x: 5.0, y: 5.0, w: 9.0, h: 4.8, to: 'repair', label: 'Back' },
      { x: 5.5, y: 89.4, w: 88.5, h: 5.0, to: 'request', label: 'Request quotes' },
      { x: 35.0, y: 95.0, w: 30.0, h: 2.2, to: 'brand', label: 'Compare with brand route' }
    ]
  },
  request: {
    label: 'Request sent',
    alt: 'Request sent screen',
    note: 'Flow complete. Tap Give feedback.',
    hotspots: [
      { x: 5.0, y: 5.0, w: 9.0, h: 4.8, to: 'home', label: 'Close' },
      { x: 5.5, y: 89.4, w: 88.5, h: 5.0, toast: 'Tracking is a later feature.', label: 'Track repair' },
      { x: 38.0, y: 95.0, w: 24.0, h: 2.2, to: 'home', label: 'Back to home' }
    ]
  }
};

const ORDER = ['home', 'scan', 'confirm', 'describe', 'repair', 'brand', 'local', 'request'];
const FORM_URL = String(window.__FORM_URL__ || '').trim();
const screen = document.getElementById('screen');
const hotspotLayer = document.getElementById('hotspots');
const toast = document.getElementById('toast');
const backBtn = document.getElementById('back-btn');
const forwardBtn = document.getElementById('forward-btn');
const pageIndex = document.getElementById('page-index');
const pageName = document.getElementById('page-name');
const mockNote = document.getElementById('mock-note');
const hintsBtn = document.getElementById('hints-btn');
const finishBanner = document.getElementById('finish-banner');
const introModal = document.getElementById('intro');
const editModal = document.getElementById('edit-modal');
const editTitle = document.getElementById('edit-title');
const editInput = document.getElementById('edit-input');
const feedbackModal = document.getElementById('feedback-modal');
const feedbackFrame = document.getElementById('feedback-frame');
const feedbackEmpty = document.getElementById('feedback-empty');

let current = 'home';
let history = ['home'];
let historyIndex = 0;
let toastTimer = null;
let editField = '';
let lastFocus = null;
let formLoaded = false;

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

function navigate(id, record = true) {
  if (!SCREENS[id]) return;
  hideToast();
  if (record) {
    history = history.slice(0, historyIndex + 1);
    if (history[history.length - 1] !== id) history.push(id);
    historyIndex = history.length - 1;
  }
  render(id);
}

function render(id) {
  current = id;
  const data = SCREENS[id];
  screen.src = window.__IMAGES__[id] || '';
  screen.alt = data.alt;
  pageName.textContent = data.label;
  pageIndex.textContent = `Page ${ORDER.indexOf(id) + 1} of ${ORDER.length}`;
  mockNote.textContent = data.note;
  hotspotLayer.innerHTML = '';

  data.hotspots.forEach(hotspot => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = hotspot.text ? 'hotspot link-hotspot' : 'hotspot';
    button.style.left = `${hotspot.x}%`;
    button.style.top = `${hotspot.y}%`;
    button.style.width = `${hotspot.w}%`;
    button.style.height = `${hotspot.h}%`;
    button.setAttribute('aria-label', hotspot.label || 'Prototype action');
    button.title = hotspot.label || '';
    if (hotspot.text) button.textContent = hotspot.text;
    button.addEventListener('click', () => handleHotspot(hotspot));
    hotspotLayer.appendChild(button);
  });

  backBtn.disabled = historyIndex <= 0;
  forwardBtn.disabled = historyIndex >= history.length - 1;
  finishBanner.hidden = id !== 'request';
}

function back() {
  if (historyIndex <= 0) return;
  historyIndex -= 1;
  hideToast();
  render(history[historyIndex]);
}

function forward() {
  if (historyIndex >= history.length - 1) return;
  historyIndex += 1;
  hideToast();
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
  if (FORM_URL) {
    if (!formLoaded) {
      feedbackFrame.src = embeddedFormUrl(FORM_URL);
      formLoaded = true;
    }
    feedbackFrame.hidden = false;
    feedbackEmpty.hidden = true;
  } else {
    feedbackFrame.hidden = true;
    feedbackEmpty.hidden = false;
  }
  openModal(feedbackModal, document.getElementById('feedback-close'));
}

function closeFeedback() {
  closeModal(feedbackModal);
}

function resetApp() {
  history = ['home'];
  historyIndex = 0;
  hideToast();
  closeIntro();
  if (!editModal.hidden) closeEdit();
  if (!feedbackModal.hidden) closeFeedback();
  render('home');
  showToast('Reset to Home.');
}

function toggleHints() {
  const on = document.body.classList.toggle('hints-on');
  hintsBtn.textContent = `Hints: ${on ? 'on' : 'off'}`;
}

document.getElementById('intro-start').addEventListener('click', closeIntro);
document.getElementById('help-btn').addEventListener('click', openIntro);
document.getElementById('finish-feedback').addEventListener('click', openFeedback);
document.getElementById('feedback-btn').addEventListener('click', openFeedback);
document.getElementById('feedback-close').addEventListener('click', closeFeedback);
document.getElementById('hints-btn').addEventListener('click', toggleHints);
document.getElementById('reset-btn').addEventListener('click', resetApp);
document.getElementById('back-btn').addEventListener('click', back);
document.getElementById('forward-btn').addEventListener('click', forward);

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
  }
});

try {
  if (sessionStorage.getItem('rf_intro_seen') === '1') introModal.hidden = true;
} catch (error) {
  void error;
}

preload();
render('home');

if (!introModal.hidden) {
  setTimeout(() => document.getElementById('intro-start').focus(), 0);
}
