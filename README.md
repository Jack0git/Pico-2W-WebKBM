# Pico W／Pico 2 W Web KBM

以 CircuitPython 開發的網頁遙控器。Pico W／Pico 2 W 建立 Wi-Fi 熱點，提供瀏覽器介面，透過 USB HID 向電腦送出鍵盤、滑鼠和媒體控制指令。

> [!WARNING]
> 使用此裝置時，Pico W／Pico 2 W 的 Wi-Fi 會用於建立控制熱點，因此會少掉一個可直接透過 Wi-Fi 上網的功能。請先確認您另有可用的網路連線，再進行操作。

## 主要功能

- 使用者可透過手機、平板或電腦瀏覽器連線，不需要安裝額外 App。
- 鍵盤、文字、滑鼠與媒體操作優先透過 WebSocket 傳輸。
- HTTP POST 保留為連線初期或 WebSocket 不可用時的 fallback。
- 介面採兩層導覽：
  - 第一層選擇功能群組：鍵盤、滑鼠、應用、系統。
  - 第二層選擇群組內的 Panel。
- 支援 Panel 顯示／隱藏，可透過「Panel 開關」單獨管理每個 Panel。
- 支援網頁全螢幕鎖定；全螢幕時可拖移圓形退出按鈕。
- 支援防誤觸鎖定；按「上鎖」後向右滑動即可解鎖。
- 支援觸控板移動、點擊、拖曳、雙指捲動與左右中鍵按住。
- 支援上下、左右滾動；四個方向可長按連續觸發。
- 支援 84鍵注音鍵盤多點按壓與釋放全部按鍵。
- 支援平板鍵盤與觸控板並用。
- 簡報 Panel 支援可編輯的演講計時器；時間到時會顯示醒目提示與閃爍特效。

## Panel 分組

### 鍵盤

- 84鍵注音
- Numpad
- 文字框
- 自訂鍵盤
- 快捷／F鍵
- 平板鍵盤

### 滑鼠

- 觸控滑鼠

### 應用

- 追劇遙控
- 簡報遙控

### 系統

- Wi-Fi 設定
- Panel 開關

## 專案檔案

```text
code.py                 CircuitPython 啟動程式與主迴圈
kvm/                    Wi-Fi 設定、HID 控制、按鍵映射與 HTTP 路由
assets/                 共用網頁樣式、共用控制程式與各 Panel JavaScript
pages/                  個別功能 Panel 的 HTML
lib/                    CircuitPython 相依套件
sd/                     可選的 SD 卡資料夾
settings.toml           CircuitPython 設定檔；目前可為空
boot_out.txt            開機診斷紀錄
wifi_config.txt         Wi-Fi 憑證；請勿分享
custom_keyboard.json    已安裝的自訂鍵盤配置
index.html              網頁應用程式外框
```

主要 JavaScript：

```text
assets/app.js                  Panel 導覽、WebSocket、全螢幕、頁面切換
assets/app-pages.js            已移除；Panel 邏輯已拆分
assets/keyboard84-panel.js     84鍵注音 Panel
assets/touchpad-panel.js       觸控板與多指手勢
assets/tablet-panel.js         平板鍵盤與觸控板
assets/presentation-panel.js   簡報計時與控制
assets/text-panel.js          文字輸入 Panel
assets/app-custom-keyboard.js 自訂鍵盤
assets/app-settings-pages.js  Panel 開關與 Wi-Fi 設定
assets/style.css              共用版面與 RWD 樣式
```

## 安裝至開發板

將專案檔案與資料夾複製到開發板 `CIRCUITPY` 磁碟的根目錄，並保留上述目錄結構，包含 `lib` 資料夾。CircuitPython 啟動後會自動執行 `code.py`。

此專案固定以 USB mode 執行，USB 磁碟可讀寫，不再使用 GP17 切換或板內 NVM 儲存模式。

手機或電腦連線至開發板建立的 Wi-Fi 熱點，再用瀏覽器開啟開發板的熱點 IP 位址。網頁由開發板上的伺服器提供；直接在電腦開啟 `index.html` 不能取代裝置伺服器。

## 開機卡住現象與 USB 插孔注意事項

<div style="color: red; font-weight: bold; font-size: 1.15em;">

