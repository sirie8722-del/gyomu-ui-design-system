# 卸売業向け販売管理システム UI 調査（アラジンオフィス / Odoo 18 / 商蔵奉行クラウド）

## 1. 調査範囲と日付

- 調査日: 2026-11-30
- 調査者: research-wholesale（対象製品 UI 刷新のための机上調査）
- 対象: アラジンオフィス（株式会社アイル）、Odoo 18.0（Odoo S.A.）、商蔵奉行クラウド（株式会社オービックビジネスコンサルタント／OBC）
- 対象画面: 01 受注入力、02 在庫照会、08 経営ダッシュボード、一覧画面、詳細画面
- 方法: 公式サイト、公式ドキュメント、公式導入事例の本文と画像の alt・キャプション・ファイル名を読んだ。Web 取得は約 45 回。
- 調査の前提と制約（詳細は 5 章）
  - 画像はダウンロードも閲覧もしていない。「観察できた UI 要素」は、公式ページの本文、画像の alt・キャプション・ファイル名から分かる範囲に限る。ピクセル単位の配色やレイアウトは、ほとんど確認できていない。
  - 長いページは取得ツールが後半を要約した。要約から得た記述には「（要約由来）」と付けた。
  - 第三者サイト（比較サイト）は補助として 1 か所だけ参照し、その旨を明記した。
  - 「種別」の凡例: 実画面＝実際の操作画面、宣伝＝宣伝用イメージ、マニュアル図＝公式マニュアルの図、動画＝公式動画。

---

## 2. 製品別

### 2.1 アラジンオフィス（株式会社アイル）— 最重点

**概要**
- 販売・購買・在庫管理のパッケージ。オンプレミス版のほか「アラジンクラウド（アラジンクラウドソリューション）」がある（https://aladdin-office.com/cloud ）。業種別ページには卸・商社向け（/wholesale）がある。導入実績は「6,000社以上」と記載（/feature）。
- バージョン表記は公式サイトで確認できなかった（未確認）。
- 公式サイトの画面画像はすべて遅延読み込みのプレースホルダー（空の SVG）か、alt が空の webp だった。実画面の画像 URL は特定できていない。画面の内容は本文の機能説明から読み取った。
- 画像の利用条件: 明示の規約は見つからなかった。フッターは「Copyright (C) I'LL,inc. All rights reserved.」。

**確認できた画面の一覧**

| 画面名 | 重点画面番号 | 種別 | 出典 URL（ページタイトル） | 公開・更新時期 | 画像 URL |
|---|---|---|---|---|---|
| 受注入力（在庫切れアラート、在庫検索〔未来在庫確認〕、付箋、粗利率アラート） | 01 | 宣伝（機能紹介ページの画面図。alt「受注入力」760×470、「在庫検索機能（未来在庫確認）」698×507 ほか） | https://aladdin-office.com/hanbai/kinou/kinou02 （受注管理｜販売管理ソフト「アラジンオフィス」） | 不明 | 特定できず（空 SVG のプレースホルダー） |
| 受発注同時計上入力（商検索、得意先単価履歴・仕入先単価履歴） | 01 | 宣伝（画面図） | 同上 | 不明 | 特定できず |
| 出荷処理、受注一括更新 | 一覧 | 宣伝（画面図） | 同上 | 不明 | 特定できず |
| 見積入力（行挿入区分、単価更新区分、Perless フォルダ）、見積明細表【決定分析】 | 01／一覧 | 宣伝（画面図） | https://aladdin-office.com/hanbai/kinou/kinou01 （単価・見積管理） | 不明 | 特定できず |
| 売上入力（上段に伝票、下段に明細、要注意項目の背景色変化、F1：登録） | 01 | 宣伝（本文での説明） | https://aladdin-office.com/hanbai （販売管理システム（ソフト）「アラジンオフィス」） | 不明 | 特定できず |
| 入出庫計上入力、予定在庫一覧表、適正／滞留／預り在庫一覧表、棚卸差異 | 02 | 宣伝（画面図・帳票図） | https://aladdin-office.com/zaiko （在庫管理システム（ソフト）の特徴や機能・導入メリットを紹介｜アラジンオフィス） | 公開 2017-10-25／最終更新 2026-02-06（ページ記載） | 特定できず（webp。alt なし） |
| 卸・商社向け機能（受発注同時計上、Web-EDI 取込、各種単価、預り・取置・積送在庫、貿易帳票、実績集計） | 01／02 | 宣伝（576×324 の webp 6 点。alt 空） | https://aladdin-office.com/wholesale （卸・商社向けの販売・購買・在庫管理システム「アラジンオフィス」） | 不明 | 特定できず |
| アラジンデザイナー（実績表、グラフ化、ログ、承認） | 08 | 宣伝（空 SVG。alt「実績表イメージ」「グラフ化機能」「承認機能」） | https://aladdin-office.com/hanbai/kinou/kinou07 （本文 H1「便利機能・セキュリティ機能」） | 不明 | 特定できず |
| 業務別一覧（メインメニューの構成：デザイン設定、お気に入りメニュー等） | ナビ | 宣伝（本文） | https://aladdin-office.com/kinou （業務別一覧） | 不明 | 特定できず |
| ハンディターミナル在庫照会・発注処理 | 02（モバイル） | 宣伝（webp 480×346、見出し「在庫照会」「発注処理」） | https://aladdin-office.com/cooperation/handy （ハンディターミナル連携） | 不明 | 特定できず |
| 製品紹介動画「3分でわかる！アラジンオフィス製品紹介」 | 全般 | 動画 | https://www.youtube.com/watch?v=VO2urhtDMyQ （トップページからリンク） | 不明 | — |
| 導入事例 テイクハート株式会社様（玩具卸。アラジン EC と在庫をリアルタイム連携） | 01／02 | 公式導入事例（画面キャプチャなし） | https://aladdin-office.com/case/takeheart | 「2025年8月3日／月刊トイジャーナルにて掲載」の記載 | 写真のみ |

