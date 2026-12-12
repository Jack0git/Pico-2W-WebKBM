function normalizeCustomKeyboard(config) {
  if (!config || !Number.isInteger(config.columns) || config.columns < 1 || config.columns > 8) {
    throw new Error('欄數需設定為 1 到 8。');
  }
  if (!Array.isArray(config.buttons)) {
    throw new Error('設定檔缺少按鍵清單。');
  }

  return {
    version: 2,
    columns: config.columns,
    buttons: config.buttons.map(button => {
      if (!button || typeof button.label !== 'string' || !button.label.trim() || button.label.length > 24) {
        throw new Error('每個按鍵都需要 1 到 24 個字元的標籤。');
      }

      const action = button.action || {
        type: button.type,
        value: button.value,
      };
      if (!action || (action.type !== 'key' && action.type !== 'text')) {
        throw new Error(`「${button.label}」的動作類型無效。`);
      }
      if (typeof action.value !== 'string' || action.value.length > 256) {
        throw new Error(`「${button.label}」的動作內容無效。`);
      }
      if (action.type === 'key' && customKeyActions && !customKeyActions.has(action.value)) {
        throw new Error(`「${button.label}」不是支援的 HID 按鍵代碼。`);
      }

      return {
        label: button.label,
        action: {
          type: action.type,
          value: action.value,
        },
      };
    }),
  };
}

