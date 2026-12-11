const activePointers = new Map();
const layout84 = [
  [
    { c: 'ESC', en: 'Esc', u: 1, cls: 'esc' },
    ...['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'].map(key => ({ c: key, en: key, u: 1 })),
    { c: 'PRTSCR', en: 'PrtSc', u: 1, cls: 'mod' },
    { c: 'INS', en: 'Ins', u: 1, cls: 'mod' },
    { c: 'DEL', en: 'Del', u: 1, cls: 'mod' },
  ],
  [
    { c: 'GRAVE', en: '`', sub: '~', u: 1 },
    { c: '1', en: '1', sub: '!', zh: 'ㄅ', u: 1 }, { c: '2', en: '2', sub: '@', zh: 'ㄉ', u: 1 },
    { c: '3', en: '3', sub: '#', zh: 'ˇ', u: 1 }, { c: '4', en: '4', sub: '$', zh: 'ˋ', u: 1 },
    { c: '5', en: '5', sub: '%', zh: 'ㄓ', u: 1 }, { c: '6', en: '6', sub: '^', zh: 'ˊ', u: 1 },
    { c: '7', en: '7', sub: '&', zh: '˙', u: 1 }, { c: '8', en: '8', sub: '*', zh: 'ㄚ', u: 1 },
    { c: '9', en: '9', sub: '(', zh: 'ㄞ', u: 1 }, { c: '0', en: '0', sub: ')', zh: 'ㄢ', u: 1 },
    { c: 'MINUS', en: '-', sub: '_', zh: 'ㄦ', u: 1 }, { c: 'EQUALS', en: '=', sub: '+', u: 1 },
    { c: 'BACKSPACE', en: '⌫ Back', u: 2, cls: 'mod' }, { c: 'PGUP', en: 'PgUp', u: 1, cls: 'mod' },
  ],
  [
    { c: 'TAB', en: 'Tab', u: 1.5, cls: 'mod' },
    ...[['Q', 'ㄆ'], ['W', 'ㄊ'], ['E', 'ㄍ'], ['R', 'ㄐ'], ['T', 'ㄔ'], ['Y', 'ㄗ'], ['U', 'ㄧ'], ['I', 'ㄛ'], ['O', 'ㄟ'], ['P', 'ㄣ']].map(([en, zh]) => ({ c: en, en, zh, u: 1 })),
    { c: 'LBRACKET', en: '[', sub: '{', u: 1 }, { c: 'RBRACKET', en: ']', sub: '}', u: 1 },
    { c: 'BACKSLASH', en: '\\', sub: '|', u: 1.5 }, { c: 'PGDN', en: 'PgDn', u: 1, cls: 'mod' },
  ],
  [
    { c: 'CAPS', en: 'Caps', u: 1.75, cls: 'mod' },
    ...[['A', 'ㄇ'], ['S', 'ㄋ'], ['D', 'ㄎ'], ['F', 'ㄑ'], ['G', 'ㄕ'], ['H', 'ㄘ'], ['J', 'ㄨ'], ['K', 'ㄜ'], ['L', 'ㄠ']].map(([en, zh]) => ({ c: en, en, zh, u: 1 })),
    { c: 'SEMICOLON', en: ';', sub: ':', zh: 'ㄤ', u: 1 }, { c: 'QUOTE', en: "'", sub: '"', u: 1 },
    { c: 'ENTER', en: '↵ Enter', u: 2.25, cls: 'mod' }, { c: 'HOME', en: 'Home', u: 1, cls: 'mod' },
  ],
  [
    { c: 'LSHIFT', en: '⇧ Shift', u: 2.25, cls: 'mod' },
    ...[['Z', 'ㄈ'], ['X', 'ㄌ'], ['C', 'ㄏ'], ['V', 'ㄒ'], ['B', 'ㄖ'], ['N', 'ㄙ'], ['M', 'ㄩ']].map(([en, zh]) => ({ c: en, en, zh, u: 1 })),
    { c: 'COMMA', en: ',', sub: '<', zh: 'ㄝ', u: 1 }, { c: 'PERIOD', en: '.', sub: '>', zh: 'ㄡ', u: 1 },
    { c: 'SLASH', en: '/', sub: '?', zh: 'ㄥ', u: 1 },
    { c: 'RSHIFT', en: 'Shift', u: 1.75, cls: 'mod' }, { c: 'UP', en: '▲', u: 1, cls: 'mod' }, { c: 'END', en: 'End', u: 1, cls: 'mod' },
  ],
  [
    { c: 'LCTRL', en: 'Ctrl', u: 1.25, cls: 'mod' }, { c: 'LWIN', en: 'Win', u: 1.25, cls: 'mod' }, { c: 'LALT', en: 'Alt', u: 1.25, cls: 'mod' },
    { c: 'SPACE', en: 'Space', zh: '一聲', u: 6.25 },
    { c: 'RALT', en: 'Alt', u: 1, cls: 'mod' }, { c: 'RCTRL', en: 'Ctrl', u: 1, cls: 'mod' },
    { c: 'LEFT', en: '◀', u: 1, cls: 'mod' }, { c: 'DOWN', en: '▼', u: 1, cls: 'mod' }, { c: 'RIGHT', en: '▶', u: 1, cls: 'mod' },
  ],
];

