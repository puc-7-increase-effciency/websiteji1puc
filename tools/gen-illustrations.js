// Generates the illustration SVGs for about.html into website/img/
const fs = require('fs');
const path = require('path');
const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });

let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const f = n => Math.round(n * 10) / 10;
const lerp = (a, b, t) => a + (b - a) * t;
const FONT = `font-family="Segoe UI, Hiragino Sans, Meiryo, system-ui, sans-serif"`;

function tower(bx, by, bw, tx, ty, tw, n, col = '#e3e9f4', sw = 1) {
  const P = [];
  for (let i = 0; i <= n; i++) {
    const t = 1 - Math.pow(1 - i / n, 1.6);
    const cx = lerp(bx, tx, t), cy = lerp(by, ty, t), w = lerp(bw, tw, t);
    // perpendicular to tower axis
    const ax = tx - bx, ay = ty - by, L = Math.hypot(ax, ay), px = -ay / L, py = ax / L;
    P.push({ l: [cx - px * w / 2, cy - py * w / 2], r: [cx + px * w / 2, cy + py * w / 2], w });
  }
  let d = '', d2 = '';
  for (let i = 0; i < n; i++) {
    const a = P[i], b = P[i + 1];
    d2 += `M${f(a.l[0])} ${f(a.l[1])}L${f(b.r[0])} ${f(b.r[1])}M${f(a.r[0])} ${f(a.r[1])}L${f(b.l[0])} ${f(b.l[1])}M${f(b.l[0])} ${f(b.l[1])}L${f(b.r[0])} ${f(b.r[1])}`;
  }
  d = `M${f(P[0].l[0])} ${f(P[0].l[1])}L${f(P[n].l[0])} ${f(P[n].l[1])}M${f(P[0].r[0])} ${f(P[0].r[1])}L${f(P[n].r[0])} ${f(P[n].r[1])}`;
  const lw = Math.max(2, bw / 16) * sw;
  return `<g stroke="${col}" fill="none" stroke-linecap="round"><path d="${d}" stroke-width="${f(lw)}"/><path d="${d2}" stroke-width="${f(Math.max(1, lw * .45))}" opacity=".85"/></g>`;
}

// yagi: center, boom angle (deg), boom length, elements [[pos(-.5...5), half]], element angle (deg)
function yagi(cx, cy, ba, bl, els, ea, col = '#e9eef8', bw = 4, ew = 2.4) {
  const bx = Math.cos(ba * Math.PI / 180), by = Math.sin(ba * Math.PI / 180);
  const ex = Math.cos(ea * Math.PI / 180), ey = Math.sin(ea * Math.PI / 180);
  let s = `<path d="M${f(cx - bx * bl / 2)} ${f(cy - by * bl / 2)}L${f(cx + bx * bl / 2)} ${f(cy + by * bl / 2)}" stroke-width="${bw}"/>`;
  for (const [p, h] of els) {
    const mx = cx + bx * bl * p, my = cy + by * bl * p;
    s += `<path d="M${f(mx - ex * h)} ${f(my - ey * h)}L${f(mx + ex * h)} ${f(my + ey * h)}" stroke-width="${f(ew * .55)}"/>`;
    s += `<path d="M${f(mx - ex * h * .55)} ${f(my - ey * h * .55)}L${f(mx + ex * h * .55)} ${f(my + ey * h * .55)}" stroke-width="${ew}"/>`;
  }
  return `<g stroke="${col}" stroke-linecap="round" fill="none">${s}</g>`;
}

function foliage(x0, x1, y0, y1, count, colors, rmin, rmax) {
  let s = '';
  for (let i = 0; i < count; i++) {
    const x = lerp(x0, x1, rnd()), y = lerp(y0, y1, rnd()), r = lerp(rmin, rmax, rnd());
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${colors[Math.floor(rnd() * colors.length)]}"/>`;
  }
  return s;
}

