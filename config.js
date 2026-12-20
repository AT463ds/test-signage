/* =========================================================
   アトラス志村三丁目 デジタルサイネージ：設定ファイル（config.js）
   ・ここを書き換えて GitHub に保存すると、数分で画面に反映されます（毎日4時ごろにも自動で読み直します）。
   ・index.html を新しい版に差し替えても、このファイルはそのまま使えます（API のURLの書き写しは不要）。
   ・見た目（色・上部バーの画像）は theme.css で変えます。
   ========================================================= */
window.SIGNAGE_CONFIG = {
  // ★ Google Apps Script のウェブアプリのURL（…/exec で終わるもの）を貼り付けます
  api: 'https://script.google.com/macros/s/AKfycbzMTDfDhxemjvmLWDjr_pnVFAOu3SnlkMkJETTL5xnmR7wnxZNvGphzCqM6LA545kE0/exec',
  // 運行情報の路線（Code.gs の RAIL_LINES と同じ順番にします）
  // code・color・shape は路線マークの既定値。ODPT の路線情報（路線記号・路線色）が取れればそちらを使います。
  // shape：'circle'＝丸（都営地下鉄の形）、'square'＝角丸の四角（JR東日本の形）
  lines: [
    {name:'都営三田線', code:'I',  color:'#0079C2', shape:'circle'},
    {name:'JR山手線',   code:'JY', color:'#80C241', shape:'square'},
    {name:'JR埼京線',   code:'JA', color:'#00AC9A', shape:'square'}
  ],
  // 出典の表記（クレジット）。contact は問い合わせ先の表示
  credit: {
    contact: 'アトラス志村三丁目 管理組合',
    // 都営データの【コンテンツ等の名称】（ODPT のデータセットページの名称に合わせて書き換えてください）
    toeiTitle: '列車運行情報',
    // 画面右下のコピーライト表記
    copyright: '© 2026 Digital Signage Committee, Atlas Shimura 3-chome Condominium Association'
  },
  background: {
    opacity: 0.6,         // 背景写真の濃さ（0=非表示 ～ 1=そのまま）
    panelOpacity: 0.88    // ボタン・カードの不透明度
  },
  // 初期画面の項目。link のあるものだけがタッチで開きます。
  homeItems: [
    {title:'大切なお知らせ', link:'docs:notice', sub:'管理組合・管理会社からのお知らせ', go:'ひらく'},
    {title:'コミュニティ', link:'docs:event', sub:'マンションイベント', go:'ひらく'},
    {title:'生活・公共サービス', link:'transit', sub:'電車の運行情報', go:'ひらく'},
    {title:'防災・防犯', link:'docs:bousai', sub:'防災・防犯の情報', go:'ひらく'},
    {title:'工事・設備点検', link:'docs:works', sub:'工事の予定・設備点検のご案内', go:'ひらく'},
    {title:'落とし物', link:'docs:lost', sub:'落とし物のお知らせ', go:'ひらく'},
  ],
  // トップのメニューボタンの下に出すプレビュー（そのページの掲示物を count 枚ずつ、seconds 秒ごとに切り替え）
  homePreview: {count: 3, seconds: 8, size: 320},
  // Google Drive のフォルダで管理する一覧（画像・PDF）。キーは Code.gs の CATEGORIES と同じにします。
  // back＝「戻る」の行き先（無い場合は「トップへ」だけ表示）
  categories: {
    event:  {title:'マンションイベント', crumb:'コミュニティ ＞ マンションイベント'},
    notice: {title:'大切なお知らせ'},
    works:  {title:'工事・設備点検'},
    bousai: {title:'防災・防犯'},
    lost:   {title:'落とし物'}
  },
  idleSeconds: 30,                // 無操作でトップへ戻るまでの秒数
  // 気象庁の予報データ（東京都）。通常はサーバー経由で取得し、取れないときだけブラウザから直接取得します。
  weather: {url:'https://www.jma.go.jp/bosai/forecast/data/forecast/130000.json', areaCode:'130010', tempCode:'44132', refreshMin:10,
    amedas:{base:'https://www.jma.go.jp/bosai/amedas/data', point:'44132'}},
  trainRefreshMin: 3,             // 運行情報の更新間隔（分）
  slideshow: {
    seconds: 8,                   // 1枚あたりの表示秒数
    reloadMin: 5,                 // Drive フォルダを読み直す間隔（分）
    // トップのスライドショーに出す一覧と順番（categories のキー）。外したいものは消してください。
    categories: ['notice', 'works', 'bousai', 'lost', 'event']
  },
  thumbSize: 800,                 // 一覧のサムネイルの大きさ（ピクセル）
  slideSize: 2000,                // スライドショーで使う表示用画像の大きさ（ピクセル）
  // 画像・PDFを端末に保存して、2回目以降はすぐ表示します（再起動しても残ります）
  // prefetchPdfMB：この大きさ（MB）までのPDFは、空いている時間に先に読み込んでおきます（0で無効）
  storage: {enabled: true, prefetchPdfMB: 15}
};
