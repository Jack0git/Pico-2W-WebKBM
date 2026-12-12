from adafruit_hid.keycode import Keycode
from adafruit_hid.consumer_control_code import ConsumerControlCode


MEDIA_MAP = {
    "PLAY_PAUSE": ConsumerControlCode.PLAY_PAUSE,
    "MUTE": ConsumerControlCode.MUTE,
    "VOL_UP": ConsumerControlCode.VOLUME_INCREMENT,
    "VOL_DOWN": ConsumerControlCode.VOLUME_DECREMENT,
    "PREV_TRACK": ConsumerControlCode.SCAN_PREVIOUS_TRACK,
    "NEXT_TRACK": ConsumerControlCode.SCAN_NEXT_TRACK,
}

KEYCODE_MAP = {
    # Function and system keys
    "ESC": Keycode.ESCAPE,
    "F1": Keycode.F1, "F2": Keycode.F2, "F3": Keycode.F3, "F4": Keycode.F4,
    "F5": Keycode.F5, "F6": Keycode.F6, "F7": Keycode.F7, "F8": Keycode.F8,
    "F9": Keycode.F9, "F10": Keycode.F10, "F11": Keycode.F11, "F12": Keycode.F12,
    "PRTSCR": Keycode.PRINT_SCREEN,
    "INS": Keycode.INSERT,
    "DEL": Keycode.DELETE,

    # Number row and punctuation
    "GRAVE": Keycode.GRAVE_ACCENT,
    "1": Keycode.ONE, "2": Keycode.TWO, "3": Keycode.THREE, "4": Keycode.FOUR, "5": Keycode.FIVE,
    "6": Keycode.SIX, "7": Keycode.SEVEN, "8": Keycode.EIGHT, "9": Keycode.NINE, "0": Keycode.ZERO,
    "MINUS": Keycode.MINUS,
    "EQUALS": Keycode.EQUALS,
    "BACKSPACE": Keycode.BACKSPACE,

    # QWERTY letter rows and adjacent keys
    "TAB": Keycode.TAB,
    "Q": Keycode.Q, "W": Keycode.W, "E": Keycode.E, "R": Keycode.R, "T": Keycode.T,
    "Y": Keycode.Y, "U": Keycode.U, "I": Keycode.I, "O": Keycode.O, "P": Keycode.P,
    "LBRACKET": Keycode.LEFT_BRACKET,
    "RBRACKET": Keycode.RIGHT_BRACKET,
    "BACKSLASH": Keycode.BACKSLASH,
    "CAPS": Keycode.CAPS_LOCK,
    "A": Keycode.A, "S": Keycode.S, "D": Keycode.D, "F": Keycode.F, "G": Keycode.G,
    "H": Keycode.H, "J": Keycode.J, "K": Keycode.K, "L": Keycode.L,
    "SEMICOLON": Keycode.SEMICOLON,
    "QUOTE": Keycode.QUOTE,
    "ENTER": Keycode.ENTER,
    "Z": Keycode.Z, "X": Keycode.X, "C": Keycode.C, "V": Keycode.V,
    "B": Keycode.B, "N": Keycode.N, "M": Keycode.M,
    "COMMA": Keycode.COMMA,
    "PERIOD": Keycode.PERIOD,
    "SLASH": Keycode.FORWARD_SLASH,

    # Modifiers and navigation
    "LSHIFT": Keycode.LEFT_SHIFT,
    "RSHIFT": Keycode.RIGHT_SHIFT,
    "LCTRL": Keycode.LEFT_CONTROL,
    "LWIN": Keycode.LEFT_GUI,
    "LALT": Keycode.LEFT_ALT,
    "SPACE": Keycode.SPACE,
    "RALT": Keycode.RIGHT_ALT,
    "RCTRL": Keycode.RIGHT_CONTROL,
    "LEFT": Keycode.LEFT_ARROW,
    "UP": Keycode.UP_ARROW,
    "DOWN": Keycode.DOWN_ARROW,
    "RIGHT": Keycode.RIGHT_ARROW,

    # Navigation cluster
    "HOME": Keycode.HOME,
    "END": Keycode.END,
    "PGUP": Keycode.PAGE_UP,
    "PGDN": Keycode.PAGE_DOWN,

    # Numeric keypad
    "NUMLOCK": Keycode.KEYPAD_NUMLOCK,
    "KP_7": Keycode.KEYPAD_SEVEN,
    "KP_8": Keycode.KEYPAD_EIGHT,
    "KP_9": Keycode.KEYPAD_NINE,
    "KP_DIVIDE": Keycode.KEYPAD_FORWARD_SLASH,
    "KP_MULTIPLY": Keycode.KEYPAD_ASTERISK,
    "KP_MINUS": Keycode.KEYPAD_MINUS,
    "KP_4": Keycode.KEYPAD_FOUR,
    "KP_5": Keycode.KEYPAD_FIVE,
    "KP_6": Keycode.KEYPAD_SIX,
    "KP_PLUS": Keycode.KEYPAD_PLUS,
    "KP_1": Keycode.KEYPAD_ONE,
    "KP_2": Keycode.KEYPAD_TWO,
    "KP_3": Keycode.KEYPAD_THREE,
    "KP_ENTER": Keycode.KEYPAD_ENTER,
    "KP_0": Keycode.KEYPAD_ZERO,
    "KP_DOT": Keycode.KEYPAD_PERIOD,
}

