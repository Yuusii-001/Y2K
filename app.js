// CHRONO//Y2K — interactions
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // --- Quantity stepper ---
  const qtyInput = $("#qty");
  $$(".qty button").forEach((b) => {
    b.addEventListener("click", () => {
      const step = parseInt(b.dataset.q, 10);
      let v = parseInt(qtyInput.value, 10) + step;
      v = Math.max(1, Math.min(9, v));
      qtyInput.value = v;
    });
  });

  // --- Variant swatches ---
  $$(".variant").forEach((v) => {
    v.style.setProperty("--swatch", v.dataset.color);
    v.addEventListener("click", () => {
      $$(".variant").forEach((x) => x.classList.remove("active"));
      v.classList.add("active");
    });
  });

  // --- Add to cart toast ---
  const toast = $("#toast");
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 2400);
  };
  $("#addCart")?.addEventListener("click", () => {
    const q = qtyInput.value;
    const c = $(".variant.active")?.textContent.trim() || "Chrome";
    showToast(`✓ ${q}× CHRONO//Y2K (${c}) zum Warenkorb hinzugefügt`);
  });

  // --- Live LCD clock in the SVG hero watch ---
  const lcdTime = document.querySelector('.watch-svg text[font-size="68"]');
  const lcdDate = document.querySelector('.watch-svg text[font-size="22"]');
  if (lcdTime && lcdDate) {
    const tick = () => {
      const d = new Date();
      const pad = (n) => String(n).padStart(2, "0");
      lcdTime.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
      lcdDate.textContent = `${pad(d.getDate())}•${pad(d.getMonth() + 1)}•${d.getFullYear()}`;
    };
    tick();
    setInterval(tick, 1000);
  }

  // --- Smooth-scroll for nav links ---
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length > 1) {
        const t = $(id);
        if (t) {
          e.preventDefault();
          t.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });
})();
