function extractYouTubeId(url) {
  if (!url) return null;
  var m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : null;
}

document.addEventListener('DOMContentLoaded', function () {
  var grid = document.querySelector('#videos-grid');
  var empty = document.querySelector('#videos-empty');
  if (!grid) return;

  fetch('content/videos.json')
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var videos = data.videos || [];
      if (!videos.length) {
        if (empty) empty.style.display = 'block';
        return;
      }
      grid.innerHTML = videos.map(function (v) {
        var id = extractYouTubeId(v.youtube_url);
        var embed = id
          ? '<div class="video-frame"><iframe src="https://www.youtube.com/embed/' + id + '" title="' + v.title + '" allowfullscreen loading="lazy"></iframe></div>'
          : '<div class="video-frame video-frame-broken">Video link not recognised</div>';
        return (
          '<div class="video-card">' +
            embed +
            '<h3>' + v.title + '</h3>' +
            (v.description ? '<p>' + v.description + '</p>' : '') +
          '</div>'
        );
      }).join('');
    })
    .catch(function () {
      if (empty) { empty.style.display = 'block'; empty.textContent = 'Videos are being set up — check back soon.'; }
    });
});
