document.addEventListener('DOMContentLoaded', function () {
  if (document.getElementById('lightgallery')) {
    lightGallery(document.getElementById('lightgallery'), {
      plugins: [window.lgZoom, window.lgThumbnail],
      speed: 500,
    });
  }
});
