/* =========================
   AOS INIT
========================= */
AOS.init({
  duration: 800,
  easing: "ease-out-cubic",
  once: true,
});

/* =========================
   MUSIC PLAYER
========================= */
const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const equalizer = document.getElementById("equalizer");

if (playBtn) {
  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      equalizer.classList.add("equalizer-playing");
      playBtn.innerHTML = '<i class="fa-solid fa-pause text-xs"></i>';
    } else {
      audio.pause();
      equalizer.classList.remove("equalizer-playing");
      playBtn.innerHTML = '<i class="fa-solid fa-play text-xs"></i>';
    }
  });
}

if (audio) {
  audio.addEventListener("ended", () => {
    equalizer.classList.remove("equalizer-playing");
    playBtn.innerHTML = '<i class="fa-solid fa-play text-xs"></i>';
  });
}

/* =========================
   DECODE TEXT PROFILE
========================= */
const decodeEl = document.getElementById("decodeProfile");

if (decodeEl) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const finalText = "RAIHAN FADILLAH";

  let frame = 0;
  let queue = [];

  function startDecode() {
    queue = [];
    frame = 0;

    for (let i = 0; i < finalText.length; i++) {
      queue.push({
        from: chars[Math.floor(Math.random() * chars.length)],
        to: finalText[i],
        start: i * 6,
        end: i * 6 + 40,
        char: "",
      });
    }

    requestAnimationFrame(update);
  }

  function update() {
    let output = "";
    let complete = 0;

    for (let i = 0; i < queue.length; i++) {
      let q = queue[i];

      if (frame >= q.end) {
        complete++;
        output += q.to;
      } else if (frame >= q.start) {
        if (!q.char || Math.random() < 0.3) {
          q.char = chars[Math.floor(Math.random() * chars.length)];
        }
        output += q.char;
      } else {
        output += " ";
      }
    }

    decodeEl.innerText = output;

    if (complete === queue.length) return;

    frame++;
    requestAnimationFrame(update);
  }

  /* trigger saat section profile terlihat */
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      startDecode();
      observer.disconnect();
    }
  });

  observer.observe(document.getElementById("profile"));
}
