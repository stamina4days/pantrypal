"use strict";
/* Small wins that bring you back: today's mission, a weekly savings goal, a forgiving streak, a sticker book
   of the foods you've saved, and a 10-second evening check. None of them nag, cost money, or scold. */

/* ---------- Today's mission: save the food closest to its date with one recipe ---------- */
function missionState() {
  const today = todayStr();
  let m = settings.mission;
  if (!m || m.date !== today) {
    const s = todaysSpecial();
    if (!s || !s.item) return null;
    m = settings.mission = { date: today, recipe: s.x.recipe.name, item: s.item.name };
    saveSettings();
  }
  const r = recipeByName(m.recipe);
  if (!r) return null;
  const done = cookedLog.some(c => c.date === today && c.name === m.recipe)
    || history.some(h => h.date === today && h.outcome === "used" && norm(h.name) === norm(m.item));
  // The food is gone some other way (tossed, or moved out): no mission today
  if (!done && !items.some(i => norm(i.name) === norm(m.item))) return null;
  return { ...m, r, done };
}
function missionHtml(m) {
  const item = m.item.toLowerCase();
  return `<a class="chalkboard mission ${m.done ? "done" : ""}" href="#/recipe/${esc(recipeId(m.r))}">
    <span class="cb-title">${esc(m.done ? t("Mission done!") : t("Today's mission"))}</span>
    <span class="cb-row">${foodArt(m.item, null, "cb-art")}<span class="cb-text">
      <strong class="cb-name">${esc(m.done ? t("You saved your {item}", { item }) : t("Save your {item}", { item }))}</strong>
      <span class="cb-meta">${esc(m.done ? t("Nice work!") : rName(m.r))}</span></span>
      ${m.done ? `<span class="cb-star" aria-hidden="true"></span>` : `<span class="cb-go">${esc(t("Cook it"))}</span>`}</span></a>`;
}
function missionCheer(m) {
  if (!m || !m.done || settings.mission.cheered) return;
  settings.mission.cheered = true;
  saveSettings();
  setTimeout(() => { if (typeof confetti === "function") confetti(); sfx("ding"); }, 400);
}

/* ---------- The weekly goal in the jar ---------- */
const GOAL_CHOICES = [5, 10, 20, 30];
function weekGoal() { return settings.weekGoal || 10; }
function weekSaved() {
  const start = recapWeekKey();
  return history.filter(e => e.date >= start && e.outcome === "used" && (e.d === null || e.d >= 0)).reduce((s, e) => s + (e.v || 0), 0);
}
function goalCheer() {
  const week = recapWeekKey();
  if (weekSaved() < weekGoal() || settings.goalWeek === week) return;
  settings.goalWeek = week;
  saveSettings();
  if (typeof Scenes !== "undefined") { setTimeout(() => Scenes.play("goal", { saved: weekSaved(), goal: weekGoal() }), 600); return; }
  setTimeout(() => {
    if (typeof confetti === "function") confetti();
    sfx("ding");
    toast(t("You hit your {goal} goal this week! That's real money that stayed in your pocket.", { goal: "$" + weekGoal() }));
  }, 600);
}

/* ---------- The streak pill on Today ---------- */
const FLAME_SVG = `<svg class="k-flame" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-7 0 2 1 3 2 3 0-3-1-5 1-8z" fill="#F08A24" stroke="#7A3A10" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 13c1 1.5 2.5 2.5 2.5 4.2a2.5 2.5 0 0 1-5 0c0-1.4 1-2.2 1.6-3.2.2.8.5 1.2.9 1.2 0-.8-.2-1.4 0-2.2z" fill="#FFD23F"/></svg>`;
function renderStreak() {
  const b = $("#todayStreak"); if (!b) return;
  const s = settings.streak || { n: 0 };
  b.classList.toggle("hidden", !(s.n >= 2));
  b.innerHTML = s.n >= 2 ? `${FLAME_SVG}<span>${esc(tn(s.n, "1 day", "{n}-day streak"))}</span>` : "";
  b.setAttribute("aria-label", t("{n} days in a row. Tap to learn more.", { n: s.n || 0 }));
  if (s.covered === todayStr() && !s.coveredTold) {
    s.coveredTold = true; saveSettings();
    setTimeout(() => toast(t("You missed yesterday, so Benji covered it. Your {n}-day streak is safe.", { n: s.n })), 900);
  }
}
function streakInfo() {
  const s = settings.streak || { n: 0, best: 0 };
  const used = s.freeWeek === recapWeekKey();
  Ask.notice({ title: tn(s.n, "1 day in a row", "{n} days in a row"), mood: "proud",
    text: t("Open Benji's Kitchen each day to keep it going. Miss a day and Benji covers for you, once a week.") + " "
      + (used ? t("He's already covered one this week.") : t("Your cover for this week is still free.")) + " "
      + t("Your best is {n} days.", { n: s.best || s.n }) });
}

