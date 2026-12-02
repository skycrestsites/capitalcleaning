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

  // Quote form. Add data-endpoint="https://..." to the <form> to post to a form
  // service (Formspree and similar). Without it, the request opens as an email.
  var form = document.getElementById('quote-form');
  if (!form) return;
  var status = form.querySelector('.form-status');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var endpoint = form.dataset.endpoint;

    if (endpoint) {
      status.textContent = 'Sending your request...';
      fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error('Request failed');
          form.reset();
          status.textContent = 'Thank you. Your request is in and we will be in touch shortly.';
        })
        .catch(function () {
          status.textContent = 'Something went wrong sending the form. Please call or email us instead.';
        });
      return;
    }

    var lines = [
      'Name: ' + data.get('name'),
      'Phone: ' + data.get('phone'),
      'Email: ' + data.get('email'),
      'Service: ' + data.get('service'),
      '',
      data.get('message') || ''
    ];
    window.location.href = 'mailto:' + form.dataset.email +
      '?subject=' + encodeURIComponent('Quote request: ' + data.get('service')) +
      '&body=' + encodeURIComponent(lines.join('\n'));
    status.textContent = 'Your email app should open with the request ready to send.';
  });
})();
