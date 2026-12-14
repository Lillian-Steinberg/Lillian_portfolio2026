(function () {
  var RADIUS = 0.5;
  var DWELL = 300;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.mosaic-animation .tile video').forEach(function (video) {
    video.removeAttribute('controls');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'video-play';
    btn.setAttribute('aria-label', 'Play ' + (video.getAttribute('aria-label') || 'video'));
    video.parentNode.appendChild(btn);
    var toggle = function () { video.paused ? video.play() : video.pause(); };
    btn.addEventListener('click', toggle);
    video.addEventListener('click', toggle);
    video.addEventListener('play', function () { btn.classList.add('is-playing'); });
    video.addEventListener('pause', function () { btn.classList.remove('is-playing'); });
    video.addEventListener('ended', function () { btn.classList.remove('is-playing'); });
  });

  document.querySelectorAll('.fit-screen-gallery .tile').forEach(function (tile) {
    var m = tile.querySelector('img, video');
    if (!m) return;
    var timer = null;
    var dismissed = false;
    var isVideo = m.tagName === 'VIDEO';
    var hovering = false;
    var videoStarted = false;

    function prepare() {
      var nw = m.naturalWidth || m.videoWidth, nh = m.naturalHeight || m.videoHeight;
      if (!nw || !nh) return null;
      var k = Math.min(m.offsetWidth / nw, m.offsetHeight / nh);
      var rw = nw * k, rh = nh * k, vw = innerWidth, vh = innerHeight;
      var r = tile.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      m.style.setProperty('--hs', Math.min(vh * 0.7 / rh, vw * 0.9 / rw));
      m.style.setProperty('--hx', (vw / 2 - cx) + 'px');
      m.style.setProperty('--hy', (vh / 2 - cy) + 'px');
      return { cx: cx, cy: cy, radius: Math.min(rw, rh) * RADIUS };
    }

    function cancel() { clearTimeout(timer); timer = null; }
    function deactivate() { cancel(); tile.classList.remove('is-active'); }

    if (isVideo) {
      m.addEventListener('play', function () { videoStarted = true; });
      m.addEventListener('ended', function () {
        videoStarted = false;
        if (!hovering) deactivate();
      });
    }

    tile.addEventListener('mouseenter', function () { hovering = true; });
    tile.addEventListener('mousemove', function (e) {
      hovering = true;
      if (reduced || dismissed || tile.classList.contains('is-active')) return;
      var p = prepare();
      if (!p) return;
      var inside = Math.hypot(e.clientX - p.cx, e.clientY - p.cy) <= p.radius;
      if (!inside) { cancel(); return; }
      if (timer) return;
      timer = setTimeout(function () { timer = null; tile.classList.add('is-active'); }, DWELL);
    });
    tile.addEventListener('click', function (e) {
      if (isVideo) return;
      if (!tile.classList.contains('is-active')) return;
      if (e.target !== m && !e.target.closest('.video-play')) return;
      dismissed = true;
      deactivate();
    });
    tile.addEventListener('mouseleave', function () {
      hovering = false;
      dismissed = false;
      if (isVideo && videoStarted) cancel();
      else deactivate();
    });
  });
})();
