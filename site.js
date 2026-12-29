const watch = document.getElementById("watch");
const dialog = document.getElementById("recording");
const video = dialog.querySelector("video");

if (typeof dialog.showModal === "function" && video.canPlayType("video/mp4")) {
  const showError = () => {
    document.getElementById("film-error").hidden = false;
  };
  video.addEventListener("error", showError);
  video.querySelector("source").addEventListener("error", showError);

  watch.setAttribute("aria-haspopup", "dialog");
  watch.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    video.play().catch((error) => {
      // Closing interrupts playback. A browser playback policy can also require a manual tap.
      if (error.name !== "AbortError" && error.name !== "NotAllowedError") showError();
    });
  });

  function rewind() {
    video.pause();
    if (video.currentTime) video.currentTime = 0;
  }

  dialog.addEventListener("beforetoggle", (event) => {
    if (event.newState === "closed") rewind();
  });
  // Fallback for browsers without beforetoggle. A queued close may arrive after reopening.
  dialog.addEventListener("close", () => {
    if (!dialog.open) rewind();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
