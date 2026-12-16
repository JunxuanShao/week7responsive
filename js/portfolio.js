const viewer = document.getElementById("image-viewer");

if (viewer) {
  const largeImage = document.getElementById("viewer-image");
  const closeViewer = document.getElementById("close-viewer");
  const artworks = document.querySelectorAll("article a");

  artworks.forEach(function (artwork) {
    artwork.addEventListener("click", function (event) {
      if (typeof viewer.showModal !== "function") return;
      event.preventDefault();
      largeImage.src = artwork.href;
      largeImage.alt = artwork.querySelector("img").alt;
      viewer.showModal();
    });
  });

  closeViewer.addEventListener("click", function () {
    viewer.close();
  });
}