const svg = (body, style = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 800" preserveAspectRatio="xMidYMid slice"><style>${style}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>${body}</svg>`;

const FADE = `.a{animation:fa 6s ease-in-out infinite}.b{animation:fb 6s ease-in-out infinite}
@keyframes fa{0%,25%{opacity:1}50%,75%{opacity:0}100%{opacity:1}}
@keyframes fb{0%,25%{opacity:0}50%,75%{opacity:1}100%{opacity:0}}
.zoom{animation:zm 16s ease-in-out infinite alternate}@keyframes zm{to{transform:scale(1.06)}}`;

/* ---------------- RADIO ---------------- */
{
  seed = 11;
  // Scene A: contest farm, looking up
  const A = `
  <defs><linearGradient id="sa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b48b8"/><stop offset="1" stop-color="#4f8ee6"/></linearGradient>
  <radialGradient id="sun" cx=".75" cy=".05" r=".6"><stop offset="0" stop-color="#ffffff" stop-opacity=".35"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs>
  <rect width="900" height="800" fill="url(#sa)"/><rect width="900" height="800" fill="url(#sun)"/>
  <g class="cl" fill="#fff" opacity=".18"><ellipse cx="200" cy="120" rx="140" ry="18"/><ellipse cx="620" cy="70" rx="180" ry="14"/><ellipse cx="460" cy="200" rx="120" ry="10"/></g>
  ${tower(-10, 800, 44, 170, 545, 8, 9, '#cfd8ea')}
  ${tower(290, 830, 44, 358, 535, 7, 9)}
  ${tower(660, 830, 56, 553, 415, 8, 11)}
  ${tower(90, 830, 96, 318, 395, 13, 13)}
  ${tower(960, 600, 120, 625, 255, 16, 13)}
  <g>${yagi(350, 470, -93, 130, [[-.5, 26], [-.35, 30], [-.2, 28], [-.05, 30], [.1, 26], [.25, 28], [.4, 24], [.5, 22]], 0, '#e9eef8', 2.5, 2)}</g>
  <g class="rot r1">${yagi(318, 395, 45, 170, [[-.45, 150], [-.05, 136], [.4, 124]], -40)}</g>
  <g class="rot r2">${yagi(553, 415, 26, 200, [[-.45, 96], [-.15, 92], [.15, 86], [.45, 80]], -64, '#e9eef8', 3.5, 2)}</g>
  <g class="rot r3">${yagi(628, 255, 66, 280, [[-.5, 190], [-.3, 182], [-.1, 176], [.1, 170], [.3, 164], [.5, 156]], -28, '#f2f5fb', 5, 2.6)}</g>
  <g>${yagi(160, 120, 44, 300, [[-.48, 34], [-.36, 34], [-.24, 32], [-.12, 32], [0, 30], [.12, 30], [.24, 28], [.36, 28], [.48, 26]], -45, '#dfe6f2', 4, 2.5)}
  <path d="M-10 168L105 152" stroke="#c9d2e4" stroke-width="12" stroke-linecap="round"/><circle cx="92" cy="142" r="14" fill="#2a3242"/></g>
  <g>${foliage(-40, 120, 280, 620, 70, ['#1d3a26', '#25472d', '#2f5636', '#183020'], 22, 46)}</g>
  <g>${foliage(820, 940, 660, 840, 30, ['#4d6a2c', '#5d7a34', '#3d5a24'], 18, 36)}</g>
  <circle class="rg" cx="628" cy="255" r="40" fill="none" stroke="#ffd23f" stroke-width="3"/>
  <circle class="rg" cx="628" cy="255" r="40" fill="none" stroke="#ffd23f" stroke-width="3" style="animation-delay:-1.4s"/>`;

  // Scene B: portable operation in the forest
  let tops = 'M-20 800L-20 330';
  for (let x = -20; x <= 920; x += 18) tops += `L${x} ${f(330 + Math.sin(x / 70) * 40 + rnd() * 50 + (x > 700 ? -40 : 0))}`;
  tops += 'L920 800Z';
  const B = `
  <defs><linearGradient id="sb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a63d4"/><stop offset=".7" stop-color="#8fb6ee"/></linearGradient></defs>
  <rect width="900" height="800" fill="url(#sb)"/>
  <path d="${tops}" fill="#1c2c1e"/>
  <g>${foliage(-20, 920, 280, 520, 160, ['#2b4227', '#3a5530', '#4d6638', '#6b7a3c', '#22361f'], 14, 34)}</g>
  <g stroke="#14201a" stroke-width="5" opacity=".9">${Array.from({ length: 14 }, (_, i) => { const x = 20 + i * 66 + rnd() * 30; return `<path d="M${f(x)} 800L${f(x + rnd() * 20 - 10)} ${f(420 + rnd() * 80)}"/>`; }).join('')}</g>
  <g stroke="#cfd6e2" stroke-linecap="round"><path d="M372 800L386 186" stroke-width="6"/><path d="M496 800L484 300" stroke-width="4"/><path d="M676 800L640 146" stroke-width="5"/><path d="M640 146L642 60" stroke-width="3"/><path d="M820 800L800 560" stroke-width="7" stroke="#9aa3b2"/></g>
  <g class="rot r4">${yagi(386, 190, -50, 240, [[-.5, 330], [.05, 300], [.5, 270]], 18, '#e9eef8', 5, 3)}</g>
  <g class="rot r5">${yagi(640, 250, -40, 120, [[-.5, 110], [0, 100], [.5, 92]], 12, '#e9eef8', 4, 2.4)}</g>
  <path d="M484 300L440 360M484 300L520 350" stroke="#cfd6e2" stroke-width="1.5"/>
  <g transform="translate(470 700)"><path d="M10 100V50Q14 18 50 12L170 6Q210 6 228 40L250 64Q262 72 262 90V100Z" fill="#3a2032"/><path d="M60 22L160 16Q190 18 204 44H50Z" fill="#6f7f99" opacity=".7"/></g>
  <circle class="rg" cx="386" cy="190" r="40" fill="none" stroke="#ffd23f" stroke-width="3"/>`;

  const style = FADE + `.rot{animation:rot 9s ease-in-out infinite alternate}
.r1{transform-origin:318px 395px}.r2{transform-origin:553px 415px;animation-duration:12s}.r3{transform-origin:628px 255px;animation-duration:14s;animation-direction:alternate-reverse}
.r4{transform-origin:386px 190px;animation-duration:11s}.r5{transform-origin:640px 250px;animation-duration:8s}
@keyframes rot{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
.rg{transform-box:fill-box;transform-origin:center;animation:rg 2.8s ease-out infinite;opacity:0}@keyframes rg{0%{transform:scale(.3);opacity:.9}100%{transform:scale(3);opacity:0}}
.cl{animation:cl 30s linear infinite alternate}@keyframes cl{to{transform:translateX(60px)}}`;
  fs.writeFileSync(path.join(out, 'radio.svg'), svg(`<g class="zoom" style="transform-origin:450px 400px"><g class="a">${A}</g><g class="b">${B}</g></g>`, style));
}

/* ---------------- DRIVE ---------------- */
{
  seed = 23;
  // Scene A: cockpit with ambient light
  const A = `
  <defs><radialGradient id="amb" cx=".5" cy=".85" r=".55"><stop offset="0" stop-color="#7a4bff" stop-opacity=".95"/><stop offset=".6" stop-color="#4b23c8" stop-opacity=".5"/><stop offset="1" stop-color="#1a0a40" stop-opacity="0"/></radialGradient>
  <linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb88a"/><stop offset="1" stop-color="#5d7a4a"/></linearGradient></defs>
  <rect width="900" height="800" fill="#0b0814"/>
  <path d="M120 0H860V250Q500 236 140 250Z" fill="url(#win)"/>
  <g opacity=".75">${foliage(120, 860, 0, 240, 220, ['#cfe0b8', '#7f9c64', '#e9f2dc', '#4f6b3c', '#a9c28c'], 3, 9)}</g>
  <path d="M0 230Q450 200 900 240V800H0Z" fill="#0e0b16"/>
  <rect class="amb" x="0" y="300" width="900" height="500" fill="url(#amb)"/>
  <g fill="#9b86ff" opacity=".8"><rect x="388" y="610" width="90" height="40" rx="6"/><rect x="520" y="600" width="34" height="90" rx="6"/></g>
  <circle cx="450" cy="380" r="250" fill="none" stroke="#141019" stroke-width="64"/>
  <circle cx="450" cy="380" r="250" fill="none" stroke="#ff4b3e" stroke-width="2" stroke-dasharray="3 9" opacity=".6" transform="rotate(-90 450 380)"/>
  <circle cx="450" cy="380" r="283" fill="none" stroke="#2a2433" stroke-width="2"/>
  <path d="M210 420Q300 400 340 420M690 420Q600 400 560 420" stroke="#141019" stroke-width="56" stroke-linecap="round" fill="none"/>
  <rect x="340" y="320" width="220" height="190" rx="70" fill="#17121d"/>
  <rect x="404" y="370" width="92" height="66" rx="14" fill="none" stroke="#3a3346" stroke-width="5"/>
  <g fill="#2a2433"><circle cx="270" cy="400" r="9"/><circle cx="300" cy="420" r="9"/><circle cx="630" cy="400" r="9"/><circle cx="600" cy="420" r="9"/></g>
  <path d="M-40 800Q60 600 260 640Q380 680 400 800Z" fill="#2c2b33"/><path d="M500 800Q520 660 680 640Q860 620 940 800Z" fill="#26252c"/>
  <path d="M-40 800Q60 600 260 640" stroke="#5b47b8" stroke-width="3" fill="none" opacity=".7"/><path d="M680 640Q860 620 940 800" stroke="#5b47b8" stroke-width="3" fill="none" opacity=".7"/>`;

  // Scene B: dusk over the mountains with the car
  let clouds = '';
  for (let i = 0; i < 150; i++) {
    const y = lerp(20, 540, Math.pow(rnd(), .9)), x = lerp(-60, 960, rnd()), w = lerp(18, 60, rnd()) * (1 - y / 1400);
    const near = Math.abs(x - 470) < 260 && y > 380;
    clouds += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(w)}" ry="${f(w * .45)}" fill="${near ? '#fff2c8' : rnd() > .5 ? '#e9edf4' : '#7d8aa3'}" opacity="${f(.55 + rnd() * .4)}"/>`;
  }
  const B = `
  <defs><linearGradient id="dk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b5179"/><stop offset=".55" stop-color="#9aa9c2"/><stop offset=".72" stop-color="#ffe9b0"/></linearGradient>
  <radialGradient id="sg" cx=".52" cy=".7" r=".35"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient></defs>
  <rect width="900" height="800" fill="url(#dk)"/>
  <circle class="sun" cx="470" cy="560" r="300" fill="url(#sg)"/>
  <g class="drift">${clouds}</g>
  <path d="M-20 600L60 588L150 596L250 578L330 590L420 572L470 582L560 568L640 586L740 574L830 590L920 580V640H-20Z" fill="#4a556d"/>
  <path d="M250 578L270 586L300 582L330 590M560 568L580 578L605 574M830 590L850 584" stroke="#e8edf5" stroke-width="3" fill="none"/>
  <path d="M-20 612Q120 590 260 606T540 600T920 610V660H-20Z" fill="#1f2433"/>
  <path d="M-20 640Q300 626 600 640T920 636V800H-20Z" fill="#1c1712"/>
  <g stroke="#3a3024" stroke-width="2" opacity=".8">${Array.from({ length: 60 }, () => { const x = rnd() * 900, y = 650 + rnd() * 150; return `<path d="M${f(x)} ${f(y)}l${f(rnd() * 8 - 4)} -${f(10 + rnd() * 24)}"/>`; }).join('')}</g>
  <g transform="translate(120 600)"><path d="M10 110V60Q14 20 60 14L200 8Q250 10 272 50L300 74Q312 82 312 100V110Z" fill="#0d0a0e"/><path d="M70 26L200 20Q232 24 248 54H60Z" fill="#2c2f3b"/><circle cx="70" cy="112" r="22" fill="#0d0a0e"/><circle cx="70" cy="112" r="12" fill="#3a3d48"/><circle cx="250" cy="112" r="22" fill="#0d0a0e"/><circle cx="250" cy="112" r="12" fill="#3a3d48"/><rect class="hl" x="290" y="78" width="16" height="7" rx="3" fill="#ffe9a8"/></g>`;

  const style = FADE + `.amb{animation:amb 4s ease-in-out infinite alternate}@keyframes amb{to{opacity:.55}}
.drift{animation:dr 40s linear infinite alternate}@keyframes dr{to{transform:translateX(-50px)}}
.sun{animation:sn 6s ease-in-out infinite alternate}@keyframes sn{to{opacity:.6}}
.hl{animation:hl 3s steps(2) infinite}@keyframes hl{50%{opacity:.3}}`;
  fs.writeFileSync(path.join(out, 'drive.svg'), svg(`<g class="zoom" style="transform-origin:450px 400px"><g class="a">${A}</g><g class="b">${B}</g></g>`, style));
}

