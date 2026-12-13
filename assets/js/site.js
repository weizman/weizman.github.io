(function () {
  'use strict';

  // Older posts were deep-linked to <em> text (the previous theme gave every <em> an id).
  // Keep those links working.
  document.querySelectorAll('.entry-body em:not([id])').forEach(function (em) {
    em.id = em.textContent.split(' ').join('-');
  });

  // "Save as PDF" on post pages opens the print dialog (shown only when JS runs).
  document.querySelectorAll('.save-pdf').forEach(function (el) {
    el.hidden = false;
    el.querySelector('[data-print]').addEventListener('click', function () { window.print(); });
  });

  // In print/PDF, embeds can't play: show a link in their place (CSS hides the embed itself).
  document.querySelectorAll('.entry-body iframe[src^="http"]').forEach(function (f) {
    var src = f.getAttribute('src'), m, href = src, label = 'Embedded content';
    if ((m = src.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/))) { href = 'https://www.youtube.com/watch?v=' + m[1]; label = 'Video'; }
    else if (/platform\.twitter\.com\/embed/.test(src) && (m = src.match(/[?&]id=(\d+)/))) { href = 'https://x.com/i/status/' + m[1]; label = 'Post on X'; }
    var box = f.closest('.video, .twitter-tweet') || f;
    var p = document.createElement('p');
    p.className = 'print-only embed-link';
    p.append(label + ': ');
    var a = document.createElement('a');
    a.href = href; a.textContent = href;
    p.appendChild(a);
    box.after(p);
  });

  // Print/PDF shows collapsed <details> expanded, then restores them.
  var closedDetails = [];
  window.addEventListener('beforeprint', function () {
    closedDetails = [].slice.call(document.querySelectorAll('details:not([open])'));
    closedDetails.forEach(function (d) { d.open = true; });
  });
  window.addEventListener('afterprint', function () {
    closedDetails.forEach(function (d) { d.open = false; });
    closedDetails = [];
  });

  // Hover "#" anchors on headings that have ids.
  document.querySelectorAll('.entry-body :is(h2,h3,h4,h5,h6)[id]').forEach(function (h) {
    var a = document.createElement('a');
    a.className = 'anchor';
    a.href = '#' + h.id;
    a.textContent = '#';
    a.setAttribute('aria-label', 'Link to this section');
    h.appendChild(a);
  });
  if (location.hash) {
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView();
  }

  // Card-grid chip filters (Media, Videos). OR within a group, AND across groups.
  // State is kept in the query string, e.g. /media/?research=BragJack&outlet=Forbes
  document.querySelectorAll('.filters[data-target]').forEach(function (bar) {
    var grid = document.getElementById(bar.dataset.target);
    var items = grid.querySelectorAll(':scope > li');
    var groups = bar.querySelectorAll('.filter-group');
    var count = bar.querySelector('[data-count]');
    var clear = bar.querySelector('.filter-clear');
    var params = new URLSearchParams(location.search);

    function selected(group) {
      return Array.prototype.map.call(group.querySelectorAll('button[aria-pressed="true"]'),
        function (b) { return b.dataset.value; });
    }
    function apply() {
      var active = 0, shown = 0;
      var q = new URLSearchParams(location.search);
      groups.forEach(function (g) {
        var sel = selected(g);
        if (sel.length) { q.set(g.dataset.key, sel.join(',')); active++; } else q.delete(g.dataset.key);
      });
      items.forEach(function (li) {
        var keep = Array.prototype.every.call(groups, function (g) {
          var sel = selected(g);
          if (!sel.length) return true;
          var vals = (li.dataset[g.dataset.key] || '').split('|');
          return sel.some(function (v) { return vals.indexOf(v) !== -1; });
        });
        li.hidden = !keep;
        if (keep) shown++;
      });
      count.textContent = active ? 'Showing ' + shown + ' of ' + items.length : items.length + ' items';
      clear.hidden = !active;
      var qs = q.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    }

    groups.forEach(function (g) {
      var initial = (params.get(g.dataset.key) || '').split(',');
      g.querySelectorAll('button').forEach(function (b) {
        if (initial.indexOf(b.dataset.value) !== -1) b.setAttribute('aria-pressed', 'true');
        b.addEventListener('click', function () {
          b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
          apply();
        });
      });
    });
    clear.addEventListener('click', function () {
      bar.querySelectorAll('button[aria-pressed="true"]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      apply();
    });
    apply();
  });

  // Home page: old /?tags=A,B links still show posts tagged with any of A, B (same behaviour as the old site).
  var list = document.getElementById('posts');
  if (!list) return;
  var selected = (new URLSearchParams(location.search).get('tags') || '')
    .split(',').map(function (t) { return t.trim(); }).filter(Boolean);
  if (!selected.length) return;
  var note = document.querySelector('.tag-note');
  note.querySelector('[data-tag-names]').textContent = selected.join(', ');
  note.hidden = false;
  var shown = 0;
  list.querySelectorAll('li[data-tags]').forEach(function (li) {
    var tags = li.dataset.tags.split(',');
    var keep = selected.some(function (t) { return tags.indexOf(t) !== -1; });
    li.hidden = !keep;
    if (keep) shown++;
  });
  list.querySelectorAll('section.year').forEach(function (sec) {
    sec.hidden = !sec.querySelector('li:not([hidden])');
  });
  document.getElementById('no-results').hidden = shown > 0;
})();
