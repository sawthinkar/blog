(function () {
  'use strict';

  // Dark mode: follow the device until the reader chooses, then remember the choice.
  var root = document.documentElement;
  var toggle = document.querySelector('.theme-toggle');
  var device = window.matchMedia('(prefers-color-scheme: dark)');

  function isDark() {
    var chosen = root.getAttribute('data-theme');
    return chosen ? chosen === 'dark' : device.matches;
  }
  function showState() {
    toggle.setAttribute('aria-pressed', String(isDark()));
  }
  toggle.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    showState();
  });
  if (device.addEventListener) device.addEventListener('change', showState);
  showState();

  // Comments: nothing is requested from Disqus until the reader asks for it.
  var comments = document.querySelector('.show-comments');
  if (comments) {
    comments.addEventListener('click', function () {
      var script = document.createElement('script');
      script.src = 'https://' + comments.dataset.disqus + '.disqus.com/embed.js';
      script.setAttribute('data-timestamp', String(Date.now()));
      script.onerror = function () {
        comments.disabled = false;
        comments.textContent = 'Comments did not load. Try again';
      };
      script.onload = function () { comments.remove(); };
      comments.disabled = true;
      comments.textContent = 'Loading comments…';
      document.body.appendChild(script);
    });
  }
})();
