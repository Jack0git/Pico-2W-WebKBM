DEFAULT_AP_SSID = "PICO2W-KVM"
DEFAULT_AP_PASSWORD = "WebKeyboard"
WIFI_CONFIG_FILE = "wifi_config.txt"


def validate_ap_settings(ssid, password):
    ssid_length = len(ssid.encode("utf-8"))
    if not 1 <= ssid_length <= 32 or any(ord(char) < 32 or ord(char) == 127 for char in ssid):
        raise ValueError("SSID 必須為 1 到 32 個 UTF-8 位元組，且不能包含控制字元")
    if not 8 <= len(password) <= 63 or any(ord(char) < 32 or ord(char) > 126 for char in password):
        raise ValueError("密碼必須為 8 到 63 個可列印 ASCII 字元")


def load_ap_settings():
    try:
        with open(WIFI_CONFIG_FILE, "r") as config_file:
            ssid = config_file.readline().rstrip("\r\n")
            password = config_file.readline().rstrip("\r\n")
    except OSError as error:
        print("無法讀取 Wi-Fi 設定，改用預設值:", error)
        return DEFAULT_AP_SSID, DEFAULT_AP_PASSWORD

    validate_ap_settings(ssid, password)
    return ssid, password