COMBO_MAP = {
    # Control shortcuts
    "CTRL_C": (Keycode.CONTROL, Keycode.C),
    "CTRL_V": (Keycode.CONTROL, Keycode.V),
    "CTRL_Z": (Keycode.CONTROL, Keycode.Z),
    "CTRL_A": (Keycode.CONTROL, Keycode.A),
    "CTRL_S": (Keycode.CONTROL, Keycode.S),

    # Alt shortcuts
    "ALT_TAB": (Keycode.ALT, Keycode.TAB),
    "ALT_F4": (Keycode.ALT, Keycode.F4),

    # System shortcuts
    "SUPER": (Keycode.GUI,),
    "CTRL_ALT_T": (Keycode.CONTROL, Keycode.ALT, Keycode.T),
    "CTRL_ALT_DEL": (Keycode.CONTROL, Keycode.ALT, Keycode.DELETE),
    "WIN_D": (Keycode.GUI, Keycode.D),
    "WIN_L": (Keycode.GUI, Keycode.L),
}

KEY_ACTIONS = tuple(KEYCODE_MAP) + tuple(COMBO_MAP) + tuple(MEDIA_MAP)


HID_ACTION_CATEGORIES = (
    {"id": "shortcuts", "label": "常用快速鍵", "order": 10},
    {"id": "system", "label": "系統與修飾鍵", "order": 20},
    {"id": "function", "label": "功能鍵", "order": 30},
    {"id": "navigation", "label": "方向與瀏覽", "order": 40},
    {"id": "editing", "label": "文字與編輯", "order": 50},
    {"id": "letters", "label": "英文字母", "order": 60},
    {"id": "numbers", "label": "數字與符號", "order": 70},
    {"id": "keypad", "label": "數字鍵盤", "order": 80},
    {"id": "media", "label": "媒體控制", "order": 90},
)

