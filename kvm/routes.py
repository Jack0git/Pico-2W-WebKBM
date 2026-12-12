from adafruit_httpserver import FileResponse, POST, Request, Response, Server, GET, Websocket

from kvm.keymaps import HID_ACTION_CATALOG, HID_ACTION_CATEGORIES
from kvm.pages_config import PAGES, PANEL_GROUPS


STATIC_FILES = (
    ("/assets/style.css", "assets/style.css", "text/css"),
    ("/assets/keyboard84-panel.js", "assets/keyboard84-panel.js", "application/javascript"),
    ("/assets/touchpad-panel.js", "assets/touchpad-panel.js", "application/javascript"),
    ("/assets/tablet-panel.js", "assets/tablet-panel.js", "application/javascript"),
    ("/assets/presentation-panel.js", "assets/presentation-panel.js", "application/javascript"),
    ("/assets/text-panel.js", "assets/text-panel.js", "application/javascript"),
    ("/assets/app-custom-keyboard.js", "assets/app-custom-keyboard.js", "application/javascript"),
    ("/assets/app-settings-pages.js", "assets/app-settings-pages.js", "application/javascript"),
    ("/assets/app.js", "assets/app.js", "application/javascript"),
    ("/keyboard-config", "custom_keyboard.json", "application/json"),
)

# Keep this list aligned with the page registry in assets/app.js.
PAGE_FILES = (
    "keyboard84",
    "numpad",
    "presentation",
    "media",
    "text",
    "touchpad",
    "tablet",
    "shortcuts",
    "wifi",
    "custom_keyboard",
    "panel_settings",
)


class HIDWebsocketHandler:
    def __init__(self, hid, flash_activity):
        self.hid = hid
        self.flash_activity = flash_activity
        self.mouse_websocket = None
        self.keyboard_websocket = None


def register_file_route(server, route_path, file_path, content_type):
    def serve_file(request: Request):
        return FileResponse(request, file_path, content_type=content_type)

    server.route(route_path)(serve_file)


def register_routes(server, hid, ap_ssid, flash_activity, ws_handler=None):
    for route_path, file_path, content_type in STATIC_FILES:
        register_file_route(server, route_path, file_path, content_type)

    for page_name in PAGE_FILES:
        route_path = "/pages/" + page_name + ".html"
        file_path = "pages/" + page_name + ".html"
        register_file_route(server, route_path, file_path, "text/html")

    @server.route("/")
    def index(request: Request):
        flash_activity()
        return FileResponse(request, "index.html", content_type="text/html")

    @server.route("/wifi-config")
    def current_wifi_ssid(request: Request):
        return Response(request, ap_ssid, content_type="text/plain")

    @server.route("/pages-config")
    def pages_config(request: Request):
        import json
        return Response(request, json.dumps({
            "groups": PANEL_GROUPS,
            "pages": PAGES,
        }), content_type="application/json")

    @server.route("/keyboard-actions")
    def keyboard_actions(request: Request):
        import json
        return Response(request, json.dumps({
            "categories": HID_ACTION_CATEGORIES,
            "actions": HID_ACTION_CATALOG,
        }), content_type="application/json")

    @server.route("/press", POST)
    def key_press(request: Request):
        flash_activity()
        hid.press(request.body.decode("utf-8").strip())
        return Response(request, "OK")

    @server.route("/release", POST)
    def key_release(request: Request):
        hid.release(request.body.decode("utf-8").strip())
        return Response(request, "OK")

    @server.route("/release_all", POST)
    def key_release_all(request: Request):
        flash_activity()
        hid.release_all()
        return Response(request, "OK")

    @server.route("/key", POST)
    def press_key(request: Request):
        flash_activity()
        hid.send_key(request.body.decode("utf-8").strip())
        return Response(request, "OK")

    @server.route("/type", POST)
    def type_text(request: Request):
        flash_activity()
        hid.type_text(request.body.decode("utf-8"))
        return Response(request, "OK")

    @server.route("/mouse", POST)
    def control_mouse(request: Request):
        command = request.body.decode("utf-8")
        if command.startswith("C,"):
            flash_activity()
        hid.control_mouse(command)
        return Response(request, "OK")

    if ws_handler is not None:
        @server.route("/ws/mouse", GET)
        def mouse_websocket(request: Request):
            if ws_handler.mouse_websocket is not None:
                try:
                    ws_handler.mouse_websocket.close()
                except Exception:
                    pass
            ws_handler.mouse_websocket = Websocket(request)
            return ws_handler.mouse_websocket

        @server.route("/ws/hid", GET)
        def keyboard_websocket(request: Request):
            if ws_handler.keyboard_websocket is not None:
                try:
                    ws_handler.keyboard_websocket.close()
                except Exception:
                    pass
            ws_handler.keyboard_websocket = Websocket(request)
            return ws_handler.keyboard_websocket


def create_websocket_handler(hid, flash_activity):
    return HIDWebsocketHandler(hid, flash_activity)

