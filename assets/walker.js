/* Kinexa walking figure.
   A side-view figure drawn from dots on a <canvas class="walker">, walking in
   place on a moving ground line. Knees and hips glow yellow. Decorative only.
   Every few seconds it dissolves into drifting dots and re-forms.
   Pauses when off screen or when the tab is hidden; shows one still pose when
   the visitor prefers reduced motion. */
(function () {
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var YEL = '255,208,7';

  function rgb(color) {
    var m = String(color).match(/\d+(\.\d+)?/g);
    return m ? m.slice(0, 3).join(',') : '0,85,192';
  }

  // Joint positions for walk phase t, figure height H, hip at x=0.
  function pose(t, H) {
    var L1 = 0.245 * H, L2 = 0.245 * H, FOOT = 0.075 * H;
    var TORSO = 0.29 * H, NECK = 0.045 * H, HEAD = 0.058 * H;
    var UA = 0.15 * H, FA = 0.14 * H;
    function leg(p) {
      var th = 0.42 * Math.sin(p);
      var kf = 0.1 + 0.85 * Math.pow(Math.max(0, Math.cos(p - 0.35)), 2);
      var knee = [L1 * Math.sin(th), L1 * Math.cos(th)];
      var sh = th - kf;
      var ankle = [knee[0] + L2 * Math.sin(sh), knee[1] + L2 * Math.cos(sh)];
      var fa = Math.max(-0.5, Math.min(0.6, sh * 0.6));
      var toe = [ankle[0] + FOOT * Math.cos(fa), ankle[1] - FOOT * Math.sin(fa) * 0.4];
      return { knee: knee, ankle: ankle, toe: toe };
    }
    var lean = 0.06;
    var sh = [TORSO * Math.sin(lean), -TORSO * Math.cos(lean)];
    var neck = [sh[0] + NECK * 0.4, sh[1] - NECK];
    var head = [neck[0] + HEAD * 0.25, neck[1] - HEAD];
    function arm(p) {
      var a = -0.38 * Math.sin(p);
      var ef = 0.25 + 0.3 * Math.max(0, -Math.sin(p));
      var el = [sh[0] + UA * Math.sin(a), sh[1] + UA * Math.cos(a)];
      var fa = a + ef;
      var wr = [el[0] + FA * Math.sin(fa), el[1] + FA * Math.cos(fa)];
      return { el: el, wr: wr };
    }
    var near = leg(t), far = leg(t + Math.PI);
    var lowest = Math.max(near.ankle[1], far.ankle[1], near.toe[1], far.toe[1]);
    return { near: near, far: far, armNear: arm(t + Math.PI), armFar: arm(t),
             sh: sh, neck: neck, head: head, headR: HEAD, lowest: lowest };
  }

  function Walker(canvas) {
    this.c = canvas; this.x = canvas.getContext('2d');
    this.t = 0.9; this.clock = 0; this.last = 0; this.visible = true; this.raf = 0;
    this.ground = 0;
    var self = this;
    this.resize = function () {
      var r = canvas.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(r.width * d));
      canvas.height = Math.max(1, Math.round(r.height * d));
      self.d = d; self.w = r.width; self.h = r.height;
      if (reduced || !self.raf) self.draw();
    };
    if (window.ResizeObserver) new ResizeObserver(this.resize).observe(canvas);
    this.resize();
    if (reduced) return;
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (es) {
        self.visible = es[0].isIntersecting; self.kick();
      }).observe(canvas);
    }
    document.addEventListener('visibilitychange', function () { self.kick(); });
    this.kick();
  }

  Walker.prototype.kick = function () {
    var self = this;
    if (this.raf || !this.visible || document.hidden || !this.c.isConnected) return;
    this.last = performance.now();
    var step = function (now) {
      self.raf = 0;
      if (!self.visible || document.hidden || !self.c.isConnected) return;
      var dt = Math.min(0.05, (now - self.last) / 1000); self.last = now;
      self.t += dt * 5.4;            // about 0.85 strides per second
      self.clock += dt;
      self.ground += dt * 0.16;      // ground drifts back as the figure walks
      self.draw();
      self.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  };

  Walker.prototype.draw = function () {
    var x = this.x, w = this.w, h = this.h, d = this.d;
    if (!w || !h) return;
    x.setTransform(d, 0, 0, d, 0, 0);
    x.clearRect(0, 0, w, h);
    var col = rgb(getComputedStyle(this.c).color);
    var H = Math.min(h * 0.86, w * 1.5), gy = h * 0.93, cx = w * 0.5;
    var p = pose(this.t, H), oy = gy - p.lowest, t = this.t;
    var gap = Math.max(3, H / 95);
    // Dissolve cycle (seconds): walk 6, break apart 1.6, drift 0.8, re-form 1.6.
    var CYC = 10, c = this.clock % CYC, k = 0;
    if (!reduced) {
      if (c > 6 && c <= 7.6) k = (c - 6) / 1.6;
      else if (c > 7.6 && c <= 8.4) k = 1;
      else if (c > 8.4) k = 1 - (c - 8.4) / 1.6;
    }
    k = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;  // ease in-out
    var idx = 0, clock = this.clock;
    function hash(n) { var v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); }
    // A figure dot: pulled away from its place as k rises, then back.
    function fdot(px, py, r, a, c2) {
      var i = idx++;
      if (k > 0.001) {
        var ang = hash(i) * 6.2832, dist = (0.08 + 0.42 * hash(i + 99)) * H * k;
        px += Math.cos(ang) * dist + Math.sin(clock * 1.7 + i) * gap * k;
        py += Math.sin(ang) * dist * 0.6 - 0.12 * H * k * hash(i + 7) + Math.cos(clock * 1.3 + i) * gap * k;
        a *= 1 - 0.55 * k;
      }
      dot(px, py, r, a, c2);
    }

    function dot(px, py, r, a, c) {
      x.fillStyle = 'rgba(' + (c || col) + ',' + a + ')';
      x.beginPath(); x.arc(px, py, r, 0, 6.2832); x.fill();
    }
    function bone(a, b, alpha, seed) {
      var ax = cx + a[0], ay = oy + a[1], bx = cx + b[0], by = oy + b[1];
      var len = Math.hypot(bx - ax, by - ay), n = Math.max(2, Math.round(len / gap));
      for (var i = 0; i <= n; i++) {
        var f = i / n, s = Math.sin(seed * 12.9 + i * 1.7 + t * 1.3);
        fdot(ax + (bx - ax) * f, ay + (by - ay) * f, 1.1 + 0.6 * (s + 1) / 2, alpha * (0.55 + 0.45 * s * s));
      }
    }
    function glow(pt, alpha) {
      alpha *= 1 - k;
      if (alpha < 0.01) return;
      var px = cx + pt[0], py = oy + pt[1];
      var g = x.createRadialGradient(px, py, 0, px, py, gap * 2.6);
      g.addColorStop(0, 'rgba(' + YEL + ',' + alpha + ')'); g.addColorStop(1, 'rgba(' + YEL + ',0)');
      x.fillStyle = g; x.beginPath(); x.arc(px, py, gap * 2.6, 0, 6.2832); x.fill();
      dot(px, py, 2.2, Math.min(1, alpha + 0.2), YEL);
    }

    // Ground: dotted line drifting backward, fading at the ends.
    var step = gap * 2.2, off = (this.ground * H) % step;
    for (var gx = -off; gx < w; gx += step) {
      var e = Math.min(1, Math.min(gx, w - gx) / (w * 0.25));
      if (e > 0) dot(gx, gy + 3, 1.2, 0.35 * e);
    }
    // Shadow under the figure.
    x.fillStyle = 'rgba(' + col + ',' + (0.08 * (1 - k)) + ')';
    x.beginPath(); x.ellipse(cx, gy + 4, H * 0.16, H * 0.018, 0, 0, 6.2832); x.fill();

    var hip = [0, 0];
    // Far side first, dimmer, for depth.
    bone(p.sh, p.armFar.el, 0.35, 1); bone(p.armFar.el, p.armFar.wr, 0.35, 2);
    bone(hip, p.far.knee, 0.35, 3); bone(p.far.knee, p.far.ankle, 0.35, 4); bone(p.far.ankle, p.far.toe, 0.35, 5);
    glow(p.far.knee, 0.18);
    // Body.
    bone(hip, p.sh, 0.95, 6); bone(p.sh, p.neck, 0.95, 7);
    var hr = p.headR, hx = cx + p.head[0], hy = oy + p.head[1], hn = Math.round((6.2832 * hr) / gap);
    for (var i = 0; i < hn; i++) {
      var an = (i / hn) * 6.2832, s = Math.sin(i * 2.3 + t * 1.3);
      fdot(hx + hr * Math.cos(an), hy + hr * Math.sin(an), 1.3, 0.6 + 0.35 * s * s);
    }
    // Near side.
    bone(hip, p.near.knee, 1, 8); bone(p.near.knee, p.near.ankle, 1, 9); bone(p.near.ankle, p.near.toe, 1, 10);
    bone(p.sh, p.armNear.el, 1, 11); bone(p.armNear.el, p.armNear.wr, 1, 12);
    glow(hip, 0.5); glow(p.near.knee, 0.55);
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