function initializeKeyboard84() {
  const board = pageContent.querySelector('#kb84-board');
  layout84.forEach(row => {
    const rowElement = document.createElement('div');
    rowElement.className = 'kb84-row';
    row.forEach(key => {
      const cap = document.createElement('div');
      cap.className = `kcap${key.cls ? ` ${key.cls}` : ''}`;
      cap.style.flex = String(key.u);
      if (key.zh) {
        cap.innerHTML = `<div class="k-top"><span class="en">${key.en}</span><span class="sub">${key.sub || ''}</span></div><span class="zh">${key.zh}</span>`;
      } else if (key.sub) {
        cap.innerHTML = `<div class="k-top"><span class="en">${key.en}</span><span class="sub">${key.sub}</span></div>`;
      } else {
        cap.innerHTML = `<div class="k-center">${key.en}</div>`;
      }

      cap.addEventListener('pointerdown', event => {
        event.preventDefault();
        cap.setPointerCapture(event.pointerId);
        if (!activePointers.has(event.pointerId)) {
          activePointers.set(event.pointerId, { code: key.c, element: cap });
          cap.classList.add('pressed');
          post('/press', key.c);
        }
      });

      const releasePointer = event => {
        if (!activePointers.has(event.pointerId)) return;
        const pointer = activePointers.get(event.pointerId);
        activePointers.delete(event.pointerId);
        pointer.element.classList.remove('pressed');
        post('/release', pointer.code);
      };
      cap.addEventListener('pointerup', releasePointer);
      cap.addEventListener('pointercancel', releasePointer);
      rowElement.appendChild(cap);
    });
    board.appendChild(rowElement);
  });

  pageContent.querySelector('#release-all-btn').addEventListener('click', () => {
    activePointers.clear();
    pageContent.querySelectorAll('.kcap.pressed').forEach(element => element.classList.remove('pressed'));
    post('/release_all');
  });

  const keyboardPage = pageContent.querySelector('.keyboard84-page');
  const fullscreenButton = pageContent.querySelector('#keyboard84-fullscreen-btn');

  if (keyboardPage && fullscreenButton) {
    function updateFullscreenButton() {
      const active = document.fullscreenElement === keyboardPage || keyboardPage.classList.contains('fullscreen-fallback');
      fullscreenButton.textContent = active ? '退出全螢幕' : '全螢幕';
    }

    async function toggleFullscreen() {
      try {
        if (keyboardPage.classList.contains('fullscreen-fallback')) {
          keyboardPage.classList.remove('fullscreen-fallback');
          updateFullscreenButton();
          return;
        }
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        } else if (keyboardPage.requestFullscreen) {
          await keyboardPage.requestFullscreen();
        } else {
          keyboardPage.classList.add('fullscreen-fallback');
        }
      } catch (error) {
        keyboardPage.classList.toggle('fullscreen-fallback');
        console.warn('Unable to enter keyboard84 fullscreen:', error);
      }
      updateFullscreenButton();
    }

    fullscreenButton.addEventListener('click', toggleFullscreen);
    document.addEventListener('fullscreenchange', updateFullscreenButton);
    updateFullscreenButton();
  }
}

let totalSec = 600;
let timerInterval = null;

