let pages = [];
let pageGroups = [];
let activePage = null;
let pageLoadId = 0;
let activeGroup = null;
let panelVisibility = {};
let customKeyboardDraft = null;
let customKeyActions = null;
let customKeyCategories = null;
let mouseWs = null;
let mouseWsConnecting = false;
let keyboardWs = null;
let keyboardWsConnecting = false;
let fullscreenLocked = false;

const pageContent = document.getElementById('page-content');
const tabBar = document.getElementById('tab-bar');

const fallbackPageConfig = {
  groups: [
    { id: 'keyboard', label: '鍵盤', label_key: 'groups.keyboard', order: 10 },
    { id: 'mouse', label: '滑鼠', label_key: 'groups.mouse', order: 20 },
    { id: 'applications', label: '應用', label_key: 'groups.applications', order: 30 },
    { id: 'system', label: '系統', label_key: 'groups.system', order: 40 },
  ],
  pages: [
    { id: 'keyboard84', label: '84鍵注音', label_key: 'pages.keyboard84', group: 'keyboard', toggleable: true },
    { id: 'numpad', label: 'Numpad', label_key: 'pages.numpad', group: 'keyboard', toggleable: true },
    { id: 'text', label: '文字框', label_key: 'pages.text', group: 'keyboard', toggleable: true },
    { id: 'custom_keyboard', label: '自訂鍵盤', label_key: 'pages.custom_keyboard', group: 'keyboard', toggleable: true },
    { id: 'shortcuts', label: '快捷/F鍵', label_key: 'pages.shortcuts', group: 'keyboard', toggleable: true },
    { id: 'tablet', label: '平板鍵盤', label_key: 'pages.tablet', group: 'keyboard', toggleable: true },
    { id: 'touchpad', label: '觸控滑鼠', label_key: 'pages.touchpad', group: 'mouse', toggleable: true },
    { id: 'media', label: '追劇遙控', label_key: 'pages.media', group: 'applications', toggleable: true },
    { id: 'presentation', label: '簡報遙控', label_key: 'pages.presentation', group: 'applications', toggleable: true },
    { id: 'wifi', label: 'Wi-Fi 設定', label_key: 'pages.wifi', group: 'system', toggleable: true },
    { id: 'panel_settings', label: 'Panel 開關', label_key: 'pages.panel_settings', group: 'system', toggleable: false },
  ],
};

function ensureKeyboardWs() {
  if (keyboardWs && keyboardWs.readyState === WebSocket.OPEN) return;
  if (keyboardWsConnecting) return;

  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  keyboardWsConnecting = true;
  try {
    keyboardWs = new WebSocket(`${protocol}//${window.location.host}/ws/hid`);
    keyboardWs.onopen = () => {
      keyboardWsConnecting = false;
    };
    keyboardWs.onerror = error => {
      keyboardWsConnecting = false;
      console.error('Keyboard WebSocket error:', error);
    };
    keyboardWs.onclose = () => {
      keyboardWsConnecting = false;
      keyboardWs = null;
    };
  } catch (error) {
    keyboardWsConnecting = false;
    keyboardWs = null;
    console.error('Failed to create Keyboard WebSocket:', error);
  }
}

function sendKeyboardCommand(command, fallbackUrl, fallbackBody) {
  ensureKeyboardWs();
  if (keyboardWs && keyboardWs.readyState === WebSocket.OPEN) {
    try {
      keyboardWs.send(command);
      return;
    } catch (error) {
      console.error('Failed to send keyboard command:', error);
    }
  }
  fetch(fallbackUrl, { method: 'POST', body: fallbackBody }).catch(error => {
    console.error(`Request to ${fallbackUrl} failed`, error);
  });
}

const post = (url, body = '') => {
  if (url === '/press') {
    sendKeyboardCommand(`P,${body}`, url, body);
  } else if (url === '/release') {
    sendKeyboardCommand(`R,${body}`, url, body);
  } else if (url === '/release_all') {
    sendKeyboardCommand('A,', url, body);
  } else if (url === '/key') {
    sendKeyboardCommand(`K,${body}`, url, body);
  } else if (url === '/type') {
    sendKeyboardCommand(`T,${body}`, url, body);
  } else {
    fetch(url, { method: 'POST', body }).catch(error => {
      console.error(`Request to ${url} failed`, error);
    });
  }
};

