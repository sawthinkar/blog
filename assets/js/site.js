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

  function flash(button, text) {
    var label = button.textContent;
    button.textContent = text;
    button.disabled = true;
    setTimeout(function () { button.textContent = label; button.disabled = false; }, 2000);
  }
  function copy(button, text) {
    if (!navigator.clipboard) return flash(button, 'Copying is not available');
    navigator.clipboard.writeText(text).then(
      function () { flash(button, 'Copied'); },
      function () { flash(button, 'Could not copy'); }
    );
  }

  // Share: the phone's own menu where there is one, otherwise copy the link.
  var canonical = document.querySelector('link[rel="canonical"]');
  var share = document.querySelector('.share');
  if (share) {
    var link = canonical ? canonical.href : location.href;
    if (!navigator.share) share.textContent = 'Copy link';
    share.addEventListener('click', function () {
      if (!navigator.share) return copy(share, link);
      navigator.share({ title: document.querySelector('h1').textContent, url: link })
        .catch(function (error) { if (error.name !== 'AbortError') copy(share, link); });
    });
  }

  // Copy button on code blocks.
  document.querySelectorAll('.prose pre').forEach(function (pre) {
    var button = document.createElement('button');
    var code = pre.textContent;
    button.type = 'button';
    button.className = 'copy';
    button.textContent = 'Copy';
    button.setAttribute('aria-label', 'Copy code');
    button.addEventListener('click', function () { copy(button, code); });
    pre.parentNode.classList.add('code');
    pre.parentNode.appendChild(button);
  });

  // Code and tables that scroll sideways can also be scrolled with the keyboard.
  document.querySelectorAll('.prose pre, .prose table').forEach(function (box) {
    if (box.scrollWidth > box.clientWidth) box.tabIndex = 0;
  });

  // View count from GoatCounter. It stays hidden unless a real number comes back.
  // The path must be the one count.js records, which it takes from the canonical link.
  var views = document.querySelector('.views');
  if (views && canonical && window.fetch) {
    var path = encodeURIComponent(new URL(canonical.href).pathname);
    fetch('https://' + views.dataset.site + '.goatcounter.com/counter/' + path + '.json')
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (data) {
        var count = data && String(data.count);
        if (!count || !/^[1-9]/.test(count)) return;
        views.textContent = count + (count === '1' ? ' view' : ' views');
        views.hidden = false;
      })
      .catch(function () {});
  }

  // Browsers look for line breaks in Myanmar script with a Burmese dictionary, which splits
  // Karen words in the wrong place. Karen writers put spaces between phrases, so keep each
  // phrase together. The pattern matches letters and spellings that Burmese does not use.
  var karen = /[\u105A-\u1070\u108B]|\u103A\u102F|\u1036\u1004[\u1037\u103A]/;
  document.querySelectorAll('main').forEach(function (main) {
    var walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) {
      if (karen.test(walker.currentNode.data) && !walker.currentNode.parentNode.closest('pre, script')) nodes.push(walker.currentNode);
    }
    nodes.forEach(function (node) {
      var pieces = document.createDocumentFragment();
      node.data.split(/([\s()]+)/).forEach(function (word) {
        if (!karen.test(word)) return pieces.append(word);
        var span = document.createElement('span');
        span.className = 'karen';
        span.textContent = word;
        pieces.append(span);
      });
      node.replaceWith(pieces);
    });
  });
})();
