(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');
  var subToggle = nav.querySelector('.has-sub > .nav-link');
  var desktop = window.matchMedia('(min-width: 961px)');

  function setMenu(open) {
    root.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  function setSub(open) {
    subToggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', function () {
    setMenu(!root.classList.contains('nav-open'));
  });

  subToggle.addEventListener('click', function () {
    setSub(subToggle.getAttribute('aria-expanded') !== 'true');
  });

  // Close everything once a destination is chosen (matters for same-page anchors).
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) { setMenu(false); setSub(false); }
  });

  document.addEventListener('click', function (e) {
    if (desktop.matches && !e.target.closest('.has-sub')) setSub(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (root.classList.contains('nav-open')) { setMenu(false); toggle.focus(); }
    setSub(false);
  });

  desktop.addEventListener('change', function () { setMenu(false); setSub(false); });
})();