**観察できた UI 要素**

- **配色**: 全体の配色は未確認。条件付きの色づけは確認できた。在庫不足の数量項目は背景が黄色になる（kinou02）。売上入力では、注意が必要な項目の「背景色が変化」する（/hanbai）。付箋機能では、色ごとにタイトルを付けた付箋を明細に貼れる（kinou02）。
- **レイアウト**: 伝票は「上段に伝票情報、下段に明細情報」（/hanbai）。付属機能は伝票単位で「Ctrl + O」で開く（kinou02）。
- **ナビゲーション**: メインメニューに「お気に入りメニュー」「デザイン設定」「グラフ・リスト設定」「メッセージ配信」「ログ管理」「ID権限設定」がある（/kinou）。メニューの階層は業務別で、販売管理→受注管理→受注入力／受発注同時入力／受注残管理／納期管理／手配管理（/kinou）。サイドバーや全体検索の有無は未確認。
- **テーブル設計**: 受注残は「受注明細表」で見る。受注一括更新では、指定納期・出荷予定日・納期回答日を伝票単位または明細単位でまとめて更新し、完了区分「未完／完了／すべて」で絞り込む（kinou02）。表示列のカスタマイズ、ステータスタブ、CSV 出力ボタンは未確認。
- **入力フォーム（受注入力）**
  - 伝票番号は自動採番（全連番・部門連番・年度連番）。
  - 「リピート機能」で過去の伝票を呼び出す（行複製・伝票複写に近い機能）。
  - 在庫不足は黄色背景で警告する。判定基準は「受注残を加味」か「受注残＋発注残を加味」から選ぶ。
  - 受注入力画面から「在庫検索（未来在庫確認）」を開ける。現在庫、販売可能数、有効在庫数、予定在庫（受注残・発注残の内訳）、組立可能数、入数換算値を確認できる。
  - 粗利率の上限・下限アラート。
  - 手配区分（「2：手配」で購買部門へ申し送り）。受発注同時区分（1 直送／2 手配／3 同時）。
  - 商品の探し方は「商検索」（取引先の過去販売履歴から探す）と「得意先単価履歴・仕入先単価履歴」（検索ウィンドウで得意先コードを切り替えると、他社や全取引先の単価も見られる）。
  - 単価は荷姿別・ランク別・掛率、得意先＋エンドユーザー別、キャンペーン単価、数量別単価（kinou01）。
  - 納品先とは別に「エンドユーザー区分」を持てる。
  - 出典はすべて https://aladdin-office.com/hanbai/kinou/kinou02 と kinou01。
  - コードの直接入力、オートコンプリート、Enter での移動の挙動は未確認。