function updateTimerUI() {
  const display = pageContent.querySelector('#timer-display');
  if (!display) return;
  const minutes = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const seconds = String(totalSec % 60).padStart(2, '0');
  display.textContent = `${minutes}:${seconds}`;
  display.style.color = totalSec <= 60 ? '#f38ba8' : '#f9e2af';
}

function initializePresentation() {
  const button = pageContent.querySelector('#timer-btn');
  button.textContent = timerInterval ? '暫停' : '開始';
  updateTimerUI();
  button.addEventListener('click', () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      button.textContent = '繼續';
    } else {
      button.textContent = '暫停';
      timerInterval = setInterval(() => {
        if (totalSec > 0) {
          totalSec -= 1;
          updateTimerUI();
        } else {
          clearInterval(timerInterval);
          timerInterval = null;
          button.textContent = '繼續';
        }
      }, 1000);
    }
  });
  pageContent.querySelector('#timer-reset').addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    totalSec = 600;
    button.textContent = '開始';
    updateTimerUI();
  });
}

function initializeTextBox() {
  const input = pageContent.querySelector('#txt');
  async function sendText(withEnter) {
    if (!input.value) return;
    await post('/type', input.value);
    if (withEnter) await post('/key', 'ENTER');
    input.value = '';
  }
  pageContent.querySelector('#send-txt-btn').addEventListener('click', () => sendText(false));
  pageContent.querySelector('#send-txt-enter-btn').addEventListener('click', () => sendText(true));
}

function initializeTablet() {
  initializeKeyboard84();
  initializeTouchpad();

  const tabletPage = pageContent.querySelector('.tablet-page');
  const fullscreenButton = pageContent.querySelector('#tablet-fullscreen-btn');

  if (!tabletPage || !fullscreenButton) return;

  function updateFullscreenButton() {
    const active = document.fullscreenElement === tabletPage || tabletPage.classList.contains('fullscreen-fallback');
    fullscreenButton.textContent = active ? '退出全螢幕' : '全螢幕';
  }

  async function toggleTabletFullscreen() {
    try {
      if (tabletPage.classList.contains('fullscreen-fallback')) {
        tabletPage.classList.remove('fullscreen-fallback');
        updateFullscreenButton();
        return;
      }
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (tabletPage.requestFullscreen) {
        await tabletPage.requestFullscreen();
      } else {
        tabletPage.classList.add('fullscreen-fallback');
      }
    } catch (error) {
      tabletPage.classList.toggle('fullscreen-fallback');
      console.warn('Unable to enter tablet fullscreen:', error);
    }
    updateFullscreenButton();
  }

  fullscreenButton.addEventListener('click', toggleTabletFullscreen);
  document.addEventListener('fullscreenchange', updateFullscreenButton);
  updateFullscreenButton();
}

