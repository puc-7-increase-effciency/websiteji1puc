/* ページ切り替えの3D演出
   - トップの「〇〇を見る」ボタン（.cta）を押すと、行き先に合った3D演出を再生してから移動する（長さは DUR）
     about  : 自己紹介カードがくるりと回って近づく
     radio  : 山の上の鉄塔を登り、てっぺんのアンテナ群（GP・50MHz 7ele・21/28MHz 5ele・7MHz 3ele）を
              少し見下ろしてから後ろへ引く。背景は山から見た東京の夕景（2.6秒。本人が試作12案から選択）
     works  : 作品の箱（立方体）が回りながら迫ってくる
     reports: ノートのページが次々にめくれる
   - 移動先のページは、演出が終わったらそのまま表示する（下や横から入ってくる動きは付けない。本人の指示）。
     ページの最初の画面の「下からせり上がる」動き（.rv）も、このときだけ止めてすぐ表示する
   - 「動きを減らす」設定の人には何もしない。Ctrl/Shift/中ボタンのクリックも普通に開く
   読み込み: <head> の中で <script src="/page-fx.js?v=3"></script>（defer を付けない） */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KINDS = ['about', 'radio', 'works', 'reports'];
  const kindOf = href => {
    const m = /([a-z]+)\.html(?:$|[?#])/.exec(href || '');
    return m && KINDS.includes(m[1]) ? m[1] : null;
  };

  const css = `
.fx-now .rv{transition:none!important}
.fx{position:fixed;inset:0;z-index:2147483000;overflow:hidden;perspective:1100px;pointer-events:all;font-family:"Zen Kaku Gothic New",system-ui,sans-serif}
.fx *{box-sizing:border-box}
.fx .cv{position:absolute;inset:0;background:#14161f;opacity:0;animation:fx-cv .35s .9s ease-in forwards}
@keyframes fx-cv{to{opacity:1}}
.fx-radio .cv{background:linear-gradient(#070a22 0%,#121a4a 34%,#3b2e78 62%,#a8457a 80%,#ff8a4c 92%,#ffc83d 100%)}
.fx-reports .cv{background:#ff8fb8}
.fx .bg{position:absolute;inset:0;animation:fx-bg .3s ease-out both}
@keyframes fx-bg{from{opacity:0}}
.fx .c3{position:absolute;left:50%;top:50%;transform-style:preserve-3d}

/* 自己紹介: プロフィールカード */
.fx-about .bg{background:#14161f}
.fx-about .card{width:min(380px,78vw);aspect-ratio:1.6;margin:calc(min(380px,78vw)/-3.2) 0 0 calc(min(380px,78vw)/-2);animation:fx-card 1.2s cubic-bezier(.5,0,.3,1) both}
.fx-about .card>div{position:absolute;inset:0;border-radius:18px;backface-visibility:hidden}
.fx-about .fr{background:#fff;color:#14161f;display:grid;grid-template-columns:34% 1fr;gap:6%;align-items:center;padding:7%;box-shadow:0 30px 80px rgba(0,0,0,.5)}
.fx-about .fr i{display:block;aspect-ratio:1;border-radius:50%;background:#ffd23f;position:relative;overflow:hidden}
.fx-about .fr i::before{content:"";position:absolute;left:30%;top:18%;width:40%;height:40%;border-radius:50%;background:#14161f}
.fx-about .fr i::after{content:"";position:absolute;left:12%;top:62%;width:76%;height:70%;border-radius:50%;background:#14161f}
.fx-about .fr b{display:block;font:800 clamp(22px,5vw,34px)/1 Syne,"Zen Kaku Gothic New",sans-serif;letter-spacing:.04em}
.fx-about .fr u{display:block;height:9px;border-radius:5px;background:#e3e5ee;margin-top:12px;text-decoration:none}
.fx-about .fr u+u{width:70%}
.fx-about .bk{background:#ffd23f;transform:rotateY(180deg)}
@keyframes fx-card{
  0%{transform:translateZ(-900px) rotateY(-200deg) rotateX(14deg)}
  55%{transform:translateZ(0) rotateY(-12deg) rotateX(6deg)}
  70%{transform:translateZ(60px) rotateY(0) rotateX(0)}
  100%{transform:translateZ(900px) rotateY(180deg) rotateX(0)}}

/* 無線: 山の上の鉄塔を登る。背景は山から見た東京の夕景。てっぺんには
   GP / 50MHz 7ele / 21・28MHz 5ele / 7MHz 3ele。後半は少し見下ろし、最後に少し後ろへ引く（2.6秒） */
.fx-radio>*,.fx-radio .c3 *{position:absolute}
.fx-radio .bg{background:linear-gradient(#070a22 0%,#121a4a 30%,#3b2e78 52%,#a8457a 66%,#ff8a4c 76%,#ffc83d 84%)}
.fx-radio .bg::before{content:"";position:absolute;inset:0 0 50% 0;background:radial-gradient(1.5px 1.5px at 12% 18%,#fff,transparent),radial-gradient(1.5px 1.5px at 72% 8%,#fff,transparent),radial-gradient(2px 2px at 40% 24%,#fff,transparent),radial-gradient(1.5px 1.5px at 88% 30%,#fff,transparent),radial-gradient(1.5px 1.5px at 22% 40%,#fff,transparent),radial-gradient(1.5px 1.5px at 60% 36%,#fff,transparent)}
.fx-radio .city{left:0;right:0;top:62vh;height:70vh;animation:fx-r-city 2.6s cubic-bezier(.45,0,.3,1) both}
.fx-radio .city canvas{position:absolute;inset:0;width:100%;height:100%}
.fx-radio .ridge{left:-5%;right:-5%;top:82vh;height:60vh;animation:fx-r-ridge 2.6s cubic-bezier(.45,0,.3,1) both}
.fx-radio .ridge svg{position:absolute;inset:0;width:100%;height:100%}
@keyframes fx-r-city{50%{transform:translateY(24vh)}100%{transform:translateY(-6vh)}}
@keyframes fx-r-ridge{to{transform:translateY(90vh)}}
.fx-radio .dolly{top:auto;bottom:0;animation:fx-r-dolly 2.6s both}
@keyframes fx-r-dolly{0%,72%{transform:translateZ(0)}100%{transform:translateZ(-55vmin)}}
.fx-radio .tw{left:0;top:auto;bottom:0;transform-origin:0 calc(-300vh - 30vmin);animation:fx-r-climb 2.6s both}
.fx-radio .tw>i{left:-9vmin;bottom:0;width:18vmin;height:300vh;background:
  linear-gradient(90deg,#c9d0e6 0 .7vmin,transparent .7vmin calc(100% - .7vmin),#c9d0e6 calc(100% - .7vmin)),
  url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='M0 0L100 100M100 0L0 100M0 0H100' stroke='%23aeb6d0' stroke-width='3' fill='none' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E") 0 0/100% 18vmin;opacity:.95}
.fx-radio .tw>i:nth-child(1){transform:translateZ(9vmin)}.fx-radio .tw>i:nth-child(2){transform:rotateY(90deg) translateZ(9vmin)}.fx-radio .tw>i:nth-child(3){transform:rotateY(180deg) translateZ(9vmin)}.fx-radio .tw>i:nth-child(4){transform:rotateY(270deg) translateZ(9vmin)}
.fx-radio .mst{left:-.7vmin;bottom:300vh;width:1.4vmin;height:66vmin;background:linear-gradient(90deg,#8d95ad,#e8ecf5,#8d95ad)}
.fx-radio .lamp{left:-1.3vmin;bottom:calc(300vh + 86vmin);width:2.6vmin;height:2.6vmin;border-radius:50%;background:#ff4b3e;box-shadow:0 0 30px 8px #ff4b3e;animation:fx-blink .3s steps(2) infinite}
@keyframes fx-blink{50%{opacity:.3}}
.fx-radio .ant,.fx-radio .gp{left:0;width:0;height:0;transform-style:preserve-3d}
.fx-radio .ant i{left:calc(var(--l) / -2);top:-.4vmin;width:var(--l);height:.8vmin;border-radius:.4vmin;background:#eef1fa;transform:translateZ(var(--z));box-shadow:0 0 4px rgba(255,255,255,.35)}
.fx-radio .ant b{left:calc(var(--l) / -2);top:-.6vmin;width:var(--l);height:1.2vmin;background:#9aa3c0;transform:rotateY(90deg)}
.fx-radio .ant em,.fx-radio .gp em{left:1.5vmin;top:-4.6vmin;font:800 2.8vmin/1 Syne,"Zen Kaku Gothic New",sans-serif;font-style:normal;color:#ffd23f;white-space:nowrap;text-shadow:0 0 8px rgba(0,0,0,.8)}
.fx-radio .gp{bottom:calc(300vh + 66vmin)}
.fx-radio .gp i{left:-.35vmin;bottom:0;width:.7vmin;height:21vmin;border-radius:.35vmin;background:#eef1fa;box-shadow:0 0 4px rgba(255,255,255,.35)}
.fx-radio .gp s{left:0;bottom:0;width:9vmin;height:.6vmin;border-radius:.3vmin;background:#d9deeb;transform-origin:0 50%;text-decoration:none}
.fx-radio .gp s:nth-of-type(1){transform:rotateY(0) rotateZ(35deg)}.fx-radio .gp s:nth-of-type(2){transform:rotateY(90deg) rotateZ(35deg)}.fx-radio .gp s:nth-of-type(3){transform:rotateY(180deg) rotateZ(35deg)}.fx-radio .gp s:nth-of-type(4){transform:rotateY(270deg) rotateZ(35deg)}
.fx-radio .gp em{left:2vmin;top:auto;bottom:12vmin}
@keyframes fx-r-climb{
  0%{transform:translateY(0) rotateX(3deg) rotateY(0);animation-timing-function:cubic-bezier(.55,0,.7,.6)}
  50%{transform:translateY(210vh) rotateX(3deg) rotateY(30deg);animation-timing-function:cubic-bezier(.2,.6,.5,1)}
  100%{transform:translateY(calc(300vh + 8vmin)) rotateX(-16deg) rotateY(70deg)}}
.fx-radio .cv{animation-delay:2.25s}
/* 最後に覆う絵は無線ページの最初の画面と同じ山並み（radio.html の .ridge と同じ置き方）。切り替わりで色が変わらないように */
.fx-radio .cv svg{position:absolute;right:0;bottom:-1px;width:max(100%,980px);height:auto;max-height:80%;overflow:visible}

/* 作品: 回る立方体 */
.fx-works .bg{background:radial-gradient(circle at 50% 40%,#4b76ff,#2c5cff 45%,#14161f 100%)}
.fx-works .cube{--s:min(220px,40vmin);width:var(--s);height:var(--s);margin:calc(var(--s)/-2) 0 0 calc(var(--s)/-2);animation:fx-cube 1.2s cubic-bezier(.55,0,.35,1) both}
.fx-works .cube b{position:absolute;inset:0;border:3px solid #ffd23f;background:rgba(20,22,31,.82);display:grid;place-items:center;color:#ffd23f;font:800 calc(var(--s)*.16)/1 Syne,sans-serif;letter-spacing:.04em}
.fx-works .cube b:nth-child(1){transform:translateZ(calc(var(--s)/2))}
.fx-works .cube b:nth-child(2){transform:rotateY(180deg) translateZ(calc(var(--s)/2))}
.fx-works .cube b:nth-child(3){transform:rotateY(90deg) translateZ(calc(var(--s)/2))}
.fx-works .cube b:nth-child(4){transform:rotateY(-90deg) translateZ(calc(var(--s)/2))}
.fx-works .cube b:nth-child(5){transform:rotateX(90deg) translateZ(calc(var(--s)/2))}
.fx-works .cube b:nth-child(6){transform:rotateX(-90deg) translateZ(calc(var(--s)/2))}
@keyframes fx-cube{
  0%{transform:translateZ(-1200px) rotateX(-40deg) rotateY(-260deg)}
  60%{transform:translateZ(0) rotateX(-22deg) rotateY(-30deg)}
  100%{transform:translateZ(1000px) rotateX(0) rotateY(0)}}

/* 参加記: ページがめくれるノート */
.fx-reports .bg{background:#ff8fb8}
.fx-reports .book{--w:min(300px,40vw);--h:min(400px,58vh);width:var(--w);height:var(--h);margin:calc(var(--h)/-2) 0 0 0;transform:rotateX(18deg) translateX(-8%);animation:fx-book 1.2s cubic-bezier(.5,0,.3,1) both}
.fx-reports .book>div{position:absolute;inset:0;transform-origin:0 50%;transform-style:preserve-3d;animation:fx-leaf .55s cubic-bezier(.45,0,.3,1) both}
.fx-reports .book>div>p{position:absolute;inset:0;margin:0;border-radius:2px 14px 14px 2px;backface-visibility:hidden;background:#fff;padding:12% 10%;box-shadow:0 20px 50px rgba(58,11,34,.35)}
.fx-reports .book>div>p+p{transform:rotateY(180deg);background:#fff4f8;border-radius:14px 2px 2px 14px}
.fx-reports .book>div>p::before{content:"";display:block;height:100%;background:repeating-linear-gradient(#ffd6e5 0 3px,transparent 3px 28px)}
.fx-reports .book>div{animation-delay:var(--d)}
.fx-reports .book>.base{animation:none;transform:none}
@keyframes fx-leaf{from{transform:translateZ(var(--z)) rotateY(0)}to{transform:translateZ(var(--z)) rotateY(-178deg)}}
@keyframes fx-book{0%{transform:translateZ(-700px) rotateX(40deg) rotateZ(-8deg)}30%,70%{transform:translateZ(0) rotateX(18deg) rotateZ(0)}100%{transform:translateZ(700px) rotateX(0)}}
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  // ---- 到着側：ボタンの演出を見てきたときは、最初の画面を下からせり上げずに、すぐその位置に出す ----
  let came = null;
  try { came = sessionStorage.getItem('fx'); sessionStorage.removeItem('fx'); } catch (e) {}
  if (came && came === kindOf(location.pathname)) {
    const root = document.documentElement;
    root.classList.add('fx-now');
    // ページの「画面に入ったら .in を付ける」処理が最初の画面に効いたあとで外す（下の方はこれまでどおりスクロールで出てくる）
    addEventListener('load', () => setTimeout(() => root.classList.remove('fx-now'), 300));
  }

  // ---- 出発側：トップのボタン ----
  const scenes = {
    about: '<div class="c3 card"><div class="fr"><i></i><div><b>JI1PUC</b><u></u><u></u></div></div><div class="bk"></div></div>',
    radio: () => {
      // 八木：[鉄塔の上からの高さ, ブーム長, [[エレメント長, 位置]...], 名前]（単位は vmin）
      const ants = [
        [8, 70, [[118, -35], [110, -2], [102, 35]], '7MHz 3ele'],
        [30, 56, [[50, -28], [38, -16], [46, -4], [35, 12], [33, 28]], '21/28MHz 5ele'],
        [50, 52, [[24, -26], [22, -18], [21, -9], [20, 0], [19, 9], [18.5, 18], [18, 26]], '50MHz 7ele'],
      ];
      return '<div class="city"><canvas></canvas></div>' +
        '<div class="ridge"><svg viewBox="0 0 1000 300" preserveAspectRatio="none"><path fill="#04050d" d="M0 60 L60 40 L90 48 L120 30 L160 44 L200 26 L240 38 L280 22 L320 34 L360 18 L400 30 L440 14 L480 28 L520 20 L560 36 L600 24 L640 40 L680 28 L720 44 L760 32 L800 46 L840 34 L880 50 L920 38 L960 52 L1000 44 V300 H0Z"/></svg></div>' +
        '<div class="c3 dolly"><div class="c3 tw"><i></i><i></i><i></i><i></i><span class="mst"></span>' +
        ants.map(([h, boom, els, name]) => `<div class="ant" style="bottom:calc(300vh + ${h}vmin)"><b style="--l:${boom}vmin"></b>` +
          els.map(([l, z]) => `<i style="--l:${l}vmin;--z:${z}vmin"></i>`).join('') + `<em>${name}</em></div>`).join('') +
        '<div class="gp"><i></i><s></s><s></s><s></s><s></s><em>GP</em></div><span class="lamp"></span></div></div>';
    },
    works: '<div class="c3 cube"><b>WORKS</b><b></b><b></b><b></b><b></b><b></b></div>',
    reports: '<div class="c3 book"><div class="base"><p></p></div>' +
      [5, 4, 3, 2, 1].map(k => `<div style="--d:${(.1 + (5 - k) * .12).toFixed(2)}s;--z:${k}px"><p></p><p></p></div>`).join('') + '</div>',
  };
  // 山から見下ろす東京の街：地平線にビル群・スカイツリー・東京タワー、手前に広がる街あかりと光る道路
  const drawCity = cv => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    const W = cv.width = innerWidth * dpr, H = cv.height = innerHeight * .7 * dpr, g = cv.getContext('2d'), hz = H * .1;
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const haze = g.createLinearGradient(0, 0, 0, H); haze.addColorStop(0, 'rgba(255,140,90,0)'); haze.addColorStop(.1, 'rgba(120,70,110,.8)'); haze.addColorStop(.22, 'rgba(30,24,64,.92)'); haze.addColorStop(1, 'rgba(6,6,20,1)');
    g.fillStyle = haze; g.fillRect(0, 0, W, H);
    for (let x = 0; x < W;) { const w = (6 + rnd() * 22) * dpr, h = (4 + rnd() * rnd() * 34) * dpr; g.fillStyle = '#1b1838'; g.fillRect(x, hz - h, w, h + 2); for (let k = 0; k < h * w / (40 * dpr * dpr); k++) { g.fillStyle = rnd() < .7 ? '#ffd27a' : '#cfe3ff'; g.fillRect(x + rnd() * w, hz - h + rnd() * h, dpr, dpr); } x += w + rnd() * 3 * dpr; }
    const sx = W * .72, sh = 120 * dpr; g.fillStyle = '#1b1838'; g.beginPath(); g.moveTo(sx - 7 * dpr, hz); g.lineTo(sx - 1.5 * dpr, hz - sh); g.lineTo(sx + 1.5 * dpr, hz - sh); g.lineTo(sx + 7 * dpr, hz); g.fill();
    g.fillRect(sx - 4 * dpr, hz - sh * .52, 8 * dpr, 3 * dpr); g.fillRect(sx - 3 * dpr, hz - sh * .76, 6 * dpr, 2.5 * dpr);
    g.fillStyle = '#9fd0ff'; g.fillRect(sx - 4 * dpr, hz - sh * .52, 8 * dpr, dpr); g.fillRect(sx - 3 * dpr, hz - sh * .76, 6 * dpr, dpr); g.fillStyle = '#ff4b3e'; g.fillRect(sx - dpr, hz - sh - 2 * dpr, 2 * dpr, 2 * dpr);
    const tx = W * .33, th = 60 * dpr; g.fillStyle = '#ff7a3c'; g.beginPath(); g.moveTo(tx - 11 * dpr, hz); g.lineTo(tx - dpr, hz - th); g.lineTo(tx + dpr, hz - th); g.lineTo(tx + 11 * dpr, hz); g.lineTo(tx + 7 * dpr, hz); g.lineTo(tx, hz - th * .55); g.lineTo(tx - 7 * dpr, hz); g.fill();
    g.fillRect(tx - 5 * dpr, hz - th * .42, 10 * dpr, 2 * dpr); g.fillRect(tx - 3 * dpr, hz - th * .7, 6 * dpr, 1.5 * dpr);
    for (let y = hz + 2 * dpr; y < H; y += (1.2 + (y - hz) / H * 5) * dpr) { const n = 40 + (y - hz) / H * 160, a = .45 + .5 * (y - hz) / H, sz = (.8 + (y - hz) / H * 1.6) * dpr; for (let k = 0; k < n; k++) { g.fillStyle = rnd() < .75 ? `rgba(255,${200 + rnd() * 50 | 0},${120 + rnd() * 80 | 0},${a})` : `rgba(200,225,255,${a})`; g.fillRect(rnd() * W, y + rnd() * dpr, sz, sz); } }
    g.strokeStyle = 'rgba(255,170,80,.55)'; g.lineWidth = 1.5 * dpr;
    for (const [x0, x1] of [[.1, .45], [.9, .58], [.35, .2], [.6, .95]]) { g.beginPath(); g.moveTo(W * x0, H); g.quadraticCurveTo(W * (x0 + x1) / 2, H * .5, W * x1, hz + 4 * dpr); g.stroke(); }
  };
  // 演出の長さ（ミリ秒）。この時間が過ぎたら移動する。.cv（行き先の色で覆う）はその 0.35 秒前から
  const DUR = {about: 1200, radio: 2600, works: 1200, reports: 1200};
  // 最後に覆う画面に重ねる絵（行き先の最初の画面と同じもの）
  const COVER = {radio: '<svg viewBox="0 0 1600 560" preserveAspectRatio="xMaxYMax meet"><path d="M0 400L140 330L260 372L420 270L560 340L700 290L840 352L960 300L1100 360L1260 250L1400 320L1600 280V560H0Z" fill="#3a3a7a" opacity=".55"/><path d="M0 470L180 390L320 440L480 360L640 430L780 380L920 440L1020 330L1080 300L1120 220L1150 190L1180 222L1230 270L1320 330L1460 370L1600 350V560H0Z" fill="#241f55"/><path d="M1150 190L1120 220L1135 228L1150 214L1168 232L1180 222Z" fill="#c9c6ff" opacity=".55"/><path d="M0 520L220 470L420 500L620 455L820 505L1000 470L1200 500L1400 465L1600 490V560H0Z" fill="#14161f"/></svg>'};
  let busy = false;
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a.cta');
    if (!a || reduce || busy) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== '_self') return;
    const kind = kindOf(a.getAttribute('href'));
    if (!kind) return;
    e.preventDefault();
    busy = true;
    const fx = document.createElement('div');
    fx.className = 'fx fx-' + kind;
    fx.setAttribute('aria-hidden', 'true');
    // 子要素の順番が nth-child の遅れに関わるので、.cv は最後に置く
    const scene = scenes[kind];
    fx.innerHTML = '<div class="bg"></div>' + (typeof scene === 'function' ? scene() : scene) + '<div class="cv">' + (COVER[kind] || '') + '</div>';
    document.body.appendChild(fx);
    try { sessionStorage.setItem('fx', kind); } catch (err) {}
    const city = fx.querySelector('.city canvas');
    if (city) drawCity(city);
    setTimeout(() => { location.href = a.href; }, DUR[kind] + 50);
  });

  // 「戻る」でこのページに帰ってきたとき（ページが保存から復元された場合）、演出を片づける
  addEventListener('pageshow', ev => {
    if (!ev.persisted) return;
    busy = false;
    document.querySelectorAll('.fx').forEach(el => el.remove());
  });
})();
