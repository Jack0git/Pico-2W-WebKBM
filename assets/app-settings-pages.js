function initializePanelSettings() {
  const list = pageContent.querySelector('#panel-setting-list');
  const status = pageContent.querySelector('#panel-setting-status');
  const resetButton = pageContent.querySelector('#panel-settings-reset');
  const configurablePages = pages.filter(page => page.toggleable !== false);

  function renderPanelSettings() {
    list.textContent = '';
    const groupedPages = new Map();
    [...pageGroups].sort((a, b) => (a.order || 0) - (b.order || 0))
      .forEach(group => groupedPages.set(group.id, []));
    configurablePages.forEach(page => {
      const group = page.group || 'other';
      if (!groupedPages.has(group)) groupedPages.set(group, []);
      groupedPages.get(group).push(page);
    });
    groupedPages.forEach((groupPages, groupId) => {
      if (!groupPages.length) groupedPages.delete(groupId);
    });
    groupedPages.forEach((groupPages, groupId) => {
      const heading = document.createElement('h3');
      heading.className = 'panel-setting-group';
      const group = pageGroups.find(item => item.id === groupId);
      heading.textContent = group?.label || '其他';
      list.appendChild(heading);
      groupPages.forEach(page => {
      const item = document.createElement('label');
      item.className = 'panel-setting-item';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = panelVisibility[page.id] !== false;
      checkbox.addEventListener('change', () => {
        setPanelVisibility(page.id, checkbox.checked);
        status.textContent = `已更新：${page.label} ${checkbox.checked ? '開啟' : '關閉'}`;
      });

      const text = document.createElement('span');
      text.textContent = page.label;
      item.appendChild(checkbox);
      item.appendChild(text);
      list.appendChild(item);
      });
    });
  }

  resetButton.addEventListener('click', () => {
    resetPanelVisibility();
    renderPanelSettings();
    status.textContent = '已全部開啟。';
  });

  renderPanelSettings();
}

function initializeWifiSettings() {
  const form = pageContent.querySelector('#wifi-form');
  const ssidInput = pageContent.querySelector('#wifi-ssid');
  const passwordInput = pageContent.querySelector('#wifi-password');
  const status = pageContent.querySelector('#wifi-status');
  const saveButton = form.querySelector('button[type="submit"]');
  saveButton.textContent = '下載設定檔';
  status.textContent = '下載後請自行放入 Pico W／Pico 2 W 的 CIRCUITPY 磁碟。';

  fetch('/wifi-config')
    .then(response => {
      if (!response.ok) throw new Error(`SSID request failed: ${response.status}`);
      return response.text();
    })
    .then(ssid => { ssidInput.value = ssid; })
    .catch(error => {
      console.error('Unable to load current SSID', error);
      status.textContent = '無法讀取目前的 SSID，請重新載入頁面。';
    });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const ssid = ssidInput.value;
    const password = passwordInput.value;
    if (new Blob([ssid]).size > 32 || /[\u0000-\u001f\u007f]/.test(ssid)) {
      status.textContent = 'SSID 最多 32 個 UTF-8 位元組，且不能包含控制字元。';
      return;
    }
    if (!/^[\x20-\x7e]{8,63}$/.test(password)) {
      status.textContent = '密碼必須為 8 到 63 個可列印 ASCII 字元。';
      return;
    }

    const file = new Blob([`${ssid}\n${password}\n`], { type: 'text/plain;charset=utf-8' });
    const downloadUrl = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = 'wifi_config.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    passwordInput.value = '';
    status.textContent = '已下載 wifi_config.txt。請自行放入 Pico W／Pico 2 W 的 CIRCUITPY 磁碟。';
  });
}
