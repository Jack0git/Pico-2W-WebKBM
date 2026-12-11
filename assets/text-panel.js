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
