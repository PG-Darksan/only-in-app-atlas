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
        "Win32とモダンUWP/WinUIの二重構造を活かし、ウィンドウ管理・DWM透過・音声セッション分離・DDC/CIモニター制御など「Windowsの振る舞いそのもの」を書き換える拡張群が突出。",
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
        "ホーム画面の完全差し替え、通知リスナーによる高度な加工、ワイヤレスデバッグ(Shizuku)経由の権限委譲、端末内Linuxユーザーランドなど「スマホを自由な汎用コンピュータ化する」唯一無二の生態系。",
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
        "Apple Silicon・Metal GPU・LiDARスキャナー・Neural Engine・Apple Pencil・HealthKit・Dynamic Islandといった専用ハード＆OS体験を1ミリ秒単位で最適化し尽くした高密度アプリが揃う。",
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
        "自由設計のウィンドウ分割グリッド「FancyZones」に加え、複数アプリ群と配置座標を1クリックで丸ごと復元する「Workspaces」、画像や動画内の文字を即コピーする「Text Extractor」を公式統合。",
      whyUnique:
        "サードパーティ製ユーティリティを5〜6本入れる代わりに、Microsoft公式チームがWindowsシェル層へ直接最適化した30種近い上級機能を単一パッケージで維持。レジストリを汚さず、大型ウルトラワイドモニターの作業空間を建築図面のように設計できる。",
      techMechanism: "Win32低レベルウィンドウフック / Windows OCR API / グローバルキーボードフック",
      vsAlternative:
        "Windows標準のスナップレイアウトは固定パターン中心だが、PowerToysはモニター毎に任意ピクセル単位のカスタムゾーンを定義し、Workspacesで業務別の作業環境ごと一括起動できる。",
      bestFor: "マルチモニター・ウルトラワイド環境で業務モードを瞬時に切り替えたい開発者・アナリスト",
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
        "タスクトレイから即座に展開し、「Discordはヘッドセット、Spotifyはスピーカー、ブラウザは音量18%」といったアプリ単位の音量と出力デバイス移送を1画面で完結。",
      whyUnique:
        "Windows標準の設定画面を何階層も潜る必要がなく、オーディオセッション単位で出力先デバイスへ直接移送（アプリ移動）できる操作感は圧巻。元Windowsオーディオ開発メンバーが手掛けたため、OS標準と見紛うネイティブ挙動を実現している。",
      techMechanism: "WASAPI (Windows Audio Session API) / マルチデバイス・セッションルーティング",
      vsAlternative:
        "標準ミキサーはデバイス切替と音量操作が分断されやすいが、EarTrumpetは全出力デバイスの全アプリを縦に俯瞰し、ホイール回転だけで微調整できる。",
      bestFor: "通話・配信・BGM・ゲームを同時進行し、出力デバイスを頻繁に使い分けるPCユーザー",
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
        "エクスプローラーでファイルを選択しSpaceキーを押すだけで、重いアプリを起動せずにPDF・Photoshop(PSD)・Markdown・圧縮ファイルの中身・動画まで一瞬でフローティング表示。",
      whyUnique:
        "macOSの名物機能Quick LookをWindowsへ移植しただけでなく、プラグイン機構によりOffice文書・EPUB・Adobe系ファイル・Everything検索結果まで対象を拡張。大量の素材フォルダを矢印キー連打で高速検品できる快感は唯一無二。",
      techMechanism: "UI Automation / Shell Itemフック / 拡張プレビュープラグインエンジン",
      vsAlternative:
        "標準エクスプローラーのプレビューペインはウィンドウ幅を奪い対応形式も限定的だが、QuickLookは必要な瞬間だけ中央に大画面展開しSpaceキーで即座に消える。",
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
        "デスクトップ表示時は完全透明、ウィンドウ最大化時はアクリルぼかし、スタートメニュー展開時はクリア質感など、PCの状態遷移に応じてタスクバーの見た目を自動切替。",
      whyUnique:
        "テーマ改変ツールのようにOSファイルを書き換える危険がなく、WindowsのDWM描画属性だけを数MBのメモリ・ほぼ0%のCPU負荷で動的制御する。視界を広く保ちながら作業時の視認性まで両立できる。",
      techMechanism: "DWM (Desktop Window Manager) Accent Policy / 動的ウィンドウ状態監視",
      vsAlternative:
        "Windows標準設定は「透過のON/OFF」の二択しかなく完全透明にもできないが、TranslucentTBは状態別の質感ルールをミリ秒単位で切り替える。",
      bestFor: "デスクトップの美観と大画面の没入感を極限まで高めたいWindowsユーザー",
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
        "macOS風の階層カラム表示と2ペイン比較をネイティブ実装し、開発フォルダを開けば現在のGitブランチ名・変更ファイル状態をそのままファイル一覧に表示する次世代ファイラー。",
      whyUnique:
        "Windows標準エクスプローラーの既定ファイラーとして置き換え可能でありながら、カラータグ分類・コマンドパレット・圧縮ファイルの直接閲覧・クラウド同期アイコンまでWinUI 3で統一設計している。",
      techMechanism: "WinUI 3 / Windows App SDK / LibGit2統合 / Shell Namespace連携",
      vsAlternative:
        "標準エクスプローラーにはカラム表示も2ペインもGitステータス表示もない。ターミナルを開かずフォルダ一覧だけでリポジトリの状態を把握できる。",
      bestFor: "深い階層フォルダや複数Gitプロジェクトを行き来するエンジニア・制作者",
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
        "書いた文字をペンでぐしゃっと塗りつぶすだけで自動消去（スクラッチアウト）、星印を描けば自動ブックマーク、文章を囲むだけで投げ縄選択になるペン専用AIノート。",
      whyUnique:
        "通常の手書きアプリでは「消しゴムボタン→消す→ペンに戻る」と何度も持ち替えが必要だが、Microsoft Garage製のオンデバイスAIが筆跡の意味とジェスチャーを常時解析するため、紙のノートより速く思考を止めずに書き続けられる。",
      techMechanism: "Windows Ink AI認識モデル / ローカル手書きセマンティック解析 / PDF直接注釈",
      vsAlternative:
        "汎用ノートアプリはキーボード前提のUIが多いが、Journalは「ペンだけで100%完結する」ことに特化し、手書きの箇条書きや見出しまでAIが自動構造化する。",
      bestFor: "Surfaceや2-in-1 PC＋スタイラスペンで会議メモや論文添削を行うユーザー",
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
        "動画だけでなく、インタラクティブなHTML/Canvas/WebGLシェーダーやYouTube・音楽連動ビジュアライザーをデスクトップ背面で実行。ゲームや最大化アプリ起動時は自動で一時停止し負荷ゼロへ。",
      whyUnique:
        "WebView2とGPUアクセラレーションをデスクトップアイコン背面のWorkerWレイヤーへ埋め込む構造により、マウスに反応する流体シミュレーションやリアルタイム時計・天気Webをそのまま「触れる壁紙」として動かせる。",
      techMechanism: "Win32 WorkerWレイヤー注入 / WebView2 / GLSLシェーダー / フルスクリーン負荷検知",
      vsAlternative:
        "有料のライブ壁紙ソフトと比べ完全無料・オープンソースで広告なし。さらに自分で書いたHTML/JSファイルをドラッグするだけで自作インタラクティブ壁紙が即動く。",
      bestFor: "デスク環境をこだわりたいクリエイター、自作シェーダーやWeb作品を飾りたい開発者",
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
        "コピーした文字列を瞬時に解析し「これはJWT」「これはBase64」「これはJSON」と自動判定して最適なデコーダ・整形器を提案。全30種超の開発ユーティリティを完全オフラインで実行。",
      whyUnique:
        "業務上の認証トークン・顧客JSON・秘密鍵を外部Webの無料変換サイトへ貼り付ける情報漏洩リスクを完全にゼロ化。さらにテキスト差分比較、Cron式パース、画像圧縮、色覚多様性シミュレーターまで1アプリで完結する。",
      techMechanism: "クリップボード構文自動推論エンジン / 完全ローカルネイティブ処理 / プラグインSDK",
      vsAlternative:
        "オンライン変換サイト群のように通信や広告待ちが一切なく、起動と同時にクリップボード内容から最短1クリックで目的のツールへ到達できる。",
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
        "MSペイント並みの爆速起動を維持しながら、レイヤー・ブレンドモード・無制限の操作履歴・GPU加速エフェクトを備え、有志による数百種のプラグインで3D投影や高度補正まで拡張可能。",
      whyUnique:
        "「ちょっとスクリーンショットに注釈や透過処理を入れたいだけなのに巨大ソフトを起動するのは重い」という全Windowsユーザーの悩みを解決しつつ、本格的なグラフィック加工まで1本でカバーする絶妙な黄金比は他に存在しない。",
      techMechanism: "Direct2D GPUレンダリングパイプライン / .NETプラグインアーキテクチャ",
      vsAlternative:
        "Photoshopほど重く高価でなく、標準ペイントほど貧弱でもない。さらにMicrosoft Store版は自動更新とサンドボックス導入で維持管理の手間もゼロ。",
      bestFor: "ブログ図解・UIモック修正・高速な透過PNG編集を日常的に行う制作者",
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
        "緯度経度から計算した日の出・日の入り時刻に合わせて、Windowsのライト/ダークテーマ、壁紙、マウスカーソル、Officeテーマ、アクセントカラーまで一括自動切替。",
      whyUnique:
        "単なるタイマー切替にとどまらず、「フルスクリーンゲーム中や高GPU負荷時はフレーム落ちを防ぐため切替を遅延する」「バッテリー駆動時だけダークモードにする」といったWindows特化の細やかな安全制御を搭載している。",
      techMechanism: "Windowsテーマレジストリ＆DWM通知 / 太陽位置天文計算 / プロセス・GPU稼働監視",
      vsAlternative:
        "macOSやiOSには標準搭載されている自動テーマ切替がWindowsには欠落している。本アプリはその空白を、標準機能以上のカスタマイズ性で完璧に埋める。",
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
        "外付けディスプレイ本体の押しにくい物理ボタンに触れず、タスクバーから複数メーカー混在モニターのハードウェア輝度・コントラスト・電源状態を同時スライダー制御。",
      whyUnique:
        "画面に黒い半透明フィルターを被せるだけの擬似調光とは根本的に異なり、モニター内部のハードウェアへDDC/CI信号を送ってバックライト出力自体を下げるため、黒の階調を損なわず消費電力と眼精疲労を本質的に削減できる。",
      techMechanism: "DDC/CI (Display Data Channel Command Interface) / VCPハードウェア制御 / 時間帯スケジュール",
      vsAlternative:
        "Windows標準ではノートPC内蔵画面しか輝度スライダーが出ないが、Twinkle Trayは全外付けモニターを1本の同期スライダーとホットキーで自在に操れる。",
      bestFor: "デスクトップPC＋複数外付けモニター環境で時間帯ごとに明るさを調整したい人",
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
        "マインドマップ・自由ノート・PDF・動画編集を2〜4画面分割で同時展開し、APIキー不要のマルチAI（Gemini・ChatGPT・Claude）、画像認識/OCR分岐オートクリッカー、317資格試験対策まで1アプリに統合。",
      whyUnique:
        "ノート・動画編集・デスクトップRPA・マルチAI・縦長ページ自動スクロール→右綴じPDF保存・1文字毎の自動保存＆Windowsごみ箱バックアップまでを同一空間で連携。Windows版とAndroid版（無音カメラ・ICカード読取等）で自動マージ同期も備える異次元のオールインワン設計。",
      techMechanism: "2〜4ペイン分割＋ミニウィンドウ化 / マウスジェスチャー / OCR＆画像認識カード型RPA / 自動マージ同期",
      vsAlternative:
        "通常はノートアプリ・動画編集ソフト・自動化ツール・AIチャット・試験対策アプリを5つ以上行き来する必要があるが、思考からリサーチ・自動化・資料化まで1画面で途切れず完結する。",
      bestFor: "調べもの・図解ノート・自動化・資格勉強を1つの最強ワークスペースへ集約したい人",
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
        "Wi-Fi基地局・NFC・Bluetooth・通知内容・加速度・画面状態など数百種のトリガーでOS深部を自動制御し、さらに自作した自動化フローを単体のAndroidアプリ（APK）へ変換できるApp Factoryを搭載。",
      whyUnique:
        "「決まった定型作業を簡略化する」レベルを遥かに超え、Androidのシステム設定・ADB WiFiコマンド・カスタムUIシーン生成・HTTP API連携までスマホ単体でプログラミング可能。OSの振る舞いそのものを自分専用に再設計できる究極のツール。",
      techMechanism: "Android BroadcastReceiver網羅 / ADB WiFi権限連携 / 独自Scene UI / APKコンパイル出力",
      vsAlternative:
        "iOSのショートカットでは不可能なバックグラウンド自動実行・UI画面要素の自動操作・通知内容による条件分岐・システム設定の深い書き換えを制限なく組める。",
      bestFor: "スマートフォンを自分の生活リズムへミリ単位で自動最適化したいパワーユーザー",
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
        "Android標準のワイヤレスデバッグを使ってPCレスで起動し、端末をRoot化することなく、対応アプリ群へシステムレベルのAPI（アプリ凍結・権限詳細管理・解像度制御など）を直接開放。",
      whyUnique:
        "保証やセキュリティを損なうRoot化を行わずに、高度なシステム管理アプリ生態系を動かす「現代Androidの秘密鍵」。1度プロセスを立ち上げれば複数アプリが標準Binder IPC経由で高速かつ安全にシステムAPIを呼び出せる。",
      techMechanism: "Android Binder IPC / Wireless ADBデバッグ権限ブローカー",
      vsAlternative:
        "従来のADBコマンドは毎回PC接続とCLI入力が必要だったが、Shizukuはスマホ単体で常駐仲介層を構築し、GUIアプリからネイティブ速度で特権APIを実行可能にする。",
      bestFor: "Root化せずにAndroidのシステム管理・不要アプリ凍結・高度カスタマイズを行いたい人",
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
        "画面端のアルファベット帯を親指でなぞるだけでアプリアイコンが波のように展開し、未読メッセージはアプリを開かずホーム画面のアイコン横でそのまま内容確認・返信まで完結。",
      whyUnique:
        "「アイコンを格子状に並べてページをめくる」という15年来のスマホ常識を根底から覆し、大画面スマホ時代でも完全片手操作を実現。通知のノイズを抑えつつ必要な連絡だけを最短導線で処理できる人間工学UIの極致。",
      techMechanism: "Android Home Launcher置換 / NotificationListenerインライン返信 / 適応型優先度アルゴリズム",
      vsAlternative:
        "他OSではホーム画面の操作構造自体を変更できないが、Niagaraはホーム画面・通知管理・カレンダー確認を1本の縦軸フローへ再構築している。",
      bestFor: "大画面スマホを片手で軽快に操り、デジタル断捨離と操作速度を両立したい人",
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
        "APTベースのパッケージ管理でPython・Node.js・Git・FFmpeg・OpenSSH・Rust・NeovimをARMネイティブ導入し、ポケットの中のスマホ上でローカルサーバーや本格スクリプトを実行。",
      whyUnique:
        "リモートSSH接続だけの端末アプリではなく、AndroidのLinuxカーネル上で直接動く本格的なユーザーランド環境。アドオン（Termux:API）を組み合わせれば、シェルコマンド1行でスマホのGPS・カメラ・バイブ・音声読み上げまで操作できる。",
      techMechanism: "Android Linuxカーネル直結ユーザーランド / APTパッケージリポジトリ / Termux:APIブリッジ",
      vsAlternative:
        "Web版やサンドボックス制限下の簡易シェルと異なり、本物のバイナリ実行・ポート開放・SSHデーモン常駐・Git開発環境がオフラインで完結する。",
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
        "「トリガー（きっかけ）×アクション（実行）×条件（制約）」の3色ブロックで直感的に自動化を組み立て。音量ボタン長押し割当、画面常時オン、フローティング起動ボタン、OCR画面判定までノーコードで構築。",
      whyUnique:
        "Taskerに迫るOS深部の制御力を持ちながら、プログラミング知識ゼロでも5分で実用マクロが組める圧倒的な取っ付きやすさが武器。さらにアプリ内の共有テンプレート庫から世界中の神レシピを検索・改造してすぐ使える。",
      techMechanism: "Androidアクセシビリティ＆センサー監視 / 画面テキスト認識 / コミュニティレシピ同期",
      vsAlternative:
        "IFTTTのようなクラウド遅延がなく端末内でミリ秒応答。さらに画面上の任意位置に自作フローティング実行ボタンを浮かべるようなAndroid固有の離れ業も簡単。",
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
        "接続中のイヤホン・ヘッドホン機種名を選ぶだけで、音響測定データベース（AutoEq）に基づく専用補正カーブを自動適用。Spotify・YouTube・ゲームなど端末全体の音をプロスタジオ基準へ整える。",
      whyUnique:
        "特定の音楽再生アプリ内だけで効くイコライザーではなく、Androidのグローバルオーディオセッションへ常駐介入。さらに接続デバイスごとに異なる補正プロファイルを自動切り替えし、高価なイヤホンへの買い替えに匹敵する解像感の変化をもたらす。",
      techMechanism: "Android DynamicsProcessing API / AutoEq実測周波数応答データベース / デバイス自動切替",
      vsAlternative:
        "システム全体の音を機種別の実測逆特性で自動補正できる機能は他モバイルOSでは制限が強く、Waveletならではの特権的オーディオ体験となっている。",
      bestFor: "手持ちのワイヤレスイヤホンやヘッドホンの潜在音質を極限まで引き出したい音楽好き",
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
        "同一Wi-Fi上のWindows/Linux/Macと連携し、スマホをワイヤレスマウス兼プレゼンリモコン化。クリップボード双方向同期、着信時のPC自動ミュート、さらには登録したPCシェルスクリプトのワンタップ遠隔実行まで実現。",
      whyUnique:
        "Appleの「連係機能」は同一メーカー機器内に閉じるが、KDE ConnectはAndroid×Windows×Linuxの垣根を完全に取り払う。しかも広告・アカウント登録・クラウド経由なしでLAN内暗号化通信を行うため超高速かつ高セキュリティ。",
      techMechanism: "LAN内TLS暗号化ピアツーピア通信 / HIDタッチパッド入力 / カスタムコマンド実行フック",
      vsAlternative:
        "Microsoftの「スマートフォン連携」でも届かない「PCの任意コマンドをスマホからワンタップ実行」「Linuxデスクトップとの完全統合」「双方向ファイル即送信」を軽快にこなす。",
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
        "加速度・ジャイロ・磁力・気圧・照度・マイクの生波形をリアルタイム可視化。振り子周期、エレベーターの加速度、ドップラー効果、音速測定、ソナー測距まで実行し、PCブラウザから遠隔操作＆CSV書き出し可能。",
      whyUnique:
        "ドイツのアーヘン工科大学物理学研究所が開発。通常のスマホアプリが覆い隠すセンサーの物理量RAWデータを科学実験プロトコルとして直接開放しており、さらにWebエディタで作った独自実験をQRコードで読み込んで実行できる。",
      techMechanism: "Android SensorManager RAWサンプリング / FFT音響解析 / ローカルHTTP遠隔モニターサーバー",
      vsAlternative:
        "単なる水準器や騒音計とは次元が異なり、「2台のスマホ間で音速を測る」「回転するスマホから遠心加速度を算出する」といった本格的な大学物理実験がポケット1台で完結する。",
      bestFor: "理科・物理教育者、ハードウェア好き、身近な現象を数値で確かめたい知的好奇心層",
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
        "地球上の任意の座標と未来の日時を指定し、太陽・月・銀河中心（天の川）がどの角度から昇り沈むかを計算。現地でカメラを向ければAR映像上に「何時何分にこの山頂へ満月が重なるか」を実景重ね合わせで検証できる。",
      whyUnique:
        "単なる星空観察アプリではなく、写真家が「ダイヤモンド富士」や「灯台の上に立つ天の川」を偶然ではなく数学的必然で撮るための専用作戦司令室。星がブレず点像に写るNPFルール露光計算・タイムラプス設計・被写界深度まで一気通貫。",
      techMechanism: "精密天体暦エンジン / 地形標高データ×磁気センサーARオーバーレイ / 光学計算ツール群",
      vsAlternative:
        "一般の星座アプリは「今どこに星があるか」を見るだけだが、PhotoPillsは「特定の被写体と太陽・月が一直線に重なる未来の日時」を逆算検索できる。",
      bestFor: "風景写真・星景写真・建築写真を緻密な計算で撮りたいフォトグラファー",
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
        "Google Drive・OneDrive・Dropbox・Amazon S3・自宅NAS(SMB)・SFTP・WebDAVを横断し、Android内の任意フォルダ（カメラRAW・Obsidian保管庫・録音等）を指定条件で自動ミラーリング。",
      whyUnique:
        "アプリ個別のクラウド同期に縛られず、ローカルファイルシステムを直接操れるAndroidの特権を最大化。「自宅Wi-Fi接続かつ充電中のみ、深夜2時にNASへ差分バックアップ」といった業務サーバー級の同期ポリシーをスマホで組める。",
      techMechanism: "Androidストレージ全権限アクセス / マルチプロトコル(SMB3/SFTP/WebDAV/S3)差分同期エンジン",
      vsAlternative:
        "公式クラウドアプリは写真の一方通行アップロードしかできない場合が多いが、FolderSyncは任意のローカルフォルダを双方向・フィルタ付き・即時変更検知で完全同期する。",
      bestFor: "自宅NAS運用者、Obsidianなどローカルファイル中心のワークフローをスマホ同期したい人",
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
        "アプリをアンインストールした後もストレージ奥底に放置される孤立フォルダや隠しキャッシュを精密データベースとShizuku連携で特定し、必要な個人データには触れず残骸だけを安全清掃。",
      whyUnique:
        "煽り広告や怪しいメモリ解放を謳う偽クリーナーが溢れる中で、ソースコードを完全公開し「実際にアンインストール済みパッケージと紐づかない残骸」を論理的に特定するCorpseFinder機能は、Androidメンテナンスの代名詞。",
      techMechanism: "パッケージ残骸ヒューリスティック照合 / Shizuku & アクセシビリティ自動化 / 重複ファイルハッシュ検出",
      vsAlternative:
        "OS標準のストレージ清掃では消えない孤立ディレクトリ・空フォルダ群・アプリ個別キャッシュの一括清掃を、透明性の高いオープンソース挙動で安全実行できる。",
      bestFor: "長期間Android端末を使い込み、ストレージの奥に溜まったゴミを論理的に掃除したい人",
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
        "「同じ相手から連投が来たら最初の1回だけ鳴らして5分黙らせる」「『緊急』を含む通知だけ独自バイブ＆リマインド」「不要な通知を自動既読・自動削除」といった高度な通知ルールを文章感覚で作成。",
      whyUnique:
        "通知という極めて機微な個人データを扱うからこそ、アプリ自体にインターネット通信権限を一切要求しない徹底したプライバシー設計。Androidの通知リスナーAPIを芸術的なUIで解放した、集中力防衛の最終兵器。",
      techMechanism: "Android NotificationListenerService / 通信権限ゼロの完全ローカルルールエンジン",
      vsAlternative:
        "OS標準の通知設定は「アプリ単位のON/OFF」程度しかできないが、BuzzKillは送信者・本文キーワード・時間帯・連投頻度で通知を外科手術のように加工できる。",
      bestFor: "グループチャットの通知連投に疲弊している人、重要な連絡だけ絶対に見逃したくない人",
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
        "手描きの円や直線をペン先を少し止めるだけで完璧な幾何学図形へスナップする「QuickShape」、全描画工程を劣化なく自動録画するタイムラプス書き出し、3Dモデル直接ペイントを120fpsの0遅延感覚で実行。",
      whyUnique:
        "サブスクリプション全盛のクリエイティブ業界において完全買い切りを貫き、iPadのMetal GPUとApple Pencil Proのバレルロール・スクイーズ・ホバーに一点集中最適化。指とペンだけのジェスチャー体系は「iPadを買う理由そのもの」と呼ばれる。",
      techMechanism: "独自Metal 120fps Valkyrieグラフィックスエンジン / Apple Pencil Pro触覚・傾き・回転API",
      vsAlternative:
        "クロスプラットフォーム製イラストソフトと比べUIの無駄が皆無で、画面の95%以上をキャンバスに捧げつつ、プロ商業イラストからアニメーションまで単体完結する。",
      bestFor: "iPad＋Apple Pencilで直感的にイラスト・デザイン・コンセプトアートを描きたい全創作者",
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
        "iPhone標準カメラが自動適用する強すぎるシャープネスやHDR合成を完全に切り離し、センサーから得た自然な光と微細な粒子感を12MP RAW/DNGへ焼き付ける「Process Zero」を搭載。",
      whyUnique:
        "現代スマホ写真の「塗り絵っぽい過剰なAI補正」に違和感を覚える写真家の願いを、Appleのカメラパイプライン深部への独自アクセスで実現。さらに波形ヒストグラム・ゼブラ表示・フォーカスピーキング・LiDAR深度マップ撮影まで備える。",
      techMechanism: "AVFoundation RAWセンサー直読みパイプライン / Metalリアルタイムフォーカスピーキング / LiDAR深度取得",
      vsAlternative:
        "標準カメラや一般フィルターアプリは「AI加工後の画像にフィルターを乗せる」だけだが、HalideはAI加工前の生データ段階から光学的ナチュラル描写を設計している。",
      bestFor: "iPhoneを本格的なレンジファインダーカメラのように操り、フィルム調の自然な階調を撮りたい人",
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
        "モバイル端末上で最大6系統の4K映像トラックと6系統の音声トラックを磁力タイムラインで同時編集。外部USB-C SSD内の素材を本体へコピーせず直接編集でき、Final Cut Pro向けXML書き出しにも対応。",
      whyUnique:
        "Apple Silicon（Mシリーズ/Aシリーズ）の専用メディアエンジンに徹底最適化されており、プロ現場のマルチカム編集・LUTカラーグレーディング・キーフレームアニメーション・自動オーディオダッキングを買い切り価格でモバイル完結させた金字塔。",
      techMechanism: "Apple Silicon Media Engine / Metalリアルタイム合成 / 外部USB-Cドライブ直接I/O",
      vsAlternative:
        "SNS向け簡易動画アプリとは次元の異なる本格ノンリニア編集（NLE）構造を持ちながら、タッチとトラックパッド双方でデスクトップ以上の軽快さを発揮する。",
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
        "数秒間に数百フレームをNeural Engineでリアルタイム位置合わせ合成することで、三脚なしで滝の絹糸表現や夜景の光跡を撮影。さらに動き続ける歩行者だけをAIが自動消去し無人の街並みを生成する。",
      whyUnique:
        "Appleの機械学習エンジンと手ブレ補正、さらにLive Photos形式を掛け合わせた計算写真（コンピュテーショナル・フォトグラフィ）の傑作。撮影後でもLive Photosから「露光途中のベストな瞬間」を選び直して静止画化できる。",
      techMechanism: "Apple Neural Engineリアルタイムフレーム整合 / 動体除去AI / Live Photos非破壊出力",
      vsAlternative:
        "一眼レフ＋三脚＋NDフィルター＋PCのPhotoshopスタック処理が必要だった「人混み消去」と「手持ちスローシャッター」を、ポケットから取り出して3秒で完結させる。",
      bestFor: "旅行先の混雑した名所を無人写真にしたい人、三脚を持ち歩かず夜景の光跡を撮りたい人",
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
        "iPhone/iPad Pro内蔵のLiDARレーザー測距とフォトグラメトリ、さらに最新の3D Gaussian Splattingを統合。室内を歩き回るだけでリアルタイムに3Dメッシュを構築し、正確な寸法入り間取り図（Room Mode）まで自動出力。",
      whyUnique:
        "数百万円規模の業務用3Dレーザースキャナーが必要だった空間計測を、AppleのLiDAR＋RoomPlan APIの極限活用で手のひらサイズへ民主化。生成したUSDZ・OBJ・GLTF・DXFデータはそのままBlenderやCAD・ARプレビューへ直行できる。",
      techMechanism: "Apple LiDAR Scanner / ARKit RoomPlan API / 3D Gaussian Splatting再構成",
      vsAlternative:
        "写真だけの3D化と異なり、LiDARレーザーで実寸の距離を直接測るため、引っ越し時の家具配置検討や建築現場の現況把握にそのまま使える実用精度を数分で得られる。",
      bestFor: "建築・インテリア設計、引っ越し準備、3DCG・ゲーム背景制作者、文化財アーカイブ層",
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
        "FAA・Eurocontrolの航空管制データと、自分が乗る機体の25時間前からの移動履歴（Where's My Plane?）を追跡。航空会社の公式アナウンスより先に遅延原因を察知し、Dynamic Island＆Live Activitiesで常時カウントダウン表示。",
      whyUnique:
        "「前の便が遅れているから次の便も必ず遅れる」という機体番号レベルの連鎖遅延モデルに加え、機内Wi-Fiがない状態でも衛星GPSで現在地を表示。Apple Design Award受賞の触覚的UIとフライトパスポート記録は旅の体験自体を刷新する。",
      techMechanism: "FAA/Eurocontrol管制テレメトリ / Live Activities & Dynamic Island / オフラインGPS予測",
      vsAlternative:
        "航空会社公式アプリは遅延確定まで通知が遅れがちだが、Flightyは管制システム側の遅れや使用機材変更を最速で検知し、乗り継ぎリスクや代替便確認の先手を打てる。",
      bestFor: "出張・海外旅行が多いビジネスパーソン、飛行機移動の不安と待ち時間を最小化したい旅人",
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
        "右下の「＋」ボタンをドラッグしてリストの任意の隙間へドロップすると、そのピンポイント位置に新規タスクや見出しが生成される「Magic Plus」を搭載。iPhone・iPad・Mac・Apple Watch間で瞬時かつ無音に同期。",
      whyUnique:
        "Web技術やクロスプラットフォーム枠組みを一切使わず、Apple製デバイス専用のネイティブコードで設計。アニメーションの物理法則・余白の黄金比・キーボードショートカットの完成度は「ソフトウェア工芸品」と称され、タスク管理の心理的抵抗を消し去る。",
      techMechanism: "100% AppleネイティブUIKit/SwiftUI物理アニメーション / 独自高速Things Cloud同期",
      vsAlternative:
        "多機能すぎて管理自体が仕事になるタスク管理ツールとは対極。「今日」「いつでも」「いつか」の純粋な構造と圧倒的な手触りの良さで、毎日開きたくなる唯一の存在。",
      bestFor: "雑音のない美しい画面で個人のプロジェクトと日々の実行リズムを整えたいAppleユーザー",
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
        "開いた瞬間にカーソルが点滅する真っ白な入力画面へ即座に思考を吐き出し、後から1タップのアクションでNotion・Obsidian・メール・カレンダー・Slack・ショートカット・Webhookへ自在に振り分け送信。",
      whyUnique:
        "「これはメールか、メモか、Todoか」と保存先アプリを迷う数秒間に閃きは消える。Draftsはすべてのテキストの出発点（Where Text Starts）を担い、JavaScriptで書ける強力なアクション機構でiPhone・Apple Watch音声入力からMac自動化までを一本化する。",
      techMechanism: "瞬間起動テキストキャプチャ / JavaScriptカスタムアクションエンジン / Apple Watchコンプリケーション音声直結",
      vsAlternative:
        "標準メモやNotionはフォルダ選択や起動待機で思考が途切れるが、Draftsは書く行為と整理・送信の行為を完全に分離し、テキスト入力の初速を極限まで高める。",
      bestFor: "アイデア・議事録・タスクを逃さず捕獲し、複数ツールへ高速ルーティングしたい執筆者・企画職",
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
        "画面上に円形のループトラック・スライダー・パッドを自分の楽器として自由にレイアウト。声やギターをリアルタイム多重録音しながら、iOS独自のAUv3シンセ＆エフェクトを統合して1人でフルバンド演奏を構築。",
      whyUnique:
        "iOS/iPadOSが誇る超低遅延「Core Audio」とプラグイン規格「AUv3」のポテンシャルを極限まで引き出したライブ楽器アプリ。演奏した後に「今のフレーズを遡ってループ化」するレトロスペクティブ録音やMIDIフットペダル完全連動まで備える。",
      techMechanism: "Core Audio超低遅延DSP / AUv3プラグインホスト / モジュラーUI＆MIDIマッピング",
      vsAlternative:
        "専用ハードウェアルーパー機材（数万〜十数万円）の制約を超え、画面上のボタン構造自体を曲ごとに設計できる柔軟性は、iPadオーディオ生態系ならではの奇跡。",
      bestFor: "シンガーソングライター、ビートボクサー、弾き語り・ライブ配信でループ演奏を行いたい音楽家",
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
        "iPhone/iPad上でclone・ブランチ切替・行単位ステージング・競合解決・SSH署名を完結させ、さらにiOSのFile Provider機能でリポジトリをOS標準フォルダのように他アプリへ開放・直接編集可能にする。",
      whyUnique:
        "アプリ間のファイル隔離（サンドボックス）が厳格なiOSにおいて、ObsidianやコードエディタからGitリポジトリ内のファイルを透過的に読み書きし、変更を即座にcommit＆pushできる唯一の本格インフラ。iPadを実戦開発マシンへ変える必須ピース。",
      techMechanism: "iOS File Provider Extension / ネイティブlibgit2エンジン / Secure Enclave SSH鍵管理",
      vsAlternative:
        "GitHub公式モバイルアプリはレビューや単一ファイル編集が中心だが、Working Copyはローカルリポジトリ全体・ブランチグラフ・オフライン開発・他エディタ連携まで完全対応する。",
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
        "オフラインのiPhone/iPad単体でPython・FFmpeg・ImageMagick・TeX・C/WebAssemblyをローカル実行。さらにApple純正「ショートカット」からコマンドを直接呼び出し、動画変換やPDF処理パイプラインを自動化できる。",
      whyUnique:
        "動的バイナリ実行が禁止されるApp Store規約の中で、全コマンドをWebAssemblyと静的ライブラリへ緻密に移植した技術的偉業。共有シートから動画を送るだけでFFmpegがローカル変換してカメラロールへ返す、といった魔法がiOSで実現する。",
      techMechanism: "WebAssemblyランタイム＋静的移植UNIXツール群 / Apple Shortcuts App Intents直結",
      vsAlternative:
        "クラウドサーバーへファイルをアップロードせず、機内モードでもローカル処理が完了。しかも完全無料・オープンソースでPythonのNumPyやPandasまで動く。",
      bestFor: "iPhone/iPadのショートカット自動化をUNIXコマンドとPythonで異次元へ拡張したい技術者",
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
        "毎日の連続記録（ストリーク）を途切れさせないための無理な運動を廃止。過去数週間の心拍・睡眠・呼吸数・手首皮膚温・運動負荷から「今日の最適な運動帯」を算出し、疲労時は堂々と休養日を提案してくれる。",
      whyUnique:
        "Apple Design Award（Social Impact）受賞。Apple Watchが収集する膨大なHealthKit生体指標を「自分を追い立てるノルマ」ではなく「長く健やかに続けるための優しい道標」へ翻訳した設計思想は、フィットネスアプリの常識を塗り替えた。",
      techMechanism: "Apple HealthKit生体指標統合解析 / Apple Watch Liveワークアウト心拍ゾーン誘導",
      vsAlternative:
        "多くの運動アプリは休むと連続記録がゼロに戻り挫折を招くが、Gentler Streakは「体調不良・休養日モード」を正当なプロセスとして組み込み、燃え尽きを防ぐ。",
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
      explanation: "Twinkle Trayは画面に暗い膜を貼るのではなく、DDC/CIプロトコルで複数メーカー混在のモニター内部バックライトを直接制御できます。"
    },
    {
      id: "q2",
      prompt: "端末をRoot化することなく、ワイヤレスデバッグ経由で他アプリへシステムレベルのAPI権限を安全に仲介できるAndroid基盤アプリは？",
      options: ["Termux", "FolderSync", "Shizuku", "BuzzKill"],
      answerIndex: 2,
      appId: "shizuku",
      explanation: "ShizukuはAndroid標準のワイヤレスADBを活用し、非Root環境でSD Maid SEなどの高度な管理アプリへ特権APIを橋渡しする唯一無二の仲介基盤です。"
    },
    {
      id: "q3",
      prompt: "iPhone標準カメラの過剰なAI補正（スマートHDR等）を完全にバイパスし、センサー本来の自然な階調を12MP RAWで切り出す「Process Zero」を備えるアプリは？",
      options: ["Spectre Camera", "Polycam", "Halide Mark II", "PhotoPills"],
      answerIndex: 2,
      appId: "halide-mark-ii",
      explanation: "Halide Mark IIの「Process Zero」はAI加工パイプラインを完全にスキップし、光学カメラらしい自然な粒子感と階調を引き出します。"
    },
    {
      id: "q4",
      prompt: "「同じ人から連続メッセージが来たら最初の1回だけ鳴らして5分クールダウン」など、通信権限ゼロの完全オフラインで通知ルールを自在に組めるAndroidアプリは？",
      options: ["BuzzKill", "Niagara Launcher", "Wavelet", "KDE Connect"],
      answerIndex: 0,
      appId: "buzzkill",
      explanation: "BuzzKillはインターネット権限を一切持たず、Androidの通知リスナーAPIを使って連投抑制・自動リマインド・キーワード振り分けをローカル完結で処理します。"
    },
    {
      id: "q5",
      prompt: "FAA/Eurocontrolの航空管制データと使用機体の25時間前からの履歴を追い、航空会社の公式発表より先に遅延を予知するiOSアプリは？",
      options: ["Drafts", "Flighty", "Things 3", "Gentler Streak"],
      answerIndex: 1,
      appId: "flighty",
      explanation: "Flightyは「Where's My Plane?」で乗る機体の前便遅延をリアルタイム追跡し、Dynamic IslandやLive Activitiesへ最速で状況を表示します。"
    },
    {
      id: "q6",
      prompt: "マインドマップ・自由ノート・PDF・動画編集を2〜4画面分割で同時展開し、APIキー不要のマルチAIや画像認識/OCR分岐オートクリッカーまで1本に集約したアプリは？",
      options: ["Microsoft Journal", "DevToys", "HisatorNotebook", "Files App"],
      answerIndex: 2,
      appId: "hisator-notebook",
      explanation: "HisatorNotebook（hisator-notebook.com）はWindows/Android対応で、ノート・動画編集・マルチAI・OCR分岐オートクリッカー・317資格試験対策まで1アプリに統合しています。"
    }
  ]
};
