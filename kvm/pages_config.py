# Pages and Panel visibility configuration
# 新增頁面時只需在此修改

PAGES = [
    {'id': 'keyboard84', 'label': '84鍵注音', 'toggleable': True},
    {'id': 'numpad', 'label': 'Numpad', 'toggleable': True},
    {'id': 'touchpad', 'label': '觸控滑鼠', 'toggleable': True},
    {'id': 'text', 'label': '文字框', 'toggleable': True},
    {'id': 'custom_keyboard', 'label': '自訂鍵盤', 'toggleable': True},
    {'id': 'media', 'label': '追劇遙控', 'toggleable': True},
    {'id': 'presentation', 'label': '簡報遙控', 'toggleable': True},
    {'id': 'macro', 'label': 'Macro', 'toggleable': True},
    {'id': 'qwerty', 'label': '簡易英文', 'toggleable': True},
    {'id': 'shortcuts', 'label': '快捷/F鍵', 'toggleable': True},
    {'id': 'dj', 'label': 'DJ 混音', 'toggleable': True},
    {'id': 'panel_settings', 'label': 'Panel 開關', 'toggleable': False},
    {'id': 'wifi', 'label': 'Wi-Fi 設定', 'toggleable': True},
]

# Default visibility for toggleable pages (panel_settings is always visible)
DEFAULT_PANEL_VISIBILITY = {
    page['id']: True
    for page in PAGES
    if page['toggleable']
}
