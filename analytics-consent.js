/* JI1PUC: opt-in analytics only (not an advertising CMP). */
(() => {
  'use strict';
  if (location.hostname !== 'ji1puc.com') return;
  const id = 'G-WR5P42EKGC';
  const key = 'ji1puc_analytics_consent_v1';
  const flag = 'ga-disable-' + id;
  let choice = null;
  try { choice = localStorage.getItem(key); } catch (_) {}
  if (choice !== 'yes' && choice !== 'no') choice = null;
  let loaded = false;
  window[flag] = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  const gtag = window.gtag;
  gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied'
  });
  function enable() {
    if (loaded) return;
    loaded = true;
    window[flag] = false;
    gtag('consent', 'update', {analytics_storage: 'granted'});
    gtag('js', new Date());
    gtag('config', id, {allow_google_signals: false, allow_ad_personalization_signals: false});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }
  function clearAnalyticsCookies() {
    for (const item of document.cookie.split(';')) {
      const name = item.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', '; domain=ji1puc.com']) {
        document.cookie = name + '=; Max-Age=0; path=/' + domain + '; Secure; SameSite=Lax';
      }
    }
  }
  if (choice === 'yes') enable();
  else if (choice === 'no') clearAnalyticsCookies();
  function init() {
    const style = document.createElement('style');
    style.textContent = `#ji1puc-consent-panel{position:fixed;bottom:16px;left:16px;right:16px;max-width:680px;margin:auto;padding:18px;background:#151922;color:#f5f5f5;border:1px solid #59616f;border-radius:12px;box-shadow:0 4px 24px #0008;z-index:2147483646;font:14px/1.65 system-ui,sans-serif;text-align:left;box-sizing:border-box}#ji1puc-consent-panel[hidden],#ji1puc-consent-settings[hidden]{display:none!important}#ji1puc-consent-panel p{margin:0 0 12px}#ji1puc-consent-panel a{color:#facc15;text-decoration:underline}#ji1puc-consent-panel button{font:inherit;cursor:pointer;border:1px solid #facc15;background:#151922;color:#facc15;border-radius:6px;padding:8px 12px}#ji1puc-consent-panel button{margin:4px 8px 0 0}#ji1puc-consent-panel button:focus-visible,#ji1puc-consent-settings:focus-visible{outline:2px solid white;outline-offset:2px}[data-analytics-settings]{display:inline-block}#ji1puc-consent-settings{display:inline-block;vertical-align:baseline;font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-decoration:underline;text-underline-offset:.2em;white-space:nowrap}#ji1puc-consent-settings:hover{color:#facc15}#ji1puc-consent-settings.ji1puc-footer-auto{margin-inline:9px}#ji1puc-consent-settings.ji1puc-settings-fallback{position:fixed;bottom:8px;left:8px;z-index:2147483645;font:12px system-ui,sans-serif;padding:5px 8px;background:#151922;color:#facc15;border:1px solid #facc15;border-radius:6px}`;
    document.head.appendChild(style);
    const panel = document.createElement('section');
    panel.id = 'ji1puc-consent-panel';
    panel.setAttribute('aria-label', 'アクセス解析の設定 / Analytics preferences');
    panel.innerHTML = '<p><strong>アクセス解析について / Analytics cookies</strong><br>サイト改善のため、同意した場合のみGoogle Analyticsを使用します。拒否してもサイトを利用できます。<br>With your permission, we use Google Analytics to improve this site. You can decline and continue using it.<br><a href="/privacy.html">プライバシーポリシー / Privacy policy</a></p>';
    const accept = document.createElement('button');
    accept.type = 'button'; accept.textContent = '同意する / Accept';
    const reject = document.createElement('button');
    reject.type = 'button'; reject.textContent = '拒否する / Decline';
    panel.append(accept, reject);
    const settings = document.createElement('button');
    settings.type = 'button'; settings.id = 'ji1puc-consent-settings';
    settings.textContent = 'Cookie設定 / Settings';
    settings.setAttribute('aria-controls', panel.id);
    function show(open) { panel.hidden = !open; settings.hidden = open; }
    function select(value) {
      const wasLoaded = loaded;
      choice = value;
      try { localStorage.setItem(key, value); } catch (_) {}
      if (value === 'yes') enable();
      else {
        window[flag] = true;
        if (wasLoaded) gtag('consent', 'update', {analytics_storage: 'denied'});
        clearAnalyticsCookies();
        if (wasLoaded) { location.reload(); return; }
      }
      show(false);
    }
    accept.addEventListener('click', () => select('yes'));
    reject.addEventListener('click', () => select('no'));
    settings.addEventListener('click', () => { show(true); accept.focus(); });
    window.addEventListener('storage', e => { if (e.key === key || e.key === null) { window[flag] = true; location.reload(); } });
    document.body.append(panel);
    const slot = document.querySelector('[data-analytics-settings]');
    const footer = document.querySelector('footer, [role="contentinfo"]');
    if (slot) {
      slot.appendChild(settings);
    } else if (footer) {
      settings.classList.add('ji1puc-footer-auto');
      footer.appendChild(settings);
    } else {
      // Keep preferences accessible on pages without a footer.
      settings.classList.add('ji1puc-settings-fallback');
      document.body.appendChild(settings);
    }
    show(choice === null);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