/* ---------------- DEV (contest trainer UI) ---------------- */
{
  const T = 12; // loop seconds
  const pc = s => (s / T * 100).toFixed(2);
  let css = '';
  let kid = 0;
  // visible only inside the given [start,end] ranges (seconds)
  const vis = (ranges, base = 0) => {
    const n = 'v' + (kid++);
    let k = `0%{opacity:${base}}`;
    for (const [s, e] of ranges) {
      k += `${pc(s)}%{opacity:${base}}${pc(s + .02)}%{opacity:${1 - base}}${pc(e)}%{opacity:${1 - base}}${pc(e + .02)}%{opacity:${base}}`;
    }
    k += `100%{opacity:${base}}`;
    css += `.${n}{opacity:${base};animation:${n} ${T}s linear infinite}@keyframes ${n}{${k}}\n`;
    // shown at 0s → stays shown when animations are off (prefers-reduced-motion)
    return ranges.some(([s]) => s <= 0) ? `${n} st` : n;
  };
  const t = (x, y, s, txt, c = '#d7dbe3', w = 400, extra = '') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" fill="${c}" ${extra}>${txt}</text>`;
  const btn = (x, y, w, l, flash) => {
    const fl = flash ? `<rect class="${vis(flash)}" x="${x}" y="${y}" width="${w}" height="20" rx="2" fill="#2b5fd0"/>` : '';
    return `<rect x="${x}" y="${y}" width="${w}" height="20" rx="2" fill="#2c3038" stroke="#3a3f4a"/>${fl}${t(x + w / 2, y + 14, 10, l, '#d7dbe3', 400, 'text-anchor="middle"')}`;
  };
  const row = (x, y, w, labels, flashes = {}) => labels.map((l, i) => btn(x + i * (w + 3), y, w, l, flashes[l])).join('');

  // one entry window with its own typing timeline
  const entry = (x, band, freq, r, call, t0) => {
    const tEnd = t0 + .3 * call.length, tExch = tEnd + .3, tLog = tExch + 1.2, tClr = tLog + .25;
    const chars = call.split('').map((ch, i) => `<text class="${vis([[t0 + .3 * i, tClr]])}" x="${x + 14 + i * 13}" y="${186}" font-size="21" font-weight="700" fill="#fff" style="font-family:Consolas,Menlo,monospace">${ch}</text>`).join('');
    // cursor positions
    const cur = Array.from({ length: call.length + 1 }, (_, i) => {
      const s = i === 0 ? t0 - .4 : t0 + .3 * (i - 1) + .02, e = i === call.length ? tClr : t0 + .3 * i;
      return `<rect class="${vis([[s, e]])}" x="${x + 15 + i * 13}" y="166" width="2" height="24" fill="#fff"/>`;
    }).join('');
    const active = vis([[t0 - .4, tClr]]);
    const tx = vis([[tExch, tLog]]);
    const exch = `<text class="${vis([[tExch, tClr]])}" x="${x + 376}" y="186" font-size="20" fill="#e6e9ef">25</text>`;
    return {
      svg: `
  <rect x="${x}" y="70" width="440" height="290" fill="#1b1d22" stroke="#33373f"/>
  <rect x="${x}" y="70" width="440" height="22" fill="#2b4a8a"/>${t(x + 8, 85, 11, `Entry Window - ${r} - ${band} CW - Running`, '#fff')}
  ${t(x + 8, 108, 10, 'File  Edit  View  Tools  Config  Window  Help', '#c2c7d2')}
  <rect x="${x + 8}" y="118" width="40" height="20" fill="#121418" stroke="#3a3f4a"/>${t(x + 14, 132, 11, band, '#fff')}
  ${t(x + 58, 134, 15, freq, '#4aa3ff', 700)}${t(x + 150, 133, 11, 'CW', '#d7dbe3')}${t(x + 190, 133, 11, '50 WPM', '#d7dbe3')}
  <rect x="${x + 354}" y="119" width="36" height="18" rx="2" fill="#20b04b"/>${t(x + 362, 132, 10, 'RX', '#fff', 700)}
  <rect x="${x + 396}" y="119" width="36" height="18" rx="2" fill="#2c3038" stroke="#3a3f4a"/><rect class="${tx}" x="${x + 396}" y="119" width="36" height="18" rx="2" fill="#e0342a"/>${t(x + 405, 132, 10, 'TX', '#fff', 700)}
  ${t(x + 8, 156, 9, 'Call', '#9aa1ad')}${t(x + 228, 156, 9, 'Snt', '#9aa1ad')}${t(x + 298, 156, 9, 'Rcv', '#9aa1ad')}${t(x + 368, 156, 9, 'Zone', '#9aa1ad')}
  <rect x="${x + 8}" y="160" width="214" height="34" fill="#0f1114" stroke="#3a3f4a" stroke-width="1.5"/>
  <rect class="${active}" x="${x + 8}" y="160" width="214" height="34" fill="none" stroke="#4a7bd8" stroke-width="2"/>
  <rect x="${x + 228}" y="160" width="64" height="34" fill="#0f1114" stroke="#3a3f4a"/>${t(x + 234, 186, 20, '599', '#e6e9ef')}
  <rect x="${x + 298}" y="160" width="64" height="34" fill="#0f1114" stroke="#3a3f4a"/>${t(x + 304, 186, 20, '599', '#e6e9ef')}
  <rect x="${x + 368}" y="160" width="64" height="34" fill="#0f1114" stroke="#3a3f4a"/>${exch}
  ${chars}${cur}
  ${row(x + 8, 204, 68, ['F1 Cq', 'F2 Exch', 'F3 Tu', 'F4 JI1PUC', 'F5 His', 'F6 B4'], { 'F2 Exch': [[tExch, tExch + .35]], 'F3 Tu': [[tLog, tLog + .35]] })}
  ${row(x + 8, 228, 68, ['F7 ?', 'F8 Agn?', 'F9 Zn?', 'F10 Tu', 'F11 Rpt', 'F12 Wipe'])}
  ${row(x + 8, 252, 50, ['Esc', 'Wipe', 'Log It', 'Edit', 'Mark', 'Store', 'Spot'], { 'Log It': [[tLog, tLog + .35]] })}
  <text class="${vis([[0, t0 - .4], [tClr, T]])}" x="${x + 8}" y="296" font-size="10" fill="#c2c7d2">Ready</text>
  <text class="${vis([[t0 - .4, tExch]])}" x="${x + 8}" y="296" font-size="10" fill="#8fd3ff">Receiving…</text>
  <text class="${vis([[tExch, tClr]])}" x="${x + 8}" y="296" font-size="10" fill="#ff8a80">Sending exchange: 599 25</text>`,
      t0, tEnd, tLog, tClr, active
    };
  };

  const R1 = entry(4, '40m', '7,025.00', 'R1', 'JJ2JQF', 0.8);
  const R2 = entry(456, '20m', '14,025.00', 'R2', 'JK1ODF', 4.6);

  // log
  const calls = ['JQ1BVI', '7L1ETP', 'JP1QGO', 'JR1UJX', 'JQ1IBI', 'JJ8DAN', '7M3URL', 'JK1LSE', 'JI0WVQ', 'JI1UPL', 'JJ0VGD', 'JR9FFO', 'JQ3BVC', '7N4AJE', 'JQ1TIV', 'JK1SCJ', 'JJ0WIE', 'JQ7EBU'];
  const cols = [12, 40, 92, 176, 222, 282, 352];
  const logRow = (i, call, band, cls = '', hl = false) => {
    const y = 430 + i * 18.4;
    const freq = band === '40m' ? '7025.0' : '14025.0';
    const tm = `09:${String(2 + i * 2).padStart(2, '0')}`;
    const v = [String(i + 1), tm, call, band, freq, '599 25', '599 25'];
    return `<g${cls ? ` class="${cls}"` : ''}>${hl ? `<rect x="5" y="${y - 13}" width="438" height="18" fill="#1f3a2a"/>` : ''}${v.map((s, k) => t(cols[k], y, 10.5, s, k === 2 ? '#fff' : '#c9ced8', k === 2 ? 700 : 400)).join('')}</g>`;
  };
  const log = calls.map((c, i) => logRow(i, c, i % 2 ? '20m' : '40m')).join('')
    + logRow(18, 'JJ2JQF', '40m', vis([[R1.tClr, T - .3]]), true)
    + logRow(19, 'JK1ODF', '20m', vis([[R2.tClr, T - .3]]), true);

  // score numbers that change
  const num = (x, y, before, after, tc, bold = false) =>
    `<text class="${vis([[0, tc], [T - .3, T]])}" x="${x}" y="${y}" font-size="11" fill="#d7dbe3" text-anchor="end" font-weight="${bold ? 700 : 400}">${before}</text><text class="${vis([[tc, T - .3]])}" x="${x}" y="${y}" font-size="11" fill="#3cff9a" text-anchor="end" font-weight="700">${after}</text>`;

  const check = (y, r, band, call, ent) => `
  <rect x="452" y="${y}" width="200" height="22" fill="#1f3a2a"/>
  <text class="${vis([[0, ent.t0 + .6], [ent.tClr, T]])}" x="460" y="${y + 15}" font-size="10" fill="#cfe9d6">${r} ${band} · 2文字以上入力</text>
  <text class="${vis([[ent.t0 + .6, ent.tClr]])}" x="460" y="${y + 15}" font-size="10" fill="#cfe9d6">${r} ${band} · 候補を検索中</text>
  <g class="${vis([[ent.t0 + .3 * call.length, ent.tClr]])}"><text x="460" y="${y + 40}" font-size="12" font-weight="700" fill="#fff">${call}</text><text x="560" y="${y + 40}" font-size="10" fill="#3cff9a">NEW · Zone 25</text></g>
  <g class="${vis([[ent.t0 + .6, ent.t0 + .3 * call.length]])}"><text x="460" y="${y + 40}" font-size="12" fill="#9aa1ad">${call.slice(0, 3)}…</text></g>`;

  const body = `
  <rect width="900" height="800" fill="#16181c"/>
  <rect width="900" height="26" fill="#2b4a8a"/>${t(10, 18, 12, '2BSIQ Trainer - JI1PUC - CQ WW CW (Practice)', '#fff', 600)}
  <rect y="26" width="900" height="36" fill="#1e2026"/>
  ${[['▶ Start', 60, '#2c3038'], ['Sidetone OFF', 96, '#2c4a7a'], ['Alt CQ: ON', 84, '#2c4a7a'], ['Config...', 66, '#2c3038']].reduce((a, [l, w, c]) => { a.s += `<rect x="${a.x}" y="33" width="${w}" height="22" rx="2" fill="${c}" stroke="#3a3f4a"/>${t(a.x + w / 2, 48, 11, l, '#fff', 400, 'text-anchor="middle"')}`; a.x += w + 6; return a; }, { s: '', x: 8 }).s}
  ${t(350, 48, 11, 'Contest  CQ WW DX Contest', '#d7dbe3')}${t(560, 48, 11, 'Time left', '#d7dbe3')}
  <text class="${vis([[0, 6]])}" x="616" y="49" font-size="14" font-weight="700" fill="#fff">09:41</text><text class="${vis([[6, T]])}" x="616" y="49" font-size="14" font-weight="700" fill="#fff">09:40</text>
  ${R1.svg}
  ${R2.svg}
  <rect x="4" y="368" width="440" height="432" fill="#1b1d22" stroke="#33373f"/>${t(12, 386, 11, 'Log - QSOs', '#d7dbe3')}
  <rect x="4" y="394" width="440" height="20" fill="#23262d"/>${['#', 'Time', 'Call', 'Band', 'Freq', 'Snt', 'Rcv'].map((h, i) => t(cols[i], 408, 10, h, '#c2c7d2')).join('')}
  ${log}
  <rect x="452" y="368" width="200" height="432" fill="#1b1d22" stroke="#33373f"/>${t(460, 386, 11, 'Check', '#d7dbe3')}
  ${check(394, 'R1', '40m', 'JJ2JQF', R1)}
  ${check(590, 'R2', '20m', 'JK1ODF', R2)}
  <rect x="660" y="368" width="236" height="432" fill="#1b1d22" stroke="#33373f"/>${t(668, 386, 11, 'Info - Score / Rate / SO2R', '#d7dbe3')}
  ${t(668, 412, 12, 'Score Summary', '#fff', 700)}
  ${[['Band', 'QSOs', 'Zones'], ['40m', '', '1'], ['20m', '', '1'], ['Total', '', '2']].map((r, i) => `<rect x="668" y="${420 + i * 22}" width="220" height="22" fill="${i ? '#16181c' : '#23262d'}" stroke="#2c3038"/>${t(674, 435 + i * 22, 11, r[0], '#d7dbe3', i === 3 ? 700 : 400)}${t(800, 435 + i * 22, 11, r[1], '#d7dbe3', 400, 'text-anchor="end"')}${t(880, 435 + i * 22, 11, r[2], '#d7dbe3', 400, 'text-anchor="end"')}`).join('')}
  ${num(800, 457, 9, 10, R1.tClr)}
  ${num(800, 479, 9, 10, R2.tClr)}
  <text class="${vis([[0, R1.tClr], [T - .3, T]])}" x="800" y="501" font-size="11" fill="#d7dbe3" text-anchor="end" font-weight="700">18</text>
  <text class="${vis([[R1.tClr, R2.tClr]])}" x="800" y="501" font-size="11" fill="#3cff9a" text-anchor="end" font-weight="700">19</text>
  <text class="${vis([[R2.tClr, T - .3]])}" x="800" y="501" font-size="11" fill="#3cff9a" text-anchor="end" font-weight="700">20</text>
  ${t(668, 540, 12, 'Rate', '#fff', 700)}
  ${t(668, 562, 11, 'Last 10', '#d7dbe3')}${t(668, 580, 11, 'Session', '#d7dbe3')}
  ${num(760, 562, '34 /h', '36 /h', R2.tClr)}${num(760, 580, '30 /h', '31 /h', R2.tClr)}
  ${t(668, 612, 12, 'SO2R', '#fff', 700)}
  <rect x="668" y="620" width="106" height="46" fill="#16181c" stroke="#2c3038"/>${t(674, 638, 10, 'R1 · 40m · 50wpm', '#fff', 700)}
  <rect x="780" y="620" width="106" height="46" fill="#16181c" stroke="#2c3038"/>${t(786, 638, 10, 'R2 · 20m · 50wpm', '#fff', 700)}
  <rect x="674" y="646" width="24" height="13" fill="#2c3038"/><rect class="${R1.active}" x="674" y="646" width="24" height="13" fill="#20b04b"/>${t(679, 656, 8, 'RX', '#fff', 700)}
  <rect x="786" y="646" width="24" height="13" fill="#2c3038"/><rect class="${R2.active}" x="786" y="646" width="24" height="13" fill="#20b04b"/>${t(791, 656, 8, 'RX', '#fff', 700)}
  <text class="${vis([[R1.t0 - .4, R1.tClr]])}" x="706" y="657" font-size="9" fill="#9aa1ad">Running</text>
  <text class="${vis([[R2.t0 - .4, R2.tClr]])}" x="818" y="657" font-size="9" fill="#9aa1ad">Running</text>`;
  const style = `text{font-family:"Segoe UI","Hiragino Sans",Meiryo,system-ui,sans-serif}\n${css}@media (prefers-reduced-motion:reduce){.st{opacity:1}}\n`;
  fs.writeFileSync(path.join(out, 'dev.svg'), svg(body, style).replace('preserveAspectRatio="xMidYMid slice"', 'preserveAspectRatio="xMinYMin slice"'));
}