- **詳細画面**: 見積から受注、受注から出荷処理への「引当」で伝票同士をつなぐ（kinou01／kinou02）。見積明細表【決定分析】で成約の有無を問い合わせられる。Perless 機能で伝票ごとに関連資料フォルダを作れる（添付に近い機能）（kinou01）。関連伝票タブや履歴タブの画面表現は未確認。
- **在庫照会**: 予定在庫一覧表は「商品別に、在庫の変動予定を明細単位で確認」する画面（/zaiko）。在庫区分は預り在庫・取置在庫・積送移動（/wholesale）。ロケーション・倉庫間移動の機能がある（/zaiko）。倉庫別にマトリクスで見る画面かどうかは未確認。
- **ダッシュボード**: 「ダッシュボード」という語は公式サイトで確認できなかった。代わりに販売・購買分析（日計表、管理表、推移表、2期間対比表、順位表、予実表）とグラフ化、BI ツール連携がある（/kinou、kinou07）。
- **レスポンシブ／モバイル**: スマートフォン・タブレットで伝票を承認できる（kinou07）。ハンディ端末でバーコードを読むと在庫を照会できる（/cooperation/handy）。クラウド版は「社内でも社外でも同じ画面での操作が可能」（/cloud）。PC 画面のレスポンシブ対応は未確認。
- 補助（第三者サイト）: 比較サイト saas.imitsu.jp（https://saas.imitsu.jp/cate-inventory-control/service/1462 ）は「在庫の引当管理」を非対応と整理している。一方、公式の kinou02 には「受注データ引当」や販売可能数・有効在庫数の記述があり、両者は一致しない。公式の記述を優先する。

### 2.2 Odoo 18.0（Odoo S.A.）

**概要**
- オープンソースの統合 ERP。Sales、Purchase、Inventory の各アプリがある。公式ドキュメントは版ごとに公開されていて、図は `_images/` 配下にある。
- ドキュメントのライセンス: GitHub リポジトリ odoo/documentation に「CC-BY-SA-4.0 license」の表示がある（https://github.com/odoo/documentation ）。ただし LICENSE ファイル本体と各ページのフッターには表記を確認できなかった。転載する場合は改めて確認が必要。
- 画像 URL: 下表のファイル名は各ページから見た相対パス（`_images/xxx.png`）。絶対 URL は、各ドキュメント URL を基準に解決したものになる。

**確認できた画面の一覧**

| 画面名 | 重点画面番号 | 種別 | 出典 URL（ページタイトル） | 公開・更新時期 | 画像 URL（ファイル名） |
|---|---|---|---|---|---|
| 見積／販売オーダーのフォーム | 01 | マニュアル図 | https://www.odoo.com/documentation/18.0/applications/sales/sales/sales_quotations/create_quotations.html （Create quotations — Odoo 18.0 documentation） | 不明（18.0 版） | quotation-form.png（alt "A typical quotation form in the Odoo Sales application."）、product-catalog.png、other-info-sales/delivery/invoicing/tracking.png、quotations-dashboard.png |
| 販売・購買オーダー行の予測アイコン → 予測レポート | 01／02 | マニュアル図 | https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/warehouses_storage/reporting/forecast.html （Forecasted report） | 不明 | so-forecast.png、forecast-chart.png、forecast-table.png |
| Stock report（在庫レポート） | 02 | マニュアル図 | https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/warehouses_storage/reporting/stock.html （Stock report — Odoo 18.0 documentation） | 不明 | stock-report.png |
| Moves history（在庫移動履歴） | 02 | マニュアル図 | https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/warehouses_storage/reporting/moves_history.html （Moves history dashboard） | 不明 | moves-history.png |
| RFQ／購買ダッシュボード（To Send／Waiting／Late） | 一覧／08 | マニュアル図 | https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/purchase/manage_deals/rfq.html （Requests for quotation） | 不明 | rfq-dashboard.png |
| Sales ダッシュボード | 08 | マニュアル図 | https://www.odoo.com/documentation/18.0/applications/productivity/dashboards.html （Dashboards） | 不明 | sales-dashboard.png（alt "Overview of Sales dashboard"） |
| ピボット／グラフ（Reporting） | 08 | マニュアル図 | https://www.odoo.com/documentation/18.0/applications/essentials/reporting.html （Reporting） | 不明 | graph-button.png、pivot-button.png、measures.png、comparison.png、bar/line/pie.png ほか |
| 検索・フィルター・グループ化・お気に入り | 一覧 | マニュアル図 | https://www.odoo.com/documentation/18.0/applications/essentials/search.html （Search, filter, and group records） | 不明 | search-values.png、preconfigured-filters.png、custom-filter1.png、group.png、favorites.png |
| 一覧の複数選択・エクスポート／インポート | 一覧 | マニュアル図 | https://www.odoo.com/documentation/18.0/applications/essentials/export_import_data.html （Export and import data） | 不明 | list-view-export.png、export-data-overview.png、import-button.png |
| チャター（ログノート、メッセージ、添付、フォロワー、履歴） | 詳細 | マニュアル図 | https://www.odoo.com/documentation/18.0/applications/productivity/discuss/chatter.html （Chatter） | 不明 | chatter-attach-files.png、chatter-search.png、chatter-activity-icons.png ほか |
| アクティビティ（予定・期限の色分け） | 詳細／一覧 | マニュアル図 | https://www.odoo.com/documentation/18.0/applications/essentials/activities.html （Activities） | 不明 | schedule-list-activity.png、activity-view.png、activities-menu.png ほか |
| スマートボタン（Delivery／Receipt） | 詳細 | マニュアル図 | https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/shipping_receiving/daily_operations/receipts_delivery_one_step.html （One-step receipt and delivery） | 不明 | receipts-delivery-one-step-receipt-smart-button.png、…-delivery-button.png |
| 請求方針と「Create Invoice」ボタン | 詳細 | マニュアル図 | https://www.odoo.com/documentation/18.0/applications/sales/sales/invoicing/invoicing_policy.html （Invoicing policies） | 不明 | invoicing-policy-order-lines.png ほか |