function initializeCustomKeyboard() {
  const editor = pageContent.querySelector('#custom-key-editor');
  const preview = pageContent.querySelector('#custom-key-preview');
  const columnsInput = pageContent.querySelector('#custom-key-columns');
  const status = pageContent.querySelector('#custom-key-status');
  const previewTitle = pageContent.querySelector('#custom-key-preview-title');
  let mode = 'operate';

  function setStatus(message) {
    status.textContent = message;
  }

  function setMode(nextMode) {
    mode = nextMode;
    editor.hidden = mode !== 'edit';
    previewTitle.textContent = mode === 'edit'
      ? '預覽（編輯模式不會送出按鍵）'
      : '操作鍵盤';
    pageContent.querySelectorAll('[data-custom-mode]').forEach(button => {
      const active = button.dataset.customMode === mode;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function renderPreview() {
    if (!customKeyboardDraft) return;
    preview.textContent = '';
    preview.style.gridTemplateColumns = `repeat(${customKeyboardDraft.columns}, minmax(0, 1fr))`;
    customKeyboardDraft.buttons.forEach((item, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'custom-key';
      button.dataset.customIndex = String(index);
      button.textContent = item.label;
      preview.appendChild(button);
    });
  }

  function renderEditor() {
    if (!customKeyboardDraft) return;
    const list = editor.querySelector('#custom-key-list');
    list.textContent = '';

    customKeyboardDraft.buttons.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'custom-key-row';
      row.dataset.index = String(index);

      const labelInput = document.createElement('input');
      labelInput.type = 'text';
      labelInput.maxLength = 24;
      labelInput.value = item.label;
      labelInput.placeholder = '按鍵文字';
      labelInput.dataset.field = 'label';
      labelInput.setAttribute('aria-label', `第 ${index + 1} 個按鍵的標籤`);

      const typeSelect = document.createElement('select');
      typeSelect.dataset.field = 'type';
      typeSelect.setAttribute('aria-label', `第 ${index + 1} 個按鍵的動作類型`);
      [
        ['key', 'HID 按鍵'],
        ['text', '文字巨集'],
      ].forEach(([value, label]) => {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = label;
        typeSelect.appendChild(option);
      });
      typeSelect.value = item.action.type;

      let valueInput;
      if (item.action.type === 'key') {
        valueInput = document.createElement('select');
        valueInput.dataset.field = 'value';
        valueInput.setAttribute('aria-label', `第 ${index + 1} 個按鍵的 HID 動作`);

        [...customKeyCategories]
          .sort((a, b) => (a.order || 0) - (b.order || 0))
          .forEach(category => {
            const actions = [...customKeyActions.values()]
              .filter(action => action.category === category.id)
              .sort((a, b) => (a.order || 0) - (b.order || 0));
            if (!actions.length) return;

            const optgroup = document.createElement('optgroup');
            optgroup.label = category.label;
            actions.forEach(action => {
              const option = document.createElement('option');
              option.value = action.code;
              option.textContent = `${action.label}（${action.code}）`;
              option.title = action.description;
              optgroup.appendChild(option);
            });
            valueInput.appendChild(optgroup);
          });

        valueInput.value = customKeyActions.has(item.action.value)
          ? item.action.value
          : 'ENTER';
      } else {
        valueInput = document.createElement('input');
        valueInput.type = 'text';
        valueInput.maxLength = 256;
        valueInput.value = item.action.value;
        valueInput.placeholder = '輸入要送出的文字';
        valueInput.dataset.field = 'value';
        valueInput.setAttribute('aria-label', `第 ${index + 1} 個按鍵的文字巨集`);
      }

      const controls = document.createElement('div');
      controls.className = 'custom-key-controls';
      [
        ['up', '上移', index === 0],
        ['down', '下移', index === customKeyboardDraft.buttons.length - 1],
        ['delete', '刪除', false],
      ].forEach(([operation, label, disabled]) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'pill-btn';
        button.dataset.operation = operation;
        button.textContent = label;
        button.disabled = disabled;
        controls.appendChild(button);
      });

      row.appendChild(labelInput);
      row.appendChild(typeSelect);
      row.appendChild(valueInput);

      if (item.action.type === 'key') {
        const description = document.createElement('span');
        description.className = 'custom-key-action-description';
        description.textContent = customKeyActions.get(valueInput.value)?.description || '';
        description.dataset.descriptionFor = String(index);
        row.appendChild(description);
      }

      row.appendChild(controls);
      list.appendChild(row);
    });
    renderPreview();
  }

  async function loadInstalledKeyboard() {
    setStatus('正在讀取已安裝的鍵盤設定...');
    let catalogWarning = '';

    try {
      if (!customKeyActions) {
        try {
          const actionsResponse = await fetch('/keyboard-actions');
          if (!actionsResponse.ok) throw new Error(`按鍵清單讀取失敗：${actionsResponse.status}`);
          const catalog = await actionsResponse.json();
          customKeyCategories = catalog.categories || [];
          customKeyActions = new Map(
            (catalog.actions || []).map(action => [action.code, action]),
          );
          if (!customKeyCategories.length || !customKeyActions.size) {
            throw new Error('按鍵清單格式無可用動作');
          }
        } catch (error) {
          console.warn('Unable to load HID action catalog', error);
          catalogWarning = '；HID 動作清單暫時無法載入';
          customKeyCategories = [
            { id: 'fallback', label: '目前設定中的 HID 動作', order: 10 },
          ];
          customKeyActions = new Map();
        }
      }

      const response = await fetch('/keyboard-config', { cache: 'no-store' });
      if (!response.ok) throw new Error(`設定檔讀取失敗：${response.status}`);
      customKeyboardDraft = normalizeCustomKeyboard(await response.json());
      if (!pageContent.contains(editor)) return;

      customKeyboardDraft.buttons.forEach(item => {
        if (
          item.action.type === 'key'
          && item.action.value
          && !customKeyActions.has(item.action.value)
        ) {
          customKeyActions.set(item.action.value, {
            code: item.action.value,
            label: item.action.value,
            description: '',
            category: 'fallback',
            order: 10,
          });
        }
      });
      if (!customKeyActions.has('ENTER')) {
        customKeyActions.set('ENTER', {
          code: 'ENTER',
          label: 'Enter',
          description: '確認或換行',
          category: 'fallback',
          order: 20,
        });
      }

      columnsInput.value = String(customKeyboardDraft.columns);
      renderEditor();
      setStatus(`已載入裝置上的自訂鍵盤${catalogWarning}。`);
    } catch (error) {
      console.error('Unable to load custom keyboard', error);
      if (pageContent.contains(editor)) setStatus(`載入失敗：${error.message}`);
    }
  }

  editor.addEventListener('input', event => {
    if (!customKeyboardDraft) return;
    const input = event.target.closest('[data-field]');
    if (!input) return;
    if (input.dataset.field === 'type') return;

    const row = input.closest('.custom-key-row');
    if (!row) return;
    const index = Number(row.dataset.index);
    if (input.dataset.field === 'label') {
      customKeyboardDraft.buttons[index].label = input.value;
      renderPreview();
    } else if (input.dataset.field === 'value') {
      customKeyboardDraft.buttons[index].action.value = input.value;
    }
    setStatus('有尚未下載的變更。');
  });

  editor.addEventListener('change', event => {
    if (!customKeyboardDraft) return;

    if (event.target === columnsInput) {
      const columns = Number(columnsInput.value);
      if (!Number.isInteger(columns) || columns < 1 || columns > 8) {
        columnsInput.value = String(customKeyboardDraft.columns);
        setStatus('欄數需設定為 1 到 8。');
        return;
      }
      customKeyboardDraft.columns = columns;
      renderPreview();
      setStatus('有尚未下載的變更。');
      return;
    }

    const field = event.target.dataset.field;
    if (!field) return;
    const row = event.target.closest('.custom-key-row');
    if (!row) return;
    const index = Number(row.dataset.index);

    if (field === 'type') {
      customKeyboardDraft.buttons[index].action = {
        type: event.target.value,
        value: event.target.value === 'key' ? 'ENTER' : '',
      };
      renderEditor();
      setStatus('有尚未下載的變更。');
    } else if (field === 'value') {
      customKeyboardDraft.buttons[index].action.value = event.target.value;
      const description = row.querySelector('.custom-key-action-description');
      if (description) {
        description.textContent = customKeyActions.get(event.target.value)?.description || '';
      }
      setStatus('有尚未下載的變更。');
    }
  });

  editor.addEventListener('click', event => {
    const control = event.target.closest('[data-operation]');
    if (!control || !customKeyboardDraft) return;

    const row = control.closest('.custom-key-row');
    if (!row) return;
    const index = Number(row.dataset.index);

    if (control.dataset.operation === 'delete') {
      customKeyboardDraft.buttons.splice(index, 1);
    } else {
      const target = control.dataset.operation === 'up' ? index - 1 : index + 1;
      const button = customKeyboardDraft.buttons.splice(index, 1)[0];
      customKeyboardDraft.buttons.splice(target, 0, button);
    }
    renderEditor();
    setStatus('有尚未下載的變更。');
  });

  pageContent.querySelectorAll('[data-custom-mode]').forEach(button => {
    button.addEventListener('click', () => setMode(button.dataset.customMode));
  });

  editor.querySelector('#add-custom-key').addEventListener('click', () => {
    if (!customKeyboardDraft) return;
    customKeyboardDraft.buttons.push({
      label: '新按鍵',
      action: { type: 'key', value: 'ENTER' },
    });
    renderEditor();
    setStatus('有尚未下載的變更。');
  });

  editor.querySelector('#reload-custom-keyboard').addEventListener('click', loadInstalledKeyboard);

  preview.addEventListener('click', event => {
    const button = event.target.closest('[data-custom-index]');
    if (!button || !customKeyboardDraft || mode !== 'operate') return;
    const item = customKeyboardDraft.buttons[Number(button.dataset.customIndex)];
    post(
      item.action.type === 'key' ? '/key' : '/type',
      item.action.value,
    );
  });

  editor.querySelector('#download-custom-keyboard').addEventListener('click', () => {
    try {
      const config = normalizeCustomKeyboard(customKeyboardDraft);
      const file = new Blob([`${JSON.stringify(config, null, 2)}\n`], {
        type: 'application/json;charset=utf-8',
      });
      const downloadUrl = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = 'custom_keyboard.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
      setStatus('已下載 custom_keyboard.json。請自行放入 Pico W／Pico 2 W 的 CIRCUITPY 磁碟。');
    } catch (error) {
      setStatus(`無法下載：${error.message}`);
    }
  });

  if (customKeyboardDraft && customKeyActions) {
    columnsInput.value = String(customKeyboardDraft.columns);
    renderEditor();
  } else {
    loadInstalledKeyboard();
  }
}
