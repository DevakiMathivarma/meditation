function togglePlay(id, btn) {
  const video = document.getElementById(id);
  const card = btn.closest(".card");
  const progress = card.querySelector(".progress");
  const timeStart = card.querySelector(".time span:first-child");
  const timeEnd = card.querySelector(".time span:last-child");

  if (video.paused) {
    video.play();
    btn.style.display = "none";
  } else {
    video.pause();
    btn.style.display = "flex";
  }

  // Update progress bar
  video.ontimeupdate = () => {
    const percent = (video.currentTime / video.duration) * 100;
    progress.value = percent;

    // Update time display
    timeStart.textContent = formatTime(video.currentTime);
    timeEnd.textContent = formatTime(video.duration);
  };

  // Click on progress bar to seek
  progress.oninput = () => {
    video.currentTime = (progress.value / 100) * video.duration;
  };

  // Show play button again when ended
  video.onended = () => {
    btn.style.display = "flex";
  };
}

function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min}:${sec < 10 ? "0" + sec : sec}`;
}