**観察できた UI 要素**

- **配色**: 画像を見ていないため、全体の配色は未確認。アクティビティの期限は色で分けていて、未来は緑、当日はオレンジ、超過は赤。ヘッダーの時計アイコンには赤い件数バッジが付く（Activities）。「Create Invoice」ボタンは部分出荷の確定後に紫になる（Invoicing policies、要約由来）。
- **レイアウト／詳細画面**
  - フォームの構成は、ステータスバー（見積を確定すると Sales Order へ遷移。Quotation sent → Sales order の記述）、スマートボタン（受注の Delivery、発注の Receipt。製品フォームの Forecasted）、本文タブ（Order Lines、Other Info〔Sales／Delivery／Invoicing／Tracking〕、Notes）、チャター。
  - チャターには Send message、Log note（社内限定、@メンション）、Activities、添付（クリップ）、フォロワー、メッセージ検索がある。フィールドの変更はタイムスタンプ付きで記録される。
  - 出典は Create quotations、Chatter、One-step receipt。
- **ナビゲーション**: 一覧の上部に検索バーがある。ドロップダウンから Filters／Group By／Favorites を開く（Search）。アプリ切替の UI やサイドバーの有無は、今回の取得範囲では未確認。
- **テーブル設計（一覧）**
  - 行をチェックボックスで複数選択し、アクションメニューから Export や Import records を実行する。エクスポートは .csv／.xls を選べ、項目のテンプレートを保存できる。
  - フィルターは同じグループ内が OR、グループ間が AND。カスタムフィルターを作れる。Group By は多段にできる。期間比較（前期・前年）がある。
  - 現在の検索条件を Favorites として保存できる。保存時に名前、既定フィルター、共有の有無を指定する（Search、Export）。
  - 一覧の表示列トグル（オプション列）はドキュメントで未確認。
- **入力フォーム（01）**
  - 顧客は必須項目。選ぶと請求先・納品先の住所が自動で入る。
  - 明細には「Add a product」「Catalog」「Add a section」「Add a note」がある。下部に Coupon／Promotions／Discount／Add shipping のボタン。数量は行ごとに編集する。納期は Other Info の Delivery Date（Create quotations）。
  - 販売・購買オーダーの行にあるグラフアイコン（View Forecast）から予測レポートへ移れる（Forecasted report）。
  - 顧客・商品欄のオートコンプリートの挙動、明細への在庫数のインライン表示は、ドキュメントの文面では未確認。
- **在庫照会（02）**
  - Stock report の列は On Hand（鉛筆で修正可）、Free to Use（未引当の手持ち）、Incoming、Outgoing、Unit Cost、Total Value。
  - 左サイドバーで Warehouses と Category ごとに絞り込める。
  - 行ごとのボタンは History（移動履歴）、Replenishment、Locations（ロケーション別の内訳）、Forecast。
  - Forecasted report はグラフと表で構成される。表の列は Receipt、Units、Used by、Delivery、Forecasted Inventory、Forecasted with Pending。Replenish（補充）、Update Quantity、予約・予約解除の操作がある。
  - Moves history の列は Date、Reference、Product、Lot/Serial、From、To、Quantity、Status。フィルターに To Do／Done／Incoming／Outgoing／Internal、Group By に Product／Location／Date 等がある。
- **ダッシュボード（08）**
  - Sales dashboard は見積・受注の件数、売上、平均受注額、月次売上グラフ、Top products など（要約由来）。左パネルにダッシュボードの一覧、上部にグローバルフィルター（既定は Last 90 days）があり、Share／Edit／Duplicate ができる（Dashboards）。
  - 購買ダッシュボードは To Send／Waiting／Late の件数ボタンと、自分の RFQ・全社の RFQ の集計（RFQ）。
  - ピボット・グラフは Measures で指標を選び、前期比較、.xlsx 出力ができる（Reporting）。
- **レスポンシブ／モバイル**: ドキュメントのナビゲーションに "Odoo mobile apps" のリンク名があるだけで、内容は未確認。

### 2.3 商蔵奉行クラウド（OBC）

