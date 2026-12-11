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
        } else if (document.fullscreenElement) {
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