⚠️ 目前技術尚未成熟，若主機的 BIOS/UEFI 開機選擇或 USB 開機設定會辨識 USB 儲存／開機碟，插上 Pico W／Pico 2 W 後可能在 POST 或開機階段卡住。這不是程式已停止執行的保證，但可能會干擾開機流程。

請小心不要插到會辨識 USB 開機碟的插孔。

</div>

優先使用主機板可正常辨識一般 USB 裝置的後置 USB 埠，並在 BIOS/UEFI 中將 SSD/NVMe 設為第一開機裝置。若插入後主機卡住，請先拔除 Pico，再進行開機設定或直接選擇正常的磁碟開機。

## 觸控滑鼠

觸控板支援：

- 單指滑動移動游標，輕點等同滑鼠左鍵。
- 點兩下：第二下按住並移動即可拖曳；移動超過門檻後自動按住左鍵，放開後釋放。
- 雙指上下滑動捲動。
- 雙指輕點等同滑鼠右鍵。
- 左鍵、中鍵與右鍵可按住進行拖曳，放開後立即釋放。
- 上下滾動與左右滾動按鈕可長按連續觸發，放開後停止。
- 追劇、簡報與平板 Panel 都可使用相同觸控板控制。

## 全螢幕模式

頂部工具列有「全螢幕鎖」按鈕：

- 開啟時進入瀏覽器全螢幕。
- 瀏覽器不支援原生全螢幕時使用畫面覆蓋式備援模式。
- 全螢幕時畫面右上角會顯示可拖移的圓形「×」退出按鈕。
- 圓形按鈕可拖到其他位置，位置會記錄在瀏覽器。

84鍵與平板 Panel 仍保留各自的全螢幕按鈕，可直接全螢幕顯示該 Panel。

## Panel 導覽與顯示設定

頁面上方分成兩排：

1. 第一排選擇功能群組。
2. 第二排選擇目前群組中的 Panel。

切換群組時會自動開啟該群組第一個可見 Panel。「Panel 開關」可以隱藏不需要的 Panel；隱藏目前 Panel 時會自動切換到另一個可見 Panel。

## Wi-Fi 設定

開機時，開發板會讀取 `wifi_config.txt`。檔案內容為兩行：

```text
SSID
密碼
```

「Wi-Fi 設定」頁面會驗證設定並下載 `wifi_config.txt`。請自行將下載檔案放入 `CIRCUITPY` 磁碟。放入設定檔後請重新啟動開發板，設定才會生效。若找不到設定檔，程式會使用 `kvm/config.py` 中的預設值。

請將 `wifi_config.txt` 視為機密，不要放進分享用的壓縮檔，也不要提交至版本控制。分享專案前，請先修改 `kvm/config.py` 中的預設連線資訊。

## 簡報計時器

「簡報遙控」Panel 內建演講計時器：

- 預設時長為 10 分鐘。
- 按「編輯」可設定 0 至 999 分鐘，以及 0 至 59 秒。
- 按「套用」開始使用新的時長；按「重設」回到目前設定的時長。
- 計時支援開始、暫停、繼續與重設。
- 切換至其他 Panel 時會暫停計時，回到簡報頁面可繼續。
- 剩餘 60 秒內會改為紅色提示；時間到時會顯示「時間到！」並閃爍紅色特效。

## 自訂鍵盤

「自訂鍵盤」頁面會從開發板讀取 `custom_keyboard.json`。在「編輯模式」中可修改按鍵標籤、排列順序與欄數，也可新增文字巨集；HID 動作會依類別分組、依固定順序排列並附帶用途說明，使用者不需要手動輸入代碼。可在預覽中試用配置；切換至「操作模式」後，按鍵才會正常送出操作。

安裝修改後的配置：

1. 在「編輯模式」修改按鍵配置。
2. 按「下載備份」取得 `custom_keyboard.json`。
3. 自行將檔案放入 `CIRCUITPY` 磁碟。
4. 安全退出後重新啟動，或按「重新載入」確認目前設定。

新版 `custom_keyboard.json` 使用 `version: 2`；`columns` 設定每列欄數（1 到 8），`buttons` 是按鍵清單。每個按鍵使用 `action.type` 指定 HID 動作（`"key"`）或文字巨集（`"text"`），並使用 `action.value` 設定代碼或文字。載入舊版的 `type`／`value` 格式時會自動轉換。HID 動作代碼必須使用 `kvm/keymaps.py` 中定義的代碼。

