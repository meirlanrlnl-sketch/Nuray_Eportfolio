for (const frame of document.querySelectorAll('[data-photo]')) {
  const image = new Image();
  image.alt = 'Ernazarova Nuray';
  image.onload = () => frame.replaceChildren(image);
  checkAsset(frame.dataset.photo).then(ok => { if (ok) image.src = frame.dataset.photo; });
}
(async () => {
  const films = portfolioData.weeks.flatMap(w => w.videos).concat(portfolioData.finalProject.videos);
  const video = await players(films, 'video');
  if (video.available) {
    $('#visual-stories').innerHTML = video.html;
    hydrateMedia($('#visual-stories'));
  }
})();
