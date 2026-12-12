# Pages and Panel visibility configuration
# 新增頁面時只需在此修改

PANEL_GROUPS = [
    {'id': 'keyboard', 'label': '鍵盤', 'label_key': 'groups.keyboard', 'order': 10},
    {'id': 'mouse', 'label': '滑鼠', 'label_key': 'groups.mouse', 'order': 20},
    {'id': 'applications', 'label': '應用', 'label_key': 'groups.applications', 'order': 30},
    {'id': 'system', 'label': '系統', 'label_key': 'groups.system', 'order': 40},
]

PAGES = [
    {'id': 'keyboard84', 'label': '84鍵注音', 'label_key': 'pages.keyboard84', 'group': 'keyboard', 'toggleable': True},
    {'id': 'numpad', 'label': 'Numpad', 'label_key': 'pages.numpad', 'group': 'keyboard', 'toggleable': True},
    {'id': 'text', 'label': '文字框', 'label_key': 'pages.text', 'group': 'keyboard', 'toggleable': True},
    {'id': 'custom_keyboard', 'label': '自訂鍵盤', 'label_key': 'pages.custom_keyboard', 'group': 'keyboard', 'toggleable': True},
    {'id': 'shortcuts', 'label': '快捷/F鍵', 'label_key': 'pages.shortcuts', 'group': 'keyboard', 'toggleable': True},
    {'id': 'tablet', 'label': '平板鍵盤', 'label_key': 'pages.tablet', 'group': 'keyboard', 'toggleable': True},
    {'id': 'touchpad', 'label': '觸控滑鼠', 'label_key': 'pages.touchpad', 'group': 'mouse', 'toggleable': True},
    {'id': 'media', 'label': '追劇遙控', 'label_key': 'pages.media', 'group': 'applications', 'toggleable': True},
    {'id': 'presentation', 'label': '簡報遙控', 'label_key': 'pages.presentation', 'group': 'applications', 'toggleable': True},
    {'id': 'wifi', 'label': 'Wi-Fi 設定', 'label_key': 'pages.wifi', 'group': 'system', 'toggleable': True},
    {'id': 'panel_settings', 'label': 'Panel 開關', 'label_key': 'pages.panel_settings', 'group': 'system', 'toggleable': False},
]

# Default visibility for toggleable pages (panel_settings is always visible)
DEFAULT_PANEL_VISIBILITY = {
    page['id']: True
    for page in PAGES
    if page['toggleable']
}
