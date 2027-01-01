(function () {
  window.Components = window.Components || {};

  window.Components.shootingstars = {
    render(container, section) {
      const div = document.createElement("div");
      div.className = "section section-shootingstars";
      div.innerHTML = `
        <div class="meteor-field" aria-hidden="true">
          <span class="meteor meteor-one"></span>
          <span class="meteor meteor-two"></span>
          <span class="meteor meteor-three"></span>
        </div>
        <div class="shootingstars-content">
          <p class="shootingstars-text">
            ${section.text || "Ada bintang jatuh, ayo kita buat harapan untuk tahun ini"}
          </p>
        </div>
      `;
      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      const content = el.querySelector(".shootingstars-content");
      const meteors = el.querySelectorAll(".meteor");

      tl.from(content, {
        duration: 0.8,
        opacity: 0,
        y: 14,
        ease: "power2.out",
      }).call(() => {
        meteors.forEach((meteor) => {
          meteor.classList.add("is-moving");
        });
      }).to({}, { duration: 5 })
        .to(content, {
          duration: 0.4,
          opacity: 0,
          y: -10,
          ease: "power2.in",
        }).call(() => {
          meteors.forEach((meteor) => {
            meteor.classList.remove("is-moving");
          });
        });
    },
  };
})();
