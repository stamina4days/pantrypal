"use strict";
/* The Kitchen staples page: the staples you keep, each with Out of it (or Got more), and the rest to tap and add. */
function openStaples() {
  renderStaples();
  if (!$("#staplesPage").open) $("#staplesPage").showModal();
}
/* Every staple on the page: the list in data/food/staples.js, plus any you keep that isn't on it. */
function stapleChoices() {
  const known = new Set(STAPLE_GROUPS.flatMap(([, names]) => names.map(stapleKey)));
  const extra = staplesKept().filter(n => !known.has(stapleKey(n)) && !STAPLE_ALWAYS.includes(stapleKey(n)))
    .map(n => n.charAt(0).toUpperCase() + n.slice(1));
  return { known, extra };
}
function renderStaples() {
  $("#stOn").checked = !!settings.assumeBasics;
  const kept = [], { extra } = stapleChoices();
  STAPLE_GROUPS.forEach(([, names]) => names.forEach(n => { if (keepsStaple(n)) kept.push(n); }));
  extra.forEach(n => kept.push(n));
  $("#stKept").innerHTML = kept.map(n => {
    const name = t(n), out = stapleOut(stapleKey(n));
    return `<li class="st-row ${out ? "out" : ""}">${foodArt(name, null, "st-art")}
      <span class="st-text"><strong>${esc(name)}</strong><span class="small">${esc(out ? t("Out. It's on your shopping list.") : t("On hand"))}</span></span>
      ${out ? `<button type="button" class="st-btn" data-sback="${esc(n)}">${esc(t("Got more"))}</button>`
        : `<button type="button" class="st-btn" data-sout="${esc(n)}">${esc(t("Out of it"))}</button>`}
      <button type="button" class="st-drop icon-square" data-sdrop="${esc(n)}" aria-label="${esc(t("Stop counting {name}", { name }))}"><svg class="ic" aria-hidden="true"><use href="img/icons/ui/close.svg#i"/></svg></button></li>`;
  }).join("") || `<li class="muted small">${esc(t("None yet. Tap any below to add it."))}</li>`;
  $("#stMore").innerHTML = STAPLE_GROUPS.map(([group, names]) => {
    const rest = names.filter(n => !keepsStaple(n));
    if (!rest.length) return "";
    return `<h4 class="st-group">${esc(t(group))}</h4><div class="st-pills">${rest.map(n =>
      `<button type="button" class="chip st-pill" data-skeep="${esc(n)}" aria-label="${esc(t("Add {name}", { name: t(n) }))}">${foodArt(t(n), null, "st-pill-art")}<span>${esc(t(n))}</span></button>`).join("")}</div>`;
  }).join("") || `<p class="muted small">${esc(t("You keep every staple on the list."))}</p>`;
}
function staplesInit() {
  $("#stOn").addEventListener("change", e => { settings.assumeBasics = e.target.checked; saveSettings(); renderAll(); });
  $("#staplesPage").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const d = b.dataset;
    if (d.skeep) { setStapleKept(d.skeep, true); sfx("tick"); toast(t("Benji will count {name} as on hand.", { name: t(d.skeep) })); }
    else if (d.sdrop) { setStapleKept(d.sdrop, false); toast(t("Benji won't count {name} anymore.", { name: t(d.sdrop) })); }
    else if (d.sout) { const list = stapleRanOut(t(d.sout)); toast(t("Added {name} to {list}.", { name: t(d.sout), list: list.name })); }
    else if (d.sback) { stapleRestock(d.sback); sfx("tick"); toast(t("{name} is back on hand.", { name: t(d.sback) })); }
    else return;
    saveSettings();
    renderStaples();
    renderAll();
  });
}
