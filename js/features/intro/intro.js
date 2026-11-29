"use strict";
/* The intro cutscene. The first time anyone opens Benji's Kitchen, it's night and the shop is shut. Benji walks up
   the street with a crate of groceries, snaps his fingers, and the shutter rolls up. The lamp, the sign, and the
   sun come on, Benji leaps into the shop window, and the food flies out of his crate onto the shelves.
   It plays on the real start screen, so it ends exactly where the terms notice begins.
   Skip it with the Skip button or Escape. If the phone is set to reduce motion, it's a short, calm fade instead.
   Watch it again from Settings, Search, or #/intro. */
const Intro = (() => {
  let running = null;
  const STATES = ["in-run", "in-night", "in-shut", "in-sign-off", "in-sign-on", "in-lamp-off", "in-empty", "in-away", "in-calm"];

  /* Plays on a shop front (the start screen, or the replay's copy of it). Resolves true if it was skipped. */
  function play(host) {
    if (running) return running;
    const calm = typeof Motion !== "undefined" && Motion.calm ? Motion.calm()
      : !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    const timers = [], anims = [], extras = [];
    const q = sel => host.querySelector(sel), qa = sel => [...host.querySelectorAll(sel)];
    const snd = n => { if (typeof sfx === "function") sfx(n); };
    const add = html => { host.insertAdjacentHTML("beforeend", html); const n = host.lastElementChild; extras.push(n); return n; };
    const icon = n => `<svg class="ic" aria-hidden="true"><use href="img/icons/ui/${n}.svg#i"/></svg>`;
    let done = false, resolve;
    running = new Promise(r => { resolve = r; });
    const at = (ms, fn) => timers.push(setTimeout(() => { if (!done) fn(); }, ms));
    const pose = (el, mood, p, size) => { if (el) el.innerHTML = palSVG(mood, size, { pose: p }); };

    const win = q(".sf-window"), shopBenji = q(".sm-benji");
    const shopBenjiWas = shopBenji ? shopBenji.innerHTML : "";
    host.scrollTop = 0;
    host.classList.add("in-run", "in-night", "in-shut", "in-sign-off", "in-lamp-off", "in-away");
    if (calm) host.classList.add("in-calm"); else host.classList.add("in-empty");

    // Night sky over the street, and the metal shutter over the shop window
    add(`<div class="in-sky" aria-hidden="true"><span class="in-dawn"></span></div>`);
    add(`<div class="in-glow" aria-hidden="true"></div>`);
    if (win) {
      const sh = document.createElement("div");
      sh.className = "in-shutter"; sh.setAttribute("aria-hidden", "true");
      sh.innerHTML = `<span class="in-closed">${esc(t("Closed"))}</span>`;
      win.appendChild(sh); extras.push(sh);
    }
    add(`<p class="sr-only" aria-live="polite">${esc(t("Benji opens up his shop for the day."))}</p>`);
    const skip = add(`<button type="button" class="in-skip">${esc(t("Skip"))} ${icon("next")}</button>`);
    skip.addEventListener("click", () => end(true));
    const onKey = e => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); end(true); } };
    document.addEventListener("keydown", onKey, true);
    if (!(window.matchMedia && matchMedia("(pointer: coarse)").matches)) setTimeout(() => skip.focus(), 60);

    function end(skipped) {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      anims.forEach(a => { try { a.cancel(); } catch (e) {} });
      document.removeEventListener("keydown", onKey, true);
      extras.forEach(n => n.remove());
      qa(".in-got").forEach(n => n.classList.remove("in-got"));
      if (shopBenji) shopBenji.innerHTML = shopBenjiWas;
      host.classList.remove(...STATES);
      host.classList.add("in-reveal");
      setTimeout(() => host.classList.remove("in-reveal"), 900);
      running = null;
      resolve(!!skipped);
    }

    if (calm) {
      // Reduce motion: the night lifts, the shutter fades away, and the lights come up, all at once
      at(500, () => { snd("click"); host.classList.remove("in-shut", "in-lamp-off", "in-night", "in-sign-off", "in-away"); });
      at(2300, () => end(false));
      return running;
    }

    /* ---------- Scene 1: Benji walks up the street at night, carrying a crate ---------- */
    const walk = add(`<div class="in-walk" aria-hidden="true"><div class="in-benji">${palSVG("happy", 84, { pose: "rest" })}</div>
      <img class="in-crate" src="img/illustrations/market-crate.svg" alt=""></div>`);
    const walker = walk.querySelector(".in-benji"), crate = walk.querySelector(".in-crate");
    const stopX = Math.round(host.clientWidth / 2 - 62);
    at(250, () => {
      walk.classList.add("in-walking");
      anims.push(walk.animate([{ transform: "translateX(-170px)" }, { transform: `translateX(${stopX}px)` }],
        { duration: 2400, easing: "cubic-bezier(.3,.2,.45,1)", fill: "forwards" }));
      for (let i = 0; i < 7; i++) at(i * 340, () => snd("step"));
    });

    /* ---------- Scene 2: he stops, sets the crate down, looks up, and snaps: the shutter rolls up ---------- */
    at(2700, () => {
      walk.classList.remove("in-walking");
      pose(walker, "surprised", "rest", 84);
      anims.push(crate.animate([{ transform: "none" }, { transform: "translate(18px, 26px)" }],
        { duration: 260, easing: "cubic-bezier(.5,0,.8,.6)", fill: "forwards" }));
      at(240, () => snd("thunk"));
    });
    at(3350, () => { pose(walker, "cheer", "cheer", 84); walker.classList.add("in-hop"); snd("pop"); });
    at(3500, () => { host.classList.remove("in-shut"); snd("rattle"); });

    /* ---------- Scene 3: the lamp clicks on, the sun comes up, and the sign lights ---------- */
    at(4450, () => { host.classList.remove("in-lamp-off", "in-night"); snd("click"); });
    at(5000, () => { host.classList.remove("in-sign-off"); host.classList.add("in-sign-on"); });
    at(5500, () => snd("ding"));

    /* ---------- Scene 4: Benji leaps up into the shop window ---------- */
    at(5900, () => {
      walker.classList.remove("in-hop");
      const from = walker.getBoundingClientRect(), to = shopBenji ? shopBenji.getBoundingClientRect() : from;
      const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
      const dy = (to.top + to.height / 2) - (from.top + from.height / 2);
      const s = shopBenji ? shopBenji.offsetWidth / walker.offsetWidth : 1;
      const peak = Math.min(dy, 0) - 110;
      snd("whoosh");
      anims.push(walker.animate([
        { transform: "translate(0, 0) scale(1) rotate(0deg)", easing: "cubic-bezier(.2,.6,.4,1)" },
        { transform: `translate(${dx * .55}px, ${peak}px) scale(${(1 + s) / 2}) rotate(200deg)`, easing: "cubic-bezier(.6,0,.8,.5)" },
        { transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(360deg)` }
      ], { duration: 820, fill: "forwards" }));
    });
    at(6720, () => {
      walker.style.visibility = "hidden";
      if (shopBenji) shopBenji.innerHTML = palSVG("proud", 132, { pose: "cheer" });
      host.classList.remove("in-away");
      snd("thunk");
    });

    /* ---------- Scene 5: the groceries fly out of the crate onto the shelves and into the crates ---------- */
    at(6950, () => {
      const src = crate.getBoundingClientRect();
      const sx = src.left + src.width / 2 - 15, sy = src.top + src.height * .3 - 15;
      qa(".sf-shelf img, .sf-crate img").forEach((img, i) => at(i * 110, () => {
        const r = img.getBoundingClientRect();
        const tx = r.left + r.width / 2 - 15, ty = r.top + r.height / 2 - 15;
        const fly = document.createElement("img");
        fly.className = "in-fly"; fly.src = img.src; fly.alt = ""; fly.setAttribute("aria-hidden", "true");
        host.appendChild(fly); extras.push(fly);
        const top = Math.min(sy, ty) - 70 - (i % 3) * 18;
        const a = fly.animate([
          { transform: `translate(${sx}px, ${sy}px) scale(.6) rotate(0deg)`, easing: "cubic-bezier(.2,.7,.4,1)" },
          { transform: `translate(${(sx + tx) / 2}px, ${top}px) scale(1.15) rotate(${i % 2 ? 160 : -160}deg)`, easing: "cubic-bezier(.6,0,.9,.5)" },
          { transform: `translate(${tx}px, ${ty}px) scale(1) rotate(${i % 2 ? 360 : -360}deg)` }
        ], { duration: 600, fill: "forwards" });
        anims.push(a);
        a.onfinish = () => { if (done) return; fly.remove(); img.classList.add("in-got"); snd("pop"); };
      }));
    });

    /* ---------- Scene 6: the crate's empty, and Benji takes a bow ---------- */
    at(8500, () => {
      anims.push(crate.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }));
      snd("cheer");
      if (typeof confetti === "function") confetti();
      if (shopBenji) { const p = shopBenji.querySelector(".pal"); if (p) p.classList.add("in-hop"); }
    });
    at(9600, () => end(false));
    return running;
  }

  /* Watch it again: the shop front over the app, the intro, Benji's hello, then back to the kitchen. */
  function replay() {
    if (running || document.getElementById("splash") || typeof Splash === "undefined" || !Splash.front) return;
    document.querySelectorAll("dialog[open]").forEach(d => d.close());
    const host = document.createElement("div");
    host.className = "splash menu shopfront in-replay";
    host.setAttribute("role", "dialog");
    host.setAttribute("aria-modal", "true");
    host.setAttribute("aria-label", t("The Benji's Kitchen intro"));
    host.innerHTML = `<div class="splash-awning" aria-hidden="true"></div>
      <div class="splash-stage">${Splash.front(t("Welcome back to my shop!")).replace(' id="smTitle"', "")}
        <div class="sm-menu sf-form"><button type="button" class="primary sm-go" data-in-close><span>${esc(t("Back to my kitchen"))}</span></button></div>
      </div><div class="sf-street" aria-hidden="true"></div>`;
    document.body.appendChild(host);
    const close = () => {
      if (host.classList.contains("done")) return;
      host.classList.add("done");
      setTimeout(() => host.remove(), 320);
      if (/^#\/?intro$/.test(location.hash) && typeof Router !== "undefined" && Router.go) Router.go("today");
    };
    host.querySelector("[data-in-close]").addEventListener("click", () => { if (typeof sfx === "function") sfx("pop"); close(); });
    host.addEventListener("keydown", e => { if (e.key === "Escape" && !running) close(); });
    play(host).then(() => {
      if (typeof Motion !== "undefined") Motion.greet(host.querySelector(".sm-benji .pal"), host.querySelector(".sm-hello"));
      const b = host.querySelector("[data-in-close]");
      if (b && !(window.matchMedia && matchMedia("(pointer: coarse)").matches)) b.focus();
    });
  }

  function init() {
    document.addEventListener("click", e => { if (e.target.closest("[data-intro]")) replay(); });
  }
  return { play, replay, init };
})();
