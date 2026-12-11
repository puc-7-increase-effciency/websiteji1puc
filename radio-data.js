// アマチュア無線の記録。ここに書き足すと radio.html に表示されます。
//
// ■ カテゴリ（categories）
//   記録の分け方です。ページでは「すべて」のときカテゴリごとに見出しを立てて分けて並べ、
//   上のボタンでカテゴリごとに絞り込めます。並び順はこのリストの順です。
//   新しいカテゴリを作るときは1行足すだけです（id は英数字で、記録の type に書く名前）。
//     id      … 記録の type に書く名前
//     name    … ページに出す名前
//     name_en … 英語で表示するときの名前
//     color   … カードの色
//     contest … true にすると「コンテスト参加」の回数に数える
//
// ■ 記録（reports）
//   1件ずつ { } で書き足します。type にカテゴリの id を書くと、そのカテゴリに入ります。
//   同じカテゴリの中は日付の新しい順に自動で並びます。項目は必要なものだけでOKです。
//     date（日付）, type（カテゴリ）, title（題名）, category（部門）, qso（交信数）,
//     score（得点）, result（結果）, place（場所）, bands（バンド）, text（ひとこと）, photo（写真）
//
// ■ 英語（ページを English で見ている人向け）
//   title_en, category_en, result_en, place_en, text_en を書くと、英語のときはそちらを出します。
//   書かなければ日本語のまま出ます（書かなくても表示が消えることはありません）。
//
// 書き方の例（先頭の // を外すと表示されます）:
//
// { date: '2026-11-28', type: 'dx', title: 'CQ WW DX Contest CW',
//   category: 'シングルオペ 全バンド', qso: 812, score: '512,340', result: 'JA 12位',
//   text: '初めて48時間フルで参加。', photo: 'img/photos/cqww.jpg',
//   category_en: 'Single Op All Band', result_en: '12th in JA', text_en: 'My first full 48-hour run.' },
//
// { date: '2026-10-12', type: 'portable', title: '○○山から移動運用',
//   place: '長野県 ○○郡', bands: '7MHz / 14MHz', qso: 64,
//   text: '山頂から運用。' },

window.RADIO = {
  categories: [
    { id: 'dx',       name: 'DXコンテスト',   name_en: 'DX contests',          color: '#ffd23f', contest: true },
    { id: 'domestic', name: '国内コンテスト', name_en: 'Domestic contests',    color: '#ff8a4c', contest: true },
    { id: 'portable', name: '移動運用',       name_en: 'Portable operations',  color: '#3cff9a' },
    { id: 'log',      name: '活動記録',       name_en: 'Activity log',         color: '#8fb3ff' }
  ],

  reports: [
  ]
};