function ensureMouseWs() {
  if (mouseWs && mouseWs.readyState === WebSocket.OPEN) return;
  if (mouseWsConnecting) return;

  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  mouseWsConnecting = true;
  try {
    mouseWs = new WebSocket(`${protocol}//${window.location.host}/ws/mouse`);
    mouseWs.onopen = () => {
      mouseWsConnecting = false;
    };
    mouseWs.onerror = error => {
      mouseWsConnecting = false;
      console.error('Mouse WebSocket error:', error);
    };
    mouseWs.onclose = () => {
      mouseWsConnecting = false;
      mouseWs = null;
    };
  } catch (error) {
    mouseWsConnecting = false;
    mouseWs = null;
    console.error('Failed to create Mouse WebSocket:', error);
  }
}

function sendMouseCommand(command) {
  ensureMouseWs();
  if (mouseWs && mouseWs.readyState === WebSocket.OPEN) {
    try {
      mouseWs.send(command);
    } catch (error) {
      console.error('Failed to send mouse command:', error);
    }
  } else {
    post('/mouse', command);
  }
}

window.addEventListener('load', () => {
  ensureMouseWs();
  ensureKeyboardWs();
});

function createDefaultPanelVisibility() {
  return pages.reduce((result, page) => {
    if (page.toggleable !== false) result[page.id] = true;
    return result;
  }, {});
}

function loadPanelVisibility() {
  const defaults = createDefaultPanelVisibility();
  try {
    const saved = JSON.parse(localStorage.getItem('kvm-panel-visibility') || '{}');
    panelVisibility = { ...defaults, ...saved };
  } catch (error) {
    console.warn('Unable to read panel visibility:', error);
    panelVisibility = defaults;
  }
}

function savePanelVisibility() {
  try {
    localStorage.setItem('kvm-panel-visibility', JSON.stringify(panelVisibility));
  } catch (error) {
    console.warn('Unable to save panel visibility:', error);
  }
}

function setPanelVisibility(pageId, visible) {
  panelVisibility[pageId] = visible;
  savePanelVisibility();
  renderTabs();

  if (!visible && activePage === pageId) {
    const [nextPage] = visiblePages();
    if (nextPage) loadPage(nextPage.id);
  }
}

function resetPanelVisibility() {
  panelVisibility = createDefaultPanelVisibility();
  savePanelVisibility();
  renderTabs();
}

function visiblePages() {
  return pages.filter(page => page.toggleable === false || panelVisibility[page.id] !== false);
}

function renderTabs() {
  tabBar.textContent = '';
  const groupedPages = new Map();
  const orderedGroups = [...pageGroups].sort((a, b) => (a.order || 0) - (b.order || 0));
  orderedGroups.forEach(group => groupedPages.set(group.id, []));
  visiblePages().forEach(page => {
    const groupId = page.group || 'other';
    if (!groupedPages.has(groupId)) groupedPages.set(groupId, []);
    groupedPages.get(groupId).push(page);
  });
  groupedPages.forEach((groupPages, groupId) => {
    if (!groupPages.length) groupedPages.delete(groupId);
  });

  if (!activeGroup || !groupedPages.has(activeGroup)) {
    activeGroup = groupedPages.keys().next().value || null;
  }

  const groupRow = document.createElement('div');
  groupRow.className = 'panel-group-row';
  groupedPages.forEach((groupPages, groupId) => {
    const groupButton = document.createElement('button');
    groupButton.className = `panel-group-tab${groupId === activeGroup ? ' active' : ''}`;
    groupButton.type = 'button';
    groupButton.dataset.group = groupId;
    const group = pageGroups.find(item => item.id === groupId);
    groupButton.textContent = group?.label || '其他';
    groupRow.appendChild(groupButton);
  });
  tabBar.appendChild(groupRow);

  const subtabRow = document.createElement('div');
  subtabRow.className = 'panel-subtab-row';
  const activeGroupPages = groupedPages.get(activeGroup) || [];
  activeGroupPages.forEach(page => {
      const button = document.createElement('button');
      button.className = `tab${page.id === activePage ? ' active' : ''}`;
      button.type = 'button';
      button.dataset.page = page.id;
      button.textContent = page.label;
      subtabRow.appendChild(button);
  });
  tabBar.appendChild(subtabRow);
}

