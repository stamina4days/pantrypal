"use strict";
/* Benji's cutscenes: short animated scenes for the big moments.
     rescue  your first rescue: Benji swings in with a cape and saves the food from the trash
     goal    this week's goal: coins rain into the jar until it overflows
     streak  7, 30, and 100 days in a row: a row of flames lights up and Benji takes the trophy
     hat     a new hat: a fashion show on a runway, with spotlights and camera flashes
     recap   Sunday: the curtains open on Benji's easel with your week's savings
   One plays at a time; others wait their turn. Tap Skip (or press Escape) to jump to the end.
   If the phone is set to reduce motion, each one shows its last frame with a gentle fade.
   Every scene you've seen can be watched again from Benji's movies (Settings, Search, or #/movies). */
const Scenes = (() => {
  const queue = [];
  let playing = null;
  const isCalm = () => typeof Motion !== "undefined" && Motion.calm ? Motion.calm()
    : !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const snd = n => { if (typeof sfx === "function") sfx(n); };
  const icon = n => `<svg class="ic" aria-hidden="true"><use href="img/icons/ui/${n}.svg#i"/></svg>`;
  const coinSvg = (size = 30) => `<svg class="cs-coin-svg" width="${size}" height="${size}" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="13" fill="#F4C542" stroke="#6E4A10" stroke-width="2.5"/><circle cx="15" cy="15" r="8.5" fill="none" stroke="#C9971F" stroke-width="1.5"/><text x="15" y="20" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="13" fill="#6E4A10">$</text></svg>`;
  const flameSvg = (size = 34) => `<svg class="cs-flame-svg" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-7 0 2 1 3 2 3 0-3-1-5 1-8z" fill="#F08A24" stroke="#7A3A10" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 13c1 1.5 2.5 2.5 2.5 4.2a2.5 2.5 0 0 1-5 0c0-1.4 1-2.2 1.6-3.2.2.8.5 1.2.9 1.2 0-.8-.2-1.4 0-2.2z" fill="#FFD23F"/></svg>`;
  const trophySvg = `<svg class="cs-trophy-svg" width="74" height="80" viewBox="0 0 74 80" aria-hidden="true"><path d="M18 6h38v14c0 14-8 24-19 24S18 34 18 20z" fill="#F4C542" stroke="#6E4A10" stroke-width="3" stroke-linejoin="round"/><path d="M18 12H6c0 12 6 18 14 18M56 12h12c0 12-6 18-14 18" fill="none" stroke="#6E4A10" stroke-width="3"/><path d="M33 44h8v12h-8z" fill="#E0A92E" stroke="#6E4A10" stroke-width="3"/><rect x="20" y="56" width="34" height="12" rx="3" fill="#8E5D32" stroke="#3A2818" stroke-width="3"/><path d="M26 14q4 10 10 12" stroke="#FFF3C4" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  const trashSvg = `<svg class="cs-trash-svg" width="86" height="104" viewBox="0 0 86 104" aria-hidden="true"><path d="M10 26h66l-7 74H17z" fill="#8E9AA2" stroke="#3E464C" stroke-width="3.5" stroke-linejoin="round"/><path d="M27 38v52M43 38v52M59 38v52" stroke="#6C777E" stroke-width="3" stroke-linecap="round"/></svg>`;
  const lidSvg = `<svg class="cs-lid-svg" width="96" height="22" viewBox="0 0 96 22" aria-hidden="true"><rect x="3" y="8" width="90" height="11" rx="4" fill="#A3ADB3" stroke="#3E464C" stroke-width="3.5"/><rect x="38" y="2" width="20" height="8" rx="3" fill="#A3ADB3" stroke="#3E464C" stroke-width="3"/></svg>`;
  const jarSvg = `<svg class="cs-jar-svg" viewBox="0 0 160 200" aria-hidden="true"><rect x="38" y="2" width="84" height="22" rx="6" fill="#B9AF9F" stroke="#5A4A36" stroke-width="4"/><path d="M30 30h100q8 0 8 10v140q0 16-16 16H38q-16 0-16-16V40q0-10 8-10z" fill="rgba(223,241,250,.35)" stroke="#8CCBE8" stroke-width="6"/><path d="M40 52v110" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity=".55"/></svg>`;
  const cape = `<svg class="cs-cape" viewBox="0 0 120 150" aria-hidden="true"><path d="M48 8 Q20 60 6 140 Q60 120 114 140 Q100 60 72 8z" fill="#E5482F" stroke="#7A1E10" stroke-width="4" stroke-linejoin="round"/></svg>`;

  /* ---------- the five scenes ---------- */
  const SCENES = {
    rescue: {
      title: "Benji's first rescue",
      locked: "Use a food in its last 3 days.",
      sample: () => ({ food: "Bananas", value: 1.25 }),
      build(c, d) {
        const food = d.food || "Bananas";
        c.set(`<div class="cs-scene cs-rescue">
            <span class="cs-floor"></span>
            <div class="cs-trash">${trashSvg}<span class="cs-lid">${lidSvg}</span></div>
            <div class="cs-food cs-teeter">${foodArt(food, null, "cs-food-art")}<span class="cs-sweat"></span></div>
            <div class="cs-hero">${cape}<span class="cs-hero-benji">${palSVG("proud", 110, { pose: "point" })}</span></div>
            <span class="cs-stamp">${esc(t("Rescued!"))}</span>
          </div>`);
        const hero = c.q(".cs-hero"), item = c.q(".cs-food"), lid = c.q(".cs-lid"), stage = c.stage;
        if (c.calm) {
          hero.classList.add("cs-landed"); item.classList.add("cs-held"); c.q(".cs-stamp").classList.add("cs-on");
          return c.done(t("Your first rescue! You used your {food} just in time.", { food: food.toLowerCase() }), d.value >= .5 ? t("About {money} stayed in your pocket.", { money: fmtMoney(d.value) }) : "");
        }
        c.say(t("Oh no! Look what's about to go in the trash: your {food}!", { food: food.toLowerCase() }));
        c.at(1500, () => {
          snd("whoosh");
          const W = stage.clientWidth, H = stage.clientHeight;
          c.anim(hero, [
            { transform: `translate(${-W * .55}px, ${-H * .55}px) rotate(-40deg)`, easing: "cubic-bezier(.3,.2,.5,1)" },
            { transform: `translate(${W * .02}px, ${-H * .05}px) rotate(18deg)`, easing: "cubic-bezier(.4,0,.6,1)" },
            { transform: "translate(0, 0) rotate(0deg)" }
          ], { duration: 900, fill: "forwards" });
          hero.style.visibility = "visible";
        });
        c.at(2250, () => {
          // He grabs the food out of the air
          item.classList.remove("cs-teeter"); item.classList.add("cs-held"); snd("pop");
        });
        c.at(2500, () => { lid.classList.add("cs-shut"); snd("thunk"); });
        c.at(2900, () => { hero.classList.add("cs-landed"); c.q(".cs-stamp").classList.add("cs-on"); snd("thunk"); if (typeof buzz === "function") buzz([12, 40, 12]); });
        c.at(3200, () => {
          snd("cheer");
          if (d.value >= .5) c.coins(c.q(".cs-hero"), 5);
          c.done(t("Your first rescue! You used your {food} just in time.", { food: food.toLowerCase() }),
            d.value >= .5 ? t("About {money} stayed in your pocket.", { money: fmtMoney(d.value) }) : "");
        });
      }
    },

    goal: {
      title: "The jar fills up",
      locked: "Reach your savings goal for a week.",
      sample: () => ({ saved: 12, goal: 10 }),
      build(c, d) {
        const goal = d.goal || 10, saved = Math.max(goal, d.saved || goal);
        c.set(`<div class="cs-scene cs-goal">
            <span class="cs-floor"></span>
            <div class="cs-jar"><span class="cs-jar-fill"></span>${jarSvg}<span class="cs-jar-count">$0</span></div>
            <span class="cs-jar-benji">${palSVG("cheer", 96, { pose: "cheer" })}</span>
            <span class="cs-banner">${esc(t("Goal reached!"))}</span>
          </div>`);
        const fill = c.q(".cs-jar-fill"), count = c.q(".cs-jar-count"), jar = c.q(".cs-jar");
        const msg = t("You hit your {goal} goal this week!", { goal: "$" + goal }), sub = t("You saved {money} of food. That's real money that stayed in your pocket.", { money: fmtMoney(saved) });
        if (c.calm) {
          fill.style.height = "100%"; count.textContent = "$" + Math.floor(saved);
          c.q(".cs-jar-benji").classList.add("cs-up"); c.q(".cs-banner").classList.add("cs-on");
          return c.done(msg, sub);
        }
        c.say(t("Let's count this week's savings..."));
        const N = 14;
        for (let i = 0; i < N; i++) c.at(300 + i * 150, () => {
          const coin = c.add(`<span class="cs-drop">${coinSvg(28)}</span>`);
          const x = jar.offsetLeft + jar.offsetWidth * (.3 + Math.random() * .4);
          coin.style.left = x + "px";
          c.anim(coin, [{ transform: "translateY(-60px) rotate(0deg)", opacity: 1 },
            { transform: `translateY(${jar.offsetTop + jar.offsetHeight * .55}px) rotate(${Math.random() > .5 ? 300 : -300}deg)`, opacity: 1 },
            { transform: `translateY(${jar.offsetTop + jar.offsetHeight * .6}px) rotate(0deg)`, opacity: 0 }], { duration: 650, easing: "cubic-bezier(.5,0,.9,.6)", fill: "forwards" });
          c.at(600, () => {
            snd("tick");
            const p = Math.min(1, (i + 1) / N);
            fill.style.height = Math.round(p * 100) + "%";
            count.textContent = "$" + Math.floor(saved * p);
          });
        });
        c.at(300 + N * 150 + 500, () => {
          jar.classList.add("cs-overflow"); snd("ding");
          for (let k = 0; k < 8; k++) {
            const sp = c.add(`<span class="cs-spill" style="--dx:${(k % 2 ? 1 : -1) * (40 + k * 12)}px;--d:${k * 40}ms">${coinSvg(22)}</span>`);
            sp.style.left = (jar.offsetLeft + jar.offsetWidth / 2 - 11) + "px"; sp.style.top = (jar.offsetTop + 4) + "px";
          }
        });
        c.at(300 + N * 150 + 900, () => { c.q(".cs-jar-benji").classList.add("cs-up"); snd("whoosh"); });
        c.at(300 + N * 150 + 1400, () => { c.q(".cs-banner").classList.add("cs-on"); snd("cheer"); if (typeof confetti === "function") confetti(); c.done(msg, sub); });
      }
    },

    streak: {
      title: "The streak",
      locked: "Open Benji's Kitchen 7 days in a row.",
      sample: () => ({ n: 7 }),
      build(c, d) {
        const n = d.n || 7, show = Math.min(n, 10);
        c.set(`<div class="cs-scene cs-streak">
            <span class="cs-floor"></span>
            <div class="cs-count"><span class="cs-count-n">0</span><span class="cs-count-l">${esc(t("days in a row"))}</span></div>
            <div class="cs-flames">${Array.from({ length: show }, (_, i) => `<span class="cs-fl" style="--i:${i}">${flameSvg(30)}</span>`).join("")}</div>
            ${n >= 30 ? `<span class="cs-trophy">${trophySvg}</span>` : ""}
            <span class="cs-streak-benji">${palSVG("happy", 100, { pose: "wave" })}</span>
          </div>`);
        const num = c.q(".cs-count-n"), fl = [...c.stage.querySelectorAll(".cs-fl")], benji = c.q(".cs-streak-benji");
        const msg = n >= 100 ? t("100 days in a row! You're a Benji's Kitchen legend.") : n >= 30 ? t("30 days in a row! A whole month of saving food.") : t("7 days in a row! A whole week of checking your kitchen.");
        const sub = t("Your fridge thanks you. So does your wallet.");
        if (c.calm) {
          num.textContent = n; fl.forEach(f => f.classList.add("cs-lit"));
          benji.innerHTML = palSVG("cheer", 100, { pose: "cheer" });
          const tr = c.q(".cs-trophy"); if (tr) tr.classList.add("cs-on");
          return c.done(msg, sub);
        }
        c.say(t("Look how far you've come..."));
        const step = Math.min(260, 2200 / show);
        fl.forEach((f, i) => c.at(500 + i * step, () => {
          f.classList.add("cs-lit"); snd("pop");
          num.textContent = Math.round(n * (i + 1) / show);
          benji.style.left = `calc(${5 + ((i + 1) / show) * 60}% - 20px)`;
        }));
        const end = 500 + show * step;
        c.at(end + 200, () => { benji.innerHTML = palSVG("cheer", 100, { pose: "cheer" }); benji.classList.add("cs-jump"); snd("whoosh"); });
        c.at(end + 700, () => {
          const tr = c.q(".cs-trophy"); if (tr) { tr.classList.add("cs-on"); snd("thunk"); }
          c.q(".cs-count").classList.add("cs-big"); snd("cheer");
          if (typeof confetti === "function") confetti();
          c.done(msg, sub);
        });
      }
    },

    hat: {
      title: "The fashion show",
      locked: "Earn a badge that unlocks a hat.",
      sample: () => ({ id: "party" }),
      build(c, d) {
        const hat = typeof benjiHat === "function" ? benjiHat(d.id) : null;
        const name = hat ? t(hat.name) : t("New hat");
        c.set(`<div class="cs-scene cs-hat">
            <span class="cs-curtain"></span>
            <span class="cs-runway"></span>
            <span class="cs-spot cs-spot-l"></span><span class="cs-spot cs-spot-r"></span>
            <span class="cs-model">${palSVG("proud", 120, { pose: "rest", hat: d.id })}</span>
            <span class="cs-flashes"><i></i><i></i><i></i><i></i><i></i></span>
            <span class="cs-tag">${esc(name)}</span>
          </div>`);
        const model = c.q(".cs-model");
        const msg = t("Benji's new look: the {hat}!", { hat: name.toLowerCase() }), sub = t("Wear it now, or pick it later in Benji's hats.");
        const buttons = [{ label: t("Wear it now"), primary: true, run: () => { settings.benjiHat = d.id; saveSettings(); if (typeof renderAll === "function") renderAll(); toast(t("Benji's wearing the {hat}.", { hat: name.toLowerCase() })); } },
          { label: t("Not now") }];
        if (c.calm) {
          model.classList.add("cs-front"); model.innerHTML = palSVG("cheer", 120, { pose: "cheer", hat: d.id }); c.q(".cs-tag").classList.add("cs-on");
          return c.done(msg, sub, buttons);
        }
        c.say(t("Ladies and gentlemen, presenting..."));
        c.at(300, () => { c.stage.classList.add("cs-lights"); snd("click"); });
        c.at(900, () => { model.classList.add("cs-walk"); for (let i = 0; i < 5; i++) c.at(i * 300, () => snd("step")); });
        c.at(2500, () => {
          model.classList.remove("cs-walk"); model.classList.add("cs-front");
          model.innerHTML = palSVG("wink", 120, { pose: "point", hat: d.id }); snd("pop");
        });
        c.at(2800, () => { c.stage.classList.add("cs-flash"); for (let i = 0; i < 4; i++) c.at(i * 160, () => snd("click")); });
        c.at(3600, () => {
          model.innerHTML = palSVG("cheer", 120, { pose: "cheer", hat: d.id });
          c.q(".cs-tag").classList.add("cs-on"); snd("cheer");
          c.done(msg, sub, buttons);
        });
      }
    },

    recap: {
      title: "Sunday recap",
      locked: "Use Benji's Kitchen for a week.",
      sample: () => ({ saved: 18.4, used: 9, foods: ["apple", "carrot", "bread"] }),
      build(c, d) {
        const foods = (d.foods || []).slice(0, 3);
        c.set(`<div class="cs-scene cs-recap">
            <div class="cs-easel"><span class="cs-easel-legs"></span><div class="cs-board">
              <span class="cs-board-h">${esc(t("This week"))}</span>
              <span class="cs-board-n">$0</span>
              <span class="cs-board-s">${esc(tn(d.used || 0, "1 food saved", "{n} foods saved"))}</span>
              <span class="cs-board-foods">${foods.map(f => foodArt(f, null, "cs-bf")).join("")}</span>
            </div></div>
            <span class="cs-recap-benji">${palSVG("happy", 100, { pose: "point" })}</span>
            <span class="cs-drape cs-drape-l"></span><span class="cs-drape cs-drape-r"></span><span class="cs-valance"></span>
          </div>`);
        const nEl = c.q(".cs-board-n"), saved = d.saved || 0;
        const msg = saved >= 1 ? t("This week you saved about {money} of food!", { money: fmtMoney(saved) }) : t("Here's how your week went.");
        const sub = t("Want to see the whole week?");
        const buttons = [{ label: t("See my week"), primary: true, run: () => { if (typeof openRecap === "function") openRecap(); } }, { label: t("Later") }];
        if (c.calm) {
          c.stage.classList.add("cs-open"); nEl.textContent = fmtMoney(saved); c.q(".cs-board-foods").classList.add("cs-on");
          return c.done(msg, sub, buttons);
        }
        c.say(t("It's Sunday! Time for your week with Benji."));
        c.at(1200, () => { c.stage.classList.add("cs-open"); snd("whoosh"); });
        c.at(2100, () => {
          const t0 = performance.now(), dur = 1000;
          const tick = now => {
            if (c.over()) return;
            const p = Math.min(1, (now - t0) / dur);
            nEl.textContent = fmtMoney(saved * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(tick); else snd("ding");
          };
          requestAnimationFrame(tick);
        });
        c.at(3200, () => { c.q(".cs-board-foods").classList.add("cs-on"); snd("pop"); });
        c.at(3600, () => { c.q(".cs-recap-benji").innerHTML = palSVG("cheer", 100, { pose: "cheer" }); snd("cheer"); c.done(msg, sub, buttons); });
      }
    }
  };

  /* ---------- the player ---------- */
  function play(id, data, opts) {
    const sc = SCENES[id];
    if (!sc) return Promise.resolve();
    return new Promise(res => {
      queue.push({ id, data: data || sc.sample(), opts: opts || {}, res });
      if (!playing) next();
    });
  }
  function next() {
    const job = queue.shift();
    if (!job) { playing = null; return; }
    // Wait for the start screen, the intro, or the tour to finish first
    if (document.getElementById("splash") || document.querySelector(".in-replay") || document.body.classList.contains("touring")) {
      queue.unshift(job); playing = { waiting: true };
      setTimeout(() => { playing = null; next(); }, 1200);
      return;
    }
    run(job);
  }

  function run(job) {
    const sc = SCENES[job.id], calm = isCalm();
    const seen = settings.scenesSeen || (settings.scenesSeen = {});
    if (!job.opts.replay) { seen[job.id] = job.data; saveSettings(); }
    const timers = [], anims = [];
    let over = false, ended = false;
    const back = document.activeElement;
    const layer = document.createElement("div");
    layer.className = "cs-layer" + (calm ? " cs-calm" : "");
    layer.setAttribute("role", "dialog");
    layer.setAttribute("aria-modal", "true");
    layer.setAttribute("aria-label", t(sc.title));
    layer.innerHTML = `<div class="cs-frame"><div class="cs-stage"></div>
        <div class="cs-caption"><p class="cs-say" aria-live="polite"></p><p class="cs-sub"></p><div class="cs-btns"></div></div></div>
      <button type="button" class="cs-skip">${esc(t("Skip"))} ${icon("next")}</button>`;
    document.body.appendChild(layer);
    document.body.classList.add("cs-open-body");
    const stage = layer.querySelector(".cs-stage"), say = layer.querySelector(".cs-say"), sub = layer.querySelector(".cs-sub"), btns = layer.querySelector(".cs-btns");
    const skipBtn = layer.querySelector(".cs-skip");
    playing = job;

    const c = {
      calm, stage,
      q: sel => stage.querySelector(sel),
      set: html => { stage.innerHTML = html; },
      add: html => { stage.insertAdjacentHTML("beforeend", html); return stage.lastElementChild; },
      at: (ms, fn) => timers.push(setTimeout(() => { if (!over) fn(); }, ms)),
      anim: (el, k, o) => { const a = el.animate(k, o); anims.push(a); return a; },
      over: () => over,
      say: text => { say.textContent = text; if (typeof Motion !== "undefined" && Motion.say) Motion.say(say, text, { force: true }); },
      coins: (from, n) => {
        for (let i = 0; i < n; i++) {
          const cn = c.add(`<span class="cs-pop-coin" style="--dx:${(i - (n - 1) / 2) * 34}px;--d:${i * 70}ms">${coinSvg(26)}</span>`);
          cn.style.left = (from.offsetLeft + from.offsetWidth / 2 - 13) + "px";
          cn.style.top = (from.offsetTop + 10) + "px";
        }
      },
      /* The end of a scene: the message, a line under it, and its buttons (just "Nice!" by default) */
      done: (msg, line, buttons) => {
        if (ended) return;
        ended = true; over = true;
        timers.forEach(clearTimeout);
        skipBtn.remove();
        c.say(msg);
        sub.textContent = line || "";
        const list = buttons && buttons.length ? buttons : [{ label: t("Nice!"), primary: true }];
        btns.innerHTML = list.map((b, i) => `<button type="button" class="${b.primary ? "primary" : ""}" data-cs="${i}">${esc(b.label)}</button>`).join("");
        btns.querySelectorAll("[data-cs]").forEach(b => b.addEventListener("click", () => {
          const it = list[Number(b.dataset.cs)];
          close();
          if (it && it.run) setTimeout(it.run, 200);
        }));
        layer.classList.add("cs-ended");
        if (!(window.matchMedia && matchMedia("(pointer: coarse)").matches)) setTimeout(() => { const f = btns.querySelector("button"); if (f) f.focus(); }, 60);
      }
    };

    function finishNow() {
      // Skip: cancel what's moving and rebuild the scene's last frame
      over = true;
      timers.forEach(clearTimeout); timers.length = 0;
      anims.forEach(a => { try { a.cancel(); } catch (e) {} });
      if (ended) return;
      over = false;
      stage.innerHTML = "";
      sc.build(Object.assign({}, c, { calm: true }), job.data);
    }
    function close() {
      over = true;
      timers.forEach(clearTimeout);
      anims.forEach(a => { try { a.cancel(); } catch (e) {} });
      document.removeEventListener("keydown", onKey, true);
      layer.classList.add("cs-closing");
      setTimeout(() => {
        layer.remove();
        if (!document.querySelector(".cs-layer")) document.body.classList.remove("cs-open-body");
        if (back && back.focus && document.contains(back)) try { back.focus(); } catch (e) {}
        job.res();
        playing = null;
        setTimeout(next, 400);
      }, 260);
    }
    const onKey = e => {
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); ended ? close() : finishNow(); }
      if (e.key === "Tab") {
        const f = [...layer.querySelectorAll("button")];
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener("keydown", onKey, true);
    skipBtn.addEventListener("click", finishNow);
    if (!calm && !(window.matchMedia && matchMedia("(pointer: coarse)").matches)) setTimeout(() => skipBtn.focus(), 60);
    sc.build(c, job.data);
  }

  /* ---------- when each one plays ---------- */
  const busy = () => !!playing || queue.length > 0;
  /* Runs fn once no scene is playing, so other celebrations don't land on top of one */
  function whenIdle(fn) { if (!busy()) return fn(); setTimeout(() => whenIdle(fn), 500); }
  /* After Benji's Kitchen opens: a streak of 7, 30, or 100 gets its scene, once */
  function checkStreak() {
    const s = settings.streak || {};
    if (![7, 30, 100].includes(s.n) || settings.streakScene === s.n + ":" + s.last) return;
    settings.streakScene = s.n + ":" + s.last; saveSettings();
    play("streak", { n: s.n });
  }
  /* A food used in its last 3 days, for the very first time */
  function checkRescue(item, d) {
    if (d === null || d < 0 || d > 3 || (settings.scenesSeen || {}).rescue) return;
    const rescued = history.filter(e => e.outcome === "used" && e.d !== null && e.d >= 0 && e.d <= 3).length;
    if (rescued !== 1) return;
    play("rescue", { food: item.name, value: typeof foodValue === "function" ? foodValue(item) : 0 });
  }

  /* ---------- Benji's movies: watch any scene you've seen again ---------- */
  const MOVIES = [["intro", "How Benji opened his shop", "", "sun"], ["rescue"], ["goal"], ["streak"], ["hat"], ["recap"]];
  /* Watchable: the intro always, any scene you've seen, or all of them with the movies pass */
  const canWatch = id => id === "intro" || !!(settings.scenesSeen || {})[id] || (typeof ownsItem === "function" && ownsItem("movies"));
  function openMovies() {
    $("#mvList").innerHTML = MOVIES.map(([id, title, , ic]) => {
      const sc = SCENES[id];
      const open = canWatch(id);
      const name = title ? t(title) : t(sc.title);
      return `<li><button type="button" class="mv-row ${open ? "" : "locked"}" data-movie="${id}" ${open ? "" : 'aria-disabled="true"'}>
        <span class="mv-ic">${icon(open ? (ic || "star") : "lock")}</span>
        <span class="grow"><strong>${esc(name)}</strong><span class="small">${esc(open ? t("Tap to watch") : t(sc.locked))}</span></span></button></li>`;
    }).join("");
    if (!$("#moviesDialog").open) $("#moviesDialog").showModal();
  }
  function init() {
    document.addEventListener("click", e => {
      if (e.target.closest("[data-movies]")) { $$("dialog[open]").forEach(dl => dl.close()); openMovies(); return; }
      const b = e.target.closest("[data-movie]");
      if (!b) return;
      const id = b.dataset.movie, seen = settings.scenesSeen || {};
      if (!canWatch(id)) { toast(t(SCENES[id].locked)); sfx("tick"); return; }
      $("#moviesDialog").close();
      if (id === "intro") { if (typeof Intro !== "undefined") setTimeout(() => Intro.replay(), 250); return; }
      setTimeout(() => play(id, seen[id] || null, { replay: true }), 250);
    });
  }
  return { play, busy, whenIdle, checkStreak, checkRescue, openMovies, init };
})();
