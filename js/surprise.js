document.addEventListener("DOMContentLoaded", () => {
  const revealBoxButton = document.getElementById("revealBoxButton");
  const introShell = document.getElementById("introShell");
  const bougiesSection = document.getElementById("bougiesSection");
  const voiceNotePlayer = document.getElementById("voiceNotePlayer");
  const playBtn = document.getElementById("playBtn");
  const waveform = document.getElementById("waveform");
  const confettiCanvas = document.getElementById("confettiCanvas");
  const surpriseLevel = document.querySelector(".surprise-level");

  if (!revealBoxButton) return;

  const voiceNoteUrl = (typeof BirthdayConfig !== "undefined" && BirthdayConfig.voiceNoteUrl)
    ? BirthdayConfig.voiceNoteUrl
    : "";

  let confettiStarted = false;
  let confettiPieces = [];
  let confettiFrame = null;
  let voiceNoteAudio = null;
  let voiceNotePlaying = false;

  if (voiceNoteUrl) {
    voiceNoteAudio = new Audio(voiceNoteUrl);
    voiceNoteAudio.addEventListener("ended", () => {
      stopVoiceNote();
    });
  }

  revealBoxButton.addEventListener("click", () => {
    if (revealBoxButton.classList.contains("is-open")) return;

    revealBoxButton.classList.add("is-open");

    const boxContainer = revealBoxButton.querySelector(".luxury-gift");
    if (boxContainer) {
      spawnGoldSparkles(boxContainer);
    }

    startConfetti();

    setTimeout(() => {
      if (introShell) {
        introShell.classList.add("is-hidden");
      }
      if (surpriseLevel) {
        surpriseLevel.classList.add("has-candles");
      }
      document.body.classList.add("is-dark");
      if (bougiesSection) {
        bougiesSection.classList.add("is-visible");
      }
    }, 900);

    if (voiceNoteUrl && voiceNotePlayer) {
      setTimeout(() => {
        voiceNotePlayer.classList.add("is-visible");
      }, 1800);
    }
  });

  const ctx = confettiCanvas.getContext("2d");

  function resizeConfetti() {
    const ratio = window.devicePixelRatio || 1;
    confettiCanvas.width = Math.floor(window.innerWidth * ratio);
    confettiCanvas.height = Math.floor(window.innerHeight * ratio);
    confettiCanvas.style.width = `${window.innerWidth}px`;
    confettiCanvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function initConfettiPieces() {
    const colors = ["#ff70ad", "#d9b8ff", "#ffd8ea", "#9b5de5", "#fff6fa", "#ffd633"];
    const count = window.innerWidth < 600 ? 55 : 110;
    confettiPieces = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * -window.innerHeight,
      size: 4 + Math.random() * 8,
      speed: 1.0 + Math.random() * 2.5,
      drift: -0.8 + Math.random() * 1.6,
      rotation: Math.random() * 360,
      spin: -4 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
  }

  function drawConfetti() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    confettiPieces.forEach((piece) => {
      piece.y += piece.speed;
      piece.x += piece.drift;
      piece.rotation += piece.spin;

      if (piece.y > window.innerHeight + 20) {
        piece.y = -20;
        piece.x = Math.random() * window.innerWidth;
      }

      ctx.save();
      ctx.translate(piece.x, piece.y);
      ctx.rotate((piece.rotation * Math.PI) / 180);
      ctx.fillStyle = piece.color;
      ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.6);
      ctx.restore();
    });

    confettiFrame = window.requestAnimationFrame(drawConfetti);
  }

  function startConfetti() {
    if (confettiStarted) return;
    confettiStarted = true;
    resizeConfetti();
    initConfettiPieces();
    drawConfetti();
  }

  window.addEventListener("resize", () => {
    if (!confettiStarted) return;
    window.cancelAnimationFrame(confettiFrame);
    resizeConfetti();
    drawConfetti();
  });

  if (playBtn && voiceNoteAudio) {
    playBtn.addEventListener("click", () => {
      if (voiceNotePlaying) {
        pauseVoiceNote();
      } else {
        playVoiceNote();
      }
    });
  }

  function playVoiceNote() {
    if (!voiceNoteAudio) return;
    voiceNotePlaying = true;
    playBtn.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
      </svg>
    `;
    waveform.classList.add("is-playing");

    if (typeof fadeOutMusic === "function") {
      fadeOutMusic(800);
    }

    setTimeout(() => {
      if (voiceNotePlaying && voiceNoteAudio) {
        voiceNoteAudio.play().catch((e) => console.log(e));
      }
    }, 200);
  }

  function pauseVoiceNote() {
    if (!voiceNoteAudio) return;
    voiceNotePlaying = false;
    playBtn.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style="margin-left: 2px;">
        <path d="M8 5v14l11-7z"/>
      </svg>
    `;
    waveform.classList.remove("is-playing");
    voiceNoteAudio.pause();

    if (typeof fadeInMusic === "function") {
      fadeInMusic(0.28, 800);
    }
  }

  function stopVoiceNote() {
    if (!voiceNoteAudio) return;
    voiceNotePlaying = false;
    playBtn.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style="margin-left: 2px;">
        <path d="M8 5v14l11-7z"/>
      </svg>
    `;
    waveform.classList.remove("is-playing");
    voiceNoteAudio.currentTime = 0;

    if (typeof fadeInMusic === "function") {
      fadeInMusic(0.28, 800);
    }
  }

  function spawnGoldSparkles(container) {
    const sparklesCount = 24;
    const colors = ["#ffc837", "#ff9f43", "#fff3cc", "#ffd700", "#ffb347"];
    const symbols = ["✦", "✧", "•", "✨"];

    for (let i = 0; i < sparklesCount; i++) {
      const sparkle = document.createElement("span");
      sparkle.className = "gold-sparkle";
      sparkle.textContent = symbols[i % symbols.length];

      const startX = (Math.random() - 0.5) * 60;
      const startY = -10 + (Math.random() - 0.5) * 15;

      sparkle.style.setProperty("--startX", `${startX}px`);
      sparkle.style.setProperty("--startY", `${startY}px`);

      const moveX = (Math.random() - 0.5) * 120;
      const moveY = -130 - Math.random() * 110;

      sparkle.style.setProperty("--moveX", `${moveX}px`);
      sparkle.style.setProperty("--moveY", `${moveY}px`);

      sparkle.style.color = colors[Math.floor(Math.random() * colors.length)];
      sparkle.style.fontSize = `${0.65 + Math.random() * 0.75}rem`;
      sparkle.style.animationDuration = `${1.3 + Math.random() * 1.1}s`;
      sparkle.style.animationDelay = `${Math.random() * 0.4}s`;

      container.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 2500);
    }
  }
});
