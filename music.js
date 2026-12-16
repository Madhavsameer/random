document.querySelectorAll("[data-autoplay-audio]").forEach((audio) => {
  const status = audio.closest(".music")?.querySelector("[data-music-status]");

  if (!status) {
    return;
  }

  audio.addEventListener("play", () => {
    status.textContent = "Now playing—enjoy the song. ♫";
  });

  audio.addEventListener("error", () => {
    status.textContent = "The song couldn’t load. Try the player controls again.";
  });

  audio.play().catch((error) => {
    if (error.name === "NotAllowedError") {
      status.textContent = "Your browser blocked autoplay. Press play below to start the song.";
      return;
    }

    status.textContent = "The song couldn’t start. Try the player controls below.";
  });
});
