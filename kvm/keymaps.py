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
