document.addEventListener("DOMContentLoaded", () => {
  const wishPrompt = document.getElementById("wishPrompt");
  const bougiesSection = document.getElementById("bougiesSection");
  const wishPromptContainer = document.querySelector(".wish-prompt-container");

  if (!wishPrompt) return;

  const wishPrompts = [
    "Avant de terminer...",
    "Ferme les yeux.",
    "Fais un vœu d'anniversaire.",
    "Quand tu es prêt..."
  ];

  let promptIndex = 0;

  function nextPrompt() {
    if (promptIndex < wishPrompts.length) {
      wishPrompt.textContent = wishPrompts[promptIndex];
      wishPrompt.classList.add("is-visible");

      setTimeout(() => {
        wishPrompt.classList.remove("is-visible");
        wishPrompt.classList.add("is-leaving");

        setTimeout(() => {
          wishPrompt.classList.remove("is-leaving");
          promptIndex++;
          nextPrompt();
        }, 1500);
      }, 2400);
    } else {
      // Hide text prompts and show candles
      setTimeout(() => {
        if (wishPromptContainer) {
          wishPromptContainer.style.opacity = "0";
          setTimeout(() => {
            wishPromptContainer.style.display = "none";
          }, 500);
        }
        
        if (bougiesSection) {
          bougiesSection.classList.add("is-visible");
        }
      }, 1800);
    }
  }

  setTimeout(nextPrompt, 1200);
});
