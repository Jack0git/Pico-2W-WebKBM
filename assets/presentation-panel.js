let totalSec = 600;
let timerDurationSec = 600;
let timerInterval = null;
let timerEditing = false;
let timerHasStarted = false;
let timerFinished = false;

function finishPresentationTimer(button) {
  clearInterval(timerInterval);
  timerInterval = null;
  totalSec = 0;
  timerHasStarted = true;
  timerFinished = true;
  updatePresentationTimerUI();
  if (button) button.textContent = '繼續';

  const timerBox = pageContent.querySelector('.timer-box');
  const status = pageContent.querySelector('#timer-status');
  if (timerBox) {
    timerBox.classList.remove('timer-finished');
    void timerBox.offsetWidth;
    timerBox.classList.add('timer-finished');
  }
  if (status) status.hidden = false;
}

function clearPresentationTimerAlert() {
  timerFinished = false;
  const timerBox = pageContent.querySelector('.timer-box');
  const status = pageContent.querySelector('#timer-status');
  if (timerBox) timerBox.classList.remove('timer-finished');
  if (status) status.hidden = true;
}

function updatePresentationTimerUI() {
  const display = pageContent.querySelector('#timer-display');
  if (!display) return;
  const minutes = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const seconds = String(totalSec % 60).padStart(2, '0');
  display.textContent = `${minutes}:${seconds}`;
  display.style.color = totalSec <= 60 ? '#f38ba8' : '#f9e2af';
}

function setPresentationTimerEditing(editing) {
  timerEditing = editing;
  const display = pageContent.querySelector('#timer-display');
  const editor = pageContent.querySelector('#timer-editor');
  const editButton = pageContent.querySelector('#timer-edit');
  if (!display || !editor || !editButton) return;

  display.hidden = editing;
  editor.hidden = !editing;
  editButton.textContent = editing ? '套用' : '編輯';

  if (editing) {
    pageContent.querySelector('#timer-minutes').value = String(Math.floor(totalSec / 60));
    pageContent.querySelector('#timer-seconds').value = String(totalSec % 60).padStart(2, '0');
  }
}

function applyPresentationTimerEdit() {
  const minutesInput = pageContent.querySelector('#timer-minutes');
  const secondsInput = pageContent.querySelector('#timer-seconds');
  if (!minutesInput || !secondsInput) return false;

  minutesInput.setCustomValidity('');
  secondsInput.setCustomValidity('');
  const rawMinutes = minutesInput.value.trim();
  const rawSeconds = secondsInput.value.trim();
  const minutes = Number(rawMinutes);
  const seconds = Number(rawSeconds);
  if (!rawMinutes || !rawSeconds || !Number.isInteger(minutes) || !Number.isInteger(seconds)
      || minutes < 0 || minutes > 999 || seconds < 0 || seconds > 59) {
    const invalidInput = !rawMinutes || !Number.isInteger(minutes) || minutes < 0 || minutes > 999
      ? minutesInput : secondsInput;
    invalidInput.setCustomValidity('請輸入有效的分秒');
    invalidInput.reportValidity();
    invalidInput.focus();
    return false;
  }
  const duration = (minutes * 60) + seconds;
  if (duration <= 0) {
    minutesInput.setCustomValidity('計時時長至少為 1 秒');
    minutesInput.reportValidity();
    minutesInput.focus();
    return false;
  }

  clearInterval(timerInterval);
  timerInterval = null;
  timerDurationSec = duration;
  totalSec = duration;
  timerHasStarted = false;
  clearPresentationTimerAlert();
  setPresentationTimerEditing(false);
  const button = pageContent.querySelector('#timer-btn');
  if (button) button.textContent = '開始';
  updatePresentationTimerUI();
  return true;
}

function initializePresentation() {
  const button = pageContent.querySelector('#timer-btn');
  const editButton = pageContent.querySelector('#timer-edit');
  button.textContent = timerInterval ? '暫停' : (timerHasStarted ? '繼續' : '開始');
  updatePresentationTimerUI();
  setPresentationTimerEditing(false);
  button.addEventListener('click', () => {
    if (timerEditing) {
      if (!applyPresentationTimerEdit()) return;
    }
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerHasStarted = true;
      button.textContent = '繼續';
    } else {
      if (totalSec <= 0) return;
      timerHasStarted = true;
      timerFinished = false;
      clearPresentationTimerAlert();
      button.textContent = '暫停';
      timerInterval = setInterval(() => {
        if (totalSec > 0) {
          totalSec -= 1;
          updatePresentationTimerUI();
          if (totalSec === 0) finishPresentationTimer(button);
        }
      }, 1000);
    }
  });
  editButton.addEventListener('click', () => {
    if (timerEditing) {
      applyPresentationTimerEdit();
    } else {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerHasStarted = true;
        button.textContent = '繼續';
      }
      setPresentationTimerEditing(true);
      pageContent.querySelector('#timer-minutes').focus();
      pageContent.querySelector('#timer-minutes').select();
    }
  });
  pageContent.querySelector('#timer-minutes').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') applyPresentationTimerEdit();
    if (event.key === 'Escape') setPresentationTimerEditing(false);
  });
  pageContent.querySelector('#timer-seconds').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') applyPresentationTimerEdit();
    if (event.key === 'Escape') setPresentationTimerEditing(false);
  });
  pageContent.querySelector('#timer-reset').addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    setPresentationTimerEditing(false);
    totalSec = timerDurationSec;
    timerHasStarted = false;
    clearPresentationTimerAlert();
    button.textContent = '開始';
    updatePresentationTimerUI();
  });
}

function pausePresentationTimerOnLeave() {
  if (!timerInterval) return;
  clearInterval(timerInterval);
  timerInterval = null;
  timerHasStarted = true;
}