/* ---------------- GAME ---------------- */
{
  const body = `
  <defs><radialGradient id="gg" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#173055"/><stop offset="1" stop-color="#05070e"/></radialGradient>
  <linearGradient id="sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a5a"/><stop offset=".6" stop-color="#3a5a9a"/><stop offset="1" stop-color="#1a2440"/></linearGradient>
  <clipPath id="scr"><rect x="186" y="156" width="528" height="308" rx="6"/></clipPath></defs>
  <rect width="900" height="800" fill="url(#gg)"/>
  <ellipse class="glow" cx="450" cy="330" rx="380" ry="200" fill="#3fd0ff" opacity=".12"/>
  <rect x="170" y="140" width="560" height="340" rx="14" fill="#0a0d16"/>
  <g clip-path="url(#scr)">
    <rect x="186" y="156" width="528" height="308" fill="url(#sc)"/>
    <g class="pan"><path d="M100 400l120-90 80 50 110-120 120 100 98-60 120 70 100-40v184H100z" fill="#10182c"/><path d="M160 420l90-40 70 30 90-60 100 60 120-40 120 50v100H160z" fill="#0a1020"/></g>
    <circle class="tg" cx="560" cy="300" r="7" fill="#ff4b3e"/>
  </g>
  <g class="ch" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".95"><path d="M450 286v20M450 334v20M416 320h20M464 320h20"/></g>
  <circle cx="450" cy="320" r="3" fill="#fff"/>
  <rect x="196" y="434" width="120" height="10" rx="5" fill="#fff" opacity=".4"/><rect class="hp" x="196" y="434" width="120" height="10" rx="5" fill="#3fd0ff"/>
  <g fill="#fff" opacity=".85"><rect x="640" y="430" width="60" height="18" rx="3" fill="none" stroke="#fff" stroke-width="2"/><text x="670" y="444" font-size="12" font-weight="700" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">28 / 60</text></g>
  <rect x="420" y="480" width="60" height="70" fill="#0a0d16"/><rect x="340" y="546" width="220" height="16" rx="8" fill="#0a0d16"/>
  <g transform="translate(300 600)"><path d="M40 20h220c40 0 60 40 60 90 0 40-30 60-60 40l-40-30H80l-40 30c-30 20-60 0-60-40 0-50 20-90 60-90z" fill="#e6ebff"/><g fill="#0d1220"><rect x="56" y="58" width="40" height="12" rx="4"/><rect x="70" y="44" width="12" height="40" rx="4"/></g><g><circle class="bt" cx="224" cy="50" r="9" fill="#3fd0ff"/><circle cx="246" cy="70" r="9" fill="#ff4b3e"/><circle cx="202" cy="70" r="9" fill="#ffd23f"/><circle cx="224" cy="90" r="9" fill="#3cff9a"/></g></g>`;
  const style = `.pan{animation:pan 10s ease-in-out infinite alternate}@keyframes pan{to{transform:translateX(-90px)}}
.tg{animation:tg 10s ease-in-out infinite alternate}@keyframes tg{to{transform:translateX(-110px)}}
.ch{transform-box:fill-box;transform-origin:center;animation:ch 1.6s ease-in-out infinite}@keyframes ch{50%{transform:scale(1.25)}}
.hp{transform-box:fill-box;transform-origin:left;animation:hp 5s ease-in-out infinite alternate}@keyframes hp{to{transform:scaleX(.45)}}
.bt{animation:bt .8s steps(2) infinite}@keyframes bt{50%{fill:#fff}}
.glow{animation:gl 3s ease-in-out infinite alternate}@keyframes gl{to{opacity:.04}}`;
  fs.writeFileSync(path.join(out, 'game.svg'), svg(body, style));
}

