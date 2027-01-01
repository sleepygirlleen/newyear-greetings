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

            <p class="wish-error" role="status" aria-live="polite"></p>
            <button class="wish-submit" type="submit">Simpan harapan ✨</button>
          </form>
          <p class="wish-result" hidden></p>
          <button class="wish-download" type="button" hidden>Unduh harapan sebagai PNG</button>
          <p class="wish-download-error" role="status" aria-live="polite" hidden></p>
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
      const wishDownload = el.querySelector(".wish-download");
      const wishDownloadError = el.querySelector(".wish-download-error");
      const replay = el.querySelector(".replay-btn");
      const mascotBubble = document.querySelector(".mascot-bubble");
      const wishStorageKey = "happybirthday:new-year:wish";
      let savedWish = null;

      try {
        savedWish = localStorage.getItem(wishStorageKey);
      } catch (error) {
        console.error("Could not load the wish from this browser.", error);
        wishError.textContent = "Harapan tersimpan belum bisa dimuat di browser ini.";
      }

      if (savedWish) {
        closingText.hidden = true;
        wishBtn.hidden = true;
        wishResult.textContent = `“${savedWish}”`;
        wishResult.hidden = false;
        wishDownload.hidden = false;
      }

      gsap.set(replay, {
        opacity: savedWish ? 1 : 0,
        pointerEvents: savedWish ? "auto" : "none"
      });

      tl.from(content, {
        duration: 1,
        opacity: 0,
        y: -20,
        rotationX: 5,
        skewX: "15deg",
      }).call(() => {
        if (mascotBubble) {
          mascotBubble.textContent = savedWish
            ? "Semoga harapanmu terwujud! ✨"
            : "Yuk, buat satu harapan! ✨";
          gsap.killTweensOf(mascotBubble);
          gsap.fromTo(
            mascotBubble,
            { opacity: 0, y: 6 },
            { opacity: 1, y: 0, duration: 0.35 }
          );
        }
        if (savedWish) {
          document.dispatchEvent(new CustomEvent("newyear:wish-fulfilled"));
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

      function wrapWishText(context, text, maxWidth) {
        const lines = [];
        const paragraphs = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);

        paragraphs.forEach((paragraph) => {
          let line = "";
          paragraph.split(/\s+/).forEach((word) => {
            const candidate = line ? `${line} ${word}` : word;
            if (context.measureText(candidate).width <= maxWidth) {
              line = candidate;
              return;
            }

            if (line) lines.push(line);
            let chunk = "";
            for (const character of word) {
              if (chunk && context.measureText(chunk + character).width > maxWidth) {
                lines.push(chunk);
                chunk = character;
              } else {
                chunk += character;
              }
            }
            line = chunk;
          });
          if (line) lines.push(line);
        });

        return lines.length ? lines : [text];
      }

      function createWishPng(wish) {
        const canvas = document.createElement("canvas");
        const width = 1200;
        const height = 630;
        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");
        if (!context) {
          throw new Error("The browser does not support 2D canvas.");
        }

        const background = context.createLinearGradient(0, 0, width, height);
        background.addColorStop(0, "#07111f");
        background.addColorStop(1, "#132a43");
        context.fillStyle = background;
        context.fillRect(0, 0, width, height);

        context.beginPath();
        context.moveTo(78, 48);
        context.lineTo(1122, 48);
        context.quadraticCurveTo(1152, 48, 1152, 78);
        context.lineTo(1152, 552);
        context.quadraticCurveTo(1152, 582, 1122, 582);
        context.lineTo(78, 582);
        context.quadraticCurveTo(48, 582, 48, 552);
        context.lineTo(48, 78);
        context.quadraticCurveTo(48, 48, 78, 48);
        context.strokeStyle = "rgba(247, 215, 122, 0.6)";
        context.lineWidth = 2;
        context.stroke();

        context.fillStyle = "rgba(247, 215, 122, 0.7)";
        [[130, 145], [1070, 150], [130, 490], [1070, 490]].forEach(([x, y]) => {
          context.beginPath();
          context.arc(x, y, 4, 0, Math.PI * 2);
          context.fill();
        });

        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillStyle = "#69c8ff";
        context.font = "600 28px Poppins, sans-serif";
        context.fillText("HARAPAN TAHUN BARU", width / 2, 158);

        let fontSize = 50;
        let lines;
        do {
          context.font = `500 ${fontSize}px Poppins, sans-serif`;
          lines = wrapWishText(context, wish, 920);
          if (lines.length <= 6 || fontSize <= 32) break;
          fontSize -= 2;
        } while (fontSize >= 32);

        const lineHeight = fontSize * 1.35;
        const firstLineY = 350 - ((lines.length - 1) * lineHeight) / 2;
        context.fillStyle = "#f8fafc";
        context.font = `500 ${fontSize}px Poppins, sans-serif`;
        lines.forEach((line, index) => {
          context.fillText(line, width / 2, firstLineY + index * lineHeight, 920);
        });

        return canvas.toDataURL("image/png");
      }

      wishDownload.addEventListener("click", () => {
        wishDownloadError.hidden = true;
        wishDownloadError.textContent = "";

        if (!savedWish) {
          const error = new Error("There is no saved wish to download.");
          console.error("Could not create the wish image.", error);
          wishDownloadError.textContent = "Harapan belum tersedia untuk diunduh.";
          wishDownloadError.hidden = false;
          return;
        }

        try {
          const downloadLink = document.createElement("a");
          downloadLink.href = createWishPng(savedWish);
          downloadLink.download = "harapan-tahun-baru.png";
          document.body.appendChild(downloadLink);
          downloadLink.click();
          downloadLink.remove();
        } catch (error) {
          console.error("Could not create the wish image.", error);
          wishDownloadError.textContent = "PNG belum bisa dibuat di browser ini. Coba lagi.";
          wishDownloadError.hidden = false;
        }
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
          savedWish = wish;
        } catch (error) {
          console.error("Could not save the wish in this browser.", error);
          wishError.textContent = "Harapan belum bisa disimpan di browser ini. Coba lagi.";
          return;
        }

        wishForm.hidden = true;
        wishResult.textContent = `“${wish}”`;
        wishResult.hidden = false;
        wishDownload.hidden = false;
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