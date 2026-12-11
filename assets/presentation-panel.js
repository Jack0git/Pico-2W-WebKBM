let totalSec = 600;
let timerInterval = null;

function updatePresentationTimerUI() {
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
  updatePresentationTimerUI();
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
          updatePresentationTimerUI();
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
    updatePresentationTimerUI();
  });
}
