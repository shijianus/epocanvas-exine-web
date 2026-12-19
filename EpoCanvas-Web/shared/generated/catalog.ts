// GENERATED from immutable ui_catalog.json.
export const catalog = {
  "kind": "ECCP UI presentation catalog",
  "revision": "ECCP-v8.0-owner-charter-integrated-r29-20261201",
  "audit_time_basis": "PST UTC-08:00; America/Los_Angeles audit convention; not an IANA DST conversion",
  "engineering_state": "PARKED-ARCHITECTURAL-BASELINE-PENDING-V74-COMPLETION",
  "authority_language": "en",
  "assistance_language": "zh-Hant",
  "scope": "Local design data only; no protocol/schema/permission expansion and no native execution",
  "native_evidence": "NOT_EXECUTED (native)",
  "tokens": {
    "colors": {
      "canvas": "#F7F6F2",
      "surface": "#FFFFFF",
      "surfaceAlt": "#EEF2ED",
      "text": "#172522",
      "muted": "#53625D",
      "border": "#70837A",
      "decorativeBorder": "#D8DFD9",
      "accent": "#166A5B",
      "focus": "#245D9E"
    },
    "semantic": {
      "neutral": {
        "fg": "#45564E",
        "bg": "#EDF1ED",
        "meaning": "Information about the named scope only"
      },
      "pending": {
        "fg": "#6F5005",
        "bg": "#FFF4D6",
        "meaning": "Original owner has not confirmed this outcome"
      },
      "warning": {
        "fg": "#7A4A00",
        "bg": "#FFF0D0",
        "meaning": "Specific disclosed prerequisite, risk or incompleteness"
      },
      "blocked": {
        "fg": "#9B2D2D",
        "bg": "#FDECEC",
        "meaning": "The named owner currently forbids the affected action"
      },
      "complete": {
        "fg": "#12624D",
        "bg": "#E6F3EB",
        "meaning": "The named owner outcome is confirmed; no general safety claim"
      },
      "private": {
        "fg": "#12624D",
        "bg": "#E6F3EB",
        "meaning": "Sovereign 1:1 E2EE scope; original disclosure exceptions still apply"
      },
      "encrypted-channel": {
        "fg": "#244F9A",
        "bg": "#EAF0FF",
        "meaning": "Group E2EE channel scope, not inherited membership"
      },
      "server-readable": {
        "fg": "#7A4A00",
        "bg": "#FFF0D0",
        "meaning": "Explicitly disclosed server-readable content; never E2EE"
      }
    },
    "font": {
      "ui": "Noto Sans CJK TC, system-ui, sans-serif",
      "mono": "DejaVu Sans Mono, monospace"
    },
    "layout": {
      "space_unit": 4,
      "control_target_css_px": 44,
      "focus_px": 2,
      "max_reading_width_ch": 72,
      "motion": "prefers-reduced-motion; no required decorative motion"
    }
  },
  "credential_purposes": [
    {
      "id": "login_password",
      "en": "Login password",
      "zh_hant": "登入密碼",
      "owner": "§4.3"
    },
    {
      "id": "totp",
      "en": "TOTP",
      "zh_hant": "動態驗證碼",
      "owner": "§4.3"
    },
    {
      "id": "second_tier",
      "en": "Second-tier password",
      "zh_hant": "二級密碼",
      "owner": "§4.4.1"
    },
    {
      "id": "rk_mnemonic",
      "en": "24-word RK mnemonic",
      "zh_hant": "24 詞 RK 助記詞",
      "owner": "§15.2"
    }
  ],
  "inspector_axes": [
    "client_release",
    "transport_tls",
    "layer0_server_trust",
    "device_and_rollback"
  ],
  "cli_axes": [
    "Release",
    "TLS",
    "Session",
    "Rollback"
  ],
  "states": [
    {
      "id": "login.existing-proof",
      "component": "login",
      "owners": [
        "§33.5.5",
        "§16.1"
      ],
      "semantic": "neutral",
      "icon": "device",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Prove this registered device",
      "copy_zh_hant": "證明此已登記設備",
      "detail_en": "The protected owner signs the exact ceremony after local unlock where needed; Layer 1 and device possession are separate.",
      "detail_zh_hant": "由受保護核心提供固定儀式的設備證明；本機解鎖、帳號驗證與設備持有分開。",
      "action_en": "Use the protected device owner",
      "action_zh_hant": "使用受保護設備流程"
    },
    {
      "id": "login.bootstrap",
      "component": "login",
      "owners": [
        "§33.5.5",
        "§16.1"
      ],
      "semantic": "pending",
      "icon": "device",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Pairing only — not yet a business device",
      "copy_zh_hant": "僅供配對，尚未取得一般業務權限",
      "detail_en": "Provision, compare the original SAS/OOB, import or transfer RK under its owner, then activate; no chat access from bootstrap alone.",
      "detail_zh_hant": "預置、核對原 SAS／外部管道、依原流程匯入或傳送 RK，再啟用設備；bootstrap 本身不授予聊天權限。",
      "action_en": "Continue the authorized pairing",
      "action_zh_hant": "繼續已授權配對"
    },
    {
      "id": "login.result-retrieval",
      "component": "login",
      "owners": [
        "§4.3",
        "§33.5.5"
      ],
      "semantic": "pending",
      "icon": "retry",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Confirming the original login result",
      "copy_zh_hant": "正在核對原登入結果",
      "detail_en": "Same ceremony/runtime/key and original deadline; fresh proof, no repeated KDF/TOTP consumption or new session.",
      "detail_zh_hant": "同一儀式、執行實例與金鑰，沿用原期限及新鮮證明；不重消耗 KDF／TOTP，也不另建工作階段。",
      "action_en": "Check the original result",
      "action_zh_hant": "核對原結果"
    },
    {
      "id": "login.expired",
      "component": "login",
      "owners": [
        "§33.5.5"
      ],
      "semantic": "warning",
      "icon": "alert",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "This login expired or can no longer be resumed. Start a new login",
      "copy_zh_hant": "此次登入已逾期或無法接續，請重新登入",
      "detail_en": "The original window is at most 300 seconds. Expiry, lost memory-only result or a new runtime requires a new login; old data is not declared lost.",
      "detail_zh_hant": "原期限最長 300 秒。逾期、記憶體原結果遺失或新執行實例必須重新登入；不宣稱歷史資料遺失。",
      "action_en": "Start a new login",
      "action_zh_hant": "重新登入"
    },
    {
      "id": "migration.history-staging",
      "component": "migration",
      "owners": [
        "§15.2",
        "§33.3.4"
      ],
      "semantic": "pending",
      "icon": "download",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Verify and stage historical data",
      "copy_zh_hant": "驗證並暫存歷史資料",
      "detail_en": "Before formal NSP, inspect source identity and the bounded plan only. Bulk authenticated history staging/import runs asynchronously after the formal session exists; it cannot hold bootstrap open.",
      "detail_zh_hant": "正式 NSP 前僅檢視來源身分與有界計畫；大量已驗證歷史資料的暫存與匯入在正式會話後非同步執行，不得延長 bootstrap。",
      "action_en": "Review import evidence",
      "action_zh_hant": "檢視匯入依據"
    },
    {
      "id": "migration.new-device",
      "component": "migration",
      "owners": [
        "§16.1",
        "§33.3.4"
      ],
      "semantic": "neutral",
      "icon": "device",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Create a fresh V8 device",
      "copy_zh_hant": "建立全新 V8 設備",
      "detail_en": "New device keys, prekeys and X3DH/DPS; retain account/RK and authenticated history, never old live ratchets or maturity.",
      "detail_zh_hant": "新設備金鑰、預金鑰與 X3DH／DPS；保留帳號、RK 與認證歷史，不繼承活動棘輪或成熟資格。",
      "action_en": "Review the device plan",
      "action_zh_hant": "檢視設備計畫"
    },
    {
      "id": "migration.cutover-pending",
      "component": "migration",
      "owners": [
        "§9.1",
        "§33.3.4"
      ],
      "semantic": "warning",
      "icon": "identity-change",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Replacement awaits authorized cutover",
      "copy_zh_hant": "替換設備仍待授權切換",
      "detail_en": "The source and successor are named explicitly. The successor remains restricted until the existing owner retires the source atomically.",
      "detail_zh_hant": "明列來源與後繼設備；在原 owner 原子退休來源前，後繼設備仍受業務限制。",
      "action_en": "Review required authorization",
      "action_zh_hant": "檢視必要授權"
    },
    {
      "id": "migration.unknown-outbox",
      "component": "migration",
      "owners": [
        "§16.3.4",
        "§33.3.4"
      ],
      "semantic": "warning",
      "icon": "alert",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Previous send outcome unknown — do not send a duplicate",
      "copy_zh_hant": "舊傳送結果未知，請勿重複傳送",
      "detail_en": "Reconcile the original source operation. No retry-all or automatic resend on a new DPS.",
      "detail_zh_hant": "核對來源設備的原操作；不提供全部重試，也不自動改用新 DPS 重傳。",
      "action_en": "Inspect original operations",
      "action_zh_hant": "檢視原操作"
    },
    {
      "id": "send.draft-saved",
      "component": "send",
      "owners": [
        "§30.4.2",
        "§33.4.6"
      ],
      "semantic": "neutral",
      "icon": "conversation",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Encrypted local draft saved; not sent",
      "copy_zh_hant": "本機草稿已加密保存，尚未傳送",
      "detail_en": "No ratchet position has been consumed. Editing requires the current unlocked draft owner.",
      "detail_zh_hant": "尚未消耗棘輪位置；編輯仍須目前已解鎖的草稿 owner。",
      "action_en": "Continue editing",
      "action_zh_hant": "繼續編輯"
    },
    {
      "id": "send.witness-pending",
      "component": "send",
      "owners": [
        "§33.4.4",
        "§33.4.5"
      ],
      "semantic": "pending",
      "icon": "sending",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Waiting for rollback-state confirmation",
      "copy_zh_hant": "正在等待防回滾狀態確認",
      "detail_en": "The original operation is pending; do not create new ciphertext after a timeout.",
      "detail_zh_hant": "原操作仍待確認；逾時後不得建立新密文。",
      "action_en": "Query original operation",
      "action_zh_hant": "查詢原操作"
    },
    {
      "id": "send.source-admitted",
      "component": "send",
      "owners": [
        "§16.2",
        "§33.4.4"
      ],
      "semantic": "pending",
      "icon": "sent",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Source accepted the batch; target delivery pending",
      "copy_zh_hant": "來源服務已接納批次，仍待目標投遞",
      "detail_en": "Source admission is distinct from every responsible target enqueue and from recipient reading.",
      "detail_zh_hant": "來源准入與所有目標責任服務入列、收件者閱讀彼此獨立。",
      "action_en": "View target progress",
      "action_zh_hant": "檢視目標進度"
    },
    {
      "id": "send.backlog",
      "component": "send",
      "owners": [
        "§33.4.3",
        "§33.4.7"
      ],
      "semantic": "warning",
      "icon": "pause",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "New sends paused on this device",
      "copy_zh_hant": "此設備已暫停新傳送",
      "detail_en": "Send quota is full. Receive checkpoint capacity is reserved; actual receipt may still wait on single pending, shared capacity or recovery. Lock remains available.",
      "detail_zh_hant": "傳送配額已滿。接收檢查點保留獨立配額，但實際接收仍可能等待單一 pending、共用容量或恢復；鎖定仍可用。",
      "action_en": "Keep draft or inspect queue",
      "action_zh_hant": "保留草稿或檢視佇列"
    },
    {
      "id": "send.uncertain",
      "component": "send",
      "owners": [
        "§2.3",
        "§33.4.5"
      ],
      "semantic": "warning",
      "icon": "alert",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Outcome not yet confirmed",
      "copy_zh_hant": "結果尚未確認",
      "detail_en": "A timeout is neither a confirmed failure nor permission to repeat encryption.",
      "detail_zh_hant": "逾時不是已確認失敗，也不允許重複加密。",
      "action_en": "Reconcile original operation",
      "action_zh_hant": "核對原操作"
    },
    {
      "id": "service.standard",
      "component": "service",
      "owners": [
        "§17.1",
        "§33.4.10"
      ],
      "semantic": "neutral",
      "icon": "settings",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Standard · local durability",
      "copy_zh_hant": "Standard・本機耐久",
      "detail_en": "Independent checkpoints are asynchronous; whole-host rollback in the gap may be undetected. This is a disclosed profile, not an incident by itself.",
      "detail_zh_hant": "獨立檢查點為非同步；間隔內整臺主機回滾可能未被察覺。這是已揭露檔位，本身不是事故。",
      "action_en": "Read the profile boundary",
      "action_zh_hant": "閱讀檔位邊界"
    },
    {
      "id": "service.hardened-wait",
      "component": "service",
      "owners": [
        "§33.4.10"
      ],
      "semantic": "pending",
      "icon": "pause",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Waiting for the independent durable prefix",
      "copy_zh_hant": "正在等待獨立耐久前綴",
      "detail_en": "Committed work is not yet released. No silent Standard fallback or repeated business effect.",
      "detail_zh_hant": "已提交工作尚未釋出；不得暗中降成 Standard 或重做業務效果。",
      "action_en": "Inspect service status",
      "action_zh_hant": "檢視服務狀態"
    },
    {
      "id": "service.recovery",
      "component": "service",
      "owners": [
        "§23.4.14",
        "§33.4.10"
      ],
      "semantic": "blocked",
      "icon": "alert",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Service recovery in progress; new outbound work paused",
      "copy_zh_hant": "服務正在恢復，已暫停新外發",
      "detail_en": "Already-authorized, unlocked local history may remain readable. New protected release stays frozen until the recovery owner clears it.",
      "detail_zh_hant": "已授權且已解鎖的本機歷史仍可能可讀；新受保護釋出須待恢復 owner 解除凍結。",
      "action_en": "Read permitted local history",
      "action_zh_hant": "閱讀獲准本機歷史"
    },
    {
      "id": "service.unreachable",
      "component": "service",
      "owners": [
        "§33.4.5"
      ],
      "semantic": "warning",
      "icon": "offline",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Verification service unavailable",
      "copy_zh_hant": "目前無法連線至驗證服務",
      "detail_en": "Connectivity loss is not proof of a rollback attack. Keep permitted local work and original-operation identity.",
      "detail_zh_hant": "連線失敗不證明回滾攻擊；保留獲准本機工作與原操作身分。",
      "action_en": "Check connectivity",
      "action_zh_hant": "檢查連線"
    },
    {
      "id": "content.sovereign",
      "component": "content",
      "owners": [
        "§16.2",
        "§30.20"
      ],
      "semantic": "private",
      "icon": "person",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Private 1:1 · E2EE",
      "copy_zh_hant": "一對一私聊・端對端加密",
      "detail_en": "The named Sovereign conversation retains its original device-pair and escrow disclosure owners.",
      "detail_zh_hant": "具名 Sovereign 私聊仍遵守原設備配對及託管揭露規則。",
      "action_en": "Open conversation details",
      "action_zh_hant": "開啟對話詳情"
    },
    {
      "id": "content.group-e2ee",
      "component": "content",
      "owners": [
        "§28.6",
        "§30.20"
      ],
      "semantic": "encrypted-channel",
      "icon": "content-private",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Encrypted channel · E2EE",
      "copy_zh_hant": "加密頻道・端對端加密",
      "detail_en": "Channel membership, sender epoch and history scope stay independently authorized.",
      "detail_zh_hant": "頻道成員、傳送者世代與歷史範圍均須獨立授權。",
      "action_en": "Inspect channel scope",
      "action_zh_hant": "查看頻道範圍"
    },
    {
      "id": "content.semi-public",
      "component": "content",
      "owners": [
        "§28.7",
        "§30.20"
      ],
      "semantic": "server-readable",
      "icon": "server-readable",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Server-readable channel",
      "copy_zh_hant": "伺服器可讀頻道",
      "detail_en": "The disclosed server operators can read content. Do not label this channel E2EE because TLS or Layer-0 trust is valid.",
      "detail_zh_hant": "已揭露的伺服器營運者可讀取內容；TLS 或第零層信任有效不會使此頻道成為 E2EE。",
      "action_en": "Review exact consent",
      "action_zh_hant": "檢視精確同意範圍"
    },
    {
      "id": "consent.required",
      "component": "consent",
      "owners": [
        "§28.7",
        "§30.20"
      ],
      "semantic": "warning",
      "icon": "alert",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Review who can read before joining",
      "copy_zh_hant": "加入前，先確認誰可讀取內容",
      "detail_en": "Show the exact channel, epoch, server holders and required disclosure; no prechecked consent or acceptance-by-scroll.",
      "detail_zh_hant": "顯示精確頻道、世代、伺服器持有者與必要揭露；不得預勾或以捲動視為同意。",
      "action_en": "Accept explicitly or decline",
      "action_zh_hant": "明確同意或拒絕"
    },
    {
      "id": "quote.readonly",
      "component": "composer",
      "owners": [
        "§30.19.4",
        "§33.7.1"
      ],
      "semantic": "neutral",
      "icon": "source",
      "platforms": [
        "windows",
        "android"
      ],
      "copy_en": "Reply reference · read-only",
      "copy_zh_hant": "回覆參照・唯讀",
      "detail_en": "The quote stays outside the ordinary editable buffer and Android InputConnection. Only new text enters the input method.",
      "detail_zh_hant": "引用內容留在普通可編輯緩衝區與 Android InputConnection 之外；輸入法只取得新增文字。",
      "action_en": "Remove quote or view original",
      "action_zh_hant": "移除引用或檢視原文"
    },
    {
      "id": "attachment.placeholder",
      "component": "attachment",
      "owners": [
        "§29.2",
        "§29.7",
        "§30.22"
      ],
      "semantic": "neutral",
      "icon": "attachment",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Verified metadata · content not downloaded",
      "copy_zh_hant": "中介資料已核驗・尚未下載內容",
      "detail_en": "Descriptor acceptance does not verify the body. Opening this card does not send a read receipt.",
      "detail_zh_hant": "descriptor 接受不代表主體已驗證；開啟卡片不會傳送已讀回條。",
      "action_en": "Download under current policy",
      "action_zh_hant": "依目前政策下載"
    },
    {
      "id": "attachment.paused",
      "component": "attachment",
      "owners": [
        "§29.2",
        "§30.22"
      ],
      "semantic": "pending",
      "icon": "pause",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Download paused by network policy",
      "copy_zh_hant": "下載因網路政策暫停",
      "detail_en": "Resume the same immutable object only through its owner; a one-time action does not change the global policy.",
      "detail_zh_hant": "只由原 owner 接續同一不可變物件；單次動作不修改全域政策。",
      "action_en": "Resume this download",
      "action_zh_hant": "接續此次下載"
    },
    {
      "id": "attachment.text-ready",
      "component": "attachment",
      "owners": [
        "§33.6.3",
        "§33.6.4",
        "§30.22"
      ],
      "semantic": "complete",
      "icon": "content-private",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Verified local text · isolated preview",
      "copy_zh_hant": "本機文字已驗證・隔離預覽",
      "detail_en": "Ubuntu first release supports bounded inert text only. Preview and source inspection do not mark the message read.",
      "detail_zh_hant": "Ubuntu 首發僅支援有界純文字；預覽與來源檢視不使訊息變成已讀。",
      "action_en": "Open qualified text preview",
      "action_zh_hant": "開啟合格文字預覽"
    },
    {
      "id": "attachment.unsupported",
      "component": "attachment",
      "owners": [
        "§33.6.3",
        "§30.22"
      ],
      "semantic": "warning",
      "icon": "attachment",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Preview unavailable for this format",
      "copy_zh_hant": "此格式尚無合格預覽",
      "detail_en": "Keep encrypted. No host-viewer fallback; image and rich formats require their own native qualification.",
      "detail_zh_hant": "維持加密；不回退宿主閱讀器。圖片與富格式必須各自取得原生資格。",
      "action_en": "Inspect metadata or explicit export",
      "action_zh_hant": "檢視中介資料或明確匯出"
    },
    {
      "id": "source.partial-history",
      "component": "provenance",
      "owners": [
        "§32",
        "§30.17.2",
        "§30.22"
      ],
      "semantic": "warning",
      "icon": "source",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Current receipt verified · history partial",
      "copy_zh_hant": "目前憑據已核驗・歷史不完整",
      "detail_en": "Only declared references are checked within the existing budget. Signature is not truth, unique authorship or safe execution.",
      "detail_zh_hant": "只在既有預算內核驗已宣告參照；簽章不證明內容真實、唯一作者或執行安全。",
      "action_en": "Expand independent proof axes",
      "action_zh_hant": "展開獨立證明軸"
    },
    {
      "id": "source.absent",
      "component": "provenance",
      "owners": [
        "§32",
        "§30.17.2"
      ],
      "semantic": "neutral",
      "icon": "source",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "No source receipt supplied",
      "copy_zh_hant": "未提供來源憑據",
      "detail_en": "Neutral absence, not proof of tampering or unsafe content.",
      "detail_zh_hant": "中性缺省，不證明遭竄改或內容不安全。",
      "action_en": "View available metadata",
      "action_zh_hant": "檢視可用中介資料"
    },
    {
      "id": "export.confirm",
      "component": "export",
      "owners": [
        "§33.6.2",
        "§30.22"
      ],
      "semantic": "warning",
      "icon": "download",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Plaintext will leave protected storage",
      "copy_zh_hant": "明文將離開受保護儲存空間",
      "detail_en": "Confirm the exact object and destination, satisfy the original reauthentication owner, and explain the optional sidecar.",
      "detail_zh_hant": "確認精確物件與目的地，滿足原重新驗證 owner，並說明旁車憑據。",
      "action_en": "Confirm through protected export",
      "action_zh_hant": "透過受保護匯出流程確認"
    },
    {
      "id": "device.current",
      "component": "device",
      "owners": [
        "§4.4.1",
        "§23.4.9",
        "§30.23"
      ],
      "semantic": "neutral",
      "icon": "device",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Current device",
      "copy_zh_hant": "目前設備",
      "detail_en": "Current does not mean mature or universally authorized.",
      "detail_zh_hant": "目前設備不代表已成熟，也不代表具有所有權限。",
      "action_en": "Inspect exact capabilities",
      "action_zh_hant": "檢視精確能力"
    },
    {
      "id": "device.observation",
      "component": "device",
      "owners": [
        "§4.4.1",
        "§30.23"
      ],
      "semantic": "pending",
      "icon": "device",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Observation period · eligibility not yet confirmed",
      "copy_zh_hant": "觀察期・尚未確認資格",
      "detail_en": "Remaining days are an owner-derived estimate with an observation time. Reaching zero locally never grants authority.",
      "detail_zh_hant": "剩餘天數依 owner 資料估算並標示觀測時間；本機倒數歸零不會授權。",
      "action_en": "View requirements",
      "action_zh_hant": "檢視必要條件"
    },
    {
      "id": "device.mature",
      "component": "device",
      "owners": [
        "§4.4.1",
        "§30.23"
      ],
      "semantic": "complete",
      "icon": "device",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Mature device · owner-confirmed scope",
      "copy_zh_hant": "成熟設備・範圍由 owner 確認",
      "detail_en": "High-risk actions still need fresh factors and their own current permission.",
      "detail_zh_hant": "高危操作仍須新鮮因子與各自目前權限。",
      "action_en": "Review action-specific factors",
      "action_zh_hant": "檢視各操作必要因子"
    },
    {
      "id": "device.retired",
      "component": "device",
      "owners": [
        "§9.1",
        "§33.3.4"
      ],
      "semantic": "neutral",
      "icon": "device",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Retired source device · historical record",
      "copy_zh_hant": "已退休來源設備・歷史紀錄",
      "detail_en": "No old login, prekeys or routing permission is restored by this view.",
      "detail_zh_hant": "此畫面不恢復舊登入、預金鑰或投遞權限。",
      "action_en": "View retirement evidence",
      "action_zh_hant": "檢視退休依據"
    },
    {
      "id": "device.uv-unavailable",
      "component": "device",
      "owners": [
        "§33.6.1",
        "§30.23"
      ],
      "semantic": "warning",
      "icon": "key",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Qualified UV unavailable for this action",
      "copy_zh_hant": "此操作缺少合格 UV",
      "detail_en": "Local Phase 3 stays unavailable; no ordinary PIN/polkit/touch-only fallback. Ordinary authorized messaging remains separate.",
      "detail_zh_hant": "本機 Phase 3 維持不可用；不以普通 PIN、polkit 或僅觸摸替代。一般已授權聊天另行判定。",
      "action_en": "View supported recovery paths",
      "action_zh_hant": "檢視已支援恢復途徑"
    },
    {
      "id": "trust.tls-error",
      "component": "trust",
      "owners": [
        "§31",
        "§33.2",
        "§30.21"
      ],
      "semantic": "blocked",
      "icon": "network",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "TLS verification failed",
      "copy_zh_hant": "TLS 驗證失敗",
      "detail_en": "Stop the affected connection. No continue-anyway, alternate trust root or Web fallback.",
      "detail_zh_hant": "停止受影響連線；不提供忽略錯誤、替換信任根或 Web 回退。",
      "action_en": "Inspect the exact origin and error",
      "action_zh_hant": "檢視精確來源與錯誤"
    },
    {
      "id": "trust.crl-expired",
      "component": "trust",
      "owners": [
        "§3.4",
        "§30.21"
      ],
      "semantic": "warning",
      "icon": "layer0-reference-shield",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Server certificate status is no longer current",
      "copy_zh_hant": "伺服器憑證狀態已不再新鮮",
      "detail_en": "Apply the original CRL validity restrictions; do not extend expiry through a friendly badge.",
      "detail_zh_hant": "依原 CRL 有效性規則限制操作；不得用友善徽章延長期限。",
      "action_en": "Inspect Layer-0 details",
      "action_zh_hant": "檢視第零層詳情"
    },
    {
      "id": "trust.shbf-temporary",
      "component": "trust",
      "owners": [
        "§4.5.1",
        "§30.21"
      ],
      "semantic": "warning",
      "icon": "shbf-account-temporary",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Temporary server-hosted backup arrangement",
      "copy_zh_hant": "臨時伺服器託管備份安排",
      "detail_en": "Show the original SHBF scope, ownership and expiry; do not merge account hosting with server eligibility.",
      "detail_zh_hant": "顯示原 SHBF 範圍、所有權與期限；不把帳號託管與伺服器資格混為一談。",
      "action_en": "Review backup arrangement",
      "action_zh_hant": "檢視備份安排"
    },
    {
      "id": "cli.sanitized",
      "component": "cli",
      "owners": [
        "§33.6.4",
        "§30.19.5"
      ],
      "semantic": "neutral",
      "icon": "alert",
      "platforms": [
        "ubuntu-cli"
      ],
      "copy_en": "Unsafe terminal controls were removed; showing plain text",
      "copy_zh_hant": "已移除不安全的終端控制碼，僅顯示純文字",
      "detail_en": "Do not echo raw OSC 52/OSC 8/ESC bytes. Sanitization does not prove content authenticity.",
      "detail_zh_hant": "不得回顯原 OSC 52／OSC 8／ESC 位元組；清洗不證明內容真實。",
      "action_en": "Read inert output",
      "action_zh_hant": "閱讀純文字輸出"
    },
    {
      "id": "cli.metadata-only",
      "component": "cli",
      "owners": [
        "§33.6.4",
        "§30.19.5"
      ],
      "semantic": "warning",
      "icon": "content-private",
      "platforms": [
        "ubuntu-cli"
      ],
      "copy_en": "Plaintext output is unavailable in this mode",
      "copy_zh_hant": "此模式不提供明文輸出",
      "detail_en": "JSON/pipes get only admitted redacted metadata. Use a qualified interactive view or separately confirmed export.",
      "detail_zh_hant": "JSON／管道只取得獲准且去敏的中介資料；請使用合格互動檢視或另行確認匯出。",
      "action_en": "Use interactive view or explicit export",
      "action_zh_hant": "使用互動檢視或明確匯出"
    },
    {
      "id": "cli.capture-limit",
      "component": "cli",
      "owners": [
        "§33.6.4",
        "§30.19.5"
      ],
      "semantic": "neutral",
      "icon": "content-private",
      "platforms": [
        "ubuntu-cli"
      ],
      "copy_en": "Terminal capture prevention is unavailable",
      "copy_zh_hant": "終端無法提供應用層防截取",
      "detail_en": "The terminal/OS/administrator may record visible text. ANSI clearing is not erasure.",
      "detail_zh_hant": "終端、作業系統或管理員可能記錄可見文字；ANSI 清除畫面不等於抹除。",
      "action_en": "Read platform limits",
      "action_zh_hant": "閱讀平臺限制"
    },
    {
      "id": "client.test-only",
      "component": "client",
      "owners": [
        "§31.8",
        "§30.17.1"
      ],
      "semantic": "neutral",
      "icon": "device",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Test only",
      "copy_zh_hant": "僅供演示／測試",
      "detail_en": "Synthetic demonstration only; production admission is denied. The native-looking UI does not grant production eligibility.",
      "detail_zh_hant": "僅供合成演示；禁止生產准入。原生外觀不授予生產資格。",
      "action_en": "Use the isolated test environment",
      "action_zh_hant": "使用隔離測試環境"
    },
    {
      "id": "client.unqualified",
      "component": "client",
      "owners": [
        "§31.8",
        "§30.17.1"
      ],
      "semantic": "warning",
      "icon": "device",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Client release source not yet verified",
      "copy_zh_hant": "客戶端發佈來源尚未確認",
      "detail_en": "No production secret or network operation is admitted. A filename, store icon or platform label is not qualification.",
      "detail_zh_hant": "不準入生產秘密或網路操作；檔名、商店圖示或平臺標籤不構成資格。",
      "action_en": "Inspect release qualification",
      "action_zh_hant": "檢視發佈資格"
    },
    {
      "id": "client.installation-verified",
      "component": "client",
      "owners": [
        "§31.8",
        "§30.17.1"
      ],
      "semantic": "neutral",
      "icon": "device",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Client release verification passed",
      "copy_zh_hant": "客戶端發佈驗證已通過",
      "detail_en": "Only the verified release/install fact is shown. Account permission, current operation admission and device maturity remain separate.",
      "detail_zh_hant": "僅呈現發佈與安裝核驗事實；帳號權限、目前操作準入與設備成熟度仍分開判定。",
      "action_en": "Inspect the admitted action scope",
      "action_zh_hant": "檢視已准入的操作範圍"
    },
    {
      "id": "client.update-required",
      "component": "client",
      "owners": [
        "§31.8",
        "§30.17.1"
      ],
      "semantic": "warning",
      "icon": "recovery",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Security update required for this version",
      "copy_zh_hant": "當前版本需要安全更新",
      "detail_en": "Affected new online or secret operations remain blocked by the authenticated security floor. Retained local reading requires explicit owner permission.",
      "detail_zh_hant": "受影響的新線上或秘密操作依已驗證安全下限阻擋；保留的本機閱讀須有 owner 明確許可。",
      "action_en": "Use the protected update channel",
      "action_zh_hant": "使用受保護更新通道"
    },
    {
      "id": "client.update-rejected",
      "component": "client",
      "owners": [
        "§31.8",
        "§30.17.1"
      ],
      "semantic": "warning",
      "icon": "alert",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Update rejected; not installed",
      "copy_zh_hant": "本次更新已拒絕；未安裝",
      "detail_en": "The offered update was not activated. Preserve protected data and only the still-permitted installed runtime; do not invent tampering or a weaker fallback.",
      "detail_zh_hant": "待更新版本未啟用；保留受保護資料及仍獲准的已安裝版本，不虛構竄改或較弱回退。",
      "action_en": "Inspect the rejected update result",
      "action_zh_hant": "檢視遭拒更新的結果"
    },
    {
      "id": "client.runtime-integrity-blocked",
      "component": "client",
      "owners": [
        "§31.8",
        "§30.17.1"
      ],
      "semantic": "blocked",
      "icon": "alert",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Runtime integrity check failed",
      "copy_zh_hant": "運行環境完整性檢查未通過",
      "detail_en": "The protected owner blocks admission and secret release. There is no continue-anyway, production Web fallback or dismiss-to-enable path.",
      "detail_zh_hant": "受保護 owner 阻擋准入與秘密釋出；不提供忽略繼續、生產 Web 回退或關閉提示後啟用。",
      "action_en": "Use the qualified recovery path",
      "action_zh_hant": "使用合格恢復途徑"
    },
    {
      "id": "client.policy-stale-restricted",
      "component": "client",
      "owners": [
        "§31.8",
        "§30.17.1"
      ],
      "semantic": "warning",
      "icon": "recovery",
      "platforms": [
        "ubuntu-cli",
        "windows",
        "android"
      ],
      "copy_en": "Security metadata unavailable or stale; restricted mode",
      "copy_zh_hant": "安全中繼資料不可用或已過期；目前為受限模式",
      "detail_en": "Apply the affected operation restrictions for V24_UPDATE_POLICY_STALE, V24_UPDATE_FRESHNESS_UNAVAILABLE or V24_UPDATE_TIME_UNAVAILABLE. Re-fetch cannot reset freshness age or automatically relabel an intact installed runtime as tampered.",
      "detail_zh_hant": "依既有政策、鮮度或時間不可用結果限制受影響操作；重新擷取不能重設有效期，也不能自動把完整的已安裝版本標成遭竄改。",
      "action_en": "Use no-chat-key update/recovery; read only if explicitly allowed",
      "action_zh_hant": "使用無聊天金鑰的更新／恢復；僅在明確獲准時閱讀本機資料"
    }
  ],
  "screens": [
    {
      "id": "desktop-workspace",
      "title_en": "Windows workspace & Trust Inspector",
      "title_zh_hant": "Windows 工作區與信任檢查器",
      "svg": "assets/screens/desktop-workspace.svg",
      "png": "assets/screens/desktop-workspace.png",
      "state_ids": [
        "content.group-e2ee",
        "content.sovereign",
        "content.semi-public",
        "service.standard",
        "quote.readonly"
      ],
      "native_evidence": "NOT_EXECUTED (native)"
    },
    {
      "id": "android-journey",
      "title_en": "Android navigation, consent & reply",
      "title_zh_hant": "Android 導覽、同意與回覆",
      "svg": "assets/screens/android-journey.svg",
      "png": "assets/screens/android-journey.png",
      "state_ids": [
        "content.semi-public",
        "consent.required",
        "quote.readonly",
        "device.observation"
      ],
      "native_evidence": "NOT_EXECUTED (native)"
    },
    {
      "id": "login-migration",
      "title_en": "Login & migration without ambiguity",
      "title_zh_hant": "清楚分流的登入與遷移",
      "svg": "assets/screens/login-migration.svg",
      "png": "assets/screens/login-migration.png",
      "state_ids": [
        "login.existing-proof",
        "login.bootstrap",
        "login.result-retrieval",
        "login.expired",
        "migration.history-staging",
        "migration.new-device",
        "migration.cutover-pending",
        "migration.unknown-outbox"
      ],
      "native_evidence": "NOT_EXECUTED (native)"
    },
    {
      "id": "cli-control",
      "title_en": "Ubuntu CLI · four independent axes",
      "title_zh_hant": "Ubuntu CLI・四項獨立狀態",
      "svg": "assets/screens/cli-control.svg",
      "png": "assets/screens/cli-control.png",
      "state_ids": [
        "send.draft-saved",
        "send.backlog",
        "service.recovery",
        "cli.sanitized",
        "cli.metadata-only",
        "cli.capture-limit"
      ],
      "native_evidence": "NOT_EXECUTED (native)"
    },
    {
      "id": "attachment-device",
      "title_en": "Attachments, provenance & device scope",
      "title_zh_hant": "附件、來源與設備範圍",
      "svg": "assets/screens/attachment-device.svg",
      "png": "assets/screens/attachment-device.png",
      "state_ids": [
        "attachment.placeholder",
        "attachment.paused",
        "attachment.text-ready",
        "attachment.unsupported",
        "source.partial-history",
        "export.confirm",
        "device.current",
        "device.mature",
        "device.observation",
        "device.retired",
        "device.uv-unavailable"
      ],
      "native_evidence": "NOT_EXECUTED (native)"
    },
    {
      "id": "control-state-atlas",
      "title_en": "Control states · precise, bounded, honest",
      "title_zh_hant": "控制狀態・精確、有界、誠實",
      "svg": "assets/screens/control-state-atlas.svg",
      "png": "assets/screens/control-state-atlas.png",
      "state_ids": [
        "send.draft-saved",
        "send.witness-pending",
        "send.source-admitted",
        "send.backlog",
        "send.uncertain",
        "service.standard",
        "service.hardened-wait",
        "service.recovery",
        "service.unreachable"
      ],
      "native_evidence": "NOT_EXECUTED (native)"
    }
  ]
} as const;
export type CatalogState = typeof catalog.states[number];
export type CatalogStateId = CatalogState['id'];
