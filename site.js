/* Progressive enhancement only. All content is visible without this script.
   Adds a subtle staggered fade-in as sections enter the viewport. */
(function () {
  document.documentElement.classList.add('js');
  function init() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < els.length; i++) els[i].classList.add('in');
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    var vh = window.innerHeight || 800;
    els.forEach(function (el) {
      // Reveal anything already in/above the viewport immediately.
      if (el.getBoundingClientRect().top < vh * 0.92) el.classList.add('in');
      else io.observe(el);
    });
    // Safety net.
    setTimeout(function () {
      document.querySelectorAll('.reveal:not(.in)').forEach(function (el) { el.classList.add('in'); });
    }, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
