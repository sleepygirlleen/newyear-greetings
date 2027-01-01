(function () {
  window.Components = window.Components || {};

  window.Components.fireworks = {
    overlay: true,

    render(container, section) {
      const div = document.createElement("div");
      div.className = "section section-fireworks";

      const count = section.count || 20;
      const colors = ["#f7d77a", "#69c8ff", "#fff6bd", "#b9e7ff", "#d8b4fe", "#ffffff", "#f4b860"];
      const burstPoints = [
        { x: 24, y: 28 },
        { x: 76, y: 24 },
        { x: 51, y: 42 },
      ];
      const sparksPerBurst = Math.ceil(count / burstPoints.length);
      const radius = Math.min(window.innerWidth, window.innerHeight);

      for (let i = 0; i < count; i++) {
        const burstIndex = Math.floor(i / sparksPerBurst);
        const particleIndex = i % sparksPerBurst;
        const angle = (particleIndex / sparksPerBurst) * Math.PI * 2
          + (Math.random() - 0.5) * 0.2;
        const distance = radius * (0.12 + Math.random() * 0.1);
        const burst = burstPoints[burstIndex % burstPoints.length];
        const spark = document.createElement("div");
        spark.className = "firework-spark";
        spark.style.left = burst.x + "%";
        spark.style.top = burst.y + "%";
        spark.style.backgroundColor = colors[i % colors.length];
        spark.dataset.dx = String(Math.cos(angle) * distance);
        spark.dataset.dy = String(Math.sin(angle) * distance);
        spark.style.width = spark.style.height = (Math.random() * 3 + 3) + "px";
        div.appendChild(spark);
      }

      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      const sparks = el.querySelectorAll(".firework-spark");

      tl.fromTo(sparks,
        { scale: 0, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.3,
          stagger: { each: 0.015, from: "random" },
          ease: "back.out(2)",
        }
      )
      .to(sparks, {
        y: (_, spark) => Number(spark.dataset.dy),
        x: (_, spark) => Number(spark.dataset.dx),
        opacity: 0, scale: 0, duration: 1.2,
        stagger: { each: 0.015, from: "random" },
        ease: "power2.out",
      }, "+=0.5")
      .to(el, { opacity: 0, duration: 0.3 });
    },
  };
})();
