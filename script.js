// Footer year.
document.querySelectorAll(".year").forEach(el => {
  el.textContent = new Date().getFullYear();
});

// If an image file is missing, show a grey box that names the file to add.
document.querySelectorAll(".media img").forEach(img => {
  const figure = img.closest(".media");
  const markMissing = () => {
    figure.classList.add("missing");
    figure.dataset.file = img.getAttribute("src").replace(/^(\.\.\/)+/, "");
  };

  if (img.complete && img.naturalWidth === 0) markMissing();
  img.addEventListener("error", markMissing);
});

// Video tiles: play the YouTube video in place instead of leaving the page.
document.querySelectorAll(".video-tile[data-video]").forEach(tile => {
  tile.addEventListener("click", event => {
    event.preventDefault();
    if (tile.classList.contains("playing")) return;
    const iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + tile.dataset.video + "?autoplay=1&rel=0";
    iframe.title = "Demo video";
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    tile.replaceChildren(iframe);
    tile.classList.add("playing");
  });
});
