"use strict";
/* The two panels under a recipe: I cooked this (takes the food used out of the kitchen) and adding it to the plan. */
function showCookedPanel() {
  $("#planPanel").classList.add("hidden");
  const used = new Map();
  for (const h of [...openResult.have, ...openResult.subbed]) {
    if (!h.item) continue;
    if (!used.has(h.item.id)) used.set(h.item.id, { item: h.item, grams: 0, guess: null });
    const u = used.get(h.item.id);
    if (h.alloc) h.alloc.allocs.forEach(a => { if (a.p.item && a.p.item.id === h.item.id && a.g != null) u.grams += a.g; });
    if (u.guess == null && h.g) { const q = parseAmt(h.g.amt); if (q != null) u.guess = q * (curServings / openResult.recipe.serves); }
  }
  $("#cookedList").innerHTML = [...used.values()].map(({ item, grams, guess }) => {
    if (hasAmount(item)) {
      const per = itemGrams(item) / item.amount;
      let val = per && grams ? grams / per : (guess || 0);
      val = Math.min(item.amount, Math.round(val * 4) / 4);
      return `<div class="cooked-row">
        <label for="used-${item.id}" style="flex:1">${esc(item.name)} <span class="muted small">(${esc(t("have {amt}", { amt: amountText(item) }))})</span></label>
        <input id="used-${item.id}" type="number" class="used-amt" data-id="${item.id}" min="0" max="${item.amount}" step="any" value="${fmtNum(val)}" style="width:84px">
        <button type="button" class="row-btn" data-all="${item.id}">${esc(t("All"))}</button></div>`;
    }
    return `<label class="cooked-row"><input type="checkbox" class="used-all" data-id="${item.id}"> ${esc(item.name)} <span class="muted small">(${esc(t("used it up"))})</span></label>`;
  }).join("") || `<p class="muted small">${esc(t("None of your tracked food is in this recipe."))}</p>`;
  $("#cookedList").insertAdjacentHTML("beforeend", cookedAskHtml());
  const deps = openMealId ? plan.filter(m => m.fromId === openMealId) : [];
  const depServ = deps.reduce((a, m) => a + m.servings, 0);
  $("#leftoverChk").checked = depServ > 0;
  $("#leftoverRow").classList.toggle("hidden", depServ === 0);
  $("#leftoverServ").value = depServ || Math.max(1, Math.floor(curServings / 2));
  $("#cookedPanel").classList.remove("hidden");
  $("#cookedPanel").scrollIntoView({ behavior: "smooth" });
}
function confirmCooked() {
  const hr = new Date().getHours();
  if (hr >= 22 || hr < 4) bump("lateCook");
  const snap = snapshot();
  const r = openResult.recipe;
  let changed = 0;
  $$("#cookedList .used-amt").forEach(inp => {
    const it = items.find(i => i.id === inp.dataset.id);
    const used = Number(inp.value);
    if (!it || !(used > 0)) return;
    changed++;
    it.amount = Math.max(0, it.amount - used);
    if (it.amount <= 0.0001) removeItem(it, "used");
  });
  $$("#cookedList .used-all:checked").forEach(c => {
    const it = items.find(i => i.id === c.dataset.id);
    if (it) { removeItem(it, "used"); changed++; }
  });
  const learned = applyCookedAsk();
  let extra = learned ? " " + learned : "";
  if ($("#leftoverChk").checked) {
    const n = Math.max(1, Number($("#leftoverServ").value) || 1);
    const keep = Math.max(1, Math.min(r.keeps || 4, 5));
    const lid = uid();
    items.push({ id: lid, added: todayStr(), bought: todayStr(), name: t("Leftovers: {name}", { name: rName(r) }), recipe: r.name,
      amount: n, unit: t("servings"), location: "Fridge", expires: addDaysFrom(todayStr(), keep), notes: "", barcode: "", leftover: true, staple: false });
    if (openMealId) plan.forEach(m => { if (m.fromId === openMealId) m.leftoverItem = lid; });
    extra = " " + t("Leftovers saved for {n} days.", { n: keep });
  }
  cookedLog.push({ name: r.name, date: todayStr() });
  if (cookedLog.length > 300) cookedLog = cookedLog.slice(-300);
  if (openMealId) { plan = plan.filter(m => m.id !== openMealId); savePlan(); }
  saveItems(); saveCooked();
  $("#recipeDialog").close();
  toast((changed ? tn(changed, "Nice! Updated 1 item.", "Nice! Updated {n} items.") : t("Nice!")) + extra + stapleSuffix(), snap);
  renderAll();
}

/* Fill in as you go: the recipe needed things Benji didn't know you had, and you cooked it anyway.
   One tap each says whether there's some left (it goes in My Food) or it's a staple you always keep. */
