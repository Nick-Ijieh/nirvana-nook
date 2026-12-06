/* Nirvana Nook: Christmas layer (announcement bar + gentle snowfall).
   Self-expiring: does nothing after CONFIG.endDate. */
(function () {
  'use strict';

  var CONFIG = {
    endDate: '2027-01-06',   // YYYY-MM-DD: theme switches itself off after this day
    barText: 'Season\u2019s greetings from Nirvana Nook. Give yourself, or someone you love, a little calm this Christmas.',
    linkText: 'Book a treatment',
    linkHref: 'book-online.html',
    barExcludedPaths: ['book'],    // no bar on pages whose URL contains any of these
    snowExcludedPaths: ['book'],   // no snow on these either (keeps the booking flow clean)
    maxFlakes: 40
  };

  if (new Date() > new Date(CONFIG.endDate + 'T23:59:59')) return;

  var root = document.documentElement;
  root.classList.add('xmas');
  var path = location.pathname.toLowerCase();

  function excluded(list) {
    for (var i = 0; i < list.length; i++) if (path.indexOf(list[i]) !== -1) return true;
    return false;
  }


  /* ---------- Little pictures (inline SVG) ---------- */
  var HOLLY = '<svg xmlns=\'http://www.w3.org/2000/svg\' class=\'xmas-ico\' aria-hidden=\'true\' viewBox=\'0 0 44 28\'><g fill=\'#2F5D46\'><path id=\'l\' d=\'M0 0C5-6.5 15-6.5 20 0C15 6.5 5 6.5 0 0Z\' transform=\'translate(22 12) rotate(28)\'/><path d=\'M0 0C5-6.5 15-6.5 20 0C15 6.5 5 6.5 0 0Z\' transform=\'translate(22 12) rotate(152)\'/><path d=\'M0 0C5-6.5 15-6.5 20 0C15 6.5 5 6.5 0 0Z\' transform=\'translate(22 12) rotate(-90) scale(.65)\'/></g><g fill=\'#8C1D2F\'><circle cx=\'20.4\' cy=\'13\' r=\'2.5\'/><circle cx=\'24.2\' cy=\'13.4\' r=\'2.5\'/><circle cx=\'22.2\' cy=\'16.2\' r=\'2.5\'/></g></svg>';
  var CANE = '<svg xmlns=\'http://www.w3.org/2000/svg\' class=\'xmas-ico end\' aria-hidden=\'true\' viewBox=\'0 0 24 40\'><g fill=\'none\' stroke-linecap=\'round\'><path d=\'M7 37V13a6 6 0 0 1 12 0\' stroke=\'#D9CDB8\' stroke-width=\'6.6\'/><path d=\'M7 37V13a6 6 0 0 1 12 0\' stroke=\'#FBF8F3\' stroke-width=\'4.8\'/><path d=\'M7 37V13a6 6 0 0 1 12 0\' stroke=\'#8C1D2F\' stroke-width=\'4.8\' stroke-dasharray=\'3.6 4.4\' stroke-linecap=\'butt\'/></g></svg>';
  var SLEIGH = '<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 130 64\' aria-hidden=\'true\' focusable=\'false\'><g fill=\'#C8A45C\'><circle cx=\'4\' cy=\'41\' r=\'1.6\' opacity=\'.35\'/><circle cx=\'12\' cy=\'37\' r=\'1.9\' opacity=\'.55\'/><circle cx=\'21\' cy=\'43\' r=\'1.4\' opacity=\'.45\'/></g><path d=\'M26 40C22 27 32 19 40 25C46 29 46 37 44 41Z\' fill=\'#C8A45C\'/><path d=\'M33 25l3-3.4 3 3.4\' stroke=\'#8C1D2F\' stroke-width=\'1.6\' fill=\'none\' stroke-linecap=\'round\'/><path d=\'M52 41C50 31 54 22 62 22C70 22 74 31 72 41Z\' fill=\'#B3202A\'/><circle cx=\'64\' cy=\'17\' r=\'5.5\' fill=\'#F2D3B8\'/><path d=\'M58.8 18C59 25.5 69 25.5 69.2 18C67 20.5 61 20.5 58.8 18Z\' fill=\'#fff\'/><path d=\'M58.5 15C59 7 66 5 72 9C69 10 69 13 69.5 15Z\' fill=\'#B3202A\'/><rect x=\'58\' y=\'13.5\' width=\'12\' height=\'3\' rx=\'1.5\' fill=\'#fff\'/><circle cx=\'72.5\' cy=\'9\' r=\'2.4\' fill=\'#fff\'/><path d=\'M24 38H100C101 47 94 52 84 52H36C28 52 24 47 24 38Z\' fill=\'#8C1D2F\'/><path d=\'M24 38H100\' stroke=\'#C8A45C\' stroke-width=\'2\'/><path d=\'M100 38C108 36 110 30 106 26\' stroke=\'#C8A45C\' stroke-width=\'2.2\' fill=\'none\' stroke-linecap=\'round\'/><path d=\'M18 58H96C108 58 114 52 110 44\' stroke=\'#C8A45C\' stroke-width=\'2.4\' fill=\'none\' stroke-linecap=\'round\'/><path d=\'M40 52v6M82 52v6\' stroke=\'#C8A45C\' stroke-width=\'2\'/></svg>';

  /* ---------- Announcement bar ---------- */
  function addBar() {
    if (excluded(CONFIG.barExcludedPaths) || document.querySelector('.xmas-bar')) return;
    var dismissed = false;
    try { dismissed = sessionStorage.getItem('xmasBarDismissed') === '1'; } catch (e) {}
    if (dismissed) return;

    var bar = document.createElement('div');
    bar.className = 'xmas-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Christmas message');

    var holly = document.createElement('span');
    holly.innerHTML = HOLLY.replace(/#2F5D46/g, '#8DC4A2'); /* lighter leaves so they read on the berry bar */
    bar.appendChild(holly);

    var text = document.createElement('span');
    text.textContent = CONFIG.barText;
    bar.appendChild(text);

    if (CONFIG.linkHref) {
      var link = document.createElement('a');
      link.href = CONFIG.linkHref;
      link.textContent = CONFIG.linkText;
      bar.appendChild(link);
    }

    var cane = document.createElement('span');
    cane.innerHTML = CANE;
    bar.appendChild(cane);

    var close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('aria-label', 'Dismiss message');
    close.innerHTML = '&times;';
    close.addEventListener('click', function () {
      bar.remove();
      try { sessionStorage.setItem('xmasBarDismissed', '1'); } catch (e) {}
    });
    bar.appendChild(close);

    document.body.insertBefore(bar, document.body.firstChild);
  }

  /* ---------- Snowfall ---------- */
  function startSnow() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (excluded(CONFIG.snowExcludedPaths)) return;

    var canvas = document.createElement('canvas');
    canvas.className = 'xmas-snow';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var w, h, flakes = [], running = true;
    var count = window.innerWidth < 600 ? 18 : CONFIG.maxFlakes;

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function flake(initial) {
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -10,
        r: 1 + Math.random() * 2.4,
        v: 0.4 + Math.random() * 0.9,
        drift: Math.random() * Math.PI * 2,
        a: 0.5 + Math.random() * 0.4
      };
    }

    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.v;
        f.drift += 0.012;
        f.x += Math.sin(f.drift) * 0.35;
        if (f.y > h + 10) flakes[i] = f = flake(false);
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,' + f.a + ')';
        ctx.fill();
        ctx.lineWidth = 0.8; /* thin cool edge so flakes also read on the ivory background */
        ctx.strokeStyle = 'rgba(110,140,170,' + (f.a * 0.7) + ')';
        ctx.stroke();
      }
      requestAnimationFrame(frame);
    }

    resize();
    for (var n = 0; n < count; n++) flakes.push(flake(true));
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function () {
      running = !document.hidden;
      if (running) requestAnimationFrame(frame);
    });
    requestAnimationFrame(frame);
  }

  /* ---------- Sleigh: one slow pass across the homepage hero ---------- */
  function addSleigh() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var hero = document.querySelector('section.hero');
    if (!hero || hero.querySelector('.xmas-sleigh')) return;
    var s = document.createElement('div');
    s.className = 'xmas-sleigh';
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = SLEIGH;
    hero.appendChild(s);
  }

  function init() { addBar(); startSnow(); addSleigh(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