/* ---------- The sticker book ---------- */
const STICKER_SKIP = new Set(["bag", "jar", "can", "leftovers", "ice"]);
function allStickers() {
  return [...new Set([...Object.values(FOOD_STICKER), ...Object.values(AISLE_STICKER)])].filter(s => !STICKER_SKIP.has(s)).sort();
}
const stickerLabel = s => t(s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, " "));
/* What you've collected: every food used before its date, by sticker */
function stickerCounts(since) {
  const c = {};
  history.forEach(e => {
    if (e.outcome !== "used" || !(e.d === null || e.d >= 0) || (since && e.date < since)) return;
    const s = foodStickerName(e.name);
    if (STICKER_SKIP.has(s)) return;
    const x = c[s] || (c[s] = { n: 0, close: false });
    x.n++;
    if (e.d === 0) x.close = true;
  });
  return c;
}
/* Each season has a set of six to collect, counted from the foods saved this season */
const SEASON_SETS = {
  winter: { name: "Winter set", months: [11, 0, 1], foods: ["orange", "lemon", "potato", "broccoli", "ginger", "leafy"] },
  spring: { name: "Spring set", months: [2, 3, 4], foods: ["strawberry", "peas", "herbs", "cucumber", "egg", "lime"] },
  summer: { name: "Summer set", months: [5, 6, 7], foods: ["peach", "corn", "tomato", "zucchini", "blueberry", "mango"] },
  fall: { name: "Fall set", months: [8, 9, 10], foods: ["apple", "sweet-potato", "carrot", "mushroom", "grape", "onion"] }
};
function seasonSet() {
  const now = new Date(), m = now.getMonth();
  const set = Object.values(SEASON_SETS).find(x => x.months.includes(m));
  // The season started on the first day of its first month (winter's December is last year in Jan and Feb)
  const first = set.months[0], y = now.getFullYear() - (first > m ? 1 : 0);
  const since = `${y}-${String(first + 1).padStart(2, "0")}-01`;
  return { ...set, since };
}
/* A food you just saved for the first time earns a sticker. Benji mentions it on Today. */
function noteNewSticker(name) {
  const s = foodStickerName(name);
  if (STICKER_SKIP.has(s)) return;
  const c = stickerCounts();
  if (!c[s] || c[s].n !== 1) return;
  settings.newStickers = [...new Set([...(settings.newStickers || []), s])];
  saveSettings();
}

/* ---------- The jar page: the goal, the streak, and the sticker book ---------- */
function openJar() {
  renderJar();
  if (!$("#jarPage").open) $("#jarPage").showModal();
  if ((settings.newStickers || []).length) { settings.newStickers = []; saveSettings(); renderToday(); }
}
function renderJar() {
  const saved = weekSaved(), goal = weekGoal(), pct = Math.min(100, Math.round(saved / goal * 100));
  const fresh = new Set(settings.newStickers || []);
  $("#jrGoal").innerHTML = `<p class="jr-goal-line"><strong>${esc(fmtMoney(saved))}</strong> ${esc(t("of your {goal} goal this week", { goal: "$" + goal }))}</p>
    <div class="jr-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${esc(t("Weekly goal"))}"><span style="width:${pct}%"></span></div>
    <p class="muted small">${esc(saved >= goal ? t("Goal reached! Anything more is a bonus.") : t("Use food before its date to fill it. The week starts over on Sunday."))}</p>
    <div class="jr-goals" role="group" aria-label="${esc(t("Pick a weekly goal"))}">${GOAL_CHOICES.map(g =>
      `<button type="button" class="chip ${g === goal ? "on" : ""}" aria-pressed="${g === goal}" data-goal="${g}">${esc("$" + g)}</button>`).join("")}</div>`;
  const s = settings.streak || { n: 0, best: 0 };
  $("#jrStreak").innerHTML = s.n ? `${FLAME_SVG}<span>${esc(tn(s.n, "1 day in a row", "{n} days in a row"))}${s.best > s.n ? esc(", " + t("best {n}", { n: s.best })) : ""}</span>` : "";
  const all = allStickers(), got = stickerCounts();
  const n = all.filter(x => got[x]).length;
  $("#jrCount").textContent = t("{a} of {b} stickers", { a: n, b: all.length });
  const set = seasonSet(), seasonGot = stickerCounts(set.since);
  const setN = set.foods.filter(f => seasonGot[f]).length;
  $("#jrSeason").innerHTML = `<div class="jr-set ${setN === set.foods.length ? "complete" : ""}">
    <h4>${esc(t(set.name))} <span class="small">${esc(setN === set.foods.length ? t("Complete!") : t("{a} of {b} this season", { a: setN, b: set.foods.length }))}</span></h4>
    <ul class="jr-grid">${set.foods.map(f => stickerCell(f, seasonGot[f], false)).join("")}</ul></div>`;
  $("#jrBook").innerHTML = all.map(f => stickerCell(f, got[f], fresh.has(f))).join("");
}
function stickerCell(f, c, isNew) {
  if (!c) return `<li class="jr-cell locked" aria-label="${esc(t("Not found yet"))}"><img src="img/food/${f}.svg" alt=""><span class="jr-name">?</span></li>`;
  return `<li class="jr-cell ${c.close ? "close" : ""} ${isNew ? "new" : ""}"><img src="img/food/${f}.svg" alt="">
    <span class="jr-name">${esc(stickerLabel(f))}</span>${c.n > 1 ? `<span class="jr-n">x${c.n}</span>` : ""}
    ${c.close ? `<span class="sr-only">${esc(t("Saved on its last day"))}</span>` : ""}</li>`;
}

