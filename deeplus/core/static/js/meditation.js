
  const video = document.getElementById("therapyVideo");
  const playBtn = document.getElementById("playBtn");
  const progress = document.getElementById("progress");
  const currentTimeEl = document.getElementById("currentTime");
  const durationEl = document.getElementById("duration");

  // Toggle play/pause
  playBtn.addEventListener("click", () => {
    if (video.paused) {
      video.play();
      playBtn.innerHTML = "❚❚"; // pause symbol
    } else {
      video.pause();
      playBtn.innerHTML = "&#9658;"; // play symbol
    }
  });

  // Update progress & current time
  video.addEventListener("timeupdate", () => {
    progress.value = video.currentTime;
    currentTimeEl.textContent = formatTime(video.currentTime);
  });

  // Set duration once metadata loaded
  video.addEventListener("loadedmetadata", () => {
    progress.max = video.duration;
    durationEl.textContent = formatTime(video.duration);
  });

  // Seek video
  progress.addEventListener("input", () => {
    video.currentTime = progress.value;
  });

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  }

