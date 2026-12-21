/* Kinexa GA opt-out: load BEFORE gtag.js in every page head.
   ?ga-optout=1  -> opt this browser out (localStorage + cookie), show confirmation
   ?ga-optout=0  -> clear opt-out, show confirmation
   Uses Google's official ga-disable flag so no GA hits are sent. */
(function () {
  var GA_ID = 'G-QD1H7R1T2H';
  var KEY = 'kinexa_ga_optout';
  var msg = null;
  try {
    var q = new URLSearchParams(window.location.search).get('ga-optout');
    if (q === '1') {
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      document.cookie = KEY + '=1; path=/; max-age=31536000; SameSite=Lax';
      msg = 'Analytics opt-out ON for this browser. Your visits to this site will not be counted.';
    } else if (q === '0') {
      try { localStorage.removeItem(KEY); } catch (e) {}
      document.cookie = KEY + '=; path=/; max-age=0; SameSite=Lax';
      msg = 'Analytics opt-out OFF. Visits from this browser will be counted again.';
    }
  } catch (e) {}
  var optedOut = false;
  try { optedOut = localStorage.getItem(KEY) === '1'; } catch (e) {}
  if (!optedOut && document.cookie.indexOf(KEY + '=1') !== -1) optedOut = true;
  // Skip automated traffic: headless browsers, test tools and crawlers that run JavaScript.
  try {
    var ua = navigator.userAgent || '';
    if (navigator.webdriver || /HeadlessChrome|PhantomJS|Puppeteer|Playwright|Lighthouse|Chrome-Lighthouse|bot\b|crawler|spider|crawl|slurp|facebookexternalhit|Bytespider|GPTBot|ClaudeBot|PerplexityBot|AhrefsBot|SemrushBot|MJ12bot|DotBot|PetalBot|YandexBot|Baiduspider/i.test(ua)) optedOut = true;
  } catch (e) {}
  if (optedOut) window['ga-disable-' + GA_ID] = true;
  if (msg) {
    var show = function () {
      var d = document.createElement('div');
      d.textContent = msg;
      d.setAttribute('role', 'status');
      d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:84px;z-index:99999;background:#0B2A5C;color:#fff;padding:14px 16px;border-radius:12px;font:600 15px/1.4 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25);text-align:center';
      document.body.appendChild(d);
      setTimeout(function () { d.remove(); }, 8000);
    };
    if (document.body) show();
    else document.addEventListener('DOMContentLoaded', show);
  }
})();
