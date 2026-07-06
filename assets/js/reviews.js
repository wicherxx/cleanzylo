document.addEventListener('DOMContentLoaded', function () {
  var grid = document.querySelector('#reviews-grid');
  if (!grid) return;

  function stars(n) {
    n = Math.max(0, Math.min(5, parseInt(n, 10) || 5));
    var full = '&#9733;'.repeat(n);
    var empty = '&#9734;'.repeat(5 - n);
    return '<span class="stars">' + full + empty + '</span>';
  }

  fetch('content/reviews.json')
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var reviews = data.reviews || [];
      if (!reviews.length) return;
      grid.innerHTML = reviews.map(function (r) {
        return (
          '<div class="review-card">' +
            stars(r.rating) +
            '<p class="review-quote">&ldquo;' + r.quote + '&rdquo;</p>' +
            '<div class="review-who">' +
              '<strong>' + r.name + '</strong>' +
              (r.role ? '<span>' + r.role + '</span>' : '') +
            '</div>' +
          '</div>'
        );
      }).join('');
    })
    .catch(function () {});
});
