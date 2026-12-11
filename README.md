# PICO2W KVM

以 CircuitPython 開發的網頁遙控器。Pico W／Pico 2 W 會建立 Wi-Fi 熱點，並透過 USB HID 向電腦送出鍵盤與滑鼠操作。

## 專案檔案

```text
code.py                 CircuitPython 啟動程式與主迴圈
kvm/                    Wi-Fi 設定、HID 控制、按鍵映射與 HTTP 路由
assets/                 共用網頁樣式與依功能拆分的 JavaScript
pages/                  個別功能頁面（含 Panel 開關頁面）
lib/                    CircuitPython 相依套件
sd/                     可選的 SD 卡資料夾
settings.toml           CircuitPython 設定檔；目前可為空
boot_out.txt            開機診斷紀錄
wifi_config.txt         Wi-Fi 憑證；請勿分享
custom_keyboard.json    已安裝的自訂鍵盤配置
index.html              網頁應用程式外框
```

## 安裝至開發板

將專案檔案與資料夾複製到開發板 `CIRCUITPY` 磁碟的根目錄，並保留上述目錄結構，包含 `lib` 資料夾。CircuitPython 啟動後會自動執行 `code.py`。

此專案固定以 USB mode 執行，USB 磁碟可讀寫，不再使用 GP17 切換或板內 NVM 儲存模式。

手機或電腦連線至開發板建立的 Wi-Fi 熱點，再用瀏覽器開啟開發板的熱點 IP 位址。網頁由開發板上的伺服器提供；直接在電腦開啟 `index.html` 不能取代裝置伺服器。

## 開機卡住現象與 USB 插孔注意事項

<div style="color: red; font-weight: bold; font-size: 1.15em;">

⚠️ 目前技術尚未成熟，若主機的 BIOS/UEFI 開機選擇或 USB 開機設定會辨識 USB 儲存／開機碟，插上 Pico 2 W 後可能在 POST 或開機階段卡住。這不是程式已停止執行的保證，但可能會干擾開機流程。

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
- 滾輪按鈕可向上或向下捲動。

## Wi-Fi 設定

開機時，開發板會讀取 `wifi_config.txt`。檔案內容為兩行：

```text
SSID
密碼
```

「Wi-Fi 設定」頁面會驗證設定並下載 `wifi_config.txt`。請自行將下載檔案放入 `CIRCUITPY` 磁碟。放入設定檔後請重新啟動開發板，設定才會生效。若找不到設定檔，程式會使用 `kvm/config.py` 中的預設值。

請將 `wifi_config.txt` 視為機密，不要放進分享用的壓縮檔，也不要提交至版本控制。分享專案前，請先修改 `kvm/config.py` 中的預設連線資訊。

## 自訂鍵盤

「自訂鍵盤」頁面會從開發板讀取 `custom_keyboard.json`。在「編輯模式」中可修改按鍵標籤、動作、排列順序與欄數，也可新增文字巨集。可在預覽中試用配置；切換至「操作模式」後，按鍵才會正常送出操作。

安裝修改後的配置：

1. 在「編輯模式」修改按鍵配置。
2. 按「下載備份」取得 `custom_keyboard.json`。
3. 自行將檔案放入 `CIRCUITPY` 磁碟。
4. 安全退出後重新啟動，或按「重新載入」確認目前設定。

JSON 的 `columns` 欄位設定每列欄數，範圍為 1 到 8；`buttons` 是按鍵清單。按鍵類型可設為 HID 動作（`"type": "key"`）或文字巨集（`"type": "text"`）。HID 動作的 `value` 必須使用 `kvm/keymaps.py` 中定義的代碼。

## 備份專案

可將程式碼、相依套件與已安裝的鍵盤配置打包成 ZIP。請排除 `wifi_config.txt`，以及 `System Volume Information`、`LOST.DIR`、`.Trashes` 等作業系統資料夾。

以下 PowerShell 指令會將備份存到目前使用者的桌面：

```powershell
$backup = "$env:USERPROFILE\Desktop\PICO2W-KVM-$(Get-Date -Format 'yyyyMMdd-HHmm').zip"
Compress-Archive -Path @(
  'E:\README.md',
  'E:\boot.py',
  'E:\boot_out.txt',
  'E:\code.py',
  'E:\settings.toml',
  'E:\kvm',
  'E:\assets',
  'E:\pages',
  'E:\lib',
  'E:\index.html',
  'E:\custom_keyboard.json',
  'E:\sd'
) -DestinationPath $backup -Force
Write-Output "備份完成：$backup"
```