async function loadPage(pageId) {
  const page = pages.find(item => item.id === pageId);
  if (!page) return;
  activeGroup = page.group || activeGroup;

  const loadId = ++pageLoadId;
  if (activePage === 'presentation' && typeof pausePresentationTimerOnLeave === 'function') {
    pausePresentationTimerOnLeave();
  }
  if (activePage === 'keyboard84') {
    const keyboardPage = pageContent.querySelector('.keyboard84-page');
    if (keyboardPage) keyboardPage.classList.remove('fullscreen-fallback');
    if (document.fullscreenElement && document.fullscreenElement.closest('.keyboard84-page')) {
      document.exitFullscreen().catch(() => {});
    }
  }
  if (activePage === 'tablet') {
    const tabletPage = pageContent.querySelector('.tablet-page');
    if (tabletPage) tabletPage.classList.remove('fullscreen-fallback');
    if (document.fullscreenElement && document.fullscreenElement.closest('.tablet-page')) {
      document.exitFullscreen().catch(() => {});
    }
  }
  if (activePage === 'touchpad' || activePage === 'tablet' || activePage === 'media' || activePage === 'presentation') {
    post('/release_all');
  }
  if (activePage === 'keyboard84' || activePage === 'tablet') {
    if (typeof activePointers !== 'undefined') activePointers.clear();
    post('/release_all');
  }

  try {
    const response = await fetch(`/pages/${page.id}.html`);
    if (!response.ok) throw new Error(`Page request failed: ${response.status}`);
    const markup = await response.text();
    if (loadId !== pageLoadId) return;

    pageContent.innerHTML = markup;
    activePage = page.id;
    renderTabs();
    initializePage(page.id);
  } catch (error) {
    if (loadId !== pageLoadId) return;
    console.error(`Unable to load page "${page.id}"`, error);
    pageContent.textContent = '頁面載入失敗，請重新整理後再試。';
  }
}

tabBar.addEventListener('click', event => {
  const groupButton = event.target.closest('.panel-group-tab');
  if (groupButton) {
    activeGroup = groupButton.dataset.group;
    const firstPage = visiblePages().find(page =>
        (page.group || 'other') === activeGroup
    );
    if (firstPage) {
      loadPage(firstPage.id);
    } else {
      renderTabs();
    }
    return;
  }

  const button = event.target.closest('.tab');
  if (button) loadPage(button.dataset.page);
});

pageContent.addEventListener('click', event => {
  const mouseButton = event.target.closest('[data-mouse]');
  if (mouseButton && pageContent.contains(mouseButton)) {
    if (mouseButton.dataset.scrollHold === 'true') return;
    sendMouseCommand(mouseButton.dataset.mouse);
    return;
  }

  const target = event.target.closest('[data-key], [data-char], [data-macro]');
  if (target && pageContent.contains(target)) {
    if (target.dataset.key) post('/key', target.dataset.key);
    else if (target.dataset.char) post('/type', target.dataset.char);
    else if (target.dataset.macro) post('/type', target.dataset.macro);
  }
}, true);

function initializePage(pageId) {
  if (pageId === 'keyboard84') initializeKeyboard84();
  if (pageId === 'presentation') initializePresentation();
  if (pageId === 'presentation') initializeTouchpad();
  if (pageId === 'media') initializeTouchpad();
  if (pageId === 'text') initializeTextBox();
  if (pageId === 'touchpad') initializeTouchpad();
  if (pageId === 'tablet') initializeTablet();
  if (pageId === 'wifi') {
    initializeWifiSettings();
  }
  if (pageId === 'custom_keyboard') {
    initializeCustomKeyboard();
  }
  if (pageId === 'panel_settings') initializePanelSettings();
}

