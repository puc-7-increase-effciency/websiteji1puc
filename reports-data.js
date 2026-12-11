// コンテストの参加記。ここに書き足すと reports.html に表示されます。
//
// ■ 種類（types）
//   参加記の分け方です。ページ上のボタンで種類ごとに絞り込めます。並び順はこのリストの順です。
//     id    … 参加記の type に書く名前（英数字）
//     name  … ページに出す名前
//     name_en … 英語で表示するときの名前
//     color … 色
//
// ■ 参加記（entries）
//   1件ずつ { } で書き足します。一覧は日付の新しい順に自動で並びます。項目は必要なものだけでOKです。
//     date     … 日付（'2026-11-28' の形）
//     type     … 種類の id（'domestic' か 'dx'）
//     title    … コンテスト名
//     category … 部門
//     bands    … バンド
//     qso      … 交信数
//     score    … 得点
//     result   … 結果（順位など）
//     photo    … 写真（'img/photos/xxx.jpg' の形。写真は img/photos に入れる）
//     summary  … 一覧に出す短い紹介文
//     prep     … 準備
//     events   … 当日の出来事
//     review   … 反省点
//
//   英語（ページを English で見ている人向け）:
//     title_en, category_en, result_en, summary_en, prep_en, events_en, review_en を書くと、
//     英語のときはそちらを出します。書かなければ日本語のまま出ます。
//
//   文章は ` ` （バッククォート）で囲むと、改行をそのまま書けます。
//   空の行を1行あけると、段落が分かれます。
//
// 書き方の例（先頭の // を外すと表示されます）:
//
// { date: '2026-11-28', type: 'dx', title: 'CQ WW DX Contest CW',
//   category: 'シングルオペ 全バンド', bands: '7 / 14 / 21MHz', qso: 812, score: '512,340', result: 'JA 12位',
//   photo: 'img/photos/cqww.jpg',
//   summary: '初めて48時間フルで参加したコンテスト。',
//   prep: `アンテナを張り直して、ログソフトの設定を見直した。
//
// 前の週にリグの調子も確認した。`,
//   events: `2日目の朝にヨーロッパが大きく開けた。`,
//   review: `夜の時間帯の休み方を考える。` },

window.CONTEST_REPORTS = {
  types: [
    { id: 'domestic', name: '国内コンテスト', name_en: 'Domestic contests', color: '#ff8a4c' },
    { id: 'dx',       name: 'DXコンテスト',   name_en: 'DX contests',       color: '#ffd23f' }
  ],

  entries: [
  ]
};
