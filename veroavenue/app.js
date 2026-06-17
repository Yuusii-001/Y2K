// VERO AVENUE — Interaktionen
(() => {
  "use strict";
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- Jahr im Footer ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Countdown (rollt bei 0 wieder an) ---------- */
  const cd = { d: $("#cdD"), h: $("#cdH"), m: $("#cdM"), s: $("#cdS") };
  if (cd.s) {
    const pad = (n) => String(n).padStart(2, "0");
    // Zielzeitpunkt: ~2 Tage in die Zukunft, persistiert pro Browser
    let target = Number(localStorage.getItem("va_sale_end"));
    const now = Date.now();
    if (!target || target < now) {
      target = now + (2 * 24 * 3600 + 5 * 3600 + 10 * 60 + 57) * 1000;
      localStorage.setItem("va_sale_end", String(target));
    }
    const tick = () => {
      let diff = Math.max(0, Math.floor((target - Date.now()) / 1000));
      if (diff === 0) {
        target = Date.now() + 2 * 24 * 3600 * 1000;
        localStorage.setItem("va_sale_end", String(target));
        diff = 2 * 24 * 3600;
      }
      cd.d.textContent = pad(Math.floor(diff / 86400));
      cd.h.textContent = pad(Math.floor((diff % 86400) / 3600));
      cd.m.textContent = pad(Math.floor((diff % 3600) / 60));
      cd.s.textContent = pad(diff % 60);
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Mobiles Menü ---------- */
  const burger = $("#burger");
  const menu = $("#mobileMenu");
  if (burger && menu) {
    const toggle = (open) => {
      burger.classList.toggle("open", open);
      menu.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
    };
    burger.addEventListener("click", () => toggle(!menu.classList.contains("open")));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => toggle(false)));
  }

  /* ---------- Toast ---------- */
  const toast = $("#toast");
  let toastT;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove("show"), 2400);
  };

  /* ---------- Warenkorb ---------- */
  const countEl = $("#cartCount");
  let cart = 0;
  const fmt = (n) => n.toFixed(2).replace(".", ",") + " €";
  $$(".add").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");
      const name = card?.dataset.name || "Artikel";
      const price = Number(card?.dataset.price || 0);
      const variant = card?.dataset.variant;
      cart += 1;
      if (countEl) countEl.textContent = String(cart);
      const label = variant ? `${name} · ${variant}` : name;
      showToast(`✓ ${label} hinzugefügt — ${fmt(price)}`);
    });
  });

  /* ---------- Schmuck-Farbvarianten ---------- */
  $$(".card-jewel").forEach((card) => {
    const svg = $(".bracelet-svg", card);
    $$(".sw", card).forEach((sw) => {
      sw.addEventListener("click", () => {
        $$(".sw", card).forEach((x) => x.classList.remove("active"));
        sw.classList.add("active");
        card.dataset.variant = sw.dataset.variant;
        if (svg) svg.classList.toggle("bracelet-white", sw.classList.contains("sw-white"));
      });
    });
  });

  /* ---------- Bracelet-SVG aufbauen (Blütenring) ---------- */
  const braceletSym = $("#bracelet .flowers");
  if (braceletSym) {
    const cx = 110, cy = 110, ringR = 72, count = 11;
    let markup = "";
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2;
      const x = cx + Math.cos(ang) * ringR;
      const y = cy + Math.sin(ang) * ringR;
      const rot = (ang * 180) / Math.PI + 90;
      markup += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})">`;
      // vier Blütenblätter
      for (let p = 0; p < 4; p++) {
        markup += `<ellipse cx="0" cy="-7" rx="4" ry="8" fill="currentColor" transform="rotate(${p * 90})" opacity="0.9"/>`;
      }
      markup += `<circle cx="0" cy="0" r="3" fill="#ffffff"/></g>`;
    }
    braceletSym.innerHTML = markup;
  }

  /* ---------- Karussell „Find your perfect fit" ---------- */
  const carWatch = $("#carWatch");
  const dotsWrap = $("#carDots");
  if (carWatch && dotsWrap) {
    const styles = ["", "watch-blue", "watch-green watch-iced", "watch-pink watch-iced", "watch-dark"];
    let idx = 0;
    dotsWrap.innerHTML = styles.map((_, i) => `<button aria-label="Variante ${i + 1}"></button>`).join("");
    const dots = $$("button", dotsWrap);
    const render = () => {
      carWatch.setAttribute("class", "watch-svg car-watch " + styles[idx]);
      dots.forEach((d, i) => d.classList.toggle("active", i === idx));
    };
    const go = (n) => { idx = (n + styles.length) % styles.length; render(); };
    $("#carPrev")?.addEventListener("click", () => go(idx - 1));
    $("#carNext")?.addEventListener("click", () => go(idx + 1));
    dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
    render();
    let auto = setInterval(() => go(idx + 1), 3500);
    $(".carousel")?.addEventListener("pointerenter", () => clearInterval(auto));
    $(".carousel")?.addEventListener("pointerleave", () => { auto = setInterval(() => go(idx + 1), 3500); });
  }

  /* ---------- Newsletter ---------- */
  const form = $("#newsForm");
  if (form) {
    const note = $("#newsNote");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = $("#email").value.trim();
      const ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
      if (!ok) { note.style.color = "#ff9b9b"; note.textContent = "Bitte gib eine gültige E-Mail-Adresse ein."; return; }
      note.style.color = "#9bd6a6";
      note.textContent = "Geschafft! Dein Code Y2K2026 wartet im Postfach. ✓";
      form.reset();
    });
  }

  /* ---------- Reveal beim Scrollen ---------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
})();
