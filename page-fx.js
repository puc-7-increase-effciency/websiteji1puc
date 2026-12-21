/* ページ切り替えの3D演出
   - トップの「〇〇を見る」ボタン（.cta）を押すと、行き先に合った3D演出を約1.2秒再生してから移動する
     about  : 自己紹介カードがくるりと回って近づく
     radio  : 地面に立つアンテナから電波の輪が広がる
     works  : 作品の箱（立方体）が回りながら迫ってくる
     reports: ノートのページが次々にめくれる
   - 移動先のページでは、その演出の続きとしてページが奥から3Dで入ってくる
   - 「動きを減らす」設定の人には何もしない。Ctrl/Shift/中ボタンのクリックも普通に開く
   読み込み: <head> の中で <script src="/page-fx.js?v=1"></script>（defer を付けない） */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KINDS = ['about', 'radio', 'works', 'reports'];
  const kindOf = href => {
    const m = /([a-z]+)\.html(?:$|[?#])/.exec(href || '');
    return m && KINDS.includes(m[1]) ? m[1] : null;
  };

  const css = `
html.fx-in body{animation:fx-in-base .8s cubic-bezier(.2,.8,.2,1) both}
html.fx-in.fx-about body{animation-name:fx-in-about}
html.fx-in.fx-radio body{animation-name:fx-in-radio}
html.fx-in.fx-works body{animation-name:fx-in-works}
html.fx-in.fx-reports body{animation-name:fx-in-reports}
html.fx-in.fx-radio{background:#070a22}
html.fx-in.fx-reports{background:#ff8fb8}
@keyframes fx-in-base{from{opacity:0}}
@keyframes fx-in-about{from{opacity:0;transform:perspective(1400px) rotateY(-24deg) translateZ(-260px)}}
@keyframes fx-in-radio{from{opacity:0;transform:perspective(1400px) rotateX(26deg) translateY(80px) scale(.94)}}
@keyframes fx-in-works{from{opacity:0;transform:perspective(1400px) translateZ(-420px) rotateX(8deg)}}
@keyframes fx-in-reports{from{opacity:0;transform:perspective(1600px) rotateY(32deg);transform-origin:0 30vh}}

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

/* 無線: アンテナと電波 */
.fx-radio .bg{background:radial-gradient(ellipse at 50% 60%,#1a2258,#0b1030 70%)}
.fx-radio .gnd{width:200vmax;height:200vmax;margin:-100vmax 0 0 -100vmax;transform:translateY(18vh) rotateX(72deg)}
.fx-radio .gnd s{position:absolute;left:50%;top:50%;width:20vmax;height:20vmax;margin:-10vmax 0 0 -10vmax;border-radius:50%;border:.5vmax solid #ffd23f;text-decoration:none;opacity:0;animation:fx-ring 1.1s cubic-bezier(.2,.6,.3,1) both}
.fx-radio .gnd s:nth-child(2){animation-delay:.18s}.fx-radio .gnd s:nth-child(3){animation-delay:.36s}.fx-radio .gnd s:nth-child(4){animation-delay:.54s}
@keyframes fx-ring{0%{transform:scale(.05);opacity:1}100%{transform:scale(7);opacity:0}}
.fx-radio .mast{position:absolute;left:50%;bottom:32vh;width:clamp(60px,9vmin,110px);height:clamp(150px,30vmin,300px);transform:translateX(-50%);transform-origin:50% 100%;animation:fx-mast 1.2s cubic-bezier(.4,0,.2,1) both}
.fx-radio .mast::before{content:"";position:absolute;left:50%;top:6%;bottom:0;width:6px;margin-left:-3px;background:#fff;border-radius:3px}
.fx-radio .mast::after{content:"";position:absolute;left:0;right:0;top:14%;height:6px;background:#fff;border-radius:3px;box-shadow:0 clamp(16px,3vmin,30px) 0 -1px #fff,0 clamp(32px,6vmin,60px) 0 -2px #fff}
.fx-radio .mast i{position:absolute;left:50%;top:0;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:#ffd23f;box-shadow:0 0 30px 8px #ffd23f;animation:fx-blink .3s steps(2) infinite}
@keyframes fx-blink{50%{opacity:.3}}
@keyframes fx-mast{0%{transform:translateX(-50%) perspective(600px) rotateX(70deg) scaleY(0)}35%,75%{transform:translateX(-50%) perspective(600px) rotateX(0) scaleY(1)}100%{transform:translateX(-50%) translateY(-20vh) scale(3);opacity:0}}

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
@media(prefers-reduced-motion:reduce){html.fx-in body{animation:none!important}}
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  // ---- 到着側：前のページで演出を見てきたときだけ、ページを3Dで入れる ----
  let came = null;
  try { came = sessionStorage.getItem('fx'); sessionStorage.removeItem('fx'); } catch (e) {}
  const here = kindOf(location.pathname);
  if (!reduce && came && came === here) {
    const root = document.documentElement;
    root.classList.add('fx-in', 'fx-' + came);
    setTimeout(() => root.classList.remove('fx-in', 'fx-' + came), 900);
  }

  // ---- 出発側：トップのボタン ----
  const scenes = {
    about: '<div class="c3 card"><div class="fr"><i></i><div><b>JI1PUC</b><u></u><u></u></div></div><div class="bk"></div></div>',
    radio: '<div class="c3 gnd"><s></s><s></s><s></s><s></s></div><div class="mast"><i></i></div>',
    works: '<div class="c3 cube"><b>WORKS</b><b></b><b></b><b></b><b></b><b></b></div>',
    reports: '<div class="c3 book"><div class="base"><p></p></div>' +
      [5, 4, 3, 2, 1].map(k => `<div style="--d:${(.1 + (5 - k) * .12).toFixed(2)}s;--z:${k}px"><p></p><p></p></div>`).join('') + '</div>',
  };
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
    fx.innerHTML = '<div class="bg"></div>' + scenes[kind] + '<div class="cv"></div>';
    document.body.appendChild(fx);
    try { sessionStorage.setItem('fx', kind); } catch (err) {}
    setTimeout(() => { location.href = a.href; }, 1250);
  });

  // 「戻る」でこのページに帰ってきたとき（ページが保存から復元された場合）、演出を片づける
  addEventListener('pageshow', ev => {
    if (!ev.persisted) return;
    busy = false;
    document.querySelectorAll('.fx').forEach(el => el.remove());
  });
})();
