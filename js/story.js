// Cerita scroll di Home: bagian aktif menentukan adegan yang tampil
(function () {
  var root = document.querySelector('[data-story]');
  if (!root || !('IntersectionObserver' in window)) return;
  var steps = root.querySelectorAll('.story__step');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      root.setAttribute('data-step', e.target.getAttribute('data-n'));
      steps.forEach(function (s) { s.classList.toggle('is-current', s === e.target); });
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach(function (s) { io.observe(s); });
})();
