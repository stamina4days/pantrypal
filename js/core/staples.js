"use strict";
/* Kitchen staples: salt, rice, canned tomatoes, and the like. You don't track them with dates or amounts.
   Benji counts the ones you keep as on hand for recipes, until you say you're out. Being out puts it on the
   shopping list, and buying it again puts it back. settings.staplesKept holds the names you keep
   (it starts as the basics), and settings.missingBasics holds the ones you're out of. */
let STAPLE_KEYS = null;
const STAPLE_ALWAYS = ["water"];
function staplesKept() { return Array.isArray(settings.staplesKept) ? settings.staplesKept : BASICS; }
function stapleKey(name) { return (canon(name) || norm(name)).trim(); }
function stapleKeys() {
  if (!STAPLE_KEYS) STAPLE_KEYS = new Set([...staplesKept(), ...STAPLE_ALWAYS].map(n => " " + stapleKey(n) + " "));
  return STAPLE_KEYS;
}
function resetStaples() { STAPLE_KEYS = null; }
/* The staple a recipe ingredient counts as, if any. Penne counts as pasta when you keep pasta. */
function stapleFor(key) {
  if (!settings.assumeBasics || !key) return null;
  const keys = stapleKeys();
  return chain(key).find(k => keys.has(k)) || null;
}
function stapleOut(k) { return (settings.missingBasics || []).includes(String(k).trim()); }
function stapleHave(key) { const k = stapleFor(key); return !!k && !stapleOut(k); }
function stapleIsOut(key) { const k = stapleFor(key); return !!k && stapleOut(k); }
function keepsStaple(name) { return stapleKeys().has(" " + stapleKey(name) + " "); }
function setStapleKept(name, on) {
  const k = stapleKey(name);
  let list = staplesKept().filter(n => stapleKey(n) !== k);
  if (on) list.push(name);
  settings.staplesKept = list;
  if (!on) settings.missingBasics = (settings.missingBasics || []).filter(x => x !== k);
  resetStaples();
}
/* Ran out: Benji stops counting it and puts it on the shopping list. */
function stapleRanOut(name) {
  const k = stapleKey(name);
  if (!stapleOut(k)) settings.missingBasics = [...(settings.missingBasics || []), k];
  const list = stapleList();
  addToList(list, name, "", t("Staples"));
  saveSettings(); saveShopping();
  return list;
}
/* Bought more, or found some: counts as on hand again. Returns true if it's a staple you keep. */
function stapleRestock(name) {
  if (!keepsStaple(name)) return false;
  const k = stapleKey(name);
  if (stapleOut(k)) { settings.missingBasics = settings.missingBasics.filter(x => x !== k); saveSettings(); }
  // Take it off the shopping lists where running out put it
  let off = false;
  shopping.forEach(l => { const n = l.items.length; l.items = l.items.filter(x => x.done || stapleKey(x.name) !== k || !(x.from || []).includes(t("Staples"))); off = off || l.items.length !== n; });
  if (off) saveShopping();
  return true;
}
/* Shown name for a staple key, from the staples list when it's there. */
function stapleName(key) {
  const k = String(key).trim();
  for (const [, names] of STAPLE_GROUPS) { const n = names.find(x => stapleKey(x) === k); if (n) return t(n); }
  const n = staplesKept().find(x => stapleKey(x) === k);
  return n ? t(n.charAt(0).toUpperCase() + n.slice(1)) : k;
}
