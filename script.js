
// =================================
// SPIRIT OF THE TWENTIES AUDIO
// Main JavaScript
// =================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});


// FOOTER YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// FEATURED AUDIO PLAYER

const audio = document.querySelector(".audio-element");
const playButton = document.querySelector(".play-button");
const progress = document.querySelector(".audio-progress");
const progressFill = document.querySelector(".audio-progress-fill");
const currentTime = document.querySelector(".current-time");
const duration = document.querySelector(".duration");


function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "00:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return (
    String(minutes).padStart(2, "0") +
    ":" +
    String(remainingSeconds).padStart(2, "0")
  );
}


// Play / Pause

playButton.addEventListener("click", () => {
  if (audio.paused) {
    audio.play().catch(() => {
      alert("Please add your audio file to assets/audio/track-01.mp3");
    });
  } else {
    audio.pause();
  }
});

audio.addEventListener("play", () => {
  playButton.textContent = "Ⅱ";
});

audio.addEventListener("pause", () => {
  playButton.textContent = "▶";
});


// Audio duration

audio.addEventListener("loadedmetadata", () => {
  duration.textContent = formatTime(audio.duration);
});


// Audio progress

audio.addEventListener("timeupdate", () => {
  currentTime.textContent = formatTime(audio.currentTime);

  if (audio.duration) {
    const percentage =
      (audio.currentTime / audio.duration) * 100;

    progressFill.style.width = percentage + "%";
  }
});


// Click progress bar to seek

progress.addEventListener("click", event => {
  if (!audio.duration) return;

  const rectangle = progress.getBoundingClientRect();

  const position =
    (event.clientX - rectangle.left) / rectangle.width;

  audio.currentTime = position * audio.duration;
});


// Stop when finished

audio.addEventListener("ended", () => {
  playButton.textContent = "▶";
  progressFill.style.width = "0%";
});


// PREVENT MULTIPLE TRACKS PLAYING AT ONCE

const allAudios = document.querySelectorAll("audio");

allAudios.forEach(player => {
  player.addEventListener("play", () => {
    allAudios.forEach(otherPlayer => {
      if (otherPlayer !== player) {
        otherPlayer.pause();
      }
    });
  });
});

console.log("SOTTAudio website loaded successfully.");
