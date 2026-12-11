from kvm.keymaps import COMBO_MAP, KEYCODE_MAP, MEDIA_MAP


class HIDController:
    def __init__(self, keyboard, layout, mouse, consumer_control):
        self.keyboard = keyboard
        self.layout = layout
        self.mouse = mouse
        self.consumer_control = consumer_control
        self.mouse_pressed = set()

    def press(self, key):
        if key in KEYCODE_MAP:
            self.keyboard.press(KEYCODE_MAP[key])

    def release(self, key):
        if key in KEYCODE_MAP:
            self.keyboard.release(KEYCODE_MAP[key])

    def release_all(self):
        self.keyboard.release_all()
        for button in tuple(self.mouse_pressed):
            self.mouse.release(button)
        self.mouse_pressed.clear()

    def send_key(self, key):
        if key in KEYCODE_MAP:
            self.keyboard.send(KEYCODE_MAP[key])
        elif key in COMBO_MAP:
            self.keyboard.send(*COMBO_MAP[key])
        elif key in MEDIA_MAP:
            self.consumer_control.send(MEDIA_MAP[key])

    def type_text(self, text):
        self.layout.write(text)

    @staticmethod
    def _parse_int(value):
        try:
            return int(value)
        except ValueError as error:
            raise ValueError("滑鼠指令包含非數字參數") from error

    def control_mouse(self, command):
        parts = command.split(",")
        if not parts:
            raise ValueError("滑鼠指令為空")

        action = parts[0]
        if action == "M":
            if len(parts) != 3:
                raise ValueError("滑鼠移動格式需為 M,x,y")
            x = self._parse_int(parts[1])
            y = self._parse_int(parts[2])
            self.mouse.move(x=max(-127, min(127, x)), y=max(-127, min(127, y)))
        elif action == "C":
            if len(parts) != 2:
                raise ValueError("滑鼠點擊格式需為 C,button")
            button = self._parse_int(parts[1])
            if button not in (1, 2, 4):
                raise ValueError("滑鼠按鍵代碼僅支援 1、2、4")
            self.mouse.click(button)
        elif action == "P":
            if len(parts) != 2:
                raise ValueError("滑鼠按住格式需為 P,button")
            button = self._parse_int(parts[1])
            if button not in (1, 2, 4):
                raise ValueError("滑鼠按鍵代碼僅支援 1、2、4")
            if button not in self.mouse_pressed:
                self.mouse.press(button)
                self.mouse_pressed.add(button)
        elif action == "R":
            if len(parts) != 2:
                raise ValueError("滑鼠釋放格式需為 R,button")
            button = self._parse_int(parts[1])
            if button not in (1, 2, 4):
                raise ValueError("滑鼠按鍵代碼僅支援 1、2、4")
            if button in self.mouse_pressed:
                self.mouse.release(button)
                self.mouse_pressed.discard(button)
        elif action == "W":
            if len(parts) != 2:
                raise ValueError("滑鼠滾輪格式需為 W,delta")
            wheel = self._parse_int(parts[1])
            self.mouse.move(wheel=max(-127, min(127, wheel)))
        elif action == "H":
            if len(parts) != 2:
                raise ValueError("水平滾動格式需為 H,delta")
            wheel = self._parse_int(parts[1])
            wheel = max(-127, min(127, wheel))
            try:
                self.keyboard.press(KEYCODE_MAP["LSHIFT"])
                self.mouse.move(wheel=wheel)
            finally:
                self.keyboard.release(KEYCODE_MAP["LSHIFT"])
        else:
            raise ValueError("不支援的滑鼠指令")

