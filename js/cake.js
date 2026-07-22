document.addEventListener("DOMContentLoaded", () => {
  const gateau = document.getElementById("gateau");
  const progression = document.getElementById("progression");
  const wishDisplay = document.getElementById("wishDisplay");

  if (!gateau || !progression || !wishDisplay) return;

  // Load wishes from config
  const wishes = (typeof BirthdayConfig !== "undefined" && BirthdayConfig.birthdayWishes)
    ? BirthdayConfig.birthdayWishes
    : [
        "Que cette année t'apporte tout le bonheur du monde ❤️",
        "Que tes rêves deviennent réalité ✨",
        "Que tu sois entourée d'amour et de lumière 🌟",
        "Que chaque jour soit une nouvelle aventure 🎉",
        "Que tu gardes ton sourire éclatant 😊",
        "Que la chance te sourie toujours 🍀",
        "Que tu trouves la paix dans ton cœur 🕊️",
        "Que tu sois forte et courageuse 💪",
        "Que tu inspires ceux qui t'entourent 🌸",
        "Que tu continues à rayonner de beauté 🌹",
        "Que tes projets se réalisent avec succès 🎯",
        "Que tu sois bénie en tout temps 🙏",
        "Que tu gardes ta gentillesse pure 💕",
        "Que tu vives des moments inoubliables 📸",
        "Que tu sois protégée et guidée 🛡️",
        "Que tu trouves l'équilibre parfait ⚖️",
        "Que tu sois aimée comme tu le mérites 💖",
        "Que ta santé soit au top 🌈",
        "Que cette année soit la meilleure de ta vie 🎂"
      ];

  const totalCandles = 19;
  let extinguishedCount = 0;
  let allExtinguished = false;

  function createCandle(index) {
    const candle = document.createElement("button");
    candle.className = "bougie";
    candle.type = "button";
    candle.setAttribute("aria-label", `Bougie ${index + 1}`);
    candle.innerHTML = `
      <div class="flamme">
        <div class="flamme-outer"></div>
        <div class="flamme-inner"></div>
      </div>
      <div class="meche"></div>
      <div class="corps"></div>
      <div class="fumee"></div>
    `;

    candle.addEventListener("click", () => {
      if (candle.classList.contains("eteinte") || allExtinguished) return;

      // Extinguish candle
      candle.classList.add("eteinte");
      extinguishedCount++;

      // Show wish on page
      const wishIndex = index % wishes.length;
      wishDisplay.textContent = wishes[wishIndex];
      wishDisplay.classList.add("is-visible");

      // Update progression
      progression.innerHTML = `<strong>${extinguishedCount}</strong>/19 bougies éteintes`;

      if (extinguishedCount === totalCandles) {
        allExtinguished = true;

        if (navigator.vibrate) {
          navigator.vibrate([100, 50, 100, 50, 200]);
        }

        setTimeout(() => {
          wishDisplay.classList.remove("is-visible");

          setTimeout(() => {
            if (typeof navigateWithTransition === "function") {
              navigateWithTransition("ending.html");
            } else {
              window.location.href = "ending.html";
            }
          }, 2500);
        }, 3000);
      }

      // Vibration feedback
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
    });

    return candle;
  }

  // Generate 19 candles
  for (let i = 0; i < totalCandles; i++) {
    gateau.appendChild(createCandle(i));
  }
});
