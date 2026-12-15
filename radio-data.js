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
//     date（日付）, date_end（2日以上にわたるときの最終日。書くと「2026.11.14–11.15」と出ます）, type（カテゴリ）, title（題名）, category（部門）, qso（交信数）,
//     score（得点）, result（結果）, place（場所）, bands（バンド）, text（ひとこと）, photo（写真）
//     table（スコア表。ロガーのスコア画面を文字にしたもの。題名の下に出します）
//       title（上の帯）, leftBand（true でバンドの列を左寄せ）, left（左寄せにする列の番号。0から数える。例 [1]）, before（表の前の行）, head（見出し）, rows（各行）, total（合計の行）, after（表の後の行）
//       table があるときは、交信数は表の中に出るので下の欄には出しません（上の「記録した交信」には数えます）
//
// ■ 英語（ページを English で見ている人向け）
//   title_en, category_en, result_en, place_en, text_en を書くと、英語のときはそちらを出します。
//   書かなければ日本語のまま出ます（書かなくても表示が消えることはありません）。
//
// ■ 成績（results）
//   賞状の内容です。ページの「成績」に、年ごと（新しい年が上）に並びます。
//   同じ年の中は、書いた順に並びます。
//     year（コンテストが行われた年）, contest（コンテスト名）, category（部門）, rank（順位）
//   英語のときは contest_en / category_en / rank_en を出します。
//   rank_en を書かなければ「第1位」「全国第3位」「1エリア第2位」「優勝」「準優勝」「奨励賞」は自動で英語にします。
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
    { date: '2026-11-28', type: 'dx', title: 'CQ WW DX CW CONTEST', category: 'SOAB LP', qso: 1364,
      table: {
        title: 'JI1PUC Score - 1,142,400 Points',
        before: ['Contest: CQWWCW'],
        head: ['Band', 'QSOs', 'Pts', 'ZN', 'Cty', 'Pt/Q'],
        rows: [
          ['1.8',    '3',    '1',   '2',  '2', '0.3'],
          ['3.5',  '106',  '207',  '19', '25', '2.0'],
          ['7',    '352',  '881',  '30', '56', '2.5'],
          ['14',   '346',  '837',  '30', '62', '2.4'],
          ['21',   '492', '1187',  '28', '57', '2.4'],
          ['28',    '65',  '151',  '18', '21', '2.3']
        ],
        total: ['Total', '1364', '3264', '127', '223', '2.4'],
        after: ['Score: 1,142,400', "1 Mult = 3.9 Q's"]
      } },

    { date: '2026-09-05', date_end: '2026-09-07', type: 'dx', title: '第67回 ALL ASIAN DX CONTEST SSB', category: 'SOAB LP', qso: 997,
      table: {
        title: 'JI1PUC Score - 405,131 Points',
        before: ['Contest: ALLASIASSB'],
        head: ['Band', 'QSOs', 'Pts', 'Cty', 'Pt/Q'],
        rows: [
          ['3.5',   '2',   '12',  '2', '6.0'],
          ['7',    '47',   '91', '15', '1.9'],
          ['14',  '293',  '803', '54', '2.7'],
          ['21',  '645', '1753', '73', '2.7'],
          ['28',   '10',   '60',  '5', '6.0']
        ],
        total: ['Total', '997', '2719', '149', '2.7'],
        after: ['Score: 405,131', "1 Mult = 6.7 Q's"]
      } },

    { date: '2026-03-28', date_end: '2026-03-29', type: 'dx', title: 'CQ WW WPX SSB 2026', category: 'SOAB LP', qso: 1101,
      table: {
        title: 'JI1PUC Score - 1,850,940 Points',
        before: ['Contest: CQWPXSSB'],
        head: ['Band', 'QSOs', 'Pts', 'WPX', 'Pt/Q'],
        rows: [
          ['3.5',  '12',   '29',   '2', '2.4'],
          ['7',   '101',  '351',  '34', '3.5'],
          ['14',   '65',  '163',  '20', '2.5'],
          ['21',  '746', '1926', '480', '2.6'],
          ['28',  '177',  '469',  '94', '2.6']
        ],
        total: ['Total', '1101', '2938', '630', '2.7'],
        after: ['Score: 1,850,940', "1 Mult = 1.7 Q's"]
      } },

    { date: '2025-12-13', date_end: '2025-12-15', type: 'dx', title: 'ARRL 10m CONTEST 2025', category: 'MIX LP', qso: 645,
      table: {
        title: 'JI1PUC Score - 269,280 Points',
        before: ['Contest: ARRL10M'],
        head: ['Band', 'Mode', 'QSOs', 'Pts', 'S-P', 'Cty', 'Pt/Q'], left: [1],
        rows: [
          ['28', 'CW',  '579', '2316', '36', '52', '4.0'],
          ['28', 'USB',  '66',  '132',  '4', '18', '2.0']
        ],
        total: ['Total', 'Both', '645', '2448', '40', '70', '3.8'],
        after: ['Score: 269,280', "1 Mult = 5.9 Q's"]
      } },

    { date: '2025-09-06', date_end: '2025-09-08', type: 'dx', title: '第66回ALL ASIAN DXコンテスト phone', category: 'SOAB LP Junior', qso: 331,
      table: {
        title: 'Points', leftBand: true,
        head: ['Band', 'QSOs', 'Pts', 'Multi'],
        rows: [
          ['7MHz',   '17',  '41', '10'],
          ['14MHz',  '74', '166', '29'],
          ['21MHz', '195', '445', '49'],
          ['28MHz',  '45', '218', '18']
        ],
        total: ['Total', '331', '870', '106'],
        after: ['Score : 870x106=92,220点']
      } },

    { date: '2025-03-29', date_end: '2025-03-31', type: 'dx', title: 'CQ WW WPX SSB 2025', category: 'SOAB LP', qso: 1123,
      table: {
        title: 'JI1PUC Score - 1,790,960 Points',
        before: ['Contest: CQWPXSSB'],
        head: ['Band', 'QSOs', 'Pts', 'WPX', 'Pt/Q'],
        rows: [
          ['7',   '135',  '480',  '49', '3.6'],
          ['14',   '91',  '233',  '27', '2.6'],
          ['21',  '440', '1098', '259', '2.5'],
          ['28',  '457', '1125', '275', '2.5']
        ],
        total: ['Total', '1123', '2936', '610', '2.6'],
        after: ['Score: 1,790,960', "1 Mult = 1.8 Q's"]
      } },

    { date: '2024-12-14', date_end: '2024-12-16', type: 'dx', title: 'ARRL 10m CONTEST 2024', category: 'MIX LP', qso: 770,
      table: {
        title: 'Score - 436,920 Points',
        before: ['Contest: ARRL10M'],
        head: ['Band', 'Mode', 'QSOs', 'Pts', 'S-P', 'Cty', 'Pt/Q'], left: [1],
        rows: [
          ['28', 'CW',  '554', '2216', '46', '59', '4.0'],
          ['28', 'USB', '216',  '432', '24', '36', '2.0']
        ],
        total: ['Total', 'Both', '770', '2648', '70', '95', '3.4'],
        after: ['Score: 436,920', "1 Mult = 4.7 Q's"]
      } },

    { date: '2026-11-22', type: 'domestic', title: '第43回多摩川コンテスト', category: '流域内電信電話', qso: 155,
      table: {
        title: 'Points', leftBand: true,
        head: ['Band', 'QSOs', 'Pts', 'Multi'],
        rows: [
          ['50MHz', '155', '410', '19']
        ],
        total: ['Total', '155', '410', '19'],
        after: ['Score : 410x19=7,790点']
      } },

    { date: '2026-11-14', date_end: '2026-11-15', type: 'domestic', title: 'JA9コンテストHF2026 CW', category: 'シングルオペレーター・マルチバンド 富山県', qso: 742,
      table: {
        title: 'Points', leftBand: true,
        head: ['Band', 'QSOs', 'Pts', 'Multi'],
        rows: [
          ['1.9MHz',  '97',  '96', '43'],
          ['3.5MHz', '183', '183', '58'],
          ['7MHz',   '317', '314', '69'],
          ['14MHz',   '81',  '80', '41'],
          ['21MHz',   '41',  '41', '27'],
          ['28MHz',   '23',  '23', '16']
        ],
        total: ['Total', '742', '737', '254'],
        after: ['Score : 737x254=187,198点']
      } },

    { date: '2026-10-18', type: 'domestic', title: '第41回オール千葉コンテスト', category: '千葉県内個人電信電話マルチバンド', qso: 535,
      table: {
        title: 'Points', leftBand: true,
        head: ['Band', 'QSOs', 'Pts', 'Multi'],
        rows: [
          ['3.5MHz',   '74', '142', '39'],
          ['7MHz',    '246', '385', '67'],
          ['14MHz',    '29',  '60', '18'],
          ['21MHz',    '13',  '32', '11'],
          ['50MHz',    '32',  '60', '16'],
          ['144MHz',   '64', '114', '26'],
          ['430MHz',   '72', '132', '30'],
          ['1200MHz',   '5',   '9',  '2']
        ],
        total: ['Total', '535', '934', '209'],
        after: ['Score : 934x209=195,206点']
      } },

    { date: '2026-10-10', date_end: '2026-10-11', type: 'domestic', title: '第47回全市全郡コンテスト', category: '電信電話シングルオペオールバンド(XAM)', qso: 1474,
      table: {
        title: 'Points', leftBand: true,
        head: ['Band', 'QSOs', 'Pts', 'Multi'],
        rows: [
          ['1.9MHz',  '123', '123', '107'],
          ['3.5MHz',  '107', '107',  '92'],
          ['7MHz',    '480', '477', '335'],
          ['14MHz',   '101', '101',  '82'],
          ['21MHz',    '76',  '76',  '69'],
          ['28MHz',    '36',  '36',  '31'],
          ['50MHz',    '99',  '99',  '73'],
          ['144MHz',   '96',  '96',  '73'],
          ['430MHz',  '325', '317', '152'],
          ['1200MHz',  '31',  '31',  '27']
        ],
        total: ['Total', '1474', '1463', '1041'],
        after: ['Score : 1463x1041=1,522,983点']
      } },

    { date: '2026-02-11', type: 'domestic', title: '第43回関東UHFコンテスト', category: '電信電話の部 マルチバンド', qso: 479,
      table: {
        title: 'Points', leftBand: true,
        head: ['Band', 'QSOs', 'Pts', 'Multi'],
        rows: [
          ['430MHz',  '305', '302', '147'],
          ['1200MHz', '174', '172', '108']
        ],
        total: ['Total', '479', '474', '255'],
        after: ['Score : 474x255=120,870点']
      } },

    { date: '2025-12-21', type: 'domestic', title: '第41回 1エリアAMコンテスト', category: '1P 1エリア内移動局', qso: 181,
      table: {
        title: 'Points', leftBand: true,
        head: ['Band', 'QSOs', 'Pts', 'Multi'],
        rows: [
          ['50MHz', '181', '360', '111']
        ],
        total: ['Total', '181', '360', '111'],
        after: ['Score : 360x111=39,960点']
      } },

    { date: '2025-12-20', type: 'domestic', title: '2025 ALL JA0 1.8MHz コンテスト', category: '電信電話', qso: 67,
      table: {
        title: 'Points', leftBand: true,
        head: ['Band', 'QSOs', 'Pts', 'Multi'],
        rows: [
          ['1.9MHz', '67', '112', '23']
        ],
        total: ['Total', '67', '112', '23'],
        after: ['Score : 112x23=2,576点']
      } },

    { date: '2025-11-23', type: 'domestic', title: '第45回東京UHFコンテスト', category: '都内の部 オールバンドヤング', qso: 463,
      table: {
        title: 'Points', leftBand: true,
        head: ['Band', 'QSOs', 'Pts', 'Multi'],
        rows: [
          ['430MHz',  '307', '433', '52'],
          ['1200MHz', '156', '230', '45']
        ],
        total: ['Total', '463', '663', '97'],
        after: ['Score : 663x97=64,311点']
      } },

    { date: '2025-11-16', type: 'domestic', title: '第42回多摩川コンテスト', category: '流域内電信電話部門', qso: 149,
      table: {
        title: 'Points', leftBand: true,
        head: ['Band', 'QSOs', 'Pts', 'Multi'],
        rows: [
          ['50MHz', '149', '391', '22']
        ],
        total: ['Total', '149', '391', '22'],
        after: ['Score : 391x22=8,602点']
      } },

    { date: '2025-11-02', type: 'domestic', title: '第8回鶴見川コンテスト', category: '鶴見川流域外', qso: 199,
      table: {
        title: 'Points', leftBand: true,
        head: ['Band', 'QSOs', 'Pts', 'Multi'],
        rows: [
          ['430MHz', '199', '271', '14']
        ],
        total: ['Total', '199', '271', '14'],
        after: ['Score : 271x14=3,794点']
      } },

    { date: '2026-09-21', type: 'domestic', title: '第56回XPO記念コンテスト', category: '電信電話シングルオペ7MHzバンド', qso: 346,
      table: {
        title: 'Points', leftBand: true,
        head: ['Band', 'QSOs', 'Pts', 'Multi'],
        rows: [
          ['7MHz', '346', '346', '50']
        ],
        total: ['Total', '346', '346', '50'],
        after: ['Score : 346x50=17,300点']
      } }
  ],

  results: [
    // 2023年
    { year: 2023, contest: '第34回全国高等学校アマチュア無線コンテスト', contest_en: '34th All Japan High School Amateur Radio Contest', category: '高校シングルオペレータ 7MHz部門', rank: '準優勝' },
    { year: 2023, contest: '第44回KCJコンテスト', contest_en: '44th KCJ Contest', category: 'シングルオペ 7MHz部門', rank: '全国第5位' },
    { year: 2023, contest: '第44回全市全郡コンテスト', contest_en: '44th ACAG Contest', category: '電信電話部門 シングルオペ 7MHzバンド種目', rank: '全国第3位' },
    { year: 2023, contest: '第44回全市全郡コンテスト', contest_en: '44th ACAG Contest', category: '電信電話部門 シングルオペ 7MHzバンド種目M', rank: '全国第2位' },
    { year: 2023, contest: '第43回東京UHFコンテスト', contest_en: '43rd Tokyo UHF Contest', category: '都内の部 430MHzバンド', rank: '第1位' },
    { year: 2023, contest: 'JARL東京都支部 支部創設50周年記念マラソンコンテスト', contest_en: 'JARL Tokyo Branch 50th Anniversary Marathon Contest', category: '都内電信電話の部 430MHzバンド', rank: '第3位' },
    { year: 2023, contest: '2023年度 XPO記念コンテスト', contest_en: 'XPO Memorial Contest (FY2023)', category: 'シングルオペ 7MHzバンド 電信電話の部', rank: '全国第3位' },

    // 2024年
    { year: 2024, contest: '第54回大都市コンテスト', contest_en: '54th Daitoshi Contest', category: '個人局 7MHz帯部門', rank: '第3位' },
    { year: 2024, contest: '2024 CQ WW WPX Contest CW', category: 'Youth Overlay All Bands Low Power', rank: '1エリア第1位（日本第1位・アジア第2位・世界第17位）', rank_en: '#1 Japan Call Area 1 (#1 Japan, #2 Asia, #17 World)' },
    { year: 2024, contest: '第36回ALL JA1コンテスト', contest_en: '36th ALL JA1 Contest', category: '1エリア内 個人 電信電話 1.9-7MHz部門', rank: '優勝' },
    { year: 2024, contest: '第46回東京コンテスト', contest_en: '46th Tokyo Contest', category: '都内電信電話の部 144MHzバンド', rank: '第1位' },
    { year: 2024, contest: '第41回関東UHFコンテスト', contest_en: '41st Kanto UHF Contest', category: '電信電話の部 430MHz', rank: '第1位' },
    { year: 2024, contest: '第35回全国高等学校アマチュア無線コンテスト', contest_en: '35th All Japan High School Amateur Radio Contest', category: '高校シングルオペレータ 7MHz部門', rank: '第3位' },
    { year: 2024, contest: '第14回（2024）KANHAMコンテスト', contest_en: 'The 14th (2024) KANHAM Contest', category: 'Single Operator (CW&PHONE) Domestic Station All Bands Young', rank: '優勝' },
    { year: 2024, contest: '第53回オール神奈川コンテスト', contest_en: '53rd All Kanagawa Contest', category: '県外電信電話部門 シングルオペ・ジュニア・オールバンド種目', rank: '第1位' },
    { year: 2024, contest: '第42回非常通信訓練コンテスト', contest_en: '42nd Emergency Communication Drill Contest', category: '県外部門 7MHz種目', rank: '第2位' },
    { year: 2024, contest: '第64回東海QSOコンテスト', contest_en: '64th Tokai QSO Contest', category: '管外局部門 シングルOP 電信電話 7MHzバンド種目', rank: '第1位' },
    { year: 2024, contest: '第66回ALL JAコンテスト', contest_en: '66th ALL JA Contest', category: '電信電話部門 シングルオペ 7MHzバンド種目', rank: '全国第4位' },
    { year: 2024, contest: '第66回ALL JAコンテスト', contest_en: '66th ALL JA Contest', category: '電信電話部門 シングルオペ 7MHzバンド種目M', rank: '全国第2位' },
    { year: 2024, contest: '第29回東京CWコンテスト', contest_en: '29th Tokyo CW Contest', category: '都内の部 7MHzバンド', rank: '第1位' },
    { year: 2024, contest: '第7回鶴見川コンテスト', contest_en: '7th Tsurumi River Contest', category: '鶴見川流域外の部（OS）', rank: '第3位' },
    { year: 2024, contest: '第41回多摩川コンテスト', contest_en: '41st Tama River Contest', category: '流域内電信電話部門', rank: '第1位' },
    { year: 2024, contest: '第14回QRP Sprintコンテスト', contest_en: '14th QRP Sprint Contest', category: '電信電話 7MHz QRP部門', rank: '第1位' },
    { year: 2024, contest: '2024 ARRL 10 Meter Contest', category: 'Single Operator Unlimited, Mixed Mode, Low Power (Youth)', rank: '日本第2位（アジア第3位）', rank_en: '2nd Place Japan (3rd Place Asia)' },
    { year: 2024, contest: '2024年度 XPO記念コンテスト', contest_en: 'XPO Memorial Contest (FY2024)', category: 'シングルオペ 7MHzバンド 電信電話の部', rank: '全国第3位' },

    // 2025年
    { year: 2025, contest: '2025 ALL JAφ 3.5MHz コンテスト', contest_en: '2025 ALL JA0 3.5MHz Contest', category: '電信電話部門', rank: '1エリア第2位' },
    { year: 2025, contest: '2025 ALL JAφ 7MHz コンテスト', contest_en: '2025 ALL JA0 7MHz Contest', category: '電信電話部門', rank: '1エリア第1位' },
    { year: 2025, contest: '2025 ALL JAφ 1.8MHz コンテスト', contest_en: '2025 ALL JA0 1.8MHz Contest', category: '電信電話部門', rank: '管外局第2位', rank_en: '2nd (stations outside the district)' },
    { year: 2025, contest: '第55回大都市コンテスト', contest_en: '55th Daitoshi Contest', category: '個人局 7MHz帯部門', rank: '第3位' },
    { year: 2025, contest: '2025 CQ WW WPX Contest SSB', category: 'Youth Overlay All Bands Low Power', rank: '1エリア第2位（日本第2位・アジア第2位・世界第2位）', rank_en: '#2 Japan Call Area 1 (#2 Japan, #2 Asia, #2 World)' },
    { year: 2025, contest: '2025 CQ WW WPX Contest SSB', category: 'Single Operator Low Power All Bands', rank: '1エリア第2位（日本第3位・アジア第5位）', rank_en: '#2 Japan Call Area 1 (#3 Japan, #5 Asia)' },
    { year: 2025, contest: '第15回QRP Sprintコンテスト', contest_en: '15th QRP Sprint Contest', category: '電信 7MHz QRP部門', rank: '第1位' },
    { year: 2025, contest: '第47回東京コンテスト', contest_en: '47th Tokyo Contest', category: '都内電信電話の部 オールバンド', rank: '第1位' },
    { year: 2025, contest: '第42回関東UHFコンテスト', contest_en: '42nd Kanto UHF Contest', category: 'ヤングの部 マルチバンド', rank: '第1位' },
    { year: 2025, contest: '第36回全国高等学校アマチュア無線コンテスト', contest_en: '36th All Japan High School Amateur Radio Contest', category: '高校個人 21MHz種目', rank: '準優勝' },
    { year: 2025, contest: '第36回全国高等学校アマチュア無線コンテスト', contest_en: '36th All Japan High School Amateur Radio Contest', category: '高校個人 50MHz種目', rank: '準優勝' },
    { year: 2025, contest: '第36回全国高等学校アマチュア無線コンテスト', contest_en: '36th All Japan High School Amateur Radio Contest', category: '高校個人 7MHz種目', rank: '奨励賞' },
    { year: 2025, contest: '第36回全国高等学校アマチュア無線コンテスト', contest_en: '36th All Japan High School Amateur Radio Contest', category: '高校個人 144MHz種目', rank: '奨励賞' },
    { year: 2025, contest: '第36回全国高等学校アマチュア無線コンテスト', contest_en: '36th All Japan High School Amateur Radio Contest', category: '高校個人 430MHz種目', rank: '奨励賞' },
    { year: 2025, contest: '第67回ALL JAコンテスト', contest_en: '67th ALL JA Contest', category: '電信電話部門 シングルオペ 7MHzバンド H', rank: '全国第5位（関東第1位）', rank_en: '5th in Japan (1st in Kanto)' },
    { year: 2025, contest: '第67回ALL JAコンテスト', contest_en: '67th ALL JA Contest', category: '電信電話部門 シングルオペ 7MHzバンド M', rank: '全国第3位（関東第1位）', rank_en: '3rd in Japan (1st in Kanto)' },
    { year: 2025, contest: '第66回ALL ASIAN DXコンテスト（電話）', contest_en: '66th ALL ASIAN DX Contest (Phone)', category: 'Single Operator Junior', rank: '日本第1位', rank_en: '#1 Japan' },
    { year: 2025, contest: '第65回東海QSOコンテスト', contest_en: '65th Tokai QSO Contest', category: '管外局部門 シングルOP 電信電話 7MHzバンド種目', rank: '第1位' },
    { year: 2025, contest: '第30回東京CWコンテスト', contest_en: '30th Tokyo CW Contest', category: '都内の部 7MHzバンド', rank: '第2位' },
    { year: 2025, contest: '第43回オール埼玉コンテスト', contest_en: '43rd All Saitama Contest', category: '県外シングルオペ V/UHFバンド', rank: '第1位' },
    { year: 2025, contest: '第8回鶴見川コンテスト', contest_en: '8th Tsurumi River Contest', category: '鶴見川流域外の部（OS）', rank: '第2位' },
    { year: 2025, contest: '第45回東京UHFコンテスト', contest_en: '45th Tokyo UHF Contest', category: '都内の部 オールバンドヤング', rank: '第1位' },
    { year: 2025, contest: '第42回多摩川コンテスト', contest_en: '42nd Tama River Contest', category: '流域内電信電話部門', rank: '第1位' },
    { year: 2025, contest: '2025年度 XPO記念コンテスト', contest_en: 'XPO Memorial Contest (FY2025)', category: 'シングルオペ 7MHzバンド 電信電話の部', rank: '全国第2位' },
    { year: 2025, contest: '第41回 1エリアAMコンテスト', contest_en: '41st 1st Area AM Contest', category: '1P 1エリア内移動局', rank: '第2位' },

    // 2026年
    { year: 2026, contest: '2026 CQ WW WPX Contest SSB', category: 'Youth Overlay All Bands Low Power', rank: '1エリア第1位（日本第1位・アジア第1位・世界第2位）', rank_en: '#1 Japan Call Area 1 (#1 Japan, #1 Asia, #2 World)' },
    { year: 2026, contest: '2026 CQ WW WPX Contest SSB', category: 'Single Operator Low Power All Bands', rank: '1エリア第1位（日本第1位・アジア第5位）', rank_en: '#1 Japan Call Area 1 (#1 Japan, #5 Asia)' },
    { year: 2026, contest: '第43回関東UHFコンテスト', contest_en: '43rd Kanto UHF Contest', category: '電信電話の部 マルチバンド', rank: '第1位' },
    { year: 2026, contest: '第2回電通大VUSコンテスト', contest_en: '2nd UEC VUS Contest', category: '第二ラウンド部門 シングルオペ V/UHF種目', rank: '1エリア第3位' }
  ]
};
