# Pages and Panel visibility configuration
# 新增頁面時只需在此修改

PAGES = [
    {'id': 'keyboard84', 'label': '84鍵注音', 'group': '鍵盤', 'toggleable': True},
    {'id': 'numpad', 'label': 'Numpad', 'group': '鍵盤', 'toggleable': True},
    {'id': 'text', 'label': '文字框', 'group': '鍵盤', 'toggleable': True},
    {'id': 'custom_keyboard', 'label': '自訂鍵盤', 'group': '鍵盤', 'toggleable': True},
    {'id': 'shortcuts', 'label': '快捷/F鍵', 'group': '鍵盤', 'toggleable': True},
    {'id': 'touchpad', 'label': '觸控滑鼠', 'group': '輸入', 'toggleable': True},
    {'id': 'tablet', 'label': '平板鍵盤', 'group': '輸入', 'toggleable': True},
    {'id': 'media', 'label': '追劇遙控', 'group': '應用', 'toggleable': True},
    {'id': 'presentation', 'label': '簡報遙控', 'group': '應用', 'toggleable': True},
    {'id': 'wifi', 'label': 'Wi-Fi 設定', 'group': '系統', 'toggleable': True},
    {'id': 'panel_settings', 'label': 'Panel 開關', 'group': '系統', 'toggleable': False},
]

# Default visibility for toggleable pages (panel_settings is always visible)
DEFAULT_PANEL_VISIBILITY = {
    page['id']: True
    for page in PAGES
    if page['toggleable']
}
