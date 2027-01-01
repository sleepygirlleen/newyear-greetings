(function () {
  window.Components = window.Components || {};

  window.Components.game = {
    interactive: true,

    render(container, section) {
      const div = document.createElement("div");
      div.className = "section section-game";
      div._gameTarget = section.target || 5;
      div._gameDuration = section.duration || 15;
      div.innerHTML = `
        <div class="game-panel">
          <h2 class="game-title">Bantu kucing menangkap bintang!</h2>
          <p class="game-instructions">
            Tangkap ${div._gameTarget} bintang
          </p>
          <p class="game-score" aria-live="polite" hidden></p>
          <p class="game-message" aria-live="polite" hidden></p>
          <button class="game-control" type="button" hidden></button>
        </div>
        <div class="game-arena" aria-label="Area permainan">
          <button class="game-star" type="button" aria-label="Tangkap bintang" hidden>✦</button>
        </div>
      `;
      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      const target = el._gameTarget;
      const duration = el._gameDuration;
      const arena = el.querySelector(".game-arena");
      const title = el.querySelector(".game-title");
      const instructions = el.querySelector(".game-instructions");
      const star = el.querySelector(".game-star");
      const score = el.querySelector(".game-score");
      const message = el.querySelector(".game-message");
      const control = el.querySelector(".game-control");

      let captured = 0;
      let seconds = duration;
      let playing = false;
      let timerId;
      let spawnId;
      let starTween;

      function updateScore() {
        score.textContent = `Bintang: ${captured}/${target} · Waktu: ${seconds} detik`;
      }

      function clearTimers() {
        window.clearInterval(timerId);
        window.clearTimeout(spawnId);
        if (starTween) starTween.kill();
      }

      function endGame(won) {
        playing = false;
        clearTimers();
        star.hidden = true;
        if (won) {
          message.textContent = "Berhasil! Semua bintang tertangkap ✨";
          control.textContent = "Lanjut →";
        } else {
          message.textContent = "Yah, bintangnya terlewat. Coba lagi yuk.";
          control.textContent = "Coba lagi";
          document.dispatchEvent(new CustomEvent("newyear:game-over"));
        }
        control.hidden = false;
      }

      function spawnStar() {
        if (!playing) return;

        const starSize = 64;
        const maxLeft = Math.max(0, arena.clientWidth - starSize);
        star.style.left = `${Math.random() * maxLeft}px`;
        star.hidden = false;
        starTween = gsap.fromTo(
          star,
          { y: -starSize, rotation: -35, opacity: 0 },
          {
            y: arena.clientHeight + starSize,
            rotation: 325,
            opacity: 1,
            duration: 2.4,
            ease: "none",
            onComplete: () => {
              if (!playing) return;
              star.hidden = true;
              spawnId = window.setTimeout(spawnStar, 160);
            },
          }
        );
      }

      function startGame() {
        clearTimers();
        playing = true;
        captured = 0;
        seconds = duration;
        control.hidden = true;
        el.classList.add("is-playing");
        title.hidden = true;
        instructions.hidden = true;
        score.hidden = false;
        message.hidden = false;
        message.textContent = "Tangkap bintangnya sebelum jatuh!";
        document.dispatchEvent(new CustomEvent("newyear:game-start"));
        updateScore();
        spawnStar();

        timerId = window.setInterval(() => {
          seconds -= 1;
          updateScore();
          if (seconds <= 0) endGame(false);
        }, 1000);
      }

      tl.from(title, {
        opacity: 0,
        y: 14,
        duration: 0.45,
        ease: "power2.out",
      }).from(instructions, {
        opacity: 0,
        y: 12,
        duration: 0.4,
        ease: "power2.out",
      }, "+=0.15").to({}, {
        duration: 5.5,
      }).call(startGame);

      function catchStar() {
        if (!playing) return;
        captured += 1;
        starTween.kill();
        star.hidden = true;
        updateScore();

        if (captured >= target) {
          endGame(true);
        } else {
          spawnId = window.setTimeout(spawnStar, 160);
        }
      }

      let lastPointerActivation = 0;
      star.addEventListener("pointerdown", (event) => {
        if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
        event.preventDefault();
        lastPointerActivation = Date.now();
        catchStar();
      });

      star.addEventListener("click", (event) => {
        if (event.detail === 0 || Date.now() - lastPointerActivation > 800) {
          catchStar();
        }
      });

      control.addEventListener("click", () => {
        if (playing) return;
        if (captured >= target) {
          if (el._continue) el._continue();
          return;
        }
        startGame();
      });
    },
  };
})();
