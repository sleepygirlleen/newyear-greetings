(function () {

  window.Components = window.Components || {};

  window.Components.closing = {

    interactive: true,

    render(container, section) {

      const div = document.createElement("div");
      div.className = "section section-closing";

      div.innerHTML = `
        <div class="closing-content">
          <p class="closing-text">
            ${section.text || "Let's make a wish!"}
          </p>
          <button class="wish-btn" type="button">
            ${section.blowText || "Buat harapan ✨"}
          </button>
          <form class="wish-form" hidden>
            <label>
              Tulis harapanmu untuk tahun ini
              <textarea class="wish-input" maxlength="180" required></textarea>
            </label>
            <p class="wish-storage-note">
              Disimpan hanya di browser ini, tidak dikirim kepada pembuat halaman.
            </p>
            <p class="wish-error" role="status" aria-live="polite"></p>
            <button class="wish-submit" type="submit">Simpan harapan ✨</button>
          </form>
          <p class="wish-result" hidden></p>
          <p class="replay-btn">
            ${section.replayText || "Replay"}
          </p>
        </div>
      `;

      container.appendChild(div);

      return div;
    },

    animate(tl, el) {
      const content = el.querySelector(".closing-content");
      const closingText = el.querySelector(".closing-text");
      const wishBtn = el.querySelector(".wish-btn");
      const wishForm = el.querySelector(".wish-form");
      const wishInput = el.querySelector(".wish-input");
      const wishError = el.querySelector(".wish-error");
      const wishResult = el.querySelector(".wish-result");
      const replay = el.querySelector(".replay-btn");
      const mascotBubble = document.querySelector(".mascot-bubble");
      const wishStorageKey = "happybirthday:new-year:wish";

      gsap.set(replay, {
        opacity: 0,
        pointerEvents: "none"
      });

      tl.from(content, {
        duration: 1,
        opacity: 0,
        y: -20,
        rotationX: 5,
        skewX: "15deg",
      }).call(() => {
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
        closingText.hidden = true;
        wishBtn.hidden = true;
        wishForm.hidden = false;
        if (mascotBubble) {
          mascotBubble.hidden = true;
          mascotBubble.textContent = "Tuliskan harapanmu untuk tahun ini! ✨";
        }
        wishInput.focus();
      });

      wishInput.addEventListener("input", () => {
        wishInput.setCustomValidity("");
        wishError.textContent = "";
      });

      wishForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const wish = wishInput.value.trim();
        if (!wish) {
          wishInput.setCustomValidity("Tulis harapanmu terlebih dahulu.");
          wishInput.reportValidity();
          return;
        }

        wishInput.setCustomValidity("");
        try {
          localStorage.setItem(wishStorageKey, wish);
        } catch (error) {
          console.error("Could not save the wish in this browser.", error);
          wishError.textContent = "Harapan belum bisa disimpan di browser ini. Coba lagi.";
          return;
        }

        wishForm.hidden = true;
        wishResult.textContent = `“${wish}”`;
        wishResult.hidden = false;
        if (mascotBubble) {
          mascotBubble.hidden = false;
        }
        document.dispatchEvent(new CustomEvent("newyear:wish-fulfilled"));
        if (mascotBubble) {
          mascotBubble.textContent = "Semoga harapanmu terwujud! ✨";
          gsap.killTweensOf(mascotBubble);
          gsap.fromTo(
            mascotBubble,
            { opacity: 0, y: 6 },
            { opacity: 1, y: 0, duration: 0.35 }
          );
        }

        gsap.timeline()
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