**概要**
- 商奉行クラウド（販売）と蔵奉行クラウド（仕入・在庫）を統合したクラウド製品。サイト上の表記は「商蔵奉行ｉクラウド」。動作環境は Windows 11、Edge／Chrome の最新版、解像度 1366×768 以上を推奨（https://www.obc.co.jp/bugyo-cloud/akikura/spec ）。タブレット・スマートフォンでの利用環境の記載は見当たらなかった（未確認）。
- 画像の利用条件: ご利用条件（https://corp.obc.co.jp/terms/ 。/site/about からリダイレクト）には、「サイト内の文章・図形・デザイン等は、許諾なく複製・送信・頒布・改変等をすると著作権法違反となり、事前の連絡と許諾が必要」という趣旨が書かれている。このため本書では画像 URL の記録にとどめる。
- 画像 URL の形式: `https://www.obc.co.jp/hubfs/obc/v1/images/bugyo-cloud/akikura/function/<名前>.png`（拡大版は `_l.png`）。下表は相対名で記す。

**確認できた画面の一覧**

| 画面名 | 重点画面番号 | 種別 | 出典 URL（ページタイトル） | 公開・更新時期 | 画像 URL |
|---|---|---|---|---|---|
| 見積・受注・売上管理画面 | 01 | 宣伝（画面イメージ） | https://www.obc.co.jp/bugyo-cloud/akikura/function/acceptance （販売管理システムの商蔵奉行クラウド｜受注・売上管理） | 不明 | …/function/acceptance_pi01.png |
| 受注処理画面（受注と発注を 1 画面で処理） | 01 | 宣伝（画面イメージ） | 同上 | 不明 | …/function/acceptance_pi06.png（拡大 acceptance_pi06_l.png） |
| 取引金額の計算（明細ごとの粗利表示） | 01 | 宣伝 | 同上 | 不明 | …/function/acceptance_pi02.png |
| 出荷指示画面 | 一覧 | 宣伝 | 同上 | 不明 | …/function/acceptance_pi03.png |
| 直送取引の売上・仕入処理 | 01 | 宣伝 | 同上 | 不明 | …/function/acceptance_pi08.png |
| 動画「受注処理・売上処理」 | 01 | 動画 | https://www.youtube.com/embed/B4NN-EZcxZ4 （acceptance ページに埋め込み） | 不明 | — |
| 在庫一覧表 | 02 | 宣伝 | https://www.obc.co.jp/bugyo-cloud/akikura/function/stock （販売管理システムの商蔵奉行クラウド｜在庫管理・棚卸業務） | 不明 | …/function/stock_pi01.png |
| 在庫一覧表 → 商品受払帳（ドリルダウン） | 02 | 宣伝 | 同上 | 不明 | …/function/stock_pi02.png |
| 動画「在庫照会」 | 02 | 動画 | https://www.youtube.com/embed/3HskLD4D5Fk （stock ページに埋め込み） | 不明 | — |
| 発注・仕入管理画面、仕入処理画面 | 01（購買） | 宣伝 | https://www.obc.co.jp/bugyo-cloud/akikura/function/order （販売管理システムの商蔵奉行クラウド｜発注・仕入管理） | 不明 | …/function/order_pi01.png、order_pi04.png |
| 分析帳票画面（最大 5 軸、推移・対比、予算実績、クロス集計、Excel 出力） | 08 | 宣伝 | https://www.obc.co.jp/bugyo-cloud/akikura/function/analysis （販売管理システムの商蔵奉行クラウド｜分析帳票） | 不明 | …/function/analysis_pi01-2.png、analysis_pi03.png、analysis_pi05-2.png、analysis_pi07-2.png ほか |
| 動画「分析帳票・帳票活用」「みんなで使える（チャットボット連携）」 | 08 | 動画 | https://www.youtube.com/embed/IObiPKWDOHE 、https://www.youtube.com/embed/ROysgWr70Hc | 不明 | — |
| 請求締め（期間重複・未請求の警告、月 6 回締め） | 一覧 | 宣伝 | https://www.obc.co.jp/bugyo-cloud/akikura/function/claim （販売管理システムの商蔵奉行クラウド｜請求処理） | 不明 | …/function/claim_pi02.png、claim_pi03.png。動画 https://www.youtube.com/embed/E13HPAUZFY0 |
| 製品トップ（画面イメージ） | 全般 | 宣伝 | https://www.obc.co.jp/bugyo-cloud/akikura （販売管理システムの商蔵奉行クラウド ｜販売管理・在庫管理システムのOBC） | 「2026年8月末時点」の導入数注記あり。ページの更新日は不明 | hero_img202410.png（alt「商蔵奉行ｉクラウド画面イメージ」。ファイル名から 2024-10 の画像と推定されるが、未確認） |
| 特長（外出先で見積作成、注文状況確認、売上分析） | モバイル | 宣伝（場面イラストか画面かは未確認） | https://www.obc.co.jp/bugyo-cloud/akikura/feature （販売管理システムの商蔵奉行クラウド｜特長） | 不明 | feature_pi12.png、feature_pi02.png、feature_pi04-2.png ほか |
| 帳票サンプル PDF（受注明細表・受注残、在庫、発注残、分析） | 帳票 | 公式サンプル | https://www.obc.co.jp/hubfs/obc/assets/pdf/bugyo-cloud/akikura/print_sample01.pdf 、print_sample04.pdf 、print_sample05.pdf 、print_sample07.pdf | 不明 | — |