HID_ACTION_CATALOG = [
    {"code": "CTRL_C", "label": "複製", "description": "複製目前選取的內容", "category": "shortcuts", "order": 10},
    {"code": "CTRL_V", "label": "貼上", "description": "貼上剪貼簿內容", "category": "shortcuts", "order": 20},
    {"code": "CTRL_Z", "label": "復原", "description": "復原上一個動作", "category": "shortcuts", "order": 30},
    {"code": "CTRL_A", "label": "全選", "description": "選取目前文件或頁面的內容", "category": "shortcuts", "order": 40},
    {"code": "CTRL_S", "label": "儲存", "description": "儲存目前文件", "category": "shortcuts", "order": 50},
    {"code": "ALT_TAB", "label": "切換視窗", "description": "切換至下一個應用程式視窗", "category": "shortcuts", "order": 60},
    {"code": "ALT_F4", "label": "關閉視窗", "description": "關閉目前應用程式視窗", "category": "shortcuts", "order": 70},
    {"code": "CTRL_ALT_T", "label": "開啟終端機", "description": "嘗試開啟終端機應用程式", "category": "shortcuts", "order": 80},
    {"code": "WIN_D", "label": "顯示桌面", "description": "最小化視窗並顯示桌面", "category": "shortcuts", "order": 90},
    {"code": "WIN_L", "label": "鎖定電腦", "description": "鎖定目前使用者工作階段", "category": "shortcuts", "order": 100},
    {"code": "SUPER", "label": "開始選單", "description": "開啟 Windows 開始選單或系統應用程式選單", "category": "shortcuts", "order": 110},
    {"code": "CTRL_ALT_DEL", "label": "安全性選項", "description": "開啟安全性或工作管理員選項", "category": "shortcuts", "order": 120},

    {"code": "ESC", "label": "Esc", "description": "取消或離開目前操作", "category": "system", "order": 10},
    {"code": "LSHIFT", "label": "左 Shift", "description": "切換字元大小寫或選取範圍", "category": "system", "order": 20},
    {"code": "RSHIFT", "label": "右 Shift", "description": "切換字元大小寫或選取範圍", "category": "system", "order": 30},
    {"code": "LCTRL", "label": "左 Ctrl", "description": "組合按鍵中的左 Control 鍵", "category": "system", "order": 40},
    {"code": "RCTRL", "label": "右 Ctrl", "description": "組合按鍵中的右 Control 鍵", "category": "system", "order": 50},
    {"code": "LALT", "label": "左 Alt", "description": "組合按鍵中的左 Alt 鍵", "category": "system", "order": 60},
    {"code": "RALT", "label": "右 Alt", "description": "組合按鍵中的右 Alt 鍵", "category": "system", "order": 70},
    {"code": "LWIN", "label": "左 Windows", "description": "組合按鍵中的左 Windows 鍵", "category": "system", "order": 80},
    {"code": "CAPS", "label": "Caps Lock", "description": "切換英文字母大小寫鎖定", "category": "system", "order": 90},
    {"code": "NUMLOCK", "label": "Num Lock", "description": "切換數字鍵盤模式", "category": "system", "order": 100},
    {"code": "PRTSCR", "label": "Print Screen", "description": "擷取螢幕畫面", "category": "system", "order": 110},

    {"code": "F1", "label": "F1", "description": "說明或第一個功能鍵", "category": "function", "order": 10},
    {"code": "F2", "label": "F2", "description": "重新命名或第二個功能鍵", "category": "function", "order": 20},
    {"code": "F3", "label": "F3", "description": "搜尋或第三個功能鍵", "category": "function", "order": 30},
    {"code": "F4", "label": "F4", "description": "第四個功能鍵", "category": "function", "order": 40},
    {"code": "F5", "label": "F5", "description": "重新整理或第五個功能鍵", "category": "function", "order": 50},
    {"code": "F6", "label": "F6", "description": "切換介面區域或第六個功能鍵", "category": "function", "order": 60},
    {"code": "F7", "label": "F7", "description": "拼字檢查或第七個功能鍵", "category": "function", "order": 70},
    {"code": "F8", "label": "F8", "description": "第八個功能鍵", "category": "function", "order": 80},
    {"code": "F9", "label": "F9", "description": "第九個功能鍵", "category": "function", "order": 90},
    {"code": "F10", "label": "F10", "description": "選單列或第十個功能鍵", "category": "function", "order": 100},
    {"code": "F11", "label": "F11", "description": "切換全螢幕或第十一個功能鍵", "category": "function", "order": 110},
    {"code": "F12", "label": "F12", "description": "開發者工具或第十二個功能鍵", "category": "function", "order": 120},

    {"code": "LEFT", "label": "左方向鍵", "description": "游標或選取項目往左", "category": "navigation", "order": 10},
    {"code": "RIGHT", "label": "右方向鍵", "description": "游標或選取項目往右", "category": "navigation", "order": 20},
    {"code": "UP", "label": "上方向鍵", "description": "游標或選取項目往上", "category": "navigation", "order": 30},
    {"code": "DOWN", "label": "下方向鍵", "description": "游標或選取項目往下", "category": "navigation", "order": 40},
    {"code": "HOME", "label": "Home", "description": "移至行首或頁面開頭", "category": "navigation", "order": 50},
    {"code": "END", "label": "End", "description": "移至行尾或頁面結尾", "category": "navigation", "order": 60},
    {"code": "PGUP", "label": "Page Up", "description": "往上捲動一頁", "category": "navigation", "order": 70},
    {"code": "PGDN", "label": "Page Down", "description": "往下捲動一頁", "category": "navigation", "order": 80},
    {"code": "INS", "label": "Insert", "description": "切換輸入覆蓋模式", "category": "navigation", "order": 90},
    {"code": "DEL", "label": "Delete", "description": "刪除游標後或選取的內容", "category": "navigation", "order": 100},

    {"code": "ENTER", "label": "Enter", "description": "確認或換行", "category": "editing", "order": 10},
    {"code": "TAB", "label": "Tab", "description": "移至下一個欄位或縮排", "category": "editing", "order": 20},
    {"code": "BACKSPACE", "label": "Backspace", "description": "刪除游標前的內容", "category": "editing", "order": 30},
    {"code": "SPACE", "label": "Space", "description": "輸入空格", "category": "editing", "order": 40},

    {"code": "PLAY_PAUSE", "label": "播放／暫停", "description": "切換媒體播放或暫停", "category": "media", "order": 10},
    {"code": "MUTE", "label": "靜音", "description": "切換音量靜音", "category": "media", "order": 20},
    {"code": "VOL_UP", "label": "音量增加", "description": "提高系統音量", "category": "media", "order": 30},
    {"code": "VOL_DOWN", "label": "音量降低", "description": "降低系統音量", "category": "media", "order": 40},
    {"code": "PREV_TRACK", "label": "上一首", "description": "切換至上一個媒體項目", "category": "media", "order": 50},
    {"code": "NEXT_TRACK", "label": "下一首", "description": "切換至下一個媒體項目", "category": "media", "order": 60},
]

letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
for index, code in enumerate(letters):
    HID_ACTION_CATALOG.append({
        "code": code,
        "label": code,
        "description": "輸入英文字母 " + code,
        "category": "letters",
        "order": index + 10,
    })

number_codes = (
    ("1", "數字 1"), ("2", "數字 2"), ("3", "數字 3"), ("4", "數字 4"), ("5", "數字 5"),
    ("6", "數字 6"), ("7", "數字 7"), ("8", "數字 8"), ("9", "數字 9"), ("0", "數字 0"),
)
for index, (code, label) in enumerate(number_codes):
    HID_ACTION_CATALOG.append({
        "code": code,
        "label": label,
        "description": "輸入 " + label,
        "category": "numbers",
        "order": index + 10,
    })

symbol_codes = (
    ("GRAVE", "反引號 `"), ("MINUS", "減號 -"), ("EQUALS", "等號 ="), ("LBRACKET", "左中括號 ["),
    ("RBRACKET", "右中括號 ]"), ("BACKSLASH", "反斜線 \\"), ("SEMICOLON", "分號 ;"),
    ("QUOTE", "引號 '"), ("COMMA", "逗號 ,"), ("PERIOD", "句號 ."), ("SLASH", "斜線 /"),
)
for index, (code, label) in enumerate(symbol_codes):
    HID_ACTION_CATALOG.append({
        "code": code,
        "label": label,
        "description": "輸入 " + label,
        "category": "numbers",
        "order": index + 110,
    })

keypad_codes = (
    ("KP_DIVIDE", "小鍵盤除號"), ("KP_MULTIPLY", "小鍵盤乘號"),
    ("KP_MINUS", "小鍵盤減號"),
    ("KP_7", "小鍵盤 7"), ("KP_8", "小鍵盤 8"), ("KP_9", "小鍵盤 9"),
    ("KP_PLUS", "小鍵盤加號"),
    ("KP_4", "小鍵盤 4"), ("KP_5", "小鍵盤 5"), ("KP_6", "小鍵盤 6"),
    ("KP_1", "小鍵盤 1"), ("KP_2", "小鍵盤 2"), ("KP_3", "小鍵盤 3"),
    ("KP_ENTER", "小鍵盤 Enter"),
    ("KP_0", "小鍵盤 0"), ("KP_DOT", "小鍵盤小數點"),
)
for index, (code, label) in enumerate(keypad_codes):
    HID_ACTION_CATALOG.append({
        "code": code,
        "label": label,
        "description": "按下 " + label,
        "category": "keypad",
        "order": index + 10,
    })