const lockScreen = document.getElementById('lock-screen');
const unlockSlider = document.getElementById('unlock-slider');

function resetUnlockSlider() {
  unlockSlider.value = '0';
  unlockSlider.dataset.unlocking = 'false';
}

function unlockLockScreen() {
  if (unlockSlider.dataset.unlocking === 'true') return;
  unlockSlider.dataset.unlocking = 'true';
  unlockSlider.value = '100';
  setTimeout(() => {
    lockScreen.hidden = true;
    resetUnlockSlider();
  }, 180);
}

unlockSlider.addEventListener('input', () => {
  if (Number(unlockSlider.value) >= 92) unlockLockScreen();
});

unlockSlider.addEventListener('pointerup', () => {
  if (!lockScreen.hidden && unlockSlider.dataset.unlocking !== 'true' && Number(unlockSlider.value) < 92) {
    unlockSlider.value = '0';
  }
});

unlockSlider.addEventListener('keyup', event => {
  if (event.key === 'Enter' || event.key === ' ') unlockLockScreen();
});

document.getElementById('lock-btn').addEventListener('click', () => {
  resetUnlockSlider();
  lockScreen.hidden = false;
});

const fullscreenLockButton = document.getElementById('fullscreen-lock-btn');
const fullscreenExitButton = document.createElement('button');
fullscreenExitButton.id = 'fullscreen-exit-btn';
fullscreenExitButton.type = 'button';
fullscreenExitButton.textContent = '×';
fullscreenExitButton.setAttribute('aria-label', '退出全螢幕');
document.body.appendChild(fullscreenExitButton);

let fullscreenExitDragging = false;
let fullscreenExitMoved = false;
let fullscreenExitPointerId = null;
let fullscreenExitOffsetX = 0;
let fullscreenExitOffsetY = 0;

function keepFullscreenExitInsideViewport() {
  const rect = fullscreenExitButton.getBoundingClientRect();
  const left = Math.max(6, Math.min(window.innerWidth - rect.width - 6, rect.left));
  const top = Math.max(6, Math.min(window.innerHeight - rect.height - 6, rect.top));
  fullscreenExitButton.style.left = `${left}px`;
  fullscreenExitButton.style.top = `${top}px`;
  fullscreenExitButton.style.right = 'auto';
}

function saveFullscreenExitPosition() {
  localStorage.setItem('kvm-fullscreen-exit-position', JSON.stringify({
    left: fullscreenExitButton.style.left,
    top: fullscreenExitButton.style.top,
  }));
}

function restoreFullscreenExitPosition() {
  try {
    const saved = JSON.parse(localStorage.getItem('kvm-fullscreen-exit-position') || '{}');
    if (saved.left) fullscreenExitButton.style.left = saved.left;
    if (saved.top) fullscreenExitButton.style.top = saved.top;
    if (saved.left || saved.top) fullscreenExitButton.style.right = 'auto';
  } catch (error) {
    console.warn('Unable to restore fullscreen exit button position:', error);
  }
}

restoreFullscreenExitPosition();

fullscreenExitButton.addEventListener('pointerdown', event => {
  if (!fullscreenLocked) return;
  fullscreenExitDragging = true;
  fullscreenExitMoved = false;
  fullscreenExitPointerId = event.pointerId;
  const rect = fullscreenExitButton.getBoundingClientRect();
  fullscreenExitOffsetX = event.clientX - rect.left;
  fullscreenExitOffsetY = event.clientY - rect.top;
  fullscreenExitButton.setPointerCapture(event.pointerId);
  event.preventDefault();
});