let cookedAsk = [];
/* The staples-list name for an ingredient, like Pasta for penne, if it's something people keep around */
function stapleChoiceFor(g) {
  const ch = chain(g.key);
  for (const [, names] of STAPLE_GROUPS) { const n = names.find(x => ch.includes(" " + stapleKey(x) + " ")); if (n) return n; }
  return null;
}
function cookedAskHtml() {
  const seen = new Set();
  cookedAsk = openResult.missing.filter(g => !g.opt && !seen.has(g.key) && seen.add(g.key)).slice(0, 8).map(g => {
    const out = stapleIsOut(g.key);
    const name = out ? stapleName(stapleFor(g.key)) : (g.name.charAt(0).toUpperCase() + g.name.slice(1));
    return { g, name, out, keep: out ? null : stapleChoiceFor(g), pick: "none" };
  });
  if (!cookedAsk.length) return "";
  const chip = (i, v, label, on) => `<button type="button" class="chip ${on ? "on" : ""}" aria-pressed="${on}" data-ca="${i}" data-cv="${v}">${esc(label)}</button>`;
  return `<div class="cooked-ask"><h4>${esc(t("Did you have these?"))}</h4>
    <p class="muted small">${esc(t("Benji didn't know you had them. Tell him once and he'll remember."))}</p>
    ${cookedAsk.map((x, i) => `<div class="ca-row"><span class="ca-name">${foodArt(x.name, null, "ca-art")}<strong>${esc(x.name)}</strong></span>
      <div class="ca-chips" role="group" aria-label="${esc(x.name)}">${chip(i, "none", t("Used it up"), true)}${x.out
        ? chip(i, "back", t("Still have some"), false)
        : chip(i, "some", t("Have some left"), false) + (x.keep ? chip(i, "keep", t("Always keep it"), false) : "")}</div></div>`).join("")}</div>`;
}
function pickCookedAsk(b) {
  const x = cookedAsk[Number(b.dataset.ca)]; if (!x) return;
  x.pick = b.dataset.cv;
  b.parentElement.querySelectorAll("button").forEach(c => { const on = c === b; c.classList.toggle("on", on); c.setAttribute("aria-pressed", on); });
  sfx("tick");
}
function applyCookedAsk() {
  let added = 0, kept = 0;
  cookedAsk.forEach(x => {
    if (x.pick === "back") { stapleRestock(x.name); kept++; }
    else if (x.pick === "keep" && x.keep) { setStapleKept(x.keep, true); stapleRestock(x.keep); kept++; }
    else if (x.pick === "some") {
      const loc = guessLoc(x.name), est = estimateShelf(x.name, loc);
      items.push({ id: uid(), added: todayStr(), bought: todayStr(), verified: todayStr(), name: x.name, amount: null, unit: "", location: loc,
        expires: est ? addDaysFrom(todayStr(), est.days) : "", notes: "", barcode: "", staple: isStaple(x.name), dateGuess: !!est });
      added++;
    }
  });
  cookedAsk = [];
  if (kept) saveSettings();
  return [added ? tn(added, "Added 1 food to My Food.", "Added {n} foods to My Food.") : "", kept ? tn(kept, "1 staple is on hand.", "{n} staples are on hand.") : ""].filter(Boolean).join(" ");
}

/* Meal plan panel */
function showPlanPanel() {
  if (openMealId) {
    const snap = snapshot();
    plan = plan.filter(m => m.id !== openMealId); savePlan();
    $("#recipeDialog").close(); toast(t("Removed from your plan."), snap); renderAll();
    return;
  }
  $("#cookedPanel").classList.add("hidden");
  const opts = [];
  for (let i = 0; i < 14; i++) { const d = addDaysFrom(todayStr(), i); opts.push(`<option value="${d}" ${d === (planTarget || todayStr()) ? "selected" : ""}>${esc(dayName(d))}</option>`); }
  if (planTarget && daysLeft(planTarget) >= 14) opts.push(`<option value="${planTarget}" selected>${esc(dayName(planTarget))}</option>`);
  $("#planDay").innerHTML = opts.join("");
  $("#planPanel").classList.remove("hidden");
  $("#planPanel").scrollIntoView({ behavior: "smooth" });
}
function confirmPlan() {
  const date = $("#planDay").value;
  plan.push({ id: uid(), date, slot: openResult.recipe.type === "Breakfast" ? "breakfast" : openResult.recipe.type === "Lunch" ? "lunch" : "dinner", recipe: openResult.recipe.name, servings: curServings });
  savePlan();
  planTarget = null;
  $("#recipeDialog").close();
  toast(t("Planned {name} for {day}.", { name: rName(openResult.recipe), day: dayName(date) }));
  renderAll();
}

/* Pick-items dialog for shopping lists (from a recipe or the plan) */
let pickEntries = [];
