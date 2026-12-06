/* ==========================================================================
   そのアプリにしかない機能大図鑑 (ONLY-IN-APP ATLAS)
   Structured Dataset: 36 Irreplaceable Apps across Microsoft Store,
   Google Play, and App Store + Store Ecosystem Analysis + Quiz Bank
   ========================================================================== */

window.APP_ATLAS_DATA = {
  stores: {
    microsoft: {
      id: "microsoft",
      name: "Microsoft Store",
      shortName: "Microsoft Store",
      platform: "Windows 11 / 10",
      accent: "#0F5C99",
      tint: "#EAF2F9",
      dnaTitle: "OSシェル・描画・ハードウェア制御への直接介入",
      dnaSummary:
        "Win32とUWP/WinUIの二重構造を活かし、ウィンドウ管理・DWM透過・音声セッション分離・DDC/CIモニター制御など、Windowsの振る舞い自体を書き換える拡張が突出",
      signatureApis: ["DWM Composition", "WASAPI Audio Routing", "DDC/CI Hardware Control", "Direct2D / Windows Ink"]
    },
    google: {
      id: "google",
      name: "Google Play",
      shortName: "Google Play",
      platform: "Android",
      accent: "#117A4B",
      tint: "#E8F5EE",
      dnaTitle: "OS深部API開放・ランチャー置換・Linuxネイティブ実行",
      dnaSummary:
        "ホーム画面の差し替え、通知リスナーによる加工、ワイヤレスデバッグ(Shizuku)経由の権限委譲、端末内Linuxなど、スマホを汎用コンピュータ化する生態系",
      signatureApis: ["NotificationListenerService", "Accessibility & Shizuku ADB", "Global Audio Session", "Local File System & Linux Kernel"]
    },
    apple: {
      id: "apple",
      name: "App Store",
      shortName: "App Store",
      platform: "iPhone / iPad",
      accent: "#B8324F",
      tint: "#FBECEF",
      dnaTitle: "専用ハードウェア×Metal×Live Activitiesの垂直統合",
      dnaSummary:
        "Apple Silicon・Metal GPU・LiDAR・Neural Engine・Apple Pencil・HealthKit・Dynamic Islandなど専用ハードとOS体験を最適化し尽くした高密度アプリが揃う",
      signatureApis: ["Metal GPU & Apple Pencil", "LiDAR & Neural Engine", "Live Activities / Dynamic Island", "Core Audio AUv3 & HealthKit"]
    }
  },

  categories: [
    { id: "all", label: "すべて" },
    { id: "system", label: "システム・自動化" },
    { id: "creative", label: "クリエイティブ・表現" },
    { id: "knowledge", label: "知識・ノート・思考" },
    { id: "camera", label: "カメラ・観測・AR" },
    { id: "audio", label: "オーディオ・メディア" },
    { id: "utility", label: "ライフ・ユーティリティ" }
  ],

  apps: [
    /* ===================== MICROSOFT STORE (NO.01 - NO.12) ===================== */
    {
      id: "powertoys",
      code: "NO.01",
      name: "Microsoft PowerToys",
      developer: "Microsoft Corporation",
      store: "microsoft",
      category: "system",
      categoryLabel: "システム・自動化",
      priceType: "free",
      priceLabel: "無料・OSS",
      killerTitle: "FancyZones × Workspaces × OS横断テキスト抽出",
      killerSummary:
        "自由設計のウィンドウ分割「FancyZones」、複数アプリと配置を1クリックで復元する「Workspaces」、画像・動画内の文字をコピーする「Text Extractor」を公式統合",
      whyUnique:
        "サードパーティ製ユーティリティ5〜6本の代わりに、Microsoft公式チームがシェル層へ直接最適化した30種近い上級機能を単一パッケージで提供。レジストリを汚さず、ウルトラワイドの作業空間を図面のように設計できる",
      techMechanism: "Win32低レベルウィンドウフック / Windows OCR API / グローバルキーボードフック",
      vsAlternative:
        "Windows標準のスナップレイアウトは固定パターン中心。PowerToysはモニター毎にピクセル単位のカスタムゾーンを定義でき、Workspacesで業務別の環境を一括起動できる",
      bestFor: "マルチモニター・ウルトラワイド環境で業務モードを切り替えたい開発者・アナリスト",
      rarityScore: 96,
      osDepthScore: 98,
      easeScore: 86,
      tags: ["ウィンドウ管理", "画面OCR", "色抽出", "公式OSS"],
      url: "https://apps.microsoft.com/detail/xp89dcgq3k6vld"
    },
    {
      id: "eartrumpet",
      code: "NO.02",
      name: "EarTrumpet",
      developer: "File-New-Project",
      store: "microsoft",
      category: "audio",
      categoryLabel: "オーディオ・メディア",
      priceType: "free",
      priceLabel: "無料・OSS",
      killerTitle: "アプリ別×出力先別の1クリック独立オーディオミキサー",
      killerSummary:
        "タスクトレイから展開し、「Discordはヘッドセット、Spotifyはスピーカー、ブラウザは音量18%」のようなアプリ単位の音量と出力デバイスを1画面で設定",
      whyUnique:
        "標準の設定画面を何階層も辿らず、オーディオセッション単位で出力先デバイスへ直接移せる。元Windowsオーディオ開発メンバー製で、OS標準と見紛うネイティブな挙動",
      techMechanism: "WASAPI (Windows Audio Session API) / マルチデバイス・セッションルーティング",
      vsAlternative:
        "標準ミキサーはデバイス切替と音量操作が分断されがち。EarTrumpetは全出力デバイスの全アプリを縦に一覧し、ホイール回転だけで微調整できる",
      bestFor: "通話・配信・BGM・ゲームを同時に使い、出力デバイスを頻繁に切り替えるPCユーザー",
      rarityScore: 93,
      osDepthScore: 95,
      easeScore: 96,
      tags: ["音量ミキサー", "出力ルーティング", "配信向け", "タスクトレイ"],
      url: "https://apps.microsoft.com/detail/9nblggh516xp"
    },
    {
      id: "quicklook",
      code: "NO.03",
      name: "QuickLook",
      developer: "Paddy Xu",
      store: "microsoft",
      category: "utility",
      categoryLabel: "ライフ・ユーティリティ",
      priceType: "free",
      priceLabel: "無料・OSS",
      killerTitle: "Spaceキー1発でPSD・PDF・ZIP・コード・3Dを即座に覗き見る",
      killerSummary:
        "エクスプローラーでファイルを選びSpaceキーを押すだけで、アプリを起動せずPDF・PSD・Markdown・圧縮ファイルの中身・動画をフローティング表示",
      whyUnique:
        "macOSのQuick LookをWindowsへ移植し、さらにプラグインでOffice文書・EPUB・Adobe系ファイル・Everything検索結果まで拡張。大量の素材フォルダを矢印キー連打で高速検品できる",
      techMechanism: "UI Automation / Shell Itemフック / 拡張プレビュープラグインエンジン",
      vsAlternative:
        "標準エクスプローラーのプレビューペインはウィンドウ幅を奪い、対応形式も限定的。QuickLookは必要な時だけ中央に大きく表示し、Spaceキーで消える",
      bestFor: "大量の画像・PDF・素材ファイルを毎日仕分けるデザイナー・編集者・事務職",
      rarityScore: 91,
      osDepthScore: 89,
      easeScore: 98,
      tags: ["高速プレビュー", "ファイル検品", "Spaceキー", "プラグイン拡張"],
      url: "https://apps.microsoft.com/detail/9nv4bs3l1h4s"
    },
    {
      id: "translucenttb",
      code: "NO.04",
      name: "TranslucentTB",
      developer: "Charles Milette",
      store: "microsoft",
      category: "system",
      categoryLabel: "システム・自動化",
      priceType: "free",
      priceLabel: "無料・OSS",
      killerTitle: "ウィンドウ状態に動的連動するゼロ負荷タスクバー透過エンジン",
      killerSummary:
        "デスクトップ表示時は完全透明、ウィンドウ最大化時はアクリルぼかし、スタートメニュー展開時はクリアなど、PCの状態に応じてタスクバーの見た目を自動で切り替える",
      whyUnique:
        "OSファイルを書き換えず、WindowsのDWM描画属性だけを数MBのメモリ・ほぼ0%のCPU負荷で動的に制御。視界を広く保ちつつ作業時の視認性も確保する",
      techMechanism: "DWM (Desktop Window Manager) Accent Policy / 動的ウィンドウ状態監視",
      vsAlternative:
        "Windows標準の設定は透過のON/OFFの二択で、完全透明にもできない。TranslucentTBは状態別の質感ルールをミリ秒単位で切り替える",
      bestFor: "デスクトップの美観と大画面の没入感を追求したいWindowsユーザー",
      rarityScore: 90,
      osDepthScore: 94,
      easeScore: 95,
      tags: ["タスクバー透過", "DWM制御", "超軽量", "デスクトップ美学"],
      url: "https://apps.microsoft.com/detail/9pf4kz2vn4w9"
    },
    {
      id: "files-app",
      code: "NO.05",
      name: "Files App",
      developer: "Files Community",
      store: "microsoft",
      category: "utility",
      categoryLabel: "ライフ・ユーティリティ",
      priceType: "paid",
      priceLabel: "買い切り / OSS",
      killerTitle: "カラムビュー×2画面分割×Gitブランチ可視化エクスプローラー",
      killerSummary:
        "macOS風の階層カラム表示と2ペイン比較をネイティブ実装。開発フォルダでは現在のGitブランチ名と変更ファイルの状態をファイル一覧に表示する次世代ファイラー",
      whyUnique:
        "標準エクスプローラーの既定ファイラーとして置き換え可能。カラータグ分類・コマンドパレット・圧縮ファイルの直接閲覧・クラウド同期アイコンまでWinUI 3で統一設計",
      techMechanism: "WinUI 3 / Windows App SDK / LibGit2統合 / Shell Namespace連携",
      vsAlternative:
        "標準エクスプローラーにはカラム表示も2ペインもGitステータス表示もない。ターミナルなしでフォルダ一覧からリポジトリの状態を把握できる",
      bestFor: "深い階層のフォルダや複数のGitプロジェクトを行き来するエンジニア・制作者",
      rarityScore: 92,
      osDepthScore: 91,
      easeScore: 88,
      tags: ["2ペイン", "カラム表示", "Git統合", "Fluent Design"],
      url: "https://apps.microsoft.com/detail/9nghp3dx8hdx"
    },
    {
      id: "microsoft-journal",
      code: "NO.06",
      name: "Microsoft Journal",
      developer: "Microsoft Corporation",
      store: "microsoft",
      category: "knowledge",
      categoryLabel: "知識・ノート・思考",
      priceType: "free",
      priceLabel: "無料",
      killerTitle: "ツール切替ゼロのAIインクジェスチャー＆スクラッチアウト消去",
      killerSummary:
        "書いた文字をペンで塗りつぶすと自動消去(スクラッチアウト)、星印を描くと自動ブックマーク、文章を囲むと投げ縄選択になるペン専用AIノート",
      whyUnique:
        "通常の手書きアプリは「消しゴムボタン→消す→ペンに戻る」と持ち替えが必要。Microsoft Garage製のオンデバイスAIが筆跡とジェスチャーを常時解析するため、思考を止めず書き続けられる",
      techMechanism: "Windows Ink AI認識モデル / ローカル手書きセマンティック解析 / PDF直接注釈",
      vsAlternative:
        "汎用ノートアプリはキーボード前提のUIが多い。Journalはペンだけで完結することに特化し、手書きの箇条書きや見出しをAIが自動で構造化する",
      bestFor: "Surfaceや2-in-1 PCとスタイラスペンで会議メモや論文添削を行うユーザー",
      rarityScore: 94,
      osDepthScore: 92,
      easeScore: 91,
      tags: ["AIインク認識", "スクラッチアウト", "ペン特化", "PDF注釈"],
      url: "https://apps.microsoft.com/detail/9n318r854rhh"
    },
    {
      id: "lively-wallpaper",
      code: "NO.07",
      name: "Lively Wallpaper",
      developer: "rocksdanister",
      store: "microsoft",
      category: "creative",
      categoryLabel: "クリエイティブ・表現",
      priceType: "free",
      priceLabel: "無料・OSS",
      killerTitle: "操作可能なWebアプリ＆GLSLシェーダーをそのまま壁紙化する描画基盤",
      killerSummary:
        "動画に加え、インタラクティブなHTML/Canvas/WebGLシェーダーやYouTube・音楽連動ビジュアライザーをデスクトップ背面で実行。ゲームや最大化アプリの起動時は自動で一時停止し負荷ゼロにする",
      whyUnique:
        "WebView2とGPUアクセラレーションをデスクトップアイコン背面のWorkerWレイヤーへ埋め込む構造。マウスに反応する流体シミュレーションやリアルタイム時計・天気Webを触れる壁紙として動かせる",
      techMechanism: "Win32 WorkerWレイヤー注入 / WebView2 / GLSLシェーダー / フルスクリーン負荷検知",
      vsAlternative:
        "有料のライブ壁紙ソフトと違い、無料・オープンソースで広告なし。自作のHTML/JSファイルをドラッグするだけでインタラクティブ壁紙が動く",
      bestFor: "デスク環境にこだわるクリエイター、自作シェーダーやWeb作品を飾りたい開発者",
      rarityScore: 91,
      osDepthScore: 93,
      easeScore: 92,
      tags: ["インタラクティブ壁紙", "WebGL", "自動一時停止", "無料OSS"],
      url: "https://apps.microsoft.com/detail/9ntm2qc6qws7"
    },
    {
      id: "devtoys",
      code: "NO.08",
      name: "DevToys",
      developer: "Etienne BAUDOUX & Benjamin Titeux",
      store: "microsoft",
      category: "system",
      categoryLabel: "システム・自動化",
      priceType: "free",
      priceLabel: "無料・OSS",
      killerTitle: "クリップボードを自動判別する「Smart Detection」付きオフライン開発工具箱",
      killerSummary:
        "コピーした文字列を解析し「JWT」「Base64」「JSON」などを自動判定して最適なデコーダ・整形器を提案。全30種超の開発ユーティリティを完全オフラインで実行",
      whyUnique:
        "業務上の認証トークン・顧客JSON・秘密鍵を外部の変換サイトへ貼り付ける情報漏洩リスクをなくす。テキスト差分比較、Cron式パース、画像圧縮、色覚多様性シミュレーターも1アプリで完結",
      techMechanism: "クリップボード構文自動推論エンジン / 完全ローカルネイティブ処理 / プラグインSDK",
      vsAlternative:
        "オンライン変換サイトと違い通信や広告待ちがなく、起動と同時にクリップボード内容から最短1クリックで目的のツールへ到達できる",
      bestFor: "セキュリティ要件の厳しい環境で働くソフトウェアエンジニア・インフラ運用者",
      rarityScore: 95,
      osDepthScore: 84,
      easeScore: 97,
      tags: ["Smart Detection", "完全オフライン", "JWT/JSON", "開発者必携"],
      url: "https://apps.microsoft.com/detail/9pgcv4v3bk4w"
    },
    {
      id: "paint-net",
      code: "NO.09",
      name: "paint.net",
      developer: "dotPDN LLC",
      store: "microsoft",
      category: "creative",
      categoryLabel: "クリエイティブ・表現",
      priceType: "paid",
      priceLabel: "買い切り（Store版）",
      killerTitle: "1秒未満起動×数百種のC#コミュニティプラグインによる超軽量レタッチ空間",
      killerSummary:
        "MSペイント並みの起動速度のまま、レイヤー・ブレンドモード・無制限の操作履歴・GPU加速エフェクトを備え、有志製の数百種のプラグインで3D投影や高度な補正まで拡張できる",
      whyUnique:
        "スクリーンショットへの注釈や透過処理のために巨大ソフトを起動する重さを解消しつつ、本格的なグラフィック加工まで1本でカバーする。このバランスは他にない",
      techMechanism: "Direct2D GPUレンダリングパイプライン / .NETプラグインアーキテクチャ",
      vsAlternative:
        "Photoshopほど重く高価でなく、標準ペイントほど貧弱でもない。Microsoft Store版は自動更新とサンドボックス導入で維持管理の手間もない",
      bestFor: "ブログ図解・UIモック修正・透過PNG編集を日常的に行う制作者",
      rarityScore: 88,
      osDepthScore: 86,
      easeScore: 95,
      tags: ["爆速起動", "レイヤー編集", "C#プラグイン", "Direct2D"],
      url: "https://apps.microsoft.com/detail/9nbhcs1lx4r0"
    },
    {
      id: "auto-dark-mode",
      code: "NO.10",
      name: "Auto Dark Mode",
      developer: "Armin Osaj & Samuel Schiegg",
      store: "microsoft",
      category: "system",
      categoryLabel: "システム・自動化",
      priceType: "free",
      priceLabel: "無料・OSS",
      killerTitle: "太陽高度×GPU負荷検知でOSテーマと壁紙を自動オーケストレーション",
      killerSummary:
        "緯度経度から計算した日の出・日の入り時刻に合わせて、Windowsのライト/ダークテーマ、壁紙、マウスカーソル、Officeテーマ、アクセントカラーを一括で自動切替",
      whyUnique:
        "単なるタイマー切替ではなく、「フルスクリーンゲーム中や高GPU負荷時はフレーム落ち防止のため切替を遅延」「バッテリー駆動時だけダークモード」などWindows特化の安全制御を備える",
      techMechanism: "Windowsテーマレジストリ＆DWM通知 / 太陽位置天文計算 / プロセス・GPU稼働監視",
      vsAlternative:
        "macOSやiOSに標準搭載の自動テーマ切替がWindowsにはない。本アプリはその空白を標準以上のカスタマイズ性で埋める",
      bestFor: "日中は明るい画面、夜間は目に優しいダーク画面を自動運用したいPC作業者",
      rarityScore: 89,
      osDepthScore: 93,
      easeScore: 94,
      tags: ["自動ダークモード", "日の出連動", "ゲーム遅延保護", "無料OSS"],
      url: "https://apps.microsoft.com/detail/xp8jk4hzbvf435"
    },
    {
      id: "twinkle-tray",
      code: "NO.11",
      name: "Twinkle Tray",
      developer: "xanderfrangos",
      store: "microsoft",
      category: "utility",
      categoryLabel: "ライフ・ユーティリティ",
      priceType: "free",
      priceLabel: "無料・OSS",
      killerTitle: "DDC/CIプロトコルで外付けモニター群の物理バックライトを一括同期制御",
      killerSummary:
        "外付けディスプレイ本体の物理ボタンに触れず、タスクバーから複数メーカー混在モニターのハードウェア輝度・コントラスト・電源状態をスライダーで同時制御",
      whyUnique:
        "画面に黒い半透明フィルターを被せる擬似調光と違い、DDC/CI信号でモニター内部のバックライト出力自体を下げる。黒の階調を損なわず、消費電力と眼精疲労を減らせる",
      techMechanism: "DDC/CI (Display Data Channel Command Interface) / VCPハードウェア制御 / 時間帯スケジュール",
      vsAlternative:
        "Windows標準で輝度スライダーが出るのはノートPC内蔵画面のみ。Twinkle Trayは全外付けモニターを1本の同期スライダーとホットキーで操作できる",
      bestFor: "デスクトップPCと複数外付けモニターで時間帯ごとに明るさを調整したい人",
      rarityScore: 94,
      osDepthScore: 96,
      easeScore: 95,
      tags: ["DDC/CI", "外付けモニター輝度", "マルチディスプレイ", "ハードウェア制御"],
      url: "https://apps.microsoft.com/detail/9pljwwscttqf"
    },
    {
      id: "hisator-notebook",
      code: "NO.12",
      name: "HisatorNotebook",
      developer: "HisatorNotebook Team",
      store: "microsoft",
      category: "knowledge",
      categoryLabel: "知識・ノート・思考",
      priceType: "freemium",
      priceLabel: "無料 / Pro / Max",
      killerTitle: "マインドマップ×自由ノート×動画編集×OCR分岐オートクリッカー統合空間",
      killerSummary:
        "マインドマップ・自由ノート・PDF・動画編集を2〜4画面分割で同時展開し、APIキー不要のマルチAI(Gemini・ChatGPT・Claude)、画像認識/OCR分岐オートクリッカーまで1アプリに統合",
      whyUnique:
        "ノート・動画編集・デスクトップRPA・マルチAI・縦長ページ自動スクロール→右綴じPDF保存・1文字毎の自動保存とWindowsごみ箱バックアップを同一空間で連携。Windows版とAndroid版(無音カメラ・ICカード読取等)で自動マージ同期も可能",
      techMechanism: "2〜4ペイン分割＋ミニウィンドウ化 / マウスジェスチャー / OCR＆画像認識カード型RPA / 自動マージ同期",
      vsAlternative:
        "通常はノートアプリ・動画編集ソフト・自動化ツール・AIチャット・試験対策アプリを5つ以上行き来する。思考からリサーチ・自動化・資料化まで1画面で完結する",
      bestFor: "調べもの・図解ノート・自動化・資格勉強を1つのワークスペースへ集約したい人",
      rarityScore: 97,
      osDepthScore: 93,
      easeScore: 90,
      tags: ["マインドマップ×動画", "APIキー不要AI", "OCRオートクリッカー", "Windows/Android"],
      url: "https://hisator-notebook.com/",
      featuredPartner: true
    },

    /* ===================== GOOGLE PLAY (NO.13 - NO.24) ===================== */
    {
      id: "tasker",
      code: "NO.13",
      name: "Tasker",
      developer: "joaomgcd",
      store: "google",
      category: "system",
      categoryLabel: "システム・自動化",
      priceType: "paid",
      priceLabel: "買い切り",
      killerTitle: "350種超のOSイベント駆動＆自作自動化を独立APKアプリとして書き出し",
      killerSummary:
        "Wi-Fi基地局・NFC・Bluetooth・通知内容・加速度・画面状態など数百種のトリガーでOS深部を自動制御。自作フローを単体のAndroidアプリ(APK)へ変換するApp Factoryも搭載",
      whyUnique:
        "定型作業の簡略化にとどまらず、システム設定・ADB WiFiコマンド・カスタムUIシーン生成・HTTP API連携までスマホ単体でプログラミングできる。OSの振る舞いを自分用に再設計できる",
      techMechanism: "Android BroadcastReceiver網羅 / ADB WiFi権限連携 / 独自Scene UI / APKコンパイル出力",
      vsAlternative:
        "iOSのショートカットでは不可能なバックグラウンド自動実行・UI要素の自動操作・通知内容による条件分岐・システム設定の深い書き換えを制限なく組める",
      bestFor: "スマートフォンを自分の生活リズムに合わせて細かく自動最適化したいパワーユーザー",
      rarityScore: 99,
      osDepthScore: 100,
      easeScore: 62,
      tags: ["最強自動化", "APK書き出し", "350種アクション", "ADB連携"],
      url: "https://play.google.com/store/apps/details?id=net.dinglisch.android.taskerm"
    },
    {
      id: "shizuku",
      code: "NO.14",
      name: "Shizuku",
      developer: "RikkaApps",
      store: "google",
      category: "system",
      categoryLabel: "システム・自動化",
      priceType: "free",
      priceLabel: "無料・OSS",
      killerTitle: "非RootのままシステムAPI権限を他アプリへ安全に橋渡しするADB仲介基盤",
      killerSummary:
        "Android標準のワイヤレスデバッグでPCなしに起動し、Root化せずに対応アプリへシステムレベルのAPI(アプリ凍結・権限詳細管理・解像度制御など)を開放",
      whyUnique:
        "保証やセキュリティを損なうRoot化なしで高度なシステム管理アプリを動かす「現代Androidの秘密鍵」。1度プロセスを立ち上げれば、複数アプリが標準Binder IPC経由で高速かつ安全にシステムAPIを呼び出せる",
      techMechanism: "Android Binder IPC / Wireless ADBデバッグ権限ブローカー",
      vsAlternative:
        "従来のADBコマンドは毎回PC接続とCLI入力が必要だった。Shizukuはスマホ単体で常駐仲介層を構築し、GUIアプリからネイティブ速度で特権APIを実行できる",
      bestFor: "Root化せずにAndroidのシステム管理・不要アプリ凍結・高度なカスタマイズを行いたい人",
      rarityScore: 98,
      osDepthScore: 99,
      easeScore: 72,
      tags: ["非Root特権API", "ワイヤレスADB", "システム基盤", "OSS"],
      url: "https://play.google.com/store/apps/details?id=moe.shizuku.privileged.api"
    },
    {
      id: "niagara-launcher",
      code: "NO.15",
      name: "Niagara Launcher",
      developer: "Peter Huber",
      store: "google",
      category: "utility",
      categoryLabel: "ライフ・ユーティリティ",
      priceType: "freemium",
      priceLabel: "無料 / Pro",
      killerTitle: "親指1本で全アプリが波打つアルファベット軸＆ホーム直結インライン通知",
      killerSummary:
        "画面端のアルファベット帯を親指でなぞるとアプリアイコンが波のように展開。未読メッセージはアプリを開かず、ホーム画面のアイコン横で内容確認から返信まで完結",
      whyUnique:
        "アイコンを格子状に並べてページをめくる15年来の常識を覆し、大画面スマホでも片手操作を実現。通知のノイズを抑え、必要な連絡だけを最短で処理できる",
      techMechanism: "Android Home Launcher置換 / NotificationListenerインライン返信 / 適応型優先度アルゴリズム",
      vsAlternative:
        "他OSではホーム画面の操作構造自体を変更できない。Niagaraはホーム画面・通知管理・カレンダー確認を1本の縦軸フローへ再構築している",
      bestFor: "大画面スマホを片手で操り、デジタル断捨離と操作速度を両立したい人",
      rarityScore: 93,
      osDepthScore: 90,
      easeScore: 96,
      tags: ["片手操作UI", "ランチャー置換", "インライン通知", "ミニマル設計"],
      url: "https://play.google.com/store/apps/details?id=bitpit.launcher"
    },
    {
      id: "termux",
      code: "NO.16",
      name: "Termux",
      developer: "Fredrik Fornwall / Termux",
      store: "google",
      category: "system",
      categoryLabel: "システム・自動化",
      priceType: "free",
      priceLabel: "無料・OSS",
      killerTitle: "スマホ内部で本物のLinuxパッケージ＆コンパイラが動くネイティブ端末",
      killerSummary:
        "APTベースのパッケージ管理でPython・Node.js・Git・FFmpeg・OpenSSH・Rust・NeovimをARMネイティブで導入し、スマホ上でローカルサーバーや本格スクリプトを実行",
      whyUnique:
        "リモートSSH接続だけの端末アプリではなく、AndroidのLinuxカーネル上で直接動くユーザーランド環境。アドオン(Termux:API)併用で、シェルコマンド1行でGPS・カメラ・バイブ・音声読み上げまで操作できる",
      techMechanism: "Android Linuxカーネル直結ユーザーランド / APTパッケージリポジトリ / Termux:APIブリッジ",
      vsAlternative:
        "Web版やサンドボックス制限下の簡易シェルと違い、本物のバイナリ実行・ポート開放・SSHデーモン常駐・Git開発環境がオフラインで完結する",
      bestFor: "出先でもスマホだけでサーバー保守・Python自動化・動画エンコード・Git運用をしたい技術者",
      rarityScore: 97,
      osDepthScore: 98,
      easeScore: 68,
      tags: ["Linux環境", "Python/Node/FFmpeg", "SSHサーバー", "完全無料OSS"],
      url: "https://play.google.com/store/apps/details?id=com.termux"
    },
    {
      id: "macrodroid",
      code: "NO.17",
      name: "MacroDroid",
      developer: "ArloSoft",
      store: "google",
      category: "system",
      categoryLabel: "システム・自動化",
      priceType: "freemium",
      priceLabel: "無料 / Pro買い切り",
      killerTitle: "3ブロック視覚自動化＆世界中の実践マクロを1タップ導入できる共有庫",
      killerSummary:
        "「トリガー(きっかけ)×アクション(実行)×条件(制約)」の3色ブロックで自動化を組み立てる。音量ボタン長押し割当、画面常時オン、フローティング起動ボタン、OCR画面判定までノーコードで構築",
      whyUnique:
        "Taskerに迫るOS深部の制御力を持ちつつ、プログラミング知識なしで5分で実用マクロが組める。アプリ内の共有テンプレート庫から世界中のレシピを検索・改造してすぐ使える",
      techMechanism: "Androidアクセシビリティ＆センサー監視 / 画面テキスト認識 / コミュニティレシピ同期",
      vsAlternative:
        "IFTTTのようなクラウド遅延がなく、端末内でミリ秒応答する。画面上の任意位置に自作のフローティング実行ボタンを置くなど、Android固有の操作も簡単",
      bestFor: "難しいスクリプトは書きたくないが、スマホの面倒な操作を徹底的に自動化したい人",
      rarityScore: 92,
      osDepthScore: 94,
      easeScore: 91,
      tags: ["ノーコード自動化", "レシピ共有庫", "フローティングボタン", "ローカル即応"],
      url: "https://play.google.com/store/apps/details?id=com.arlosoft.macrodroid"
    },
    {
      id: "wavelet",
      code: "NO.18",
      name: "Wavelet",
      developer: "pittvandewitt",
      store: "google",
      category: "audio",
      categoryLabel: "オーディオ・メディア",
      priceType: "freemium",
      priceLabel: "無料 / Pro買い切り",
      killerTitle: "3,000機種超のイヤホン実測値「AutoEq」で端末全体の音質を自動補正",
      killerSummary:
        "接続中のイヤホン・ヘッドホンの機種名を選ぶだけで、音響測定データベース(AutoEq)に基づく補正カーブを自動適用。Spotify・YouTube・ゲームなど端末全体の音をスタジオ基準へ整える",
      whyUnique:
        "特定の音楽アプリ内だけで効くイコライザーではなく、Androidのグローバルオーディオセッションに常駐して介入する。接続デバイスごとの補正プロファイルを自動で切り替え、高価なイヤホンへの買い替えに匹敵する解像感の変化をもたらす",
      techMechanism: "Android DynamicsProcessing API / AutoEq実測周波数応答データベース / デバイス自動切替",
      vsAlternative:
        "システム全体の音を機種別の実測逆特性で自動補正する機能は、他のモバイルOSでは制限が強い。Wavelet固有の体験",
      bestFor: "手持ちのワイヤレスイヤホンやヘッドホンの音質を引き出したい音楽好き",
      rarityScore: 95,
      osDepthScore: 92,
      easeScore: 93,
      tags: ["AutoEq補正", "3000機種対応", "OS全体音質改善", "Bluetooth自動切替"],
      url: "https://play.google.com/store/apps/details?id=com.pittvandewitt.wavelet"
    },
    {
      id: "kde-connect",
      code: "NO.19",
      name: "KDE Connect",
      developer: "KDE Community",
      store: "google",
      category: "utility",
      categoryLabel: "ライフ・ユーティリティ",
      priceType: "free",
      priceLabel: "無料・OSS",
      killerTitle: "OSの壁を超える双方向クリップボード・タッチパッド・PC任意コマンド遠隔起動",
      killerSummary:
        "同一Wi-Fi上のWindows/Linux/Macと連携し、スマホをワイヤレスマウス兼プレゼンリモコンにする。クリップボード双方向同期、着信時のPC自動ミュート、登録したPCシェルスクリプトのワンタップ遠隔実行まで可能",
      whyUnique:
        "Appleの「連係機能」は同一メーカー機器内に閉じるが、KDE ConnectはAndroid×Windows×Linuxの垣根を取り払う。広告・アカウント登録・クラウド経由なしでLAN内を暗号化通信するため高速で安全",
      techMechanism: "LAN内TLS暗号化ピアツーピア通信 / HIDタッチパッド入力 / カスタムコマンド実行フック",
      vsAlternative:
        "Microsoftの「スマートフォン連携」でも届かない、PCの任意コマンドのワンタップ実行、Linuxデスクトップとの完全統合、双方向ファイル即送信をこなす",
      bestFor: "AndroidスマホとWindows/Linux PCを行き来し、ケーブルレスで一体化させたいユーザー",
      rarityScore: 94,
      osDepthScore: 91,
      easeScore: 90,
      tags: ["PC完全連携", "遠隔コマンド", "双方向クリップボード", "完全無料OSS"],
      url: "https://play.google.com/store/apps/details?id=org.kde.kdeconnect_tp"
    },
    {
      id: "phyphox",
      code: "NO.20",
      name: "phyphox",
      developer: "RWTH Aachen University",
      store: "google",
      category: "camera",
      categoryLabel: "カメラ・観測・AR",
      priceType: "free",
      priceLabel: "無料・大学開発",
      killerTitle: "スマホ内蔵センサー群をミリ秒単位の物理実験装置へ変える生データ計測室",
      killerSummary:
        "加速度・ジャイロ・磁力・気圧・照度・マイクの生波形をリアルタイム可視化。振り子周期、エレベーターの加速度、ドップラー効果、音速測定、ソナー測距を実行でき、PCブラウザから遠隔操作とCSV書き出しも可能",
      whyUnique:
        "ドイツのアーヘン工科大学物理学研究所が開発。通常のスマホアプリが隠すセンサーの物理量RAWデータを科学実験プロトコルとして直接開放し、Webエディタで作った独自実験をQRコードで読み込んで実行できる",
      techMechanism: "Android SensorManager RAWサンプリング / FFT音響解析 / ローカルHTTP遠隔モニターサーバー",
      vsAlternative:
        "単なる水準器や騒音計とは次元が異なり、「2台のスマホ間で音速を測る」「回転するスマホから遠心加速度を算出する」といった大学物理実験がポケット1台で完結する",
      bestFor: "理科・物理教育者、ハードウェア好き、身近な現象を数値で確かめたい人",
      rarityScore: 96,
      osDepthScore: 94,
      easeScore: 89,
      tags: ["物理実験室", "センサーRAW解析", "PC遠隔モニター", "大学公式無料"],
      url: "https://play.google.com/store/apps/details?id=de.rwth_aachen.phyphox"
    },
    {
      id: "photopills",
      code: "NO.21",
      name: "PhotoPills",
      developer: "PhotoPills",
      store: "google",
      category: "camera",
      categoryLabel: "カメラ・観測・AR",
      priceType: "paid",
      priceLabel: "買い切り",
      killerTitle: "太陽・満月・天の川の未来軌道を現地実景へミリ単位投影する撮影計画AR",
      killerSummary:
        "地球上の任意の座標と未来の日時を指定し、太陽・月・銀河中心(天の川)が昇り沈む角度を計算。現地でカメラを向ければ、AR映像上で「何時何分にこの山頂へ満月が重なるか」を実景に重ねて検証できる",
      whyUnique:
        "星空観察アプリにとどまらず、「ダイヤモンド富士」や「灯台の上に立つ天の川」を偶然でなく計算で撮るための写真家向けツール。星が点像に写るNPFルール露光計算・タイムラプス設計・被写界深度まで一気通貫",
      techMechanism: "精密天体暦エンジン / 地形標高データ×磁気センサーARオーバーレイ / 光学計算ツール群",
      vsAlternative:
        "一般の星座アプリは「今どこに星があるか」を見るだけ。PhotoPillsは被写体と太陽・月が一直線に重なる未来の日時を逆算検索できる",
      bestFor: "風景・星景・建築写真を緻密な計算で撮りたいフォトグラファー",
      rarityScore: 95,
      osDepthScore: 85,
      easeScore: 80,
      tags: ["天体撮影AR", "満月・天の川逆算", "NPF露光計算", "写真家必携"],
      url: "https://play.google.com/store/apps/details?id=com.photopills.android.photopills"
    },
    {
      id: "foldersync",
      code: "NO.22",
      name: "FolderSync",
      developer: "Tacit Dynamics",
      store: "google",
      category: "utility",
      categoryLabel: "ライフ・ユーティリティ",
      priceType: "freemium",
      priceLabel: "無料 / Pro買い切り",
      killerTitle: "20種超のクラウド＆自宅NAS・SFTPとローカルフォルダを完全双方向自動同期",
      killerSummary:
        "Google Drive・OneDrive・Dropbox・Amazon S3・自宅NAS(SMB)・SFTP・WebDAVを横断し、Android内の任意フォルダ(カメラRAW・Obsidian保管庫・録音等)を指定条件で自動ミラーリング",
      whyUnique:
        "アプリ個別のクラウド同期に縛られず、ローカルファイルシステムを直接操れるAndroidの特権を活かす。「自宅Wi-Fi接続かつ充電中のみ、深夜2時にNASへ差分バックアップ」のような業務サーバー級の同期ポリシーを組める",
      techMechanism: "Androidストレージ全権限アクセス / マルチプロトコル(SMB3/SFTP/WebDAV/S3)差分同期エンジン",
      vsAlternative:
        "公式クラウドアプリは写真の一方通行アップロードのみの場合が多い。FolderSyncは任意のローカルフォルダを双方向・フィルタ付き・即時変更検知で同期する",
      bestFor: "自宅NAS運用者、Obsidianなどローカルファイル中心のワークフローをスマホと同期したい人",
      rarityScore: 94,
      osDepthScore: 95,
      easeScore: 84,
      tags: ["双方向同期", "自宅NAS/SMB", "SFTP/WebDAV", "自動バックアップ"],
      url: "https://play.google.com/store/apps/details?id=dk.tacit.android.foldersync.lite"
    },
    {
      id: "sd-maid-se",
      code: "NO.23",
      name: "SD Maid SE",
      developer: "darken",
      store: "google",
      category: "system",
      categoryLabel: "システム・自動化",
      priceType: "freemium",
      priceLabel: "無料 / Pro（OSS）",
      killerTitle: "削除済みアプリの孤立残骸（CorpseFinder）を論理追跡する精密クリーナー",
      killerSummary:
        "アンインストール後もストレージに残る孤立フォルダや隠しキャッシュを、精密データベースとShizuku連携で特定。必要な個人データには触れず残骸だけを安全に清掃",
      whyUnique:
        "偽クリーナーが溢れる中、ソースコードを公開し、アンインストール済みパッケージと紐づかない残骸を論理的に特定するCorpseFinder機能はAndroidメンテナンスの代名詞",
      techMechanism: "パッケージ残骸ヒューリスティック照合 / Shizuku & アクセシビリティ自動化 / 重複ファイルハッシュ検出",
      vsAlternative:
        "OS標準のストレージ清掃で消えない孤立ディレクトリ・空フォルダ・アプリ個別キャッシュを、透明性の高いオープンソース挙動で一括清掃できる",
      bestFor: "長期間Android端末を使い込み、ストレージに溜まったゴミを論理的に掃除したい人",
      rarityScore: 91,
      osDepthScore: 94,
      easeScore: 88,
      tags: ["CorpseFinder", "残骸除去", "Shizuku対応", "透明OSS"],
      url: "https://play.google.com/store/apps/details?id=eu.darken.sdmse"
    },
    {
      id: "buzzkill",
      code: "NO.24",
      name: "BuzzKill",
      developer: "Sam Ruston",
      store: "google",
      category: "utility",
      categoryLabel: "ライフ・ユーティリティ",
      priceType: "paid",
      priceLabel: "買い切り",
      killerTitle: "「連続通知の5分クールダウン」など自然言語ルールで操る完全オフライン通知壁",
      killerSummary:
        "「同じ相手から連投が来たら最初の1回だけ鳴らして5分黙らせる」「『緊急』を含む通知だけ独自バイブ＆リマインド」「不要な通知は自動既読・自動削除」といった通知ルールを文章感覚で作成",
      whyUnique:
        "通知という機微な個人データを扱うため、インターネット通信権限を一切要求しないプライバシー設計。Androidの通知リスナーAPIをUIで開放した、集中力を守るアプリ",
      techMechanism: "Android NotificationListenerService / 通信権限ゼロの完全ローカルルールエンジン",
      vsAlternative:
        "OS標準の通知設定はアプリ単位のON/OFF程度。BuzzKillは送信者・本文キーワード・時間帯・連投頻度で通知を細かく加工できる",
      bestFor: "グループチャットの通知連投に疲れている人、重要な連絡だけ見逃したくない人",
      rarityScore: 96,
      osDepthScore: 93,
      easeScore: 95,
      tags: ["通知連投抑制", "自然言語ルール", "通信権限ゼロ", "集中力防衛"],
      url: "https://play.google.com/store/apps/details?id=com.samruston.buzzkill"
    },

    /* ===================== APP STORE (NO.25 - NO.36) ===================== */
    {
      id: "procreate",
      code: "NO.25",
      name: "Procreate",
      developer: "Savage Interactive Pty Ltd",
      store: "apple",
      category: "creative",
      categoryLabel: "クリエイティブ・表現",
      priceType: "paid",
      priceLabel: "買い切り（iPad）",
      killerTitle: "Valkyrieエンジン×QuickShape×自動タイムラプスによるiPad特化描画体験",
      killerSummary:
        "手描きの円や直線をペン先を少し止めるだけで幾何学図形へスナップする「QuickShape」、全描画工程を劣化なく自動録画するタイムラプス書き出し、3Dモデル直接ペイントを120fpsで実行",
      whyUnique:
        "サブスクが主流のクリエイティブ業界で買い切りを貫き、iPadのMetal GPUとApple Pencil Proのバレルロール・スクイーズ・ホバーに最適化。指とペンだけのジェスチャー体系は「iPadを買う理由そのもの」と呼ばれる",
      techMechanism: "独自Metal 120fps Valkyrieグラフィックスエンジン / Apple Pencil Pro触覚・傾き・回転API",
      vsAlternative:
        "クロスプラットフォーム製イラストソフトと比べUIの無駄がなく、画面の95%以上をキャンバスに充て、商業イラストからアニメーションまで単体で完結する",
      bestFor: "iPadとApple Pencilで直感的にイラスト・デザイン・コンセプトアートを描きたい創作者",
      rarityScore: 97,
      osDepthScore: 97,
      easeScore: 93,
      tags: ["QuickShape", "Metal 120fps", "自動タイムラプス", "買い切り"],
      url: "https://apps.apple.com/jp/app/procreate/id425073498"
    },
    {
      id: "halide-mark-ii",
      code: "NO.26",
      name: "Halide Mark II",
      developer: "Lux Optics Incorporated",
      store: "apple",
      category: "camera",
      categoryLabel: "カメラ・観測・AR",
      priceType: "freemium",
      priceLabel: "サブスク / 買い切り",
      killerTitle: "AI過剰補正を完全バイパスする「Process Zero」＆プロ仕様MFピーキング",
      killerSummary:
        "iPhone標準カメラが自動適用する強いシャープネスやHDR合成を切り離し、センサーの自然な光と微細な粒子感を12MP RAW/DNGへ記録する「Process Zero」を搭載",
      whyUnique:
        "現代スマホ写真の過剰なAI補正に違和感を覚える写真家向けに、Appleのカメラパイプライン深部へ独自にアクセスして実現。波形ヒストグラム・ゼブラ表示・フォーカスピーキング・LiDAR深度マップ撮影も備える",
      techMechanism: "AVFoundation RAWセンサー直読みパイプライン / Metalリアルタイムフォーカスピーキング / LiDAR深度取得",
      vsAlternative:
        "標準カメラや一般フィルターアプリはAI加工後の画像にフィルターを乗せるだけ。HalideはAI加工前の生データ段階から光学的に自然な描写を設計している",
      bestFor: "iPhoneをレンジファインダーカメラのように操り、フィルム調の自然な階調を撮りたい人",
      rarityScore: 96,
      osDepthScore: 95,
      easeScore: 87,
      tags: ["Process Zero", "非AIナチュラルRAW", "フォーカスピーキング", "写真家設計"],
      url: "https://apps.apple.com/jp/app/halide-mark-ii-%E3%83%97%E3%83%AD%E3%82%AB%E3%83%A1%E3%83%A9/id885697368"
    },
    {
      id: "lumafusion",
      code: "NO.27",
      name: "LumaFusion",
      developer: "Luma Touch LLC",
      store: "apple",
      category: "audio",
      categoryLabel: "オーディオ・メディア",
      priceType: "paid",
      priceLabel: "買い切り",
      killerTitle: "6映像×6音声トラック＆外部SSD直接編集をiPad/iPhoneで60fps駆動",
      killerSummary:
        "モバイル端末上で最大6系統の4K映像トラックと6系統の音声トラックを磁力タイムラインで同時編集。外部USB-C SSD内の素材を本体へコピーせず直接編集でき、Final Cut Pro向けXML書き出しにも対応",
      whyUnique:
        "Apple Silicon(Mシリーズ/Aシリーズ)の専用メディアエンジンに最適化。プロ現場のマルチカム編集・LUTカラーグレーディング・キーフレームアニメーション・自動オーディオダッキングを買い切り価格でモバイル完結させた",
      techMechanism: "Apple Silicon Media Engine / Metalリアルタイム合成 / 外部USB-Cドライブ直接I/O",
      vsAlternative:
        "SNS向け簡易動画アプリと違う本格的なノンリニア編集(NLE)構造を持ちつつ、タッチとトラックパッド双方でデスクトップ以上に軽快",
      bestFor: "iPadやiPhoneだけでYouTube・ドキュメンタリー・商用動画制作を完結させたい映像制作者",
      rarityScore: 93,
      osDepthScore: 94,
      easeScore: 84,
      tags: ["6+6マルチトラック", "SSD直接編集", "FCP XML出力", "プロNLE"],
      url: "https://apps.apple.com/jp/app/lumafusion/id1062022008"
    },
    {
      id: "spectre-camera",
      code: "NO.28",
      name: "Spectre Camera",
      developer: "Lux Optics Incorporated",
      store: "apple",
      category: "camera",
      categoryLabel: "カメラ・観測・AR",
      priceType: "paid",
      priceLabel: "買い切り",
      killerTitle: "三脚不要・AI手ブレ補正による手持ち長時間露光＆「観光地の人混み消去」",
      killerSummary:
        "数秒間の数百フレームをNeural Engineでリアルタイムに位置合わせ合成し、三脚なしで滝の絹糸表現や夜景の光跡を撮影。動き続ける歩行者だけをAIが自動消去し、無人の街並みを生成する",
      whyUnique:
        "Appleの機械学習エンジンと手ブレ補正にLive Photos形式を掛け合わせた計算写真の傑作。撮影後にLive Photosから「露光途中のベストな瞬間」を選び直して静止画化できる",
      techMechanism: "Apple Neural Engineリアルタイムフレーム整合 / 動体除去AI / Live Photos非破壊出力",
      vsAlternative:
        "一眼レフ・三脚・NDフィルター・PCのPhotoshopスタック処理が必要だった「人混み消去」と「手持ちスローシャッター」を、ポケットから取り出して3秒で完結させる",
      bestFor: "旅行先の混雑した名所を無人で撮りたい人、三脚なしで夜景の光跡を撮りたい人",
      rarityScore: 95,
      osDepthScore: 93,
      easeScore: 96,
      tags: ["人混みAI消去", "手持ち長時間露光", "Neural Engine", "App of the Year"],
      url: "https://apps.apple.com/jp/app/spectre-%E3%82%AB%E3%83%A1%E3%83%A9/id1450074595"
    },
    {
      id: "polycam",
      code: "NO.29",
      name: "Polycam",
      developer: "Polycam Inc.",
      store: "apple",
      category: "camera",
      categoryLabel: "カメラ・観測・AR",
      priceType: "freemium",
      priceLabel: "無料 / Pro",
      killerTitle: "Apple LiDAR直結・歩いて撮るだけで部屋丸ごと寸法付き3D＆間取り図化",
      killerSummary:
        "iPhone/iPad Pro内蔵のLiDAR測距とフォトグラメトリ、3D Gaussian Splattingを統合。室内を歩くだけでリアルタイムに3Dメッシュを構築し、寸法入り間取り図(Room Mode)まで自動出力",
      whyUnique:
        "数百万円規模の業務用3Dレーザースキャナーが必要だった空間計測を、LiDARとRoomPlan APIの活用で手のひらサイズにした。生成したUSDZ・OBJ・GLTF・DXFデータはBlenderやCAD・ARプレビューへそのまま渡せる",
      techMechanism: "Apple LiDAR Scanner / ARKit RoomPlan API / 3D Gaussian Splatting再構成",
      vsAlternative:
        "写真だけの3D化と違い、LiDARで実寸の距離を直接測るため、引っ越し時の家具配置検討や建築現場の現況把握に使える実用精度を数分で得られる",
      bestFor: "建築・インテリア設計、引っ越し準備、3DCG・ゲーム背景制作者、文化財アーカイブ関係者",
      rarityScore: 96,
      osDepthScore: 98,
      easeScore: 91,
      tags: ["LiDAR 3Dスキャン", "自動間取り図", "Gaussian Splatting", "CAD/USDZ出力"],
      url: "https://apps.apple.com/jp/app/polycam-3d%E3%82%B9%E3%82%AD%E3%83%A3%E3%83%8A%E3%83%BC-lidar-360/id1532482376"
    },
    {
      id: "flighty",
      code: "NO.30",
      name: "Flighty",
      developer: "Flighty Inc.",
      store: "apple",
      category: "utility",
      categoryLabel: "ライフ・ユーティリティ",
      priceType: "freemium",
      priceLabel: "無料 / Pro",
      killerTitle: "管制データ直結「航空会社より最大60分早く遅延を予知する」フライトレーダー",
      killerSummary:
        "FAA・Eurocontrolの航空管制データと、搭乗機体の25時間前からの移動履歴(Where's My Plane?)を追跡。航空会社の公式アナウンスより先に遅延原因を察知し、Dynamic IslandとLive Activitiesでカウントダウンを常時表示",
      whyUnique:
        "「前の便が遅れれば次の便も遅れる」という機体番号単位の連鎖遅延モデルに加え、機内Wi-Fiがなくても衛星GPSで現在地を表示。Apple Design Award受賞の触覚的UIとフライトパスポート記録も備える",
      techMechanism: "FAA/Eurocontrol管制テレメトリ / Live Activities & Dynamic Island / オフラインGPS予測",
      vsAlternative:
        "航空会社公式アプリは遅延確定まで通知が遅れがち。Flightyは管制システム側の遅れや使用機材変更を最速で検知し、乗り継ぎリスクや代替便確認に先手を打てる",
      bestFor: "出張・海外旅行が多いビジネスパーソン、飛行機移動の不安と待ち時間を減らしたい旅人",
      rarityScore: 97,
      osDepthScore: 92,
      easeScore: 96,
      tags: ["遅延最速予知", "Dynamic Island", "機体追跡", "Apple Design Award"],
      url: "https://apps.apple.com/jp/app/flighty-%E3%83%95%E3%83%A9%E3%82%A4%E3%83%88%E3%83%88%E3%83%A9%E3%83%83%E3%82%AB%E3%83%BC/id1358823008"
    },
    {
      id: "things-3",
      code: "NO.31",
      name: "Things 3",
      developer: "Cultured Code GmbH & Co. KG",
      store: "apple",
      category: "knowledge",
      categoryLabel: "知識・ノート・思考",
      priceType: "paid",
      priceLabel: "買い切り",
      killerTitle: "隙間に落として生み出す「Magic Plus」＆静謐を極めたApple専用タスク空間",
      killerSummary:
        "右下の「＋」ボタンをドラッグしてリストの任意の隙間へドロップすると、その位置に新規タスクや見出しが生成される「Magic Plus」を搭載。iPhone・iPad・Mac・Apple Watch間で瞬時かつ無音に同期",
      whyUnique:
        "Web技術やクロスプラットフォーム枠組みを使わず、Apple製デバイス専用のネイティブコードで設計。アニメーションの物理法則・余白・キーボードショートカットの完成度は「ソフトウェア工芸品」と称され、タスク管理の心理的抵抗を消す",
      techMechanism: "100% AppleネイティブUIKit/SwiftUI物理アニメーション / 独自高速Things Cloud同期",
      vsAlternative:
        "多機能すぎて管理自体が仕事になるタスク管理ツールの対極。「今日」「いつでも」「いつか」だけの構造と手触りの良さで、毎日開きたくなる",
      bestFor: "雑音のない画面で個人のプロジェクトと日々の実行リズムを整えたいAppleユーザー",
      rarityScore: 92,
      osDepthScore: 90,
      easeScore: 98,
      tags: ["Magic Plus", "Apple Design Award", "完全ネイティブ", "買い切り"],
      url: "https://apps.apple.com/jp/app/things-3/id904237743"
    },
    {
      id: "drafts",
      code: "NO.32",
      name: "Drafts",
      developer: "Agile Tortoise",
      store: "apple",
      category: "knowledge",
      categoryLabel: "知識・ノート・思考",
      priceType: "freemium",
      priceLabel: "無料 / Pro",
      killerTitle: "起動0.2秒の白紙キャプチャ＆あらゆるアプリへ分岐送信するテキスト司令塔",
      killerSummary:
        "開くとカーソルが点滅する真っ白な入力画面に思考をすぐ書き出し、後から1タップのアクションでNotion・Obsidian・メール・カレンダー・Slack・ショートカット・Webhookへ振り分け送信",
      whyUnique:
        "「メールか、メモか、Todoか」と保存先で迷う数秒で閃きは消える。Draftsはすべてのテキストの出発点(Where Text Starts)を担い、JavaScriptで書けるアクション機構でiPhone・Apple Watch音声入力からMac自動化までを一本化する",
      techMechanism: "瞬間起動テキストキャプチャ / JavaScriptカスタムアクションエンジン / Apple Watchコンプリケーション音声直結",
      vsAlternative:
        "標準メモやNotionはフォルダ選択や起動待ちで思考が途切れる。Draftsは書く行為と整理・送信を分離し、入力の初速を最大化する",
      bestFor: "アイデア・議事録・タスクを逃さず捕獲し、複数ツールへ素早く振り分けたい執筆者・企画職",
      rarityScore: 95,
      osDepthScore: 91,
      easeScore: 89,
      tags: ["0.2秒即入力", "JSアクション分岐", "テキストハブ", "Apple Watch連携"],
      url: "https://apps.apple.com/jp/app/drafts/id1236254471"
    },
    {
      id: "loopy-pro",
      code: "NO.33",
      name: "Loopy Pro",
      developer: "A Tasty Pixel",
      store: "apple",
      category: "audio",
      categoryLabel: "オーディオ・メディア",
      priceType: "freemium",
      priceLabel: "無料試用 / 買い切り更新",
      killerTitle: "自由設計の円形ルーパー＆AUv3プラグイン統合ライブ演奏ステーション",
      killerSummary:
        "画面上に円形のループトラック・スライダー・パッドを楽器として自由に配置。声やギターをリアルタイムで多重録音しながら、iOS独自のAUv3シンセ・エフェクトを統合し、1人でフルバンド演奏を構築",
      whyUnique:
        "iOS/iPadOSの超低遅延「Core Audio」とプラグイン規格「AUv3」を引き出したライブ楽器アプリ。演奏後に直前のフレーズを遡ってループ化するレトロスペクティブ録音やMIDIフットペダル連動も備える",
      techMechanism: "Core Audio超低遅延DSP / AUv3プラグインホスト / モジュラーUI＆MIDIマッピング",
      vsAlternative:
        "専用ハードウェアルーパー(数万〜十数万円)の制約を超え、画面上のボタン構造自体を曲ごとに設計できる。iPadのオーディオ生態系ならではの柔軟性",
      bestFor: "シンガーソングライター、ビートボクサー、弾き語り・ライブ配信でループ演奏を行う音楽家",
      rarityScore: 97,
      osDepthScore: 96,
      easeScore: 78,
      tags: ["円形ルーパー", "AUv3統合", "Core Audio低遅延", "自作楽器UI"],
      url: "https://apps.apple.com/jp/app/loopy-pro-%E3%83%AB%E3%83%BC%E3%83%91%E3%83%BC-%E3%82%B5%E3%83%B3%E3%83%97%E3%83%A9%E3%83%BC/id1492670451"
    },
    {
      id: "working-copy",
      code: "NO.34",
      name: "Working Copy",
      developer: "Anders Borum",
      store: "apple",
      category: "system",
      categoryLabel: "システム・自動化",
      priceType: "freemium",
      priceLabel: "無料 / Pro買い切り",
      killerTitle: "iOSの「ファイル」アプリ全体へGitリポジトリを直接マウントする離れ業",
      killerSummary:
        "iPhone/iPad上でclone・ブランチ切替・行単位ステージング・競合解決・SSH署名を完結。iOSのFile Provider機能でリポジトリをOS標準フォルダのように他アプリへ開放し、直接編集できる",
      whyUnique:
        "アプリ間のファイル隔離(サンドボックス)が厳格なiOSで、ObsidianやコードエディタからGitリポジトリ内のファイルを透過的に読み書きし、変更を即commit＆pushできる唯一の本格的な環境。iPadを実戦開発マシンに変える",
      techMechanism: "iOS File Provider Extension / ネイティブlibgit2エンジン / Secure Enclave SSH鍵管理",
      vsAlternative:
        "GitHub公式モバイルアプリはレビューや単一ファイル編集が中心。Working Copyはローカルリポジトリ全体・ブランチグラフ・オフライン開発・他エディタ連携まで対応する",
      bestFor: "iPadやiPhoneでコード修正・技術記事執筆・ObsidianのGit同期を行いたいエンジニア",
      rarityScore: 96,
      osDepthScore: 97,
      easeScore: 82,
      tags: ["FilesマウントGit", "行単位ステージング", "Secure Enclave鍵", "iPad開発必携"],
      url: "https://apps.apple.com/jp/app/working-copy-git-client/id896694807"
    },
    {
      id: "a-shell",
      code: "NO.35",
      name: "a-Shell",
      developer: "Nicolas Holzschuch",
      store: "apple",
      category: "system",
      categoryLabel: "システム・自動化",
      priceType: "free",
      priceLabel: "無料・OSS",
      killerTitle: "iOSサンドボックス内でPython・FFmpeg・LaTeXを実行＆ショートカット直結",
      killerSummary:
        "オフラインのiPhone/iPad単体でPython・FFmpeg・ImageMagick・TeX・C/WebAssemblyをローカル実行。Apple純正「ショートカット」からコマンドを直接呼び出し、動画変換やPDF処理のパイプラインを自動化できる",
      whyUnique:
        "動的バイナリ実行が禁止されるApp Store規約の中で、全コマンドをWebAssemblyと静的ライブラリへ移植した技術的偉業。共有シートから動画を送るだけでFFmpegがローカル変換してカメラロールへ返すといった処理がiOSで動く",
      techMechanism: "WebAssemblyランタイム＋静的移植UNIXツール群 / Apple Shortcuts App Intents直結",
      vsAlternative:
        "クラウドへファイルをアップロードせず、機内モードでもローカル処理が完了。無料・オープンソースで、PythonのNumPyやPandasまで動く",
      bestFor: "iPhone/iPadのショートカット自動化をUNIXコマンドとPythonで拡張したい技術者",
      rarityScore: 97,
      osDepthScore: 95,
      easeScore: 76,
      tags: ["ローカルFFmpeg/Python", "Shortcuts直結", "WebAssembly", "完全無料OSS"],
      url: "https://apps.apple.com/jp/app/a-shell/id1473805438"
    },
    {
      id: "gentler-streak",
      code: "NO.36",
      name: "Gentler Streak",
      developer: "Gentler Stories LLC",
      store: "apple",
      category: "utility",
      categoryLabel: "ライフ・ユーティリティ",
      priceType: "freemium",
      priceLabel: "無料 / Premium",
      killerTitle: "「今日は休むべき」と教えてくれるHealthKit生体解析アクティビティ・パス",
      killerSummary:
        "毎日の連続記録(ストリーク)を守るための無理な運動をやめ、過去数週間の心拍・睡眠・呼吸数・手首皮膚温・運動負荷から「今日の最適な運動帯」を算出。疲労時は休養日を提案する",
      whyUnique:
        "Apple Design Award(Social Impact)受賞。Apple Watchが集める膨大なHealthKit生体指標を、自分を追い立てるノルマではなく長く健やかに続けるための道標へ翻訳した設計思想は、フィットネスアプリの常識を変えた",
      techMechanism: "Apple HealthKit生体指標統合解析 / Apple Watch Liveワークアウト心拍ゾーン誘導",
      vsAlternative:
        "多くの運動アプリは休むと連続記録がゼロに戻り挫折を招く。Gentler Streakは「体調不良・休養日モード」を正当なプロセスとして組み込み、燃え尽きを防ぐ",
      bestFor: "Apple Watchでの健康管理を、プレッシャーなく自分の体調ペースで長く続けたい人",
      rarityScore: 92,
      osDepthScore: 91,
      easeScore: 97,
      tags: ["休養を勧める運動管理", "HealthKit解析", "Apple Design Award", "Watch連動"],
      url: "https://apps.apple.com/jp/app/gentler-streak-%E9%81%8B%E5%8B%95%E3%81%A8%E5%81%A5%E5%BA%B7%E3%83%88%E3%83%A9%E3%83%83%E3%82%AB%E3%83%BC/id1576857102"
    }
  ],

  quiz: [
    {
      id: "q1",
      prompt: "外付けモニター本体の物理ボタンを押さず、DDC/CI通信でハードウェアのバックライト輝度自体をWindowsのタスクバーから一括同期できるアプリは？",
      options: ["TranslucentTB", "Twinkle Tray", "EarTrumpet", "QuickLook"],
      answerIndex: 1,
      appId: "twinkle-tray",
      explanation: "Twinkle Trayは画面に暗い膜を貼るのではなく、DDC/CIプロトコルで複数メーカー混在のモニター内部バックライトを直接制御する"
    },
    {
      id: "q2",
      prompt: "端末をRoot化することなく、ワイヤレスデバッグ経由で他アプリへシステムレベルのAPI権限を安全に仲介できるAndroid基盤アプリは？",
      options: ["Termux", "FolderSync", "Shizuku", "BuzzKill"],
      answerIndex: 2,
      appId: "shizuku",
      explanation: "ShizukuはAndroid標準のワイヤレスADBを使い、非RootでSD Maid SEなどの管理アプリへ特権APIを橋渡しする仲介基盤"
    },
    {
      id: "q3",
      prompt: "iPhone標準カメラの過剰なAI補正（スマートHDR等）を完全にバイパスし、センサー本来の自然な階調を12MP RAWで切り出す「Process Zero」を備えるアプリは？",
      options: ["Spectre Camera", "Polycam", "Halide Mark II", "PhotoPills"],
      answerIndex: 2,
      appId: "halide-mark-ii",
      explanation: "Halide Mark IIの「Process Zero」はAI加工パイプラインをスキップし、光学カメラらしい自然な粒子感と階調を引き出す"
    },
    {
      id: "q4",
      prompt: "「同じ人から連続メッセージが来たら最初の1回だけ鳴らして5分クールダウン」など、通信権限ゼロの完全オフラインで通知ルールを自在に組めるAndroidアプリは？",
      options: ["BuzzKill", "Niagara Launcher", "Wavelet", "KDE Connect"],
      answerIndex: 0,
      appId: "buzzkill",
      explanation: "BuzzKillはインターネット権限を持たず、Androidの通知リスナーAPIで連投抑制・自動リマインド・キーワード振り分けをローカルで処理する"
    },
    {
      id: "q5",
      prompt: "FAA/Eurocontrolの航空管制データと使用機体の25時間前からの履歴を追い、航空会社の公式発表より先に遅延を予知するiOSアプリは？",
      options: ["Drafts", "Flighty", "Things 3", "Gentler Streak"],
      answerIndex: 1,
      appId: "flighty",
      explanation: "Flightyは「Where's My Plane?」で搭乗機体の前便遅延をリアルタイムに追跡し、Dynamic IslandやLive Activitiesへ最速で表示する"
    },
    {
      id: "q6",
      prompt: "マインドマップ・自由ノート・PDF・動画編集を2〜4画面分割で同時展開し、APIキー不要のマルチAIや画像認識/OCR分岐オートクリッカーまで1本に集約したアプリは？",
      options: ["Microsoft Journal", "DevToys", "HisatorNotebook", "Files App"],
      answerIndex: 2,
      appId: "hisator-notebook",
      explanation: "HisatorNotebook(hisator-notebook.com)はWindows/Android対応で、ノート・動画編集・マルチAI・OCR分岐オートクリッカー・資格試験対策を1アプリに統合している"
    }
  ]
};
