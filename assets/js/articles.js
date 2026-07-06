function fmtDate(iso) {
  try {
    var d = new Date(iso);
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch (e) { return ''; }
}

document.addEventListener('DOMContentLoaded', function () {
  var grid = document.querySelector('#articles-grid');
  var empty = document.querySelector('#articles-empty');
  if (!grid) return;

  fetch('content/articles.json')
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var articles = (data.articles || []).slice().sort(function (a, b) {
        return new Date(b.date) - new Date(a.date);
      });
      if (!articles.length) {
        if (empty) empty.style.display = 'block';
        return;
      }
      grid.innerHTML = articles.map(function (a) {
        return (
          '<a class="article-card" href="article.html?slug=' + encodeURIComponent(a.slug) + '">' +
            (a.cover_image ? '<div class="article-card-media"><img src="' + a.cover_image + '" alt="' + a.title + '"></div>' : '') +
            '<div class="article-card-body">' +
              '<span class="article-date">' + fmtDate(a.date) + '</span>' +
              '<h3>' + a.title + '</h3>' +
              '<p>' + a.excerpt + '</p>' +
              '<span class="article-read">Read article &rarr;</span>' +
            '</div>' +
          '</a>'
        );
      }).join('');
    })
    .catch(function () {
      if (empty) { empty.style.display = 'block'; empty.textContent = 'Articles are being set up — check back soon.'; }
    });
});
