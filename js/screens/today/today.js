"use strict";
/* Today: the home screen, drawn as Benji's kitchen. The fridge holds the foods to eat first, tonight's
   recipe is on the chalkboard, the jar on the shelf fills as you save food, and Benji stands on the counter. */

function greeting() {
  const h = new Date().getHours();
  return h >= 5 && h < 12 ? t("Good morning") : h < 17 ? t("Good afternoon") : t("Good evening");
}

/* Benji's one short line for the day (at most one button). */
function palTodayHtml() {
  const dl = i => daysLeft(i.expires);
  if (!items.length) return palBubble("hungry", t("I'm empty and kind of hungry. Add what you bought, or show me what's in your kitchen!"),
    [{ attrs: 'data-pal="audit" class="primary"', label: t("Show Benji my kitchen") }, { attrs: 'data-pal="sample"', label: t("Try a sample kitchen") }]);
  if (hasSample()) return sampleBubbleHtml();
  const expired = items.filter(i => { const d = dl(i); return d !== null && d < 0; });
  if (expired.length) return palBubble("worried", tn(expired.length, "1 thing is past its date. Want me to clear it out?", "{n} things are past their date. Want me to clear them out?"),
    [{ attrs: 'data-toss="1" class="primary"', label: t("Clear them out") }]);
  const urgent = items.filter(i => { const d = dl(i); return d !== null && d >= 0 && d <= 1; }).sort((a, b) => dl(a) - dl(b));
  if (urgent.length) {
    const it = urgent[0];
    return palBubble("hungry", dl(it) === 0 ? t("Today's the last day for your {name}. The chalkboard has a recipe to save it.", { name: it.name.toLowerCase() })
      : t("Your {name} has one day left. The chalkboard has a recipe to save it.", { name: it.name.toLowerCase() }), []);
  }
  const fresh = settings.newStickers || [];
  if (fresh.length) return palBubble("cheer", tn(fresh.length, "You earned a new sticker for your book: {name}!", "You earned {n} new stickers for your book!", { name: stickerLabel(fresh[0]) }),
    [{ attrs: 'data-pal="stickers" class="primary"', label: t("See my stickers") }]);
  if (eveningDue()) return palBubble("wink", t("Got 10 seconds? Help me check what's still in the fridge."),
    [{ attrs: 'data-pal="evening" class="primary"', label: t("Quick check") }]);
  const savedWeek = history.filter(h => h.outcome === "used" && h.date >= addDaysFrom(todayStr(), -7)).length;
  if (settings.lastWin && Date.now() - settings.lastWin < 3 * 3600 * 1000 && savedWeek)
    return palBubble("proud", tn(savedWeek, "Look at you go! 1 thing saved from the trash this week.", "Look at you go! {n} things saved from the trash this week."), []);
  if (typeof palHatLine === "function" && oneNudge("hats", (settings.visits || 0) >= 6 && settings.visits % 10 === 6))
    return palBubble("wink", palYou(palHatLine()), [{ attrs: 'data-go-hats class="primary"', label: t("See my hats") }]);
  const day = Math.floor(Date.now() / 86400000);
  // Only say everything's fresh when nothing is close to its date
  const allFresh = !items.some(i => { const d = dl(i); return d !== null && d <= 3; });
  const lines = [palYou(palDaily(palTimeOfDay())), palYou(palDaily(palSeason())), allFresh ? t("Everything in here is fresh and happy.") : palYou(palDaily(palTimeOfDay()))];
  return palBubble(day % 2 ? "wink" : "happy", lines[day % lines.length] || lines[0], []);
}

