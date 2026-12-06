# そのアプリにしかない機能大図鑑（Only-in-App Atlas）

Microsoft Store・Google Play・App Storeで配信中の名作・隠れた実力派アプリ36選（各ストア12本）から、**「他のアプリや他OSでは代替できない唯一無二のキラー機能」**を厳選・解説・比較・診断・クイズで楽しめるWeb図鑑アーカイブです。

- **公開URL（GitHub Pages）**: https://pg-darksan.github.io/only-in-app-atlas/
- **スポンサーリンク**: [HisatorNotebook（hisator-notebook.com）](https://hisator-notebook.com/)

## 主な機能

- **全36選のオンリーワン機能カタログ**: Microsoft Store（12選）・Google Play（12選）・App Store（12選）をストア・カテゴリ・価格形態・キーワードでリアルタイム検索・ソート
- **詳細標本モーダル＆直リンク共有**: 各アプリの「代替不可の理由」「裏側で動くOS固有API」「標準機能との決定的違い」「3軸スコア」を詳説
- **最大3本の横並び比較トレイ**: 気になるアプリをピン留めして仕様と独自機能を並べて比較
- **保存済みリスト**: `localStorage` でお気に入り標本を保存
- **3大ストア生態系解剖**: なぜストアごとに異なる独自機能が生まれるのかを構造比較
- **3問インタラクティブ診断**: 端末・目的・好みのタイプから最適なTOP 3を提案
- **オンリーワン機能・目利きクイズ（全6問）**: 実在する異次元機能からアプリを当てるクイズ
- **リアルタイム来客数カウンター**: Abacus Counter API 連携で「累計来客数」「本日の来客数（JST）」「あなたの訪問回数」を計測（同一セッション重複カウント防止・ローカル非加算・オフラインキャッシュ対応）
- **HisatorNotebook PRバナー掲載**: `https://hisator-notebook.com/` への公式スポンサー広告を搭載

## ファイル構成

- `index.html` — サイト本体（セマンティックHTML5・SEO/OGP対応）
- `styles.css` — バニラCSSによるエディトリアル図鑑デザインシステム
- `data.js` — 全36アプリ標本データ・3大ストア解説・クイズ問題集
- `app.js` — 検索・比較・詳細モーダル・診断・クイズのインタラクティブ制御
- `counter.js` — リアルタイム来客数カウンター
- `assets/` — ヒーロー図鑑イラスト (`hero-instruments.jpg`)・HisatorNotebookロゴ (`hisator-logo.png`)
