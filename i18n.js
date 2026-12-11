/* JI1PUC: 日本語 / English の切り替え（言語ネゴシエーション）
 *
 * 言語の決め方（上から順に優先）:
 *   1. アドレスの ?lang=en / ?lang=ja（そのまま覚える）
 *   2. 前に「日本語 / English」ボタンで選んだ言語（localStorage に保存）
 *   3. ブラウザの第一言語が日本語なら日本語、それ以外は英語
 *   検索ロボット（Googlebot など）には、指定がない限りいつも日本語を出す。
 *
 * 英文の書き方（HTML 側）:
 *   data-en="..."            … 英語のとき、その要素の中身をこれに入れ替える（タグも書ける）
 *   data-en-aria-label="..." … 英語のとき aria-label を入れ替える（alt / title / placeholder も同じ形）
 *   <button class="lang-sw" data-lang-switch></button> … 切り替えボタンを置く場所
 *
 * ページの中で文章を組み立てるスクリプトは I18N.t('日本語', 'English') や
 * I18N.pick(記録, 'title')（title_en があれば英語）を使う。
 */
(() => {
  'use strict';
  const KEY = 'ji1puc_lang';
  const ATTRS = ['aria-label', 'alt', 'title', 'placeholder'];
  const valid = v => (v === 'ja' || v === 'en' ? v : null);

  let lang = null;
  try {
    lang = valid(new URLSearchParams(location.search).get('lang'));
    if (lang) localStorage.setItem(KEY, lang);
  } catch (_) {}
  if (!lang) { try { lang = valid(localStorage.getItem(KEY)); } catch (_) {} }
  if (!lang) {
    const bot = /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|embedly|preview/i.test(navigator.userAgent);
    const first = (navigator.languages && navigator.languages[0]) || navigator.language || 'ja';
    lang = bot || /^ja\b/i.test(first) ? 'ja' : 'en';
  }
  const en = lang === 'en';
  const root = document.documentElement;
  root.lang = lang;

  const style = document.createElement('style');
  style.textContent = 'html.i18n-wait body{visibility:hidden}'
    + '.lang-sw{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:6px 16px;border:2px solid currentColor;border-radius:999px;background:none;color:inherit;font:inherit;font-weight:700;font-size:14px;line-height:1;white-space:nowrap;cursor:pointer;transition:transform .25s}'
    + '.lang-sw:hover{transform:scale(1.07)}'
    + '.lang-sw:focus-visible{outline:3px solid currentColor;outline-offset:3px}'
    + '@media(max-width:420px){.lang-sw{padding:6px 10px;font-size:13px}.hd:has(.lang-sw){gap:8px}}'
    + '@media(prefers-reduced-motion:reduce){.lang-sw{transition:none}.lang-sw:hover{transform:none}}';
  document.head.appendChild(style);
  // 英語のときは入れ替えが終わるまで本文を隠す（日本語が一瞬見えないように）。万一のため3秒で必ず出す
  if (en) {
    root.classList.add('i18n-wait');
    setTimeout(() => root.classList.remove('i18n-wait'), 3000);
  }

  const switchTo = next => {
    try { localStorage.setItem(KEY, next); } catch (_) {}
    const u = new URL(location.href);
    if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); location.replace(u.href); }
    else location.reload();
  };

  let applied = false;
  const apply = () => {
    if (applied) return;
    applied = true;
    if (en) {
      for (const el of document.querySelectorAll('[data-en]')) el.innerHTML = el.dataset.en;
      for (const a of ATTRS) {
        for (const el of document.querySelectorAll(`[data-en-${a}]`)) el.setAttribute(a, el.getAttribute('data-en-' + a));
      }
    }
    for (const b of document.querySelectorAll('[data-lang-switch]')) {
      const next = en ? 'ja' : 'en';
      b.type = 'button';
      b.lang = next;
      b.textContent = en ? '日本語' : 'English';
      b.setAttribute('aria-label', en ? '日本語で表示' : 'View in English');
      b.addEventListener('click', () => switchTo(next));
    }
    root.classList.remove('i18n-wait');
  };

  window.I18N = {
    lang,
    apply,
    t: (ja, english) => (en ? english : ja),
    pick: (obj, key) => {
      const v = obj && obj[key + '_en'];
      return en && v !== undefined && v !== null && v !== '' ? v : obj && obj[key];
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply, { once: true });
  else apply();
})();