**観察できた UI 要素**

- **配色・レイアウト・ナビゲーション**: 画像を見ていないため未確認。本文に配色やメニュー構成の説明はない。
- **入力フォーム（01）**
  - 受注伝票の「伝票No.」を指定して売上伝票を起こせる（受注から売上への転記）。明細ごとに出荷状況を指定できる。
  - 見積はステータス（案件中、成約済、失注）で管理し、成約済の見積を受注・売上へつなぐ。
  - 消費税率は日付と商品から自動で判定する。明細ごとに粗利を表示する（acceptance）。
  - 受注と発注を 1 画面で処理できる（acceptance_pi06 の alt）。
  - 得意先・商品コードの入力方式、明細での在庫数表示は未確認。
- **在庫照会（02）**
  - 在庫数量と在庫金額を自動で計算する。評価方法を選べる。
  - 在庫一覧から商品受払帳へドリルダウンできる。
  - 伝票計上時にロケーション（棚番）を指定し、ロケーション別の在庫を見られる。
  - 入荷予定を見込んだ引当には、上位版（商蔵奉行V ERPクラウド等）か入出荷管理オプションが必要（stock の注記）。
  - 発注残は、仕入明細ごとに入荷状況（全数入荷、一部入荷）を指定すると自動で管理される（order）。
- **一覧**: 請求締めでは期間の重複や未請求期間を警告する（claim）。保存済み検索、ステータスタブ、一括操作は未確認。
- **ダッシュボード（08）**: 「ダッシュボード」の語は確認できなかった。分析帳票で集計軸（最大 5 軸）、推移表・対比表、予算実績対比、クロス集計を作れる。明細や伝票まで「瞬時に追跡」でき、Excel 出力とメール添付に対応する（analysis）。チャットボット連携でスマートフォンから問い合わせると AI が答える（feature、analysis の動画見出し）。
- **レスポンシブ／モバイル**: 推奨解像度は 1366×768 以上の PC（spec）。モバイル専用画面は未確認。

---

## 3. 製品別 UI 比較表

| 観点 | アラジンオフィス | Odoo 18 | 商蔵奉行クラウド |
|---|---|---|---|
| 配色 | 全体は未確認。在庫不足は黄色背景、要注意項目は背景色を変える、色つき付箋を明細に貼れる | 全体は未確認。アクティビティ期限を緑・橙・赤で分ける、件数バッジは赤 | 未確認 |
| レイアウト | 伝票は上段にヘッダー、下段に明細。付属機能は Ctrl+O で開く | ステータスバー＋スマートボタン＋タブ付きフォーム＋チャター | 未確認（受注と発注を 1 画面で処理する画面がある） |
| ナビ | 業務別の階層メニュー、お気に入りメニュー、メニューのデザイン設定 | 検索バーに Filter・Group By・Favorites を統合。アプリ切替の UI は未確認 | 未確認 |
| テーブル | 受注明細表（受注残）、受注一括更新（納期等を明細単位で一括更新）、完了区分で絞り込み | 複数選択→アクション、Export（項目テンプレートの保存）、多段 Group By、期間比較、保存済み検索（共有可） | 在庫一覧から商品受払帳へドリルダウン、帳票の Excel 出力 |
| フォーム | リピート（過去伝票の呼び出し）、商検索（取引履歴から探す）、得意先・仕入先の単価履歴、在庫切れアラート、未来在庫の検索、粗利アラート、手配・直送区分 | 顧客を選ぶと住所が自動で入る、Add a product／Catalog／Section／Note、行ごとの予測アイコン（View Forecast） | 受注 No. の指定で売上を起こす、明細ごとの出荷状況、明細ごとの粗利、税率の自動判定 |
| 詳細 | 見積→受注→出荷の引当、見積決定分析、Perless フォルダ（関連資料） | スマートボタンで関連伝票へ移動、チャター（ログ・添付・アクティビティ・変更履歴） | 見積ステータス（案件中・成約・失注）、受注→売上の連携 |
| ダッシュボード | 分析帳票（推移・対比・順位・予実）、グラフ化、BI 連携。「ダッシュボード」の語は未確認 | Sales ダッシュボード（KPI、月次グラフ、Top products、グローバルフィルター）、購買の To Send／Waiting／Late 件数 | 分析帳票（5 軸、予実、クロス集計、伝票まで追跡）、チャットボット |
| レスポンシブ | スマホ・タブレットでの承認、ハンディでの在庫照会、クラウドで社外から同じ画面 | モバイルアプリがある（ドキュメント内容は未確認） | 推奨は PC（1366×768 以上）。スマホは AI チャットで問い合わせる形 |

