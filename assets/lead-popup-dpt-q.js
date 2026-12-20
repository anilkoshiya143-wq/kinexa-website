/* Kinexa lead pop-up.
   Opens after a visitor has spent 60 seconds (visible tab time, counted
   across pages), or on computers when the mouse heads to close the tab.
   Closed: hidden for 7 days. Submitted: never
   shown again on that device. Submissions are emailed via Web3Forms. */ (function(){if(document.getElementById('kx-select-fix'))return;var s=document.createElement('style');s.id='kx-select-fix';s.textContent='#kxBox select,[id^="kx"] select{color:#111!important;background:#fff!important;-webkit-text-fill-color:#111!important;opacity:1!important;font-size:16px!important;line-height:normal!important;padding:12px 36px 12px 12px!important;height:auto!important;min-height:48px!important;appearance:auto!important;-webkit-appearance:menulist!important}#kxBox select option,[id^="kx"] select option{color:#111!important;background:#fff!important}';(document.head||document.documentElement).appendChild(s);})(); (function(){function kxMenu(){var nav=document.querySelector('header nav#nav,header nav,nav#nav');if(!nav)return;nav.querySelectorAll('a[href*="careers"]').forEach(function(a){a.remove();});var has=false;nav.querySelectorAll('a').forEach(function(a){if(a.textContent.trim()==='Contact Us')has=true;});if(has)return;var about=null;nav.querySelectorAll('button,a').forEach(function(el){if(!about&&el.textContent.trim()==='About')about=el;});if(!about)return;var wrap=about.closest('.dd')||about.parentElement;var link=document.createElement('a');link.className='navlink';link.href='/contact';link.textContent='Contact Us';wrap.parentNode.insertBefore(link,wrap.nextSibling);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',kxMenu);else kxMenu();})(); (function(){/* TEMP CHRISTMAS 2026 REMOVE AFTER DEC 26 */function kxXmas(){if(document.getElementById('kx-xmas'))return;var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;var s=document.createElement('style');s.id='kx-xmas-css';s.textContent='/* TEMP CHRISTMAS 2026 REMOVE AFTER DEC 26 */#kx-xmas{position:fixed;left:14px;bottom:86px;z-index:90;background:#14532d;color:#fff;border:2px solid #FFD007;border-radius:999px;padding:7px 13px;font:700 14px system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.18);pointer-events:none}header{box-shadow:inset 0 -6px 0 -3px #b91c1c,inset 0 -9px 0 -6px #15803d}#kx-snow{position:fixed;inset:0;z-index:80;pointer-events:none}';document.head.appendChild(s);var pill=document.createElement('div');pill.id='kx-xmas';pill.textContent='🎄 Merry Christmas';document.body.appendChild(pill);if(reduced)return;var c=document.createElement('canvas');c.id='kx-snow';document.body.appendChild(c);var x=c.getContext('2d'),W,H,flakes=[];function size(){W=c.width=innerWidth;H=c.height=innerHeight;}size();addEventListener('resize',size);for(var i=0;i<70;i++)flakes.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:1+Math.random()*2.6,s:.4+Math.random()*1.1,d:Math.random()*6.28});(function tick(t){x.clearRect(0,0,W,H);x.fillStyle='rgba(147,197,253,.9)';flakes.forEach(function(f){f.y+=f.s;f.x+=Math.sin(t/900+f.d)*.35;if(f.y>H+4){f.y=-4;f.x=Math.random()*W;}x.beginPath();x.arc(f.x,f.y,f.r,0,6.29);x.fill();});requestAnimationFrame(tick);})(0);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',kxXmas);else kxXmas();})(); (function(){var css='#kxBox .kx-custom{position:relative;margin:2px 0}.kx-cbtn{width:100%;box-sizing:border-box;min-height:48px;padding:12px 36px 12px 12px;background:#fff!important;color:#111!important;-webkit-text-fill-color:#111;border:1.5px solid #cbd5e1;border-radius:12px;font:16px/1.3 system-ui,sans-serif;text-align:left;cursor:pointer;position:relative}.kx-cbtn:after{content:"▾";position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#0055C0;font-weight:700}.kx-clist{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:50;background:#fff;border:1.5px solid #cbd5e1;border-radius:12px;box-shadow:0 14px 34px rgba(0,0,0,.2);max-height:220px;overflow:auto;padding:6px}.kx-copt{display:block;width:100%;box-sizing:border-box;text-align:left;background:#fff!important;color:#111!important;border:0;border-radius:8px;padding:11px 12px;font:16px/1.3 system-ui,sans-serif;cursor:pointer}.kx-copt:hover,.kx-copt[aria-selected="true"]{background:#EAF1FC;color:#0B2A5C;font-weight:700}.kx-toggles{display:flex;gap:8px}.kx-tgl{flex:1;min-height:48px;padding:12px;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff!important;color:#111!important;font:700 16px system-ui,sans-serif;cursor:pointer}.kx-tgl[aria-pressed="true"]{background:#0055C0!important;border-color:#0055C0!important;color:#fff!important}';function ensureCss(){if(!document.getElementById('kx-custom-css')){var s=document.createElement('style');s.id='kx-custom-css';s.textContent=css;document.head.appendChild(s);}}function setVal(sel,val){sel.value=val;sel.dispatchEvent(new Event('input',{bubbles:true}));sel.dispatchEvent(new Event('change',{bubbles:true}));}function enhance(sel){if(sel.dataset.kxCustom)return;sel.dataset.kxCustom='1';ensureCss();var opts=[].slice.call(sel.options);var texts=opts.map(function(o){return o.textContent.trim();});var isSetting=texts.indexOf('Clinic')>-1&&texts.some(function(t){return /in-home/i.test(t);});sel.style.cssText='position:absolute!important;opacity:0!important;pointer-events:none!important;width:1px!important;height:1px!important;overflow:hidden!important';sel.setAttribute('aria-hidden','true');sel.tabIndex=-1;var wrap=document.createElement('div');wrap.className='kx-custom';sel.parentNode.insertBefore(wrap,sel.nextSibling);if(isSetting){wrap.className='kx-custom kx-toggles';wrap.setAttribute('role','group');wrap.setAttribute('aria-label','Clinic or in-home?');opts.filter(function(o){return o.value;}).forEach(function(o){var b=document.createElement('button');b.type='button';b.className='kx-tgl';b.textContent=o.textContent.trim();b.setAttribute('aria-pressed',sel.value===o.value?'true':'false');b.addEventListener('click',function(){setVal(sel,o.value);wrap.querySelectorAll('.kx-tgl').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});});wrap.appendChild(b);});return;}var btn=document.createElement('button');btn.type='button';btn.className='kx-cbtn';btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');function label(){var o=sel.options[sel.selectedIndex];btn.textContent=o?o.textContent.trim():'Where does it hurt?';}label();var list=document.createElement('div');list.className='kx-clist';list.setAttribute('role','listbox');list.hidden=true;opts.forEach(function(o){if(!o.value)return;var b=document.createElement('button');b.type='button';b.className='kx-copt';b.setAttribute('role','option');b.setAttribute('aria-selected',sel.value===o.value?'true':'false');b.textContent=o.textContent.trim();b.addEventListener('click',function(){setVal(sel,o.value);label();list.querySelectorAll('.kx-copt').forEach(function(x){x.setAttribute('aria-selected',x===b?'true':'false');});list.hidden=true;btn.setAttribute('aria-expanded','false');btn.focus();});list.appendChild(b);});btn.addEventListener('click',function(){var open=list.hidden;list.hidden=!open;btn.setAttribute('aria-expanded',open?'true':'false');});document.addEventListener('click',function(e){if(!wrap.contains(e.target)){list.hidden=true;btn.setAttribute('aria-expanded','false');}});wrap.appendChild(btn);wrap.appendChild(list);}function scan(){document.querySelectorAll('#kxBox select').forEach(enhance);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});setInterval(scan,1500);})();
(function () {
  var ACCESS_KEY = 'fd62606a-731f-4b93-a3fe-a24d7db3a60b';
  var DELAY_MS = 60000;
  var SNOOZE_DAYS = 7;
  var K_DONE = 'kx_lead_done', K_SNOOZE = 'kx_lead_snooze', K_TIME = 'kx_lead_time';

  function get(store, k) { try { return window[store].getItem(k); } catch (e) { return null; } }
  function set(store, k, v) { try { window[store].setItem(k, v); } catch (e) {} }

  if (get('localStorage', K_DONE)) return;
  var snooze = +get('localStorage', K_SNOOZE) || 0;
  if (Date.now() < snooze) return;
  if (/^\/contact(\.html)?\/?$/.test(location.pathname)) return; // already on the contact page
  if (!ACCESS_KEY || ACCESS_KEY.indexOf('WEB3FORMS') === 0) return; // not configured yet

  var spent = +get('sessionStorage', K_TIME) || 0, last = Date.now(), timer = null, shown = false;
  function tick() {
    var now = Date.now();
    if (document.visibilityState === 'visible') spent += now - last;
    last = now; set('sessionStorage', K_TIME, String(spent));
    if (spent >= DELAY_MS) { stop(); open(); }
  }
  function start() { if (!timer) { last = Date.now(); timer = setInterval(tick, 1000); } }
  function stop() { clearInterval(timer); timer = null; }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') start(); else { tick(); stop(); }
  });
  window.addEventListener('pagehide', tick);
  if (document.visibilityState === 'visible') start();

  // Exit intent (computers only): open when the mouse leaves through the top
  // of the window, toward the tabs / address bar / close button. Waits until
  // the visitor has been on the site at least 10 seconds.
  var EXIT_MIN_MS = 10000;
  if (window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('mouseout', function (e) {
      if (shown || e.relatedTarget || e.clientY > 0) return;
      tick();
      if (spent < EXIT_MIN_MS) return;
      stop(); open();
    });
  }

  var CSS = '' +
    '.kxl-back{position:fixed;inset:0;z-index:1000;background:rgba(8,24,56,.55);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;transition:opacity .3s}' +
    '.kxl-back.on{opacity:1}' +
    '.kxl{position:relative;width:min(460px,100%);max-height:calc(100vh - 32px);overflow:auto;background:#fff;color:#1d1d1d;border-radius:18px;box-shadow:0 30px 70px rgba(0,30,80,.35);font:16px/1.5 "Outfit",system-ui,-apple-system,"Segoe UI",sans-serif;transform:translateY(24px) scale(.97);transition:transform .35s cubic-bezier(.2,.9,.3,1.1)}' +
    '.kxl-back.on .kxl{transform:none}' +
    '.kxl-top{background:#0055C0;color:#fff;padding:26px 26px 22px;border-radius:18px 18px 0 0;position:relative;overflow:hidden}' +
    '.kxl-top:after{content:"";position:absolute;right:-60px;top:-70px;width:150px;height:150px;border-radius:50%;background:rgba(255,208,7,.16);z-index:0}.kxl-top>*{position:relative;z-index:1}' +
    '.kxl-eb{display:inline-block;background:#FFD007;color:#1d1d1d;font-weight:700;font-size:13px;padding:4px 10px;border-radius:999px;margin-bottom:10px}' +
    '.kxl h2{margin:0 0 6px;font-size:26px;line-height:1.15;color:#fff}.kxl-top p{margin:0;color:#DCE8FB;font-size:15px}' +
    '.kxl form{padding:22px 26px 24px;display:grid;gap:12px}' +
    '.kxl label{display:grid;gap:4px;font-weight:600;font-size:14px;color:#2B2A2A}' +
    '.kxl input,.kxl select{font:inherit;font-weight:400;width:100%;box-sizing:border-box;padding:11px 12px;border:1.5px solid #CCD8EA;border-radius:10px;background:#fff;color:#1d1d1d;min-height:46px}' +
    '.kxl input:focus,.kxl select:focus{outline:none;border-color:#0055C0;box-shadow:0 0 0 3px rgba(0,85,192,.18)}' +
    '.kxl .kxl-opt{font-weight:400;color:#6b7280}' +
    '.kxl-go{font:700 17px "Outfit",system-ui,sans-serif;background:#FFD007;color:#1d1d1d;border:0;border-radius:999px;padding:13px 18px;cursor:pointer;min-height:48px;margin-top:4px}' +
    '.kxl-go:hover{filter:brightness(.96)}.kxl-go[disabled]{opacity:.6;cursor:wait}' +
    '.kxl-x{position:absolute;right:10px;top:10px;z-index:2;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:24px;line-height:1;cursor:pointer}' +
    '.kxl-x:hover{background:rgba(255,255,255,.28)}' +
    '.kxl-x:focus-visible,.kxl-go:focus-visible,.kxl-no:focus-visible{outline:3px solid #FFD007;outline-offset:2px}' +
    '.kxl-fine{font-size:12.5px;color:#6b7280;margin:2px 0 0}' +
    '.kxl-no{background:none;border:0;color:#0055C0;font:600 14px "Outfit",system-ui,sans-serif;cursor:pointer;padding:6px;justify-self:center}' +
    '.kxl-err{color:#B42318;font-size:14px;margin:0}' +
    '.kxl-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}' +
    '.kxl-ok{padding:30px 26px 28px;text-align:center}.kxl-ok h3{margin:10px 0 6px;font-size:22px}.kxl-ok p{margin:0 0 16px;color:#4b5563}' +
    '@media(max-width:520px){.kxl-back{align-items:flex-end;padding:0}.kxl{border-radius:18px 18px 0 0;max-height:92vh}.kxl-top{border-radius:18px 18px 0 0}}' +
    '@media(prefers-reduced-motion:reduce){.kxl-back,.kxl{transition:none}}';

  var HELP = ['Knee pain or knee replacement', 'Hip pain or hip replacement', 'Back or neck pain', 'Shoulder pain',
    'Sports injury', 'Recovery after surgery', 'Balance, dizziness or falls', 'Pregnancy or postpartum', 'Something else / not sure'];

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }

  function open() {
    if (shown || document.querySelector('.kxl-back')) return;
    if (document.querySelector('dialog[open], [aria-modal="true"]')) { setTimeout(open, 10000); return; }
    if (document.querySelector('#kxBox.open')) { setTimeout(open, 30000); return; } // don't compete with open chat
    shown = true;
    var st = el('style', {}); st.textContent = CSS; document.head.appendChild(st);
    var prevFocus = document.activeElement;
    var back = el('div', { 'class': 'kxl-back' });
    var box = el('div', { 'class': 'kxl', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'kxl-h', 'aria-describedby': 'kxl-d' });
    box.innerHTML =
      '<button type="button" class="kxl-x" aria-label="Close">&times;</button>' +
      '<div class="kxl-top"><span class="kxl-eb">Free 15-minute consultation</span>' +
      '<h2 id="kxl-h">Ready to move without pain?</h2>' +
      '<p id="kxl-d">Leave your details and our Doctor of Physical Therapy team will call you to answer questions and find a time that works.</p></div>' +
      '<form novalidate>' +
      '<label>Full name<input name="name" autocomplete="name" required maxlength="80"></label>' +
      '<label>Phone<input name="phone" type="tel" autocomplete="tel" inputmode="tel" required maxlength="25"></label>' +
      '<label>Email<input name="email" type="email" autocomplete="email" required maxlength="120"></label>' +
      '<label><span>How can we help? <span class="kxl-opt">(optional)</span></span><select name="interest"><option value="">Choose one</option>' +
      HELP.map(function (h) { return '<option>' + h + '</option>'; }).join('') + '</select></label>' +
      '<div class="kxl-hp" aria-hidden="true"><input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off"></div>' +
      '<p class="kxl-err" role="alert" hidden></p>' +
      '<button class="kxl-go" type="submit">Request a call back</button>' +
      '<p class="kxl-fine">We’ll only use this to contact you about your care.</p>' +
      '<button type="button" class="kxl-no">No thanks</button>' +
      '</form>';
    back.appendChild(box); document.body.appendChild(back);
    var bodyOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { back.classList.add('on'); });
    setTimeout(function () { var f = box.querySelector('input[name=name]'); f && f.focus({ preventScroll: true }); }, 50);

    function close(snoozeIt) {
      if (snoozeIt) set('localStorage', K_SNOOZE, String(Date.now() + SNOOZE_DAYS * 864e5));
      back.classList.remove('on');
      document.removeEventListener('keydown', onKey, true);
      setTimeout(function () { back.remove(); document.body.style.overflow = bodyOverflow; prevFocus && prevFocus.focus && prevFocus.focus({ preventScroll: true }); }, 300);
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(!get('localStorage', K_DONE)); return; }
      if (e.key === 'Tab') { // keep focus inside the dialog
        var f = box.querySelectorAll('button,input:not([tabindex="-1"]),select');
        var vis = Array.prototype.filter.call(f, function (x) { return x.offsetParent !== null; });
        var a = vis[0], z = vis[vis.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    }
    document.addEventListener('keydown', onKey, true);
    box.querySelector('.kxl-x').addEventListener('click', function () { close(!get('localStorage', K_DONE)); });
    box.querySelector('.kxl-no').addEventListener('click', function () { close(true); });
    back.addEventListener('mousedown', function (e) { if (e.target === back) close(true); });

    var form = box.querySelector('form'), err = box.querySelector('.kxl-err'), go = box.querySelector('.kxl-go');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var name = (d.get('name') || '').trim(), phone = (d.get('phone') || '').trim(), email = (d.get('email') || '').trim();
      var bad = !name ? 'name' : (phone.replace(/\D/g, '').length < 10 ? 'phone' : (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'email' : ''));
      if (bad) {
        err.textContent = { name: 'Please enter your name.', phone: 'Please enter a phone number with area code.', email: 'Please enter a valid email address.' }[bad];
        err.hidden = false; form.querySelector('[name=' + bad + ']').focus(); return;
      }
      err.hidden = true; go.disabled = true; go.textContent = 'Sending…';
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: 'New website lead: ' + name,
          from_name: 'Kinexa website pop-up',
          name: name, phone: phone, email: email,
          'How can we help': d.get('interest') || 'Not specified',
          'Page': location.href,
          botcheck: d.get('botcheck') ? true : ''
        })
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (!j || !j.success) throw new Error('fail');
        set('localStorage', K_DONE, '1');
        try { window.gtag && gtag('event', 'generate_lead', { method: 'popup' }); } catch (x) {}
        box.querySelector('form').outerHTML =
          '<div class="kxl-ok" tabindex="-1"><svg width="56" height="56" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FFD007"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#1d1d1d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '<h3>Thank you, ' + name.split(' ')[0].replace(/[<>&"]/g, '') + '!</h3><p>We’ve got your details and will call you within one business day. Need us sooner? Call <a href="tel:+19727774104">(972) 777-4104</a>.</p>' +
          '<button type="button" class="kxl-go">Close</button></div>';
        var ok = box.querySelector('.kxl-ok'); ok.focus({ preventScroll: true });
        ok.querySelector('.kxl-go').addEventListener('click', function () { close(false); });
      }).catch(function () {
        go.disabled = false; go.textContent = 'Request a call back';
        err.innerHTML = 'Sorry, something went wrong. Please call us at <a href="tel:+19727774104">(972) 777-4104</a>.';
        err.hidden = false;
      });
    });
  }

  // For testing: add ?leadpopup to any page URL to open it right away.
  if (/[?&]leadpopup\b/.test(location.search)) { stop(); setTimeout(open, 300); }
})();

