/**
 * Holiday theme for static pages that are not part of the React app
 * (the Netlify 404 and the quote-received confirmation).
 * Keep the dates in sync with src/lib/holidayTheme.ts.
 */
(function () {
  var START = 20261201;
  var END = 20270101;

  function dayKey(now) {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(now);
    function value(type) {
      return Number(parts.find(function (part) { return part.type === type; }).value);
    }
    return value('year') * 10000 + value('month') * 100 + value('day');
  }

  function inSeason(now) {
    var today = dayKey(now);
    return today >= START && today <= END;
  }

  if (!inSeason(new Date()) || document.querySelector('[data-holiday="snow"]')) return;

  var style = document.createElement('style');
  style.textContent = [
    '.holiday-snow{position:fixed;inset:0;width:100%;height:100%;z-index:30;pointer-events:none}',
    '.holiday-lights{position:absolute;left:0;right:0;top:env(safe-area-inset-top,0px);z-index:6;height:12px;pointer-events:none}',
    '.holiday-lights__wire{position:absolute;inset:0;width:100%;height:100%}',
    '.holiday-lights__row{position:relative;display:flex;justify-content:space-evenly;padding-top:3px}',
    '.holiday-bulb{display:block;width:6px;height:6px;flex:none;border-radius:50%;opacity:.92}',
    '.holiday-bulb--cream{background:#f7f3ea;box-shadow:0 0 6px 1px rgba(247,243,234,.9)}',
    '.holiday-bulb--ember{background:#e07a45;box-shadow:0 0 6px 1px rgba(224,122,69,.85)}',
    '.holiday-bulb--sage{background:#8fb573;box-shadow:0 0 6px 1px rgba(143,181,115,.85)}',
    '.holiday-bulb--gold{background:#e4c56a;box-shadow:0 0 6px 1px rgba(228,197,106,.85)}',
    '.holiday-tree{display:block;pointer-events:none;filter:drop-shadow(0 1px 1px rgba(0,0,0,.35))}',
    '.holiday-tree--header{position:absolute;top:100%;right:.55rem;z-index:6;width:1.85rem;height:2.45rem}',
    '.holiday-tree--footer{position:absolute;bottom:.85rem;left:.85rem;z-index:1;width:2rem;height:2.65rem}',
    '@media (min-width:640px){.holiday-tree--header{right:1.15rem;width:2.35rem;height:3.1rem}.holiday-tree--footer{bottom:1.15rem;left:1.25rem;width:2.7rem;height:3.55rem}}',
    '@media (prefers-reduced-motion:no-preference){.holiday-bulb{animation:holiday-twinkle 3.6s ease-in-out infinite}}',
    '@keyframes holiday-twinkle{0%,100%{opacity:.5}42%,58%{opacity:1}}',
    '@media (prefers-reduced-motion:reduce){.holiday-bulb{animation:none;opacity:.9}}',
  ].join('');
  document.head.appendChild(style);

  var nodes = [style];
  function keep(el) {
    nodes.push(el);
    return el;
  }

  var TREE = '<svg viewBox="0 0 48 64" fill="none" aria-hidden="true" data-holiday="tree">' +
    '<path d="M24 1.6 26.2 7.2h5.8l-4.6 3.5 1.7 5.5L24 12.8l-5.1 3.4 1.7-5.5-4.6-3.5h5.8L24 1.6Z" fill="#F5F1E8"/>' +
    '<path d="M24 9.5 35.5 27H12.5L24 9.5Z" fill="#6FA37A"/>' +
    '<path d="M24 20.5 39 41H9L24 20.5Z" fill="#3E7A52"/>' +
    '<path d="M24 33 43.5 57H4.5L24 33Z" fill="#2C5C3E"/>' +
    '<path d="M21.2 57h5.6V63h-5.6V57Z" fill="#6B4226"/>' +
    '<circle cx="24" cy="31" r="1.35" fill="#E07A45"/>' +
    '<circle cx="18.5" cy="43" r="1.2" fill="#F5F1E8"/>' +
    '<circle cx="30" cy="47" r="1.2" fill="#E4C56A"/>' +
    '<circle cx="23.5" cy="51.5" r="1.1" fill="#F7F3EA"/>' +
    '</svg>';

  function tree(className) {
    var holder = document.createElement('div');
    holder.innerHTML = TREE;
    var svg = holder.firstChild;
    svg.setAttribute('class', className);
    return svg;
  }

  function anchor(el) {
    if (!el) return;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  }

  var header = document.querySelector('header');
  anchor(header);
  if (header) {
    var lights = keep(document.createElement('div'));
    lights.className = 'holiday-lights';
    lights.setAttribute('data-holiday', 'lights');
    lights.setAttribute('aria-hidden', 'true');
    lights.innerHTML =
      '<svg class="holiday-lights__wire" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0 4 C 6 7.5, 12 0.5, 18 4 S 30 7.5, 36 4 S 48 0.5, 54 4 S 66 7.5, 72 4 S 84 0.5, 90 4 S 96 7.5, 100 4" fill="none" stroke="rgba(245,241,232,0.72)" stroke-width="1.15" vector-effect="non-scaling-stroke"></path></svg>' +
      '<div class="holiday-lights__row"></div>';
    var row = lights.querySelector('.holiday-lights__row');
    var colors = ['cream', 'ember', 'sage', 'gold', 'cream', 'gold', 'sage', 'ember'];
    colors.concat(colors).forEach(function (color, index) {
      var bulb = document.createElement('span');
      bulb.className = 'holiday-bulb holiday-bulb--' + color;
      bulb.style.animationDelay = (index % 7) * 0.38 + 's';
      row.appendChild(bulb);
    });
    header.insertBefore(lights, header.firstChild);
    header.appendChild(keep(tree('holiday-tree holiday-tree--header')));
  }

  var footer = document.querySelector('footer');
  anchor(footer);
  if (footer) footer.appendChild(keep(tree('holiday-tree holiday-tree--footer')));

  var canvas = keep(document.createElement('canvas'));
  canvas.className = 'holiday-snow';
  canvas.setAttribute('data-holiday', 'snow');
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  var ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduce = motion.matches;
  var cssWidth = 0;
  var cssHeight = 0;
  var running = false;
  var raf = 0;
  var last = 0;
  var flakes = [];
  var sprites = [sprite(false), sprite(false), sprite(true)];

  function sprite(soft) {
    var size = soft ? 64 : 32;
    var c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    var g = c.getContext('2d');
    var center = size / 2;
    var fade = g.createRadialGradient(center, center, 0, center, center, center);
    fade.addColorStop(0, 'rgba(255,255,255,1)');
    fade.addColorStop(soft ? 0.28 : 0.55, 'rgba(255,255,255,0.95)');
    fade.addColorStop(soft ? 0.62 : 0.82, 'rgba(214,224,232,0.28)');
    fade.addColorStop(1, 'rgba(214,224,232,0)');
    g.fillStyle = fade;
    g.fillRect(0, 0, size, size);
    return c;
  }

  function paint(flake, width, height, fromTop) {
    var roll = Math.random();
    var layer = roll < 0.5 ? 0 : roll < 0.82 ? 1 : 2;
    flake.layer = layer;
    if (layer === 0) {
      flake.r = 0.7 + Math.random() * 0.7;
      flake.speed = 0.16 + Math.random() * 0.2;
      flake.drift = 0.08 + Math.random() * 0.12;
      flake.alpha = 0.18 + Math.random() * 0.16;
    } else if (layer === 1) {
      flake.r = 1.45 + Math.random() * 0.85;
      flake.speed = 0.4 + Math.random() * 0.35;
      flake.drift = 0.18 + Math.random() * 0.2;
      flake.alpha = 0.28 + Math.random() * 0.22;
    } else {
      flake.r = 2.5 + Math.random() * 1.5;
      flake.speed = 0.85 + Math.random() * 0.55;
      flake.drift = 0.28 + Math.random() * 0.28;
      flake.alpha = 0.22 + Math.random() * 0.18;
    }
    flake.x = Math.random() * width;
    flake.y = fromTop ? Math.random() * height : -flake.r * 4 - Math.random() * 24;
    flake.phase = Math.random() * Math.PI * 2;
  }

  function resize(force) {
    var width = window.innerWidth;
    var height = window.innerHeight;
    var widthChanged = width !== cssWidth;
    var heightJump = Math.abs(height - cssHeight) > 140;
    if (!force && !widthChanged && !heightJump) return;
    cssWidth = width;
    cssHeight = height;
    var dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (widthChanged || heightJump || !flakes.length) {
      var full = width < 768 ? 26 : width < 1280 ? 46 : 62;
      var count = reduce ? Math.round(full * 0.4) : full;
      flakes = [];
      for (var i = 0; i < count; i += 1) {
        var flake = {};
        paint(flake, width, height, true);
        flakes.push(flake);
      }
    }
  }

  function draw(time, still) {
    var dt = still ? 0 : Math.min(2, (time - last) / 16.67);
    last = time;
    ctx.clearRect(0, 0, cssWidth, cssHeight);
    var wind = still ? 0 : Math.sin(time * 0.00012) * 0.12;
    for (var i = 0; i < flakes.length; i += 1) {
      var flake = flakes[i];
      if (!still) {
        flake.y += flake.speed * dt;
        flake.x += (Math.sin(time * 0.00045 + flake.phase) * flake.drift + wind) * dt;
        if (flake.y - flake.r > cssHeight) paint(flake, cssWidth, cssHeight, false);
        if (flake.x < -24) flake.x = cssWidth + 12;
        if (flake.x > cssWidth + 24) flake.x = -12;
      }
      var size = flake.r * (flake.layer === 2 ? 4.4 : 2.5);
      ctx.globalAlpha = flake.alpha;
      ctx.drawImage(sprites[flake.layer], flake.x - size / 2, flake.y - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
  }

  function frame(time) {
    if (!running) return;
    draw(time, false);
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (reduce || document.hidden) return;
    running = true;
    last = performance.now();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  function teardown() {
    stop();
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisibility);
    motion.removeEventListener('change', onMotion);
    window.clearInterval(watch);
    nodes.forEach(function (el) { el.remove(); });
  }

  function onResize() { resize(false); }

  function onVisibility() {
    if (!inSeason(new Date())) {
      teardown();
      return;
    }
    if (document.hidden) stop();
    else if (!reduce) start();
  }

  function onMotion() {
    reduce = motion.matches;
    resize(true);
    if (reduce) {
      stop();
      draw(performance.now(), true);
    } else {
      start();
    }
  }

  resize(true);
  draw(performance.now(), true);
  if (!reduce) start();
  window.addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', onVisibility);
  motion.addEventListener('change', onMotion);
  var watch = window.setInterval(function () {
    if (!inSeason(new Date())) teardown();
  }, 60 * 60 * 1000);
})();
