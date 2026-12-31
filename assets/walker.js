/* Kinexa walking figure.
   A 3D body drawn as a cloud of glowing scan-line dots on <canvas class="walker">,
   walking in place, seen at a three-quarter angle. Every few seconds it dissolves
   into drifting particles and re-forms. A swipe or tap on the panel dissolves it
   into the "Why choose Kinexa" card (.whycard); "Watch again" brings it back.
   Pauses when off screen or when the tab is hidden; shows one still pose when
   the visitor prefers reduced motion. */
(function () {
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var BASE = '10,77,176', LIGHT = '227,174,18';
  var YAW = 0.38, CAM = 5;               // view angle (radians) and camera distance (m)

  function hash(n) { var v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  // Body parts: cross-section profile along the part's axis, [t, width (z), depth].
  var PROF = {
    torso: [[0, .13, .09], [.12, .165, .105], [.3, .16, .1], [.45, .14, .09], [.65, .16, .105], [.82, .19, .11], [.93, .17, .09], [1, .08, .06]],
    neck: [[0, .05, .05], [1, .045, .045]],
    head: null,
    thigh: [[0, .085, .09], [.3, .08, .085], [1, .055, .055]],
    shin: [[0, .052, .05], [.25, .058, .062], [1, .035, .038]],
    foot: [[0, .035, .04], [.5, .046, .035], [1, .035, .02]],
    upper: [[0, .05, .05], [1, .038, .038]],
    fore: [[0, .037, .037], [1, .026, .024]],
    hand: [[0, .028, .014], [1, .02, .01]]
  };
  var LEN = { torso: .62, neck: .1, head: .25, thigh: .44, shin: .43, foot: .22, upper: .29, fore: .26, hand: .09 };

  function radii(name, t) {
    if (name === 'head') { var s = Math.sqrt(Math.max(0, 1 - Math.pow(2 * t - 1, 2))); return [.082 * s, .1 * s]; }
    var p = PROF[name];
    for (var i = 1; i < p.length; i++) if (t <= p[i][0]) {
      var f = (t - p[i - 1][0]) / (p[i][0] - p[i - 1][0]);
      return [p[i - 1][1] + (p[i][1] - p[i - 1][1]) * f, p[i - 1][2] + (p[i][2] - p[i - 1][2]) * f];
    }
    return [p[p.length - 1][1], p[p.length - 1][2]];
  }

  // Sample each part once: rings across the axis, dots around each ring.
  var PARTS = ['torso', 'neck', 'head', 'thighN', 'shinN', 'footN', 'thighF', 'shinF', 'footF',
               'upperN', 'foreN', 'handN', 'upperF', 'foreF', 'handF'];
  var SAMPLES = [];
  (function build() {
    var id = 0;
    PARTS.forEach(function (part, pi) {
      var name = part.replace(/[NF]$/, ''), rings = Math.max(3, Math.round(LEN[name] / 0.021));
      for (var r = 0; r <= rings; r++) {
        var t = r / rings, rr = radii(name, t);
        var n = Math.max(3, Math.round(Math.PI * (rr[0] + rr[1]) / 0.017));
        for (var k = 0; k < n; k++) {
          var th = (k + (r % 2) * 0.5) / n * Math.PI * 2;
          SAMPLES.push({ p: pi, t: t, c: Math.cos(th) * rr[1], s: Math.sin(th) * rr[0],
            ring: r, ph: hash(id) * 6.28, hx: hash(id + 1) * 2 - 1, hy: hash(id + 2), hz: hash(id + 3) * 2 - 1,
            hd: hash(id + 4), cb: hash(id + 0.31) < 0.32, c1: hash(id + 0.62), c2: hash(id + 0.93), c3: hash(id + 1.24) });
          id += 5;
        }
      }
    });
  })();

  // Joint positions (metres, y up, x forward, z toward viewer) for walk phase q.
  function pose(q) {
    function leg(a, z) {
      var th = 0.4 * Math.sin(a);
      var kf = 0.08 + 0.9 * Math.pow(Math.max(0, Math.cos(a - 0.35)), 2);
      var hip = [0, 0, z];
      var knee = [.44 * Math.sin(th), -.44 * Math.cos(th), z];
      var s = th - kf;
      var ankle = [knee[0] + .43 * Math.sin(s), knee[1] - .43 * Math.cos(s), z];
      var fa = clamp(s * 0.7, -0.6, 0.35), cf = Math.cos(fa), sf = Math.sin(fa);
      function rot(dx, dy) { return [ankle[0] + dx * cf - dy * sf, ankle[1] + dx * sf + dy * cf, z]; }
      return { hip: hip, knee: knee, ankle: ankle, heel: rot(-.05, -.06), toe: rot(.17, -.065) };
    }
    var N = leg(q, .09), F = leg(q + Math.PI, -.09);
    var low = Math.min(N.heel[1], N.toe[1], F.heel[1], F.toe[1]);
    var lean = 0.06 + 0.015 * Math.cos(2 * q);
    var base = [0, -.06, 0], top = [.62 * Math.sin(lean), -.06 + .62 * Math.cos(lean), 0];
    var S = [base[0] + (top[0] - base[0]) * .9, base[1] + (top[1] - base[1]) * .9, 0];
    function arm(a, z) {
      var sw = -0.36 * Math.sin(a), ef = 0.22 + 0.3 * Math.max(0, -Math.sin(a));
      var sh = [S[0], S[1] - .02, z];
      var el = [sh[0] + .29 * Math.sin(sw), sh[1] - .29 * Math.cos(sw), z];
      var fa = sw + ef;
      var wr = [el[0] + .26 * Math.sin(fa), el[1] - .26 * Math.cos(fa), z];
      var hd = [wr[0] + .09 * Math.sin(fa + .1), wr[1] - .09 * Math.cos(fa + .1), z];
      return { sh: sh, el: el, wr: wr, hd: hd };
    }
    var aN = arm(q + Math.PI, .2), aF = arm(q, -.2);
    var seg = [
      [base, top], [[S[0], S[1] + .03, 0], [S[0] + .03, S[1] + .13, 0]],
      [[S[0] + .03, S[1] + .11, 0], [S[0] + .05, S[1] + .36, 0]],
      [N.hip, N.knee], [N.knee, N.ankle], [N.heel, N.toe],
      [F.hip, F.knee], [F.knee, F.ankle], [F.heel, F.toe],
      [aN.sh, aN.el], [aN.el, aN.wr], [aN.wr, aN.hd],
      [aF.sh, aF.el], [aF.el, aF.wr], [aF.wr, aF.hd]
    ];
    return { seg: seg, lift: 0.035 - low };
  }

  function Walker(canvas) {
    this.c = canvas; this.x = canvas.getContext('2d');
    this.q = 0.9; this.clock = 0; this.cyc = 0; this.m = 0; this.open = false;
    this.last = 0; this.visible = true; this.raf = 0;
    this.motes = [];
    for (var i = 0; i < 70; i++) this.motes.push({ x: hash(i * 7 + 1), y: hash(i * 7 + 2), v: 0.01 + 0.03 * hash(i * 7 + 3), ph: hash(i * 7 + 4) * 6.28 });
    var self = this;
    this.resize = function () {
      var r = canvas.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(r.width * d));
      canvas.height = Math.max(1, Math.round(r.height * d));
      self.d = d; self.w = r.width; self.h = r.height;
      if (reduced || !self.raf) self.draw();
    };
    this.resize();
    if (window.ResizeObserver) new ResizeObserver(this.resize).observe(canvas);
    else window.addEventListener('resize', this.resize);

    // Swipe or tap the panel to open the card; swipe again or "Watch again" to close.
    var panel = canvas.closest('.whyfig');
    if (panel) {
      var hint = panel.querySelector('.whint'), back = panel.querySelector('.wback');
      var setOpen = function (v, kb) {
        self.open = v; if (v) self.cyc = 0;
        panel.classList.toggle('open', v);
        if (hint) hint.setAttribute('aria-expanded', v ? 'true' : 'false');
        if (reduced) { self.m = v ? 1 : 0; self.draw(); } else self.start();
        if (kb) setTimeout(function () {
          var t = v ? panel.querySelector('.whycard a') : hint;
          if (t) t.focus();
        }, v && !reduced ? 1000 : 30);
      };
      var px = null, py = 0;
      panel.addEventListener('pointerdown', function (e) {
        px = e.target.closest('a,button') ? null : e.clientX; py = e.clientY;
      });
      panel.addEventListener('pointercancel', function () { px = null; });
      panel.addEventListener('pointerup', function (e) {
        if (px === null) return;
        var dx = e.clientX - px, dy = e.clientY - py; px = null;
        var swipe = Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy);
        var tap = Math.abs(dx) < 10 && Math.abs(dy) < 10;
        if (!self.open && (swipe || tap)) setOpen(true);
        else if (self.open && swipe) setOpen(false);
      });
      if (hint) hint.addEventListener('click', function (e) { setOpen(true, e.detail === 0); });
      if (back) back.addEventListener('click', function (e) { setOpen(false, e.detail === 0); });
      panel.addEventListener('keydown', function (e) { if (e.key === 'Escape' && self.open) setOpen(false, true); });
    }
    if (reduced) return;
    this.tick = function (now) {
      self.raf = 0;
      if (!self.visible || document.hidden) { self.last = 0; return; }
      var dt = self.last ? Math.min(0.05, (now - self.last) / 1000) : 0;
      self.last = now;
      self.q += dt * 4.8;
      self.clock += dt;
      if (!self.open && self.m === 0) self.cyc += dt;
      self.m = clamp(self.m + (self.open ? dt : -dt) / 1.1, 0, 1);
      self.draw();
      self.raf = requestAnimationFrame(self.tick);
    };
    this.start = function () { if (!self.raf) self.raf = requestAnimationFrame(self.tick); };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        self.visible = es[0].isIntersecting;
        if (self.visible) self.start();
      }).observe(canvas);
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) self.start(); });
    this.start();
  }

  Walker.prototype.draw = function () {
    var x = this.x, d = this.d, W = this.w, H = this.h;
    if (!W || !H) return;
    x.setTransform(d, 0, 0, d, 0, 0);
    x.clearRect(0, 0, W, H);
    var clock = this.clock, gy = H * 0.92, S = H * 0.8 / 1.8, cx = W * 0.5;
    var cy = Math.cos(YAW), sy = Math.sin(YAW);

    // Dissolve cycle (seconds): walk 7, break apart 1.6, drift 0.8, re-form 1.6.
    var c = this.cyc % 11, k = 0;
    if (!reduced && this.m === 0) {
      if (c > 7 && c <= 8.6) k = (c - 7) / 1.6;
      else if (c > 8.6 && c <= 9.4) k = 1;
      else if (c > 9.4) k = 1 - (c - 9.4) / 1.6;
    }
    k = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;

    x.globalCompositeOperation = 'source-over';

    // Floating motes.
    for (var m = 0; m < this.motes.length; m++) {
      var mo = this.motes[m], my = ((mo.y - clock * mo.v) % 1 + 1) % 1;
      x.fillStyle = 'rgba(' + BASE + ',' + (0.12 + 0.12 * Math.sin(clock * 1.5 + mo.ph)).toFixed(3) + ')';
      x.fillRect(mo.x * W, my * H, 1.4, 1.4);
    }

    // Flowing streams near the floor, and floor dots sliding back under the feet.
    for (var l = 0; l < 3; l++) {
      for (var px = 0; px < W; px += 3) {
        var wy = gy - 4 + l * 7 + Math.sin(px * 0.011 + clock * (0.7 + l * 0.2) + l * 2) * (8 + l * 3);
        var fade = Math.sin(Math.PI * px / W);
        x.fillStyle = 'rgba(' + BASE + ',' + (0.16 * fade).toFixed(3) + ')';
        x.fillRect(px, wy, 1.2, 1.2);
      }
    }
    var step = 0.12 * S, off = ((this.q / (2 * Math.PI)) * 1.3 * S) % step;
    for (var gx = -off; gx < W; gx += step) {
      var gf = Math.sin(Math.PI * clamp(gx / W, 0, 1));
      x.fillStyle = 'rgba(' + BASE + ',' + (0.3 * gf).toFixed(3) + ')';
      x.fillRect(gx, gy, 2, 1.2);
    }

    // The body.
    var P = pose(this.q), seg = P.seg, lift = P.lift;
    // Card shape the dots gather into: an outline and dashed rows.
    var mm = this.m, e = mm < 0.5 ? 2 * mm * mm : 1 - Math.pow(-2 * mm + 2, 2) / 2;
    var cardVis = clamp((mm - 0.7) / 0.3, 0, 1);
    var rx = W * 0.06, ry = H * 0.05, rw = W * 0.88, rh = H * 0.9, per = 2 * (rw + rh);
    var lo = [], hi = [];
    for (var i = 0; i < SAMPLES.length; i++) {
      var sm = SAMPLES[i], A = seg[sm.p][0], B = seg[sm.p][1];
      var ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2];
      var ul = Math.sqrt(ux * ux + uy * uy) || 1;
      var vx = -uy / ul, vy = ux / ul;   // across the part, in the walking plane
      var X = A[0] + ux * sm.t + vx * sm.c;
      var Y = A[1] + uy * sm.t + vy * sm.c + lift;
      var Z = A[2] + uz * sm.t + sm.s;
      if (k > 0.001) {
        var dist = (0.12 + 0.55 * sm.hd) * k;
        X += sm.hx * dist + Math.sin(clock * 1.7 + sm.ph) * 0.03 * k;
        Y += (sm.hy - 0.2) * dist * 0.8 + 0.25 * k * sm.hd + Math.cos(clock * 1.3 + sm.ph) * 0.03 * k;
        Z += sm.hz * dist;
      }
      var Xr = X * cy - Z * sy, Zr = X * sy + Z * cy;
      var sc = S * CAM / (CAM - Zr);
      var sx = cx + Xr * sc, syy = gy - Y * sc;
      var depth = clamp((Zr + 0.25) / 0.5, 0, 1);
      var a = (0.18 + 0.7 * depth) * (0.75 + 0.25 * Math.sin(clock * 3 + sm.ring * 0.9 + sm.ph * 0.3));
      a *= 1 - 0.45 * k;
      if (e > 0) {
        var tx, ty, ta;
        if (sm.cb) {
          var dd = sm.c1 * per;
          if (dd < rw) { tx = rx + dd; ty = ry; }
          else if (dd < rw + rh) { tx = rx + rw; ty = ry + dd - rw; }
          else if (dd < 2 * rw + rh) { tx = rx + rw - (dd - rw - rh); ty = ry + rh; }
          else { tx = rx; ty = ry + rh - (dd - 2 * rw - rh); }
          ta = 0.5;
        } else {
          var row = Math.floor(sm.c1 * 7), sg = Math.floor(sm.c2 * 5);
          tx = rx + rw * (0.09 + sg * 0.165 + sm.c3 * 0.13);
          ty = ry + rh * (0.17 + row * 0.11) + (sm.hy - 0.5) * 2;
          ta = 0.6 * (1 - 0.88 * cardVis);
        }
        var sp = Math.sin(Math.PI * e) * Math.min(W, H) * 0.18;
        sx = sx * (1 - e) + tx * e + sm.hx * sp;
        syy = syy * (1 - e) + ty * e + sm.hz * sp;
        a = a * (1 - e) + ta * e;
      }
      (depth > 0.62 && k < 0.6 && e < 0.5 ? hi : lo).push(sx, syy, a);
    }
    var sz = 1.6;
    x.fillStyle = 'rgb(' + BASE + ')';
    for (i = 0; i < lo.length; i += 3) { x.globalAlpha = lo[i + 2]; x.fillRect(lo[i], lo[i + 1], sz, sz); }
    x.fillStyle = 'rgb(' + LIGHT + ')';
    for (i = 0; i < hi.length; i += 3) { x.globalAlpha = hi[i + 2]; x.fillRect(hi[i], hi[i + 1], sz, sz); }
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  };

  function init() {
    var cs = document.querySelectorAll('canvas.walker:not([data-on])');
    for (var i = 0; i < cs.length; i++) { cs[i].setAttribute('data-on', '1'); new Walker(cs[i]); }
  }
  init();
  // The site swaps page content without reloading, so watch for new canvases.
  new MutationObserver(function () { if (document.querySelector('canvas.walker:not([data-on])')) init(); })
    .observe(document.body, { childList: true, subtree: true });
})();