fullscreenExitButton.addEventListener('pointermove', event => {
  if (!fullscreenExitDragging || event.pointerId !== fullscreenExitPointerId) return;
  const left = event.clientX - fullscreenExitOffsetX;
  const top = event.clientY - fullscreenExitOffsetY;
  const maxLeft = window.innerWidth - fullscreenExitButton.offsetWidth - 6;
  const maxTop = window.innerHeight - fullscreenExitButton.offsetHeight - 6;
  fullscreenExitButton.style.left = `${Math.max(6, Math.min(maxLeft, left))}px`;
  fullscreenExitButton.style.top = `${Math.max(6, Math.min(maxTop, top))}px`;
  fullscreenExitButton.style.right = 'auto';
  if (Math.abs(event.movementX) + Math.abs(event.movementY) > 1) {
    fullscreenExitMoved = true;
  }
  event.preventDefault();
});

function finishFullscreenExitDrag(event) {
  if (!fullscreenExitDragging || event.pointerId !== fullscreenExitPointerId) return;
  fullscreenExitDragging = false;
  fullscreenExitPointerId = null;
  keepFullscreenExitInsideViewport();
  saveFullscreenExitPosition();
}

fullscreenExitButton.addEventListener('pointerup', finishFullscreenExitDrag);
fullscreenExitButton.addEventListener('pointercancel', finishFullscreenExitDrag);
window.addEventListener('resize', keepFullscreenExitInsideViewport);

function updateFullscreenLockButton() {
  fullscreenLockButton.textContent = fullscreenLocked ? '全螢幕鎖：開' : '全螢幕鎖：關';
  fullscreenLockButton.classList.toggle('on', fullscreenLocked);
  fullscreenExitButton.classList.toggle('visible', fullscreenLocked);
}

async function setFullscreenLock(locked) {
  fullscreenLocked = locked;
  document.documentElement.classList.toggle('panel-fullscreen-fallback', false);

  try {
    if (locked) {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      } else {
        document.documentElement.classList.add('panel-fullscreen-fallback');
      }
    } else {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
      document.documentElement.classList.remove('panel-fullscreen-fallback');
    }
  } catch (error) {
    if (locked) {
      document.documentElement.classList.add('panel-fullscreen-fallback');
    } else {
      document.documentElement.classList.remove('panel-fullscreen-fallback');
      fullscreenLocked = false;
    }
    console.warn('Unable to toggle fullscreen lock:', error);
  }

  updateFullscreenLockButton();
}

fullscreenLockButton.addEventListener('click', () => {
  setFullscreenLock(!fullscreenLocked);
});

fullscreenExitButton.addEventListener('click', () => {
  if (!fullscreenExitMoved) {
    setFullscreenLock(false);
  }
  fullscreenExitMoved = false;
});

document.addEventListener('fullscreenchange', () => {
  if (document.fullscreenElement) {
    fullscreenLocked = true;
  } else if (!document.documentElement.classList.contains('panel-fullscreen-fallback')) {
    fullscreenLocked = false;
  }
  updateFullscreenLockButton();
});
updateFullscreenLockButton();

let jiggleTimer = null;
let jiggleDir = 1;
const jiggleButton = document.getElementById('jiggle-btn');
jiggleButton.addEventListener('click', () => {
  if (jiggleTimer) {
    clearInterval(jiggleTimer);
    jiggleTimer = null;
    jiggleButton.classList.remove('on');
    jiggleButton.textContent = '☕ 防休眠: 關';
  } else {
    jiggleButton.classList.add('on');
    jiggleButton.textContent = '☕ 防休眠: 開';
    jiggleTimer = setInterval(() => {
      post('/mouse', `M,${jiggleDir},0`);
      jiggleDir *= -1;
    }, 45000);
  }
});

async function initializeApp() {
  try {
    const response = await fetch('/pages-config');
    if (!response.ok) throw new Error(`pages-config request failed: ${response.status}`);
    const config = await response.json();
    pages = config.pages || [];
    pageGroups = config.groups || [];
  } catch (error) {
    console.error('Unable to load pages config, using fallback', error);
    pages = fallbackPageConfig.pages;
    pageGroups = fallbackPageConfig.groups;
  }
  loadPanelVisibility();
  renderTabs();
  const [initialPage] = visiblePages();
  if (initialPage) loadPage(initialPage.id);
}

initializeApp();