/* ---------------- PROFILE EMBLEM ---------------- */
{
  const R = 250, C = 450;
  const q = (cx, cy, col, icon, cls) => `<g class="ic ${cls}" style="transform-origin:${cx}px ${cy}px"><circle cx="${cx}" cy="${cy}" r="84" fill="#1c2030" stroke="${col}" stroke-width="4"/><g transform="translate(${cx} ${cy})">${icon}</g></g>`;
  const radio = `<g stroke="#ffd23f" stroke-width="7" stroke-linecap="round" fill="none"><path d="M-18 44L-4 -16L10 44"/><path d="M-40 -16H32"/><path d="M-34 -34V2M-14 -36V4M6 -38V6M26 -36V4" stroke-width="5"/></g><g class="wv" fill="none" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"><path d="M42 -40a34 34 0 0 1 0 44"/><path d="M54 -52a50 50 0 0 1 0 68" opacity=".6"/></g>`;
  const drive = `<g stroke="#ff4b3e" stroke-width="9" fill="none"><circle r="46"/><path d="M-44 6Q0 -10 44 6M0 6V44" stroke-width="8" stroke-linecap="round"/></g><circle cy="6" r="12" fill="#ff4b3e"/>`;
  const dev = `<g stroke="#3cff9a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M-24 -24l-28 24 28 24M24 -24l28 24-28 24"/><path d="M10 -36l-20 72" stroke="#e6ebff"/></g>`;
  const game = `<g transform="translate(-48 -36)"><path d="M14 8h68c16 0 24 16 24 36 0 16-12 24-24 16l-16-12H30L14 60C2 68-10 60-10 44-10 24-2 8 14 8z" fill="#3fd0ff"/><g fill="#0d1220"><rect x="10" y="26" width="22" height="7" rx="2"/><rect x="18" y="18" width="7" height="22" rx="2"/><circle cx="70" cy="24" r="5"/><circle cx="80" cy="36" r="5"/></g></g>`;
  const ring = 'AMATEUR RADIO  ·  DRIVE  ·  DEVELOPMENT  ·  GAMING  ·  ';
  const body = `
  <defs><radialGradient id="pb" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#2a3150"/><stop offset="1" stop-color="#0d0f16"/></radialGradient>
  <path id="tp" d="M${C - 300} ${C - 50}a300 300 0 1 1 600 0a300 300 0 1 1 -600 0"/></defs>
  <rect width="900" height="800" fill="url(#pb)"/>
  <circle cx="${C}" cy="400" r="380" fill="#ffd23f" opacity=".05"/>
  <g class="spin" style="transform-origin:450px 400px"><text font-size="24" font-weight="800" fill="#e6ebff" opacity=".55" font-family="Segoe UI,system-ui,sans-serif" xml:space="preserve"><textPath href="#tp" textLength="1870" lengthAdjust="spacing">${ring}${ring}</textPath></text></g>
  <circle cx="${C}" cy="400" r="${R + 20}" fill="none" stroke="#e6ebff" stroke-opacity=".15" stroke-width="2" stroke-dasharray="4 10"/>
  <circle cx="${C}" cy="400" r="${R - 10}" fill="#14161f" stroke="#2a2e40" stroke-width="3"/>
  ${q(355, 305, '#ffd23f', radio, 'i1')}
  ${q(545, 305, '#ff4b3e', drive, 'i2')}
  ${q(355, 495, '#3cff9a', dev, 'i3')}
  ${q(545, 495, '#3fd0ff', game, 'i4')}
  <circle cx="${C}" cy="400" r="62" fill="#ffd23f"/>
  <text x="${C}" y="412" font-size="30" font-weight="900" text-anchor="middle" fill="#14161f" letter-spacing="1" font-family="Segoe UI,system-ui,sans-serif">JI1PUC</text>
  <ellipse cx="${C}" cy="730" rx="230" ry="18" fill="#000" opacity=".45"/>`;
  const style = `.spin{animation:sp 40s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}
.ic{animation:ic 6s ease-in-out infinite}.i2{animation-delay:1.5s}.i3{animation-delay:3s}.i4{animation-delay:4.5s}
@keyframes ic{0%,20%,100%{transform:scale(1)}8%{transform:scale(1.12)}}
.wv{animation:wv 1.4s ease-in-out infinite}@keyframes wv{50%{opacity:.2}}`;
  fs.writeFileSync(path.join(out, 'profile.svg'), svg(body, style));
}
console.log('ok', fs.readdirSync(out));
