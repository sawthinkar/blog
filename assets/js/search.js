(function () {
  'use strict';

  // Matches any part of the text, because Burmese and Karen do not put spaces between words.
  // Words separated by spaces in the search box must all be found.
  var script = document.currentScript;
  var input = document.getElementById('q');
  var status = document.getElementById('search-status');
  var results = document.getElementById('search-results');
  var posts = null;
  var loading = false;

  // The same Burmese or Karen word can be typed with its marks in a different order, or with
  // invisible characters inside it. This makes both spellings equal.
  function clean(text) {
    return text.normalize('NFC').replace(/[\u200B-\u200D\u2060\uFEFF]/g, '');
  }

  function load() {
    if (posts || loading) return;
    loading = true;
    fetch(script.dataset.index)
      .then(function (response) {
        if (!response.ok) throw new Error(response.status);
        return response.json();
      })
      .then(function (list) {
        posts = list.map(function (post) {
          post.text = clean(post.text);
          post.name = clean(post.title + ' ' + post.tags.join(' ')).toLowerCase();
          post.lower = post.text.toLowerCase();
          return post;
        });
        search();
      })
      .catch(function () {
        loading = false;
        status.textContent = 'Search did not load. Check your connection and type again.';
      });
  }

  // Never cut between a letter and the marks that belong to it
  var mark = /^\p{M}/u;
  function edge(text, at, step) {
    while (at > 0 && at < text.length && mark.test(text.slice(at, at + 1))) at += step;
    return at;
  }

  function snippet(post, words) {
    var p = document.createElement('p');
    var at = -1;
    var word = '';
    words.some(function (w) { word = w; at = post.lower.indexOf(w); return at !== -1; });
    if (at === -1) return null;
    var from = edge(post.text, at, -1);
    var to = edge(post.text, at + word.length, 1);
    var start = edge(post.text, Math.max(0, from - 60), -1);
    var end = edge(post.text, Math.min(post.text.length, to + 90), 1);
    var found = document.createElement('mark');
    found.textContent = post.text.slice(from, to);
    p.append((start > 0 ? '…' : '') + post.text.slice(start, from), found, post.text.slice(to, end) + (end < post.text.length ? '…' : ''));
    return p;
  }

  function search() {
    var query = clean(input.value).trim().toLowerCase();
    history.replaceState(null, '', query ? '?q=' + encodeURIComponent(input.value.trim()) : location.pathname);
    results.textContent = '';
    status.textContent = '';
    if (!query) return;
    if (!posts) { status.textContent = 'Loading…'; load(); return; }

    var words = query.split(/\s+/);
    var inName = [];
    var inText = [];
    posts.forEach(function (post) {
      var all = words.every(function (w) { return post.name.includes(w) || post.lower.includes(w); });
      if (!all) return;
      (words.every(function (w) { return post.name.includes(w); }) ? inName : inText).push(post);
    });
    var found = inName.concat(inText);

    status.textContent = found.length === 0 ? 'No posts found' : found.length === 1 ? '1 post found' : found.length + ' posts found';
    found.forEach(function (post) {
      var item = document.createElement('li');
      var link = document.createElement('a');
      var date = document.createElement('p');
      link.href = post.url;
      link.textContent = post.title;
      date.className = 'meta';
      date.textContent = post.date;
      item.append(link, date);
      var part = snippet(post, words);
      if (part) item.append(part);
      results.append(item);
    });
  }

  input.form.addEventListener('submit', function (event) { event.preventDefault(); search(); });
  input.addEventListener('focus', load);
  input.addEventListener('input', search);
  var asked = new URLSearchParams(location.search).get('q');
  if (asked) { input.value = asked; search(); }
})();
