(function () {
  window.Components = window.Components || {};

  window.Components.mascot = {
    overlay: true,

    render(container, section) {
      const div = document.createElement("div");
      div.className = "section section-mascot";
      div.dataset.pose = "idle";

      const cheerImage = section.cheerImage || "./img/new-year-cat-cheer.png";
      const poses = [
        { name: "idle", src: cheerImage },
        { name: "cheer", src: cheerImage },
        { name: "wish", src: section.wishImage || "./img/new-year-cat-wish.png" },
        { name: "chat", src: section.chatImage || "./img/new-year-cat-chat.png" },
        { name: "countdown", src: section.countdownImage || "./img/new-year-cat-countdown.png" },
        { name: "fulfilled", src: section.fulfilledImage || "./img/new-year-cat-fulfilled.png" },
        { name: "sad", src: section.sadImage || "./img/new-year-cat-sad.png" },
      ];

      div.innerHTML = `
        <div class="mascot-bubble" aria-live="polite">
          ${section.introText || "Selamat Tahun Baru! ✨"}
        </div>
        <div class="mascot-art" aria-hidden="true">
          ${poses.map((pose) => `
            <img
              class="mascot-image${pose.name === "idle" ? " is-active" : ""}"
              data-pose="${pose.name}"
              src="${pose.src}"
              alt=""
            >
          `).join("")}
        </div>
      `;
      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      const bubble = el.querySelector(".mascot-bubble");
      const art = el.querySelector(".mascot-art");
      const images = el.querySelectorAll(".mascot-image");
      const poseByScene = {
        greeting: "cheer",
        countdown: "countdown",
        paperconfetti: "cheer",
        announcement: "cheer",
        chatbox: "chat",
        game: "cheer",
        shootingstars: "wish",
        profile: "wish",
        fireworks: "cheer",
        confetti: "cheer",
        closing: "wish",
      };

      const setPose = (pose) => {
        if (el.dataset.pose === pose) return;

        el.dataset.pose = pose;
        images.forEach((image) => {
          image.classList.toggle("is-active", image.dataset.pose === pose);
        });

        const isCelebration = pose === "fulfilled";
        gsap.fromTo(
          art,
          { scale: isCelebration ? 0.78 : 0.94, rotation: isCelebration ? -7 : 0 },
          {
            scale: 1,
            rotation: 0,
            duration: isCelebration ? 0.55 : 0.3,
            ease: isCelebration ? "back.out(1.8)" : "back.out(1.7)",
            overwrite: "auto",
          }
        );
      };

      document.addEventListener("newyear:scene", (event) => {
        const pose = poseByScene[event.detail.type] || "idle";
        setPose(pose);
      });

      document.addEventListener("newyear:wish-fulfilled", () => {
        setPose("fulfilled");
      });

      document.addEventListener("newyear:game-start", () => {
        setPose("cheer");
      });

      document.addEventListener("newyear:game-over", () => {
        setPose("sad");
      });

      document.addEventListener("newyear:countdown", () => {
        gsap.fromTo(
          art,
          { scale: 1 },
          {
            scale: 1.12,
            duration: 0.16,
            repeat: 1,
            yoyo: true,
            ease: "power1.out",
            overwrite: "auto",
          }
        );
      });

      tl.call(() => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: "back.out(1.4)",
        });

        gsap.to(art, {
          y: -4,
          duration: 1.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.55,
        });

        gsap.to(bubble, {
          opacity: 1,
          y: 0,
          duration: 0.35,
          delay: 0.35,
          onComplete: () => {
            gsap.to(bubble, {
              opacity: 0,
              y: -5,
              duration: 0.3,
              delay: 4,
            });
          },
        });
      });
    },
  };
})();