function initializeTouchpad() {
  const pad = pageContent.querySelector('#touchpad');
  if (!pad) return;

  const pointers = new Map();
  let singleMovedDistance = 0;
  let twoFingerMovedDistance = 0;
  let moveFrame = null;
  let pendingX = 0;
  let pendingY = 0;
  let pendingWheel = 0;
  let scrollFrame = null;
  let previousCentroid = null;
  let previousSpread = null;
  let gestureMode = 'none';
  let singleDragActive = false;
  let firstTapAt = 0;
  let dragCandidate = false;

  pad.addEventListener('pointerdown', event => {
    if (pointers.size >= 2) return;
    if (firstTapAt > 0 && performance.now() - firstTapAt > 260) {
      firstTapAt = 0;
      dragCandidate = false;
    }
    pointers.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
    });
    pad.setPointerCapture(event.pointerId);

    if (pointers.size === 1) {
      singleMovedDistance = 0;
      gestureMode = 'one';
      singleDragActive = false;
      dragCandidate = firstTapAt > 0 && performance.now() - firstTapAt <= 260;
    } else {
      twoFingerMovedDistance = 0;
      gestureMode = 'two';
      previousCentroid = getCentroid();
      previousSpread = getPointerSpread();
    }
  });

  pad.addEventListener('pointermove', event => {
    const pointer = pointers.get(event.pointerId);
    if (!pointer) return;
    event.preventDefault();

    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    pointer.x = event.clientX;
    pointer.y = event.clientY;

    if (pointers.size === 1) {
      singleMovedDistance += Math.abs(dx) + Math.abs(dy);
      if (dragCandidate && singleMovedDistance >= 8) {
        dragCandidate = false;
        singleDragActive = true;
        sendMouseCommand('P,1');
      }
      pendingX += Math.round(dx * 1.6);
      pendingY += Math.round(dy * 1.6);

      if (!moveFrame) {
        moveFrame = requestAnimationFrame(() => {
          moveFrame = null;
          while (pendingX !== 0 || pendingY !== 0) {
            const sendX = Math.max(-127, Math.min(127, pendingX));
            const sendY = Math.max(-127, Math.min(127, pendingY));
            pendingX -= sendX;
            pendingY -= sendY;
            if (sendX !== 0 || sendY !== 0) sendMouseCommand(`M,${sendX},${sendY}`);
          }
        });
      }
    } else if (pointers.size === 2) {
      const centroid = getCentroid();
      const spread = getPointerSpread();
      if (previousSpread !== null && spread !== null && Math.abs(spread - previousSpread) > 6) {
        twoFingerMovedDistance += Math.abs(spread - previousSpread);
      }
      previousSpread = spread;
      if (previousCentroid) {
        const scrollDx = centroid.x - previousCentroid.x;
        const scrollDy = centroid.y - previousCentroid.y;
        twoFingerMovedDistance += Math.abs(scrollDx) + Math.abs(scrollDy);
        pendingWheel -= Math.round(scrollDy * 0.8);

        if (!scrollFrame) {
          scrollFrame = requestAnimationFrame(() => {
            scrollFrame = null;
            while (pendingWheel !== 0) {
              const wheel = Math.max(-127, Math.min(127, pendingWheel));
              pendingWheel -= wheel;
              sendMouseCommand(`W,${wheel}`);
            }
          });
        }
      }
      previousCentroid = centroid;
    }
  });

  function finishPointer(event) {
    const pointer = pointers.get(event.pointerId);
    if (!pointer) return;

    if (gestureMode === 'one' && pointers.size === 1) {
      if (singleDragActive) {
        sendMouseCommand('R,1');
      } else if (event.type !== 'pointercancel') {
        if (singleMovedDistance < 8) {
          if (dragCandidate) {
            firstTapAt = 0;
            dragCandidate = false;
          } else {
            firstTapAt = performance.now();
          }
          sendMouseCommand('C,1');
        }
      }
      singleDragActive = false;
    }
    if (gestureMode === 'two' && twoFingerMovedDistance < 12 && event.type !== 'pointercancel') {
      sendMouseCommand('C,2');
      pointers.clear();
    } else if (gestureMode === 'two') {
      pointers.clear();
    }

    pointers.delete(event.pointerId);
    if (pointers.size === 0) gestureMode = 'none';
    previousCentroid = pointers.size === 2 ? getCentroid() : null;
    previousSpread = pointers.size === 2 ? getPointerSpread() : null;
  }

  pad.addEventListener('pointerup', finishPointer);
  pad.addEventListener('pointercancel', finishPointer);
  pad.addEventListener('contextmenu', event => event.preventDefault());

  function getCentroid() {
    const active = Array.from(pointers.values()).slice(0, 2);
    if (active.length === 0) return null;
    return {
      x: active.reduce((sum, pointer) => sum + pointer.x, 0) / active.length,
      y: active.reduce((sum, pointer) => sum + pointer.y, 0) / active.length,
    };
  }

  function getPointerSpread() {
    const active = Array.from(pointers.values()).slice(0, 2);
    if (active.length !== 2) return null;
    return Math.hypot(active[0].x - active[1].x, active[0].y - active[1].y);
  }

  const pressedButtons = new Set();
  pageContent.querySelectorAll('[data-mouse-button]').forEach(button => {
    const buttonCode = button.dataset.mouseButton;

    button.addEventListener('pointerdown', event => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      if (!pressedButtons.has(event.pointerId)) {
        pressedButtons.add(event.pointerId);
        button.classList.add('pressed');
        sendMouseCommand(`P,${buttonCode}`);
      }
    });

    const release = event => {
      if (!pressedButtons.has(event.pointerId)) return;
      pressedButtons.delete(event.pointerId);
      button.classList.remove('pressed');
      sendMouseCommand(`R,${buttonCode}`);
    };

    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('lostpointercapture', release);
  });
}