---

## 4. 対象製品に取り入れるべき優れた UI パターン

| # | パターン名 | 確認した製品・画面と出典 | 解決する対象製品の弱点 |
|---|---|---|---|
| P1 | 取引履歴からの商品検索と単価履歴の参照（「商検索」「得意先単価履歴」） | アラジンオフィス 受発注同時計上入力 https://aladdin-office.com/hanbai/kinou/kinou02 | 「セレクト＋検索ボタンだけ」の商品選択。得意先ごとのよく買う商品と前回単価を候補の上位に出す。コード直接入力とオートコンプリートの候補ソースとして使う |
| P2 | 過去伝票のリピート（伝票複写） | アラジンオフィス 受注入力「リピート機能」（kinou02） | 行複製・伝票複製がない |
| P3 | 明細の在庫不足インライン警告（背景色）と判定基準の選択 | アラジンオフィス 受注入力の在庫切れアラート（kinou02）。売上入力の要注意項目の背景色（https://aladdin-office.com/hanbai ） | 明細に在庫数・引当可能数が出ない |
| P4 | 明細行から開く未来在庫ポップアップ（現在庫・販売可能数・有効在庫・受注残／発注残の内訳） | アラジンオフィス 在庫検索（未来在庫確認）（kinou02）。Odoo の販売オーダー行の予測アイコン → Forecasted report https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/warehouses_storage/reporting/forecast.html | 明細に引当可能数が出ない。在庫照会に入荷予定・出荷予定がない |
| P5 | 在庫照会の列設計 On Hand／Free to Use／Incoming／Outgoing と、行から History・Locations・Forecast・Replenish へのドリルダウン | Odoo Stock report https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/warehouses_storage/reporting/stock.html | 在庫照会に発注残・入荷予定・出荷予定・倉庫別・履歴ドリルダウンがない |
| P6 | 倉庫・カテゴリの左サイドパネル絞り込み | Odoo Stock report（同上） | 倉庫別在庫が見られない |
| P7 | 在庫一覧 → 商品受払帳のドリルダウン | 商蔵奉行クラウド 在庫管理 https://www.obc.co.jp/bugyo-cloud/akikura/function/stock 。Odoo Moves history https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/warehouses_storage/reporting/moves_history.html | 在庫履歴のドリルダウンがない |
| P8 | 件数つきのステータスボタン（To Send／Waiting／Late） | Odoo 購買 RFQ ダッシュボード https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/purchase/manage_deals/rfq.html | 一覧にステータスタブ（件数つき）がない |
| P9 | 検索バーに Filter・Group By・Favorites（保存済み検索、既定化、共有）を統合 | Odoo https://www.odoo.com/documentation/18.0/applications/essentials/search.html | 保存済み検索・絞り込みがない |
| P10 | 複数選択 → アクションメニュー（Export、項目テンプレートの保存） | Odoo https://www.odoo.com/documentation/18.0/applications/essentials/export_import_data.html | 一括操作・CSV 出力がない（表示列のカスタマイズは、エクスポート項目の選択 UI を流用できる。一覧の列トグル自体はドキュメントで未確認） |
| P11 | 明細単位の一括更新（納期・出荷予定日・納期回答日）と完了区分での絞り込み | アラジンオフィス 受注一括更新（kinou02） | 一括操作がない |
| P12 | 閲覧はステータスバー＋スマートボタン（関連伝票の件数）＋チャター（履歴・メモ・添付）で見せる | Odoo Create quotations、Chatter https://www.odoo.com/documentation/18.0/applications/productivity/discuss/chatter.html 、One-step receipt（Delivery／Receipt スマートボタン） | グレーアウトした入力欄で閲覧させている。関連伝票・履歴タブがない |
| P13 | 見積ステータス（案件中・成約・失注）と、上流伝票 No. の指定で下流伝票を起こす | 商蔵奉行クラウド 受注・売上管理 https://www.obc.co.jp/bugyo-cloud/akikura/function/acceptance 。アラジンオフィス 見積→受注の引当（kinou01） | 見積→受注→売上の関連が見えない |
| P14 | 明細ごとの粗利表示と粗利率アラート | 商蔵奉行クラウド acceptance（明細ごとの粗利）、アラジンオフィス 粗利率アラート（kinou02） | 入力時の利益チェック（弱点一覧にはないが、伝票入力の質を上げる） |
| P15 | 締め処理の事前警告（期間の重複・未請求期間） | 商蔵奉行クラウド 請求処理 https://www.obc.co.jp/bugyo-cloud/akikura/function/claim | 締処理・請求の誤操作防止 |
| P16 | ダッシュボードのグローバル期間フィルターと KPI＋月次グラフ＋ランキングの構成。KPI から明細へドリルダウン | Odoo Dashboards https://www.odoo.com/documentation/18.0/applications/productivity/dashboards.html 。商蔵奉行 分析帳票（伝票まで追跡、予実対比）https://www.obc.co.jp/bugyo-cloud/akikura/function/analysis | 08 経営ダッシュボードの設計。目標達成率は商蔵奉行の予算実績対比が参考になる |
| P17 | お気に入りメニュー | アラジンオフィス メインメニュー https://aladdin-office.com/kinou | 上部に 15 項目を横並びにしたナビ（サイドバーの「お気に入り」セクションとして取り入れる。全体検索に当たる機能は 3 製品とも未確認） |
| P18 | 明細の色つき付箋（タイトルつき、明細表で抽出できる） | アラジンオフィス 付箋機能（kinou02） | 明細ごとの申し送りやフォロー管理 |

