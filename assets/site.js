/* WavWiz: phone menu and donation address copying. */
(() => {
  "use strict";
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  function setNav(open) {
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  navToggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setNav(false); navToggle.focus(); }
  });
  document.addEventListener("click", (e) => {
    if (nav.classList.contains("is-open") && !header.contains(e.target)) setNav(false);
  });
  const desktop = window.matchMedia("(min-width: 981px)");
  desktop.addEventListener("change", (e) => { if (e.matches) setNav(false); });

  document.querySelectorAll(".coin .copy").forEach((btn) => {
    const addrEl = btn.closest(".coin").querySelector("code");
    btn.addEventListener("click", async () => {
      const addr = addrEl.textContent.trim();
      let ok = false;
      try {
        if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(addr); ok = true; }
      } catch (e) { ok = false; }
      if (!ok) {
        const ta = document.createElement("textarea");
        ta.value = addr; ta.setAttribute("readonly", "");
        ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        ta.remove(); btn.focus({ preventScroll: true });
      }
      btn.textContent = ok ? "Copied!" : "Press Ctrl+C to copy";
      if (!ok) {
        const range = document.createRange(); range.selectNodeContents(addrEl);
        const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
      }
      clearTimeout(btn._t);
      btn._t = setTimeout(() => { btn.textContent = "Copy address"; }, 1800);
    });
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); btn.click(); }
    });
  });
})();
