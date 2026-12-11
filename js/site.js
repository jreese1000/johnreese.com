/* Design 1 - the only script: a thin reading-progress line on field notes. Everything else works without JavaScript. */
(function () {
  var bar = document.querySelector('.progress span');
  var body = document.querySelector('.prose');
  if (!bar || !body) return;
  var ticking = false;
  function update() {
    var r = body.getBoundingClientRect();
    var span = Math.max(1, r.height - window.innerHeight * 0.55);
    var done = Math.min(1, Math.max(0, -r.top / span));
    bar.style.transform = 'scaleX(' + done.toFixed(4) + ')';
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
})();
