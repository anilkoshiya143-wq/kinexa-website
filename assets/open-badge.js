/* Live clinic status badge (.kxopen), from the real hours in Plano (US Central time).
   Mon–Fri 7:00 AM–7:00 PM; Sat–Sun by appointment, same-day available. */
(function () {
  function now() {
    try {
      var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
      var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
      return { d: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(o.weekday), m: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
    } catch (e) { var t = new Date(); return { d: t.getDay(), m: t.getHours() * 60 + t.getMinutes() }; }
  }
  function text() {
    var n = now(), wk = n.d >= 1 && n.d <= 5;
    if (wk && n.m >= 420 && n.m < 1140) return ['on', 'Open now · until 7 PM'];
    if (!wk) return ['on', 'Weekend appointments available'];
    if (n.m < 420) return ['off', 'Opens today at 7 AM'];
    return ['off', n.d === 5 ? 'Weekend appointments available' : 'Opens tomorrow at 7 AM'];
  }
  function paint() {
    var t = text();
    document.querySelectorAll('.kxopen').forEach(function (el) {
      if (el.textContent !== t[1]) el.textContent = t[1];
      el.setAttribute('data-s', t[0]);
    });
  }
  paint(); setInterval(paint, 60000);
  new MutationObserver(function () { if (document.querySelector('.kxopen:empty')) paint(); })
    .observe(document.body, { childList: true, subtree: true });
})();