;(()=>{const s=document.createElement("script");s.src="/assets/chat-agent.js?v=20261220q";s.defer=true;document.body.appendChild(s)})(); ;(()=>{try{if(!window.__kxHdrScroll){window.__kxHdrScroll=1;var onS=function(){var h=document.querySelector('header');if(h){var y=window.scrollY||document.documentElement.scrollTop||0;var w=h.querySelector('.wrap'),l=h.querySelector('.logo img'),p=h.querySelector('.hdrph'),b=h.querySelector('.burger');var mob=window.innerWidth<=700;if(y>80){h.classList.add('scrolled');h.style.boxShadow='0 8px 24px rgba(11,42,92,.14)';if(w){w.style.transition='height .25s,min-height .25s';w.style.height=mob?'56px':'72px';w.style.minHeight=mob?'56px':'72px';}if(l){l.style.transition='height .25s';l.style.height=mob?'32px':'52px';l.style.width='auto';}if(p){p.style.transition='padding .25s,font-size .25s';p.style.padding='6px 10px';p.style.fontSize='13px';}if(b){b.style.transition='padding .25s,font-size .25s';b.style.padding='6px 10px';b.style.fontSize='14px';}}else if(y<10){h.classList.remove('scrolled');h.style.boxShadow='';if(w){w.style.height='';w.style.minHeight='';}if(l){l.style.height='';l.style.width='';}if(p){p.style.padding='';p.style.fontSize='';}if(b){b.style.padding='';b.style.fontSize='';}}}};window.addEventListener('scroll',onS,{passive:true});onS();}if(document.getElementById('dark-header-css'))return;var h=document.querySelector('header');if(!h)return;var css=document.createElement('style');css.id='dark-header-css';css.textContent="header{position:sticky;top:0;z-index:100;background:rgba(255,255,255,.86);-webkit-backdrop-filter:blur(14px) saturate(160%);backdrop-filter:blur(14px) saturate(160%);border-bottom:3px solid transparent;border-image:linear-gradient(90deg,#0055C0,#FFD007) 1;transition:box-shadow .25s ease}header .wrap{transition:min-height .25s ease}header .logo img{transition:height .25s ease}header.scrolled{box-shadow:0 8px 24px rgba(11,42,92,.14)}header.scrolled .wrap{min-height:72px}header.scrolled .logo img{height:52px}@media(max-width:700px){header.scrolled .wrap{height:56px!important;min-height:56px!important}header.scrolled .logo img{height:32px!important;width:auto!important}header.scrolled .hdrph{padding:6px 10px!important;font-size:13px!important}header.scrolled .burger{padding:6px 10px!important;font-size:14px!important}}@media(prefers-reduced-motion:reduce){header,header .wrap,header .logo img{transition:none}}header .wrap{min-height:104px}header .logo img{height:84px;width:auto}nav .dd>button,nav .navlink{color:#0B2A5C}nav .dd>button:hover,nav .navlink:hover{background:#EAF1FC;color:#0055C0}header .hdrph{order:2;background:#FFD007;color:#1d1d1d;border-radius:999px;padding:10px 18px;font-weight:800;text-decoration:none;white-space:nowrap;margin-left:14px}header .hdrph:hover{background:#ffe14d;color:#1d1d1d}.burger{order:3;border-color:#0055C0;color:#0055C0;margin-left:12px}@media(max-width:1180px){nav{background:#fff}nav .dd>button,nav .navlink{color:#0B2A5C}nav .dd>button:hover,nav .navlink:hover{background:#EAF1FC;color:#0055C0}nav .menu{background:#fff}nav .menu a{color:#2B2A2A;padding:8px 12px;line-height:1.35}nav .menu a:hover{background:#EAF1FC;color:#0055C0}.mh{color:#0055C0;font-weight:800;margin:12px 0 4px;padding:0 12px}nav .menu.mega{gap:2px 12px}header .hdrph{margin-left:auto;padding:9px 14px;font-size:15px}header .logo img{height:64px}header .wrap{min-height:88px}}@media(max-width:700px){header{padding:0 12px}header .wrap{gap:8px;min-height:72px;flex-wrap:nowrap}header .logo{flex:none}header .logo img{height:42px;width:auto}header .hdrph{display:inline-flex!important;align-items:center;flex:none;margin-left:auto;padding:8px 12px;font-size:14px;line-height:1.2}.burger{flex:none;margin-left:0;padding:8px 12px;font-size:15px}}@media(max-width:380px){header .logo img{height:38px}header .hdrph{padding:8px 10px;font-size:13px}.burger{padding:8px 10px;font-size:14px}}";document.head.appendChild(css);var top=document.querySelector('.top');if(top)top.remove();var img=h.querySelector('.logo img');if(img){img.alt='Kinexa Physical Therapy';}var old=h.querySelector('nav .hdrph');if(old)old.remove();var burger=h.querySelector('.burger');if(burger){var a=document.createElement('a');a.className='hdrph';a.href='tel:+19727774104';a.textContent='📞 (972) 777-4104';burger.after(a);}}catch(e){}})();