function renderToday() {
  const box = $("#todayUseFirst"); if (!box) return;
  // Add food sits on the kitchen floor and stays in view just above the tabs
  const bar = $(".tabbar");
  if (bar && bar.offsetHeight) document.documentElement.style.setProperty("--tabbar-h", bar.offsetHeight + "px");
  // The fridge: the three foods to eat first, as magnets with how long each one has
  const sortKey = i => { const d = daysLeft(i.expires); return d === null ? 99999 : d; };
  const first = items.filter(i => i.expires).slice().sort((a, b) => sortKey(a) - sortKey(b) || a.name.localeCompare(b.name)).slice(0, 3);
  box.innerHTML = first.map(i => {
    const d = daysLeft(i.expires), lab = expiryLabel(d);
    return `<li><a class="k-magnet" href="#/food/${esc(i.id)}" aria-label="${esc(i.name + ", " + friendlyWhen(i.expires))}">${foodArt(i.name, i, "k-mag-art")}
      <span class="k-when ${lab.cls}">${esc(d !== null && d < 0 ? t("past") : d === 1 ? t("1 day") : shortLeft(d))}</span></a></li>`;
  }).join("");
  // What can I cook? The big button, with how many recipes need nothing from the store
  const cc = $("#todayCanCookSub");
  if (cc) {
    const n = cookNowCount();
    cc.textContent = !items.length ? t("Add your food and I'll find recipes")
      : n ? tn(n, "1 recipe with nothing to buy", "{n} recipes with nothing to buy") : t("Recipes that need just one thing");
  }
  $("#todayAllFood").textContent = items.length ? tn(items.length, "All 1 food", "All {n} foods") : t("Empty! Fill me up");

  // The jar on the shelf fills toward this week's savings goal
  const saved = weekSaved(), goal = weekGoal();
  const fill = Math.min(100, Math.round(saved / goal * 100));
  const jar = $("#todayJar");
  const dollars = "$" + Math.floor(saved);
  jar.classList.toggle("has-new", !!(settings.newStickers || []).length);
  jar.setAttribute("aria-label", t("Your jar: {saved} of your {goal} goal this week. Tap for your sticker book.", { saved: fmtMoney(saved), goal: fmtMoney(goal) }));
  jar.innerHTML = `<span class="k-lid" aria-hidden="true"></span><span class="k-glass" aria-hidden="true"><span class="k-fill" style="height:${fill}%"></span><span class="k-count">${esc(dollars)}</span></span>
    <span class="k-label">${esc(t("of {goal}", { goal: "$" + goal }))}</span>`;
  renderStreak();
  goalCheer();

  // The hat on the peg is the one Benji wears, or the hat for the season
  const ha = $("#todayHatArt");
  if (ha && typeof palOutfit === "function") {
    const o = palOutfit(), h = o.art ? o : benjiHat(palSeason());
    const art = o.art || (h && h.art ? h.art() : "");
    ha.innerHTML = `<svg viewBox="14 -66 140 110" width="70" height="55" aria-hidden="true">${art}</svg>`;
  }
  fitToday();
  if (typeof Motion !== "undefined") { Motion.tickKitchen(); Motion.checkSprout(); requestAnimationFrame(Motion.afterToday); }
}

/* The kitchen fills the space between the header and the tabs. When the text is bigger or the screen is short,
   it tightens up a step at a time until everything fits, so nothing hides behind Add food. */
function fitToday() {
  const kit = $("#tab-today .kitchen");
  if (!kit || !$("#tab-today").classList.contains("active")) return;
  kit.classList.remove("fit1", "fit2", "fit3", "fit4");
  kit.style.removeProperty("--kfit");
  const room = parseFloat(getComputedStyle(kit).minHeight) || 0;
  if (!room) return;
  for (const step of ["fit1", "fit2", "fit3"]) {
    if (kit.offsetHeight <= room + 1) break;
    kit.classList.add(step);
  }
  // Still too tall (a small phone with big text): shrink the wall and the room together, never below 70%
  if (kit.offsetHeight > room + 1 && "currentCSSZoom" in Element.prototype) {
    const parts = [".k-wall", ".k-room"].map(s => kit.querySelector(s)).filter(Boolean);
    let s = 1;
    for (let pass = 0; pass < 3 && kit.offsetHeight > room + 1; pass++) {
      const h = parts.reduce((n, el) => n + el.getBoundingClientRect().height / (window.ppZoom ? ppZoom() : 1), 0);
      if (!h) break;
      s = Math.max(0.7, s * (h - (kit.offsetHeight - room) - 2) / h);
      kit.style.setProperty("--kfit", s.toFixed(3));
      kit.classList.add("fit4");
      if (s <= 0.7) break;
    }
  }
}

function todayInit() {
  $("#todayAllFood").addEventListener("click", () => (typeof Motion !== "undefined" ? Motion.fridge(() => showTab("pantry")) : showTab("pantry")));
  $("#todayJar").addEventListener("click", openJar);
  $("#todayAddBtn").addEventListener("click", () => openItem());
  $("#todayCanCook").addEventListener("click", () => openCollection("cook-now"));
  $("#todayScanBtn").addEventListener("click", () => { openItem(null); openScanner(); });
  if (typeof talkSupported === "function" && talkSupported()) {
    $("#todayTalkBtn").classList.remove("hidden");
    $("#todayTalkBtn").addEventListener("click", startTalking);
  }
  addEventListener("resize", () => requestAnimationFrame(fitToday));
  addEventListener("ppzoom", () => requestAnimationFrame(fitToday));
  // Turned sideways: one gentle tip per visit
  const side = matchMedia("(orientation: landscape) and (max-height: 500px) and (pointer: coarse)");
  let sideTold = false;
  const sideTip = () => { if (side.matches && !sideTold) { sideTold = true; toast(t("Benji's Kitchen fits best with your phone upright. Sideways, scroll to see everything.")); } };
  if (side.addEventListener) side.addEventListener("change", sideTip);
  setTimeout(sideTip, 1500);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitToday());
  const back = $("#statsBackBtn");
  if (back) back.addEventListener("click", () => showTab("today"));
}
