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
      } else if (document.fullscreenElement) {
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