---

## 5. 未確認事項・調査の限界

- **画像を見ていない**: 3 製品とも、画面画像そのものは見ていない。アラジンオフィスは公式サイトの画像が遅延読み込みのプレースホルダーで、実画面の画像 URL を特定できなかった。そのため、配色・フォント・密度・アイコン・レイアウト寸法の比較は全製品で未確認。商蔵奉行とアラジンの画像は「宣伝用の画面イメージ」で、実際の操作画面と同じかどうかは未確認。
- **ページの要約**: 長いページ（Odoo ドキュメント全般、aladdin /hanbai、/zaiko、/feature）は取得ツールが後半を要約しており、逐語では確認していない。
- **入力操作の詳細**: コード直接入力、オートコンプリート、Enter で次セルへ移る、行複製のキー操作は、3 製品とも公式文面で確認できなかった。例外はアラジンの「Ctrl + O」（付属機能）と「F1：登録」。
- **全体検索・サイドバー**: 3 製品とも、全体検索（コマンドパレット）とサイドバー構成は未確認。Odoo のアプリ切替やトップメニューも、今回の取得範囲では未確認。
- **Odoo の一覧と見積フォーム**: 一覧の表示列トグル（オプション列）、明細へのインライン在庫表示（在庫ウィジェット）、Invoices スマートボタン、ステータスバーの全段階は、ドキュメント文面で未確認。
- **Odoo の在庫ダッシュボード**: Inventory Overview（作業種別カードの To Process 件数）は該当ページを特定できず、未確認。
- **公式動画**: 一覧に挙げた公式動画（アラジン VO2urhtDMyQ、OBC B4NN-EZcxZ4／3HskLD4D5Fk／IObiPKWDOHE／ROysgWr70Hc／E13HPAUZFY0）は視聴していない。YouTube 上の正式タイトルと公開日も未確認。アラジンの /movie ページは動画の埋め込み先を取得できなかった。
- **日付**: ページの公開・更新日が分かったのは aladdin /zaiko（2017-10-25 公開、2026-02-06 更新）、アラジン導入事例（2025-08-03 掲載）、OBC トップの「2026年8月末時点」注記だけで、その他は不明。Odoo は 18.0 版のドキュメントで、版の更新日は不明。
- **利用条件**: OBC はサイトコンテンツの無断複製を禁止していて、許諾が必要（https://corp.obc.co.jp/terms/ ）。アラジンは著作権表示のみで、個別の利用条件は未確認。Odoo ドキュメントは GitHub で CC-BY-SA-4.0 の表示を確認したが、LICENSE 本体と適用範囲は未確認。いずれも画像の転載はせず、URL の参照にとどめる。
- **引当機能の情報の食い違い**: 第三者の比較サイト（saas.imitsu.jp）は、アラジンオフィスの在庫引当管理を「非対応」としている。公式の記述（受注データ引当、販売可能数・有効在庫数）とは一致しない。実機での確認が必要。
- **調査環境の制約**: 調査環境の一部の検索 API が使えなかったため、検索は少数のクエリに限り、公式サイトのリンクをたどる方法で補った。アラジンの業種別サブページ（/wholesale/technical-service、/wholesale/development）、kinou03〜06、OBC の deposit／payment ページは未取得。