/* ---------- The evening check: a few foods, one tap each ---------- */
let evening = null;
function eveningCands() {
  const today = todayStr();
  return items.filter(i => !i.leftover && i.verified !== today)
    .sort((a, b) => (typeof checkPriority === "function" ? checkPriority(b) - checkPriority(a) : 0)).slice(0, 5);
}
function eveningDue() {
  return new Date().getHours() >= 17 && settings.eveningDone !== todayStr() && eveningCands().length >= 2;
}
function openEvening() {
  evening = { list: eveningCands(), i: 0, kept: 0, used: 0, tossed: 0 };
  if (!evening.list.length) { toast(t("Nothing to check right now. Your kitchen's up to date.")); return; }
  renderEvening();
  if (!$("#eveningDialog").open) $("#eveningDialog").showModal();
}
function renderEvening() {
  const e = evening, body = $("#evBody");
  if (e.i >= e.list.length) {
    settings.eveningDone = todayStr();
    saveSettings();
    body.innerHTML = palBubble("cheer", [t("All checked! Your kitchen is up to date."),
      e.used ? tn(e.used, "1 food saved from the trash.", "{n} foods saved from the trash.") : "",
      e.tossed ? tn(e.tossed, "1 tossed. It happens.", "{n} tossed. It happens.") : ""].filter(Boolean).join(" "), [], "pal-big")
      + `<button type="button" class="primary wide" data-ev="close">${esc(t("Done"))}</button>`;
    if (typeof confetti === "function") confetti();
    sfx("ding");
    renderAll();
    return;
  }
  const it = e.list[e.i];
  body.innerHTML = `<p class="ev-step">${esc(t("{a} of {b}", { a: e.i + 1, b: e.list.length }))}</p>
    <div class="ev-card">${foodArt(it.name, it, "ev-art")}<h3>${esc(it.name)}</h3>
      <p class="muted">${esc([locLabel(it.location), it.expires ? friendlyWhen(it.expires) : ""].filter(Boolean).join(", "))}</p></div>
    <p class="ev-q">${esc(t("Still have it?"))}</p>
    <div class="ev-btns">
      <button type="button" class="primary" data-ev="keep">${esc(t("Still have it"))}</button>
      <button type="button" data-ev="used">${esc(t("Used it"))}</button>
      <button type="button" data-ev="wasted">${esc(t("Tossed it"))}</button>
    </div>`;
}
function eveningAnswer(a) {
  const e = evening; if (!e) return;
  if (a === "close") { $("#eveningDialog").close(); return; }
  const it = e.list[e.i];
  const live = it && items.find(i => i.id === it.id);
  if (live) {
    if (a === "keep") { live.verified = todayStr(); e.kept++; saveItems(); sfx("tick"); }
    else { removeItem(live, a); a === "used" ? e.used++ : e.tossed++; sfx(a === "used" ? "pop" : "tick"); }
  }
  e.i++;
  renderEvening();
}

function habitsInit() {
  $("#todayStreak").addEventListener("click", streakInfo);
  $("#jarPage").addEventListener("click", e => {
    const g = e.target.closest("[data-goal]");
    if (g) { settings.weekGoal = Number(g.dataset.goal); saveSettings(); renderJar(); renderToday(); return; }
    if (e.target.closest("#jrWaste")) { $("#jarPage").close(); showTab("stats"); }
  });
  $("#eveningDialog").addEventListener("click", e => { const b = e.target.closest("[data-ev]"); if (b) eveningAnswer(b.dataset.ev); });
}
