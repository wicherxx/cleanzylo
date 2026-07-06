document.addEventListener('DOMContentLoaded', function () {
  var wrap = document.querySelector('#article-content');
  if (!wrap) return;

  var params = new URLSearchParams(window.location.search);
  var slug = params.get('slug');

  fetch('content/articles.json')
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var articles = data.articles || [];
      var article = articles.find(function (a) { return a.slug === slug; });

      if (!article) {
        wrap.innerHTML = '<div class="section container"><p>Sorry, we couldn\'t find that article.</p><a href="articles.html" class="btn btn-ghost-light" style="margin-top:20px;">Back to Articles</a></div>';
        return;
      }

      document.title = article.title + ' — Zylo Facility Solutions';

      var dateStr = '';
      try { dateStr = new Date(article.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) {}

      var bodyHtml = (window.marked ? window.marked.parse(article.body || '') : (article.body || '').replace(/\n/g, '<br>'));

      wrap.innerHTML =
        '<section class="page-hero article-hero">' +
          '<div class="container">' +
            '<span class="eyebrow on-dark">' + dateStr + '</span>' +
            '<h1>' + article.title + '</h1>' +
          '</div>' +
        '</section>' +
        '<section class="section">' +
          '<div class="container article-body-wrap">' +
            (article.cover_image ? '<img class="article-cover" src="' + article.cover_image + '" alt="' + article.title + '">' : '') +
            '<div class="article-prose">' + bodyHtml + '</div>' +
            '<a href="articles.html" class="btn btn-ghost-light" style="margin-top:40px;">&larr; Back to Articles</a>' +
          '</div>' +
        '</section>';
    })
    .catch(function () {
      wrap.innerHTML = '<div class="section container"><p>Something went wrong loading this article.</p></div>';
    });
});
