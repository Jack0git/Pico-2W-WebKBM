import time

import board
import digitalio
import socketpool
import usb_hid
import wifi
from adafruit_httpserver import Server
from adafruit_hid.consumer_control import ConsumerControl
from adafruit_hid.keyboard import Keyboard
from adafruit_hid.keyboard_layout_us import KeyboardLayoutUS
from adafruit_hid.mouse import Mouse

from kvm.config import load_ap_settings
from kvm.hid import HIDController
from kvm.routes import register_routes, create_websocket_handler

led = digitalio.DigitalInOut(board.LED)
led.direction = digitalio.Direction.OUTPUT


def blink_times(count, interval=0.08):
    for _ in range(count):
        led.value = True
        time.sleep(interval)
        led.value = False
        time.sleep(interval)


def flash_activity():
    led.value = True
    time.sleep(0.015)
    led.value = False


def run_server():
    blink_times(5, 0.06)
    ap_ssid, ap_password = load_ap_settings()
    wifi.radio.start_ap(ssid=ap_ssid, password=ap_password)
    ap_ip = str(wifi.radio.ipv4_address_ap)

    keyboard = Keyboard(usb_hid.devices)
    layout = KeyboardLayoutUS(keyboard)
    mouse = Mouse(usb_hid.devices)
    consumer_control = ConsumerControl(usb_hid.devices)
    hid = HIDController(keyboard, layout, mouse, consumer_control)

    ws_handler = create_websocket_handler(hid, flash_activity)

    pool = socketpool.SocketPool(wifi.radio)
    server = Server(pool, root_path="/", debug=False)
    register_routes(server, hid, ap_ssid, flash_activity, ws_handler)
    server.start(ap_ip, port=80)

    led.value = True
    time.sleep(0.8)
    led.value = False

    last_beat = time.monotonic()
    while True:
        try:
            server.poll()
            
            if ws_handler.mouse_websocket is not None:
                data = ws_handler.mouse_websocket.receive(fail_silently=True)
                if data is not None:
                    try:
                        command = data.decode("utf-8") if isinstance(data, bytes) else data
                        if command.startswith("C,"):
                            flash_activity()
                        hid.control_mouse(command)
                    except Exception as e:
                        print("WebSocket error:", e)

            if ws_handler.keyboard_websocket is not None:
                data = ws_handler.keyboard_websocket.receive(fail_silently=True)
                if data is not None:
                    try:
                        command = data.decode("utf-8") if isinstance(data, bytes) else data
                        if command.startswith("P,"):
                            flash_activity()
                            hid.press(command[2:].strip())
                        elif command.startswith("R,"):
                            hid.release(command[2:].strip())
                        elif command == "A,":
                            flash_activity()
                            hid.release_all()
                        elif command.startswith("K,"):
                            flash_activity()
                            hid.send_key(command[2:].strip())
                        elif command.startswith("T,"):
                            flash_activity()
                            hid.type_text(command[2:])
                    except Exception as e:
                        print("Keyboard WebSocket error:", e)
            
            now = time.monotonic()
            diff = now - last_beat
            if diff < 0.08:
                led.value = True
            elif diff < 0.18:
                led.value = False
            elif diff < 0.26:
                led.value = True
            elif diff < 2.0:
                led.value = False
            else:
                last_beat = now
        except Exception as error:
            print("HTTP server error:", error)
            keyboard.release_all()
            blink_times(2, 0.1)


run_server()

