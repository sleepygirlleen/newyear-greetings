(function () {

  window.Components = window.Components || {};

  window.Components.closing = {

    interactive: true,

    render(container, section) {

      const div = document.createElement("div");
      div.className = "section section-closing";

      div.innerHTML = `
        <div class="meteor-field" aria-hidden="true">
          <span class="meteor meteor-one" aria-hidden="true"></span>
          <span class="meteor meteor-two" aria-hidden="true"></span>
          <span class="meteor meteor-three" aria-hidden="true"></span>
        </div>

        <div class="closing-content">
          <p class="closing-text">
            ${section.text || "Let's make a wish!"}
          </p>
          <button class="wish-btn" type="button">
            ${section.blowText || "Buat harapan ✨"}
          </button>
          <p class="replay-btn">
            ${section.replayText || "Replay"}
          </p>
        </div>
      `;

      container.appendChild(div);

      return div;
    },

    animate(tl, el) {

      const ideaIn = {
        opacity: 0,
        y: -20,
        rotationX: 5,
        skewX: "15deg"
      };

      const meteors = el.querySelectorAll(".meteor");
      const content = el.querySelector(".closing-content");
      const wishBtn = el.querySelector(".wish-btn");
      const replay = el.querySelector(".replay-btn");
      const mascotBubble = document.querySelector(".mascot-bubble");

      gsap.set(replay, {
        opacity: 0,
        pointerEvents: "none"
      });

      tl.from(
        content,
        {
          duration: 1,
          ...ideaIn,
        }
      ).call(() => {
        meteors.forEach((meteor) => {
          meteor.classList.add("is-moving");
        });

        if (mascotBubble) {
          mascotBubble.textContent = "Yuk, buat satu harapan! ✨";
          gsap.killTweensOf(mascotBubble);
          gsap.fromTo(
            mascotBubble,
            { opacity: 0, y: 6 },
            { opacity: 1, y: 0, duration: 0.35 }
          );
        }
      });

      wishBtn.addEventListener("click", () => {
        wishBtn.disabled = true;
        wishBtn.style.opacity = "0.4";
        wishBtn.style.pointerEvents = "none";
        document.dispatchEvent(new CustomEvent("newyear:wish-fulfilled"));
        if (mascotBubble) {
          mascotBubble.textContent = "Semoga harapanmu terwujud! ✨";
        }
        meteors.forEach((meteor) => {
          meteor.classList.remove("is-moving");
        });

        gsap.timeline()
          .to(meteors, {
            duration: 0.5,
            scale: 0,
            opacity: 0,
            stagger: 0.08,
            ease: "power2.in"
          })
          .to(replay, {
            duration: 0.4,
            opacity: 1
          })
          .set(replay, {
            pointerEvents: "auto"
          });
      });

      // =========================
      // REPLAY
      // =========================

      replay.addEventListener("click", () => {
        location.reload();
      });
    }
  };

})();