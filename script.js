function updateCountdown() {
  const now = new Date();
  let christmas = new Date(now.getFullYear(), 11, 25);
  if (now > christmas) {
    christmas = new Date(now.getFullYear() + 1, 11, 25);
  }

  const diff = christmas - now;

  document.getElementById("days").textContent = Math.floor(diff / (1000 * 60 * 60 * 24));
  document.getElementById("hours").textContent = Math.floor((diff / (1000 * 60 * 60)) % 24);
  document.getElementById("minutes").textContent = Math.floor((diff / (1000 * 60)) % 60);
  document.getElementById("seconds").textContent = Math.floor((diff / 1000) % 60);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Tiny snowflakes raining down the home page
function makeSnow(count) {
  for (let i = 0; i < count; i++) {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    flake.textContent = "❄";
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = 6 + Math.random() * 8 + "px";
    flake.style.opacity = 0.4 + Math.random() * 0.6;
    flake.style.animationDuration = 6 + Math.random() * 10 + "s";
    flake.style.animationDelay = -Math.random() * 16 + "s";
    document.body.append(flake);
  }
}

makeSnow(60);
