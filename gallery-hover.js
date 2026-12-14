(function () {
  document.querySelectorAll('.fit-screen-gallery .tile').forEach(function (tile) {
    var m = tile.querySelector('img, video');
    if (!m) return;
    tile.addEventListener('mouseenter', function () {
      var nw = m.naturalWidth || m.videoWidth, nh = m.naturalHeight || m.videoHeight;
      if (!nw || !nh) return;
      var bw = m.offsetWidth, bh = m.offsetHeight, k = Math.min(bw / nw, bh / nh);
      var rw = nw * k, rh = nh * k, vw = innerWidth, vh = innerHeight;
      var s = Math.min(vh * 0.7 / rh, vw * 0.9 / rw);
      var r = tile.getBoundingClientRect();
      m.style.setProperty('--hs', s);
      m.style.setProperty('--hx', (vw / 2 - (r.left + r.width / 2)) + 'px');
      m.style.setProperty('--hy', (vh / 2 - (r.top + r.height / 2)) + 'px');
    });
  });
})();
