"use strict";
/* Buttons on the newer pages, and keeping open pages up to date. */

/* Called by renderAll, so anything open stays current after you change something. */
function renderPageExtras() {
  const slot = $("#installSlot"); if (slot) slot.innerHTML = installNudgeHtml() || backupNudgeHtml();
  renderKitchenName();
  renderSpecial();
  renderPlaceTiles();
  renderCollectionStrip();
  if ($("#tab-stats").classList.contains("active")) renderStatsExtras();
  if ($("#itemPage").open) renderItemPage();
  if ($("#placePage").open) renderPlace();
  if ($("#collectionPage").open) renderCollection();
  if ($("#weekPage").open) renderWeek();
  if ($("#badgesPage").open) renderBadges();
  if ($("#hatsPage").open) renderHats();
}

function pagesInit() {
  $("#ipActions").addEventListener("click", e => { const b = e.target.closest("[data-ip]"); if (b) itemPageAction(b.dataset.ip); });
  $("#ipFresh").addEventListener("click", e => { const b = e.target.closest("[data-ip]"); if (b) itemPageAction(b.dataset.ip); });
  $("#ipAllRecipes").addEventListener("click", () => {
    focusItemId = itemPageId; recipeMode = "foryou";
    setPressed("#recipeMode", $('#recipeMode [data-mode="foryou"]'));
    $("#itemPage").close();
    showTab("recipes");
  });

  $("#plAdd").addEventListener("click", () => { openItem(null, { location: placePageName }); });
  $("#plCheck").addEventListener("click", checkPlace);

  segment("#colSort", "sort", v => { collectionSort = v; collectionLimit = 30; renderCollection(); });
  segment("#colFilter", "filter", v => { cookNowFilter = v; collectionLimit = 30; renderCollection(); });
  $("#colList").addEventListener("click", e => { if (e.target.closest("[data-cooknow-add]")) { $("#collectionPage").close(); openItem(); } });
  $("#colMore").addEventListener("click", () => { collectionLimit += 30; renderCollection(); });

  $("#weekBtn").addEventListener("click", openWeek);
  $("#wkDays").addEventListener("click", weekClick);
  $("#wkPlan").addEventListener("click", () => { $("#weekPage").close(); openPlanner(); });

  $("#tpSearch").addEventListener("input", renderTips);
  $("#tpPlaces").addEventListener("click", e => { const b = e.target.closest("[data-tp]"); if (b) { tipsPlace = b.dataset.tp; renderTips(); } });

  $("#settingsBtn").addEventListener("click", () => {
    $("#soundsToggle").checked = settings.sounds !== false;
  });
  $("#soundsToggle").addEventListener("change", e => { settings.sounds = e.target.checked; saveSettings(); if (e.target.checked) sfx("ding"); });
  todayInit();
  searchInit();
  runningLowInit();
  playInit();
  tourInit();
  hatsInit();
  storeInit();
  hatFunInit();
  boothInit();
  themesInit();
  swipeInit();
  palLifeInit();
  if (typeof Motion !== "undefined") Motion.init();
  talkInit();
  homeScreenInit();
  staplesInit();
  habitsInit();
  if (typeof Intro !== "undefined") Intro.init();
  if (typeof Scenes !== "undefined") Scenes.init();
  kitchenShareInit();
  syncInit();
  orderInit();
  recapInit();
  $("#recipeNoteText").addEventListener("input", saveRecipeNote);
  $("#recipeFavBy").addEventListener("input", saveRecipeNote);
  $("#userNameInput").addEventListener("change", e => { settings.userName = e.target.value.trim(); saveSettings(); renderKitchenName(); renderAll(); });
  $("#bigAddBtn").addEventListener("click", () => openItem());
  $("#viewToggle").addEventListener("click", () => setView(settings.view === "full" ? "simple" : "full"));
  $("#viewSimple").addEventListener("change", e => setView(e.target.checked ? "simple" : "full"));
  $("#aboutBtn").addEventListener("click", () => { $("#settingsDialog").close(); openAbout(); });
  $("#termsBtn").addEventListener("click", () => { $("#settingsDialog").close(); openTerms(); });
  $("#abTerms").addEventListener("click", () => { $("#aboutPage").close(); openTerms(); });

  // Stats tab redraws its extras whenever you switch to it.
  segment("#statsRange", "range", () => renderStatsExtras());
}

/* Each page takes the color of the part of the app it belongs to. */
function onScreenOpen(d) {
  document.body.dataset.screen = d.dataset.accent || "";
}

/* Runs once the opening screen slides away. */
/* Right after the start screen: do what was picked there. New people get setup first, then the tour.
   Everyone else gets the tour once, or every visit if they turned that on in Settings. */
function afterSplash(choice, landing) {
  settings.visits = (settings.visits || 0) + 1;
  saveSettings();
  const deep0 = landing && landing.length > 2 && !/^#\/?(today)?$/.test(landing);
  const autoTour = settings.onboarded && !deep0 && !String(choice || "").match(/^(shop|hats|play|tour)$/) && !(landing || "").startsWith("#list=")
    && (settings.tourEveryVisit || !settings.toured);
  if (autoTour) oneNudge("tour", true);
  if (!settings.onboarded) oneNudge("welcome", true);
  updateStreak();
  renderAll();
  const shared = (landing || "").startsWith("#list=");
  importSharedList();
  importKitchenLink();
  checkNewBadges();
  if (choice === "shop") return openShop();
  if (choice === "hats") return openHats();
  if (choice === "play") return openPlay();
  if (choice === "tour") return startTour();
  if (shared) return;
  if (!settings.onboarded) return openOnboarding("first");
  const deep = landing && landing.length > 2 && !/^#\/?(today)?$/.test(landing);
  if (autoTour && !deep) setTimeout(startTour, 350);
  else if (!deep && (!choice || choice === "start") && typeof recapDue === "function" && recapDue() && oneNudge("recap", true)) setTimeout(recapScene, 600);
  // 7, 30, and 100 days in a row each get their scene, once
  if (!autoTour && typeof Scenes !== "undefined") setTimeout(Scenes.checkStreak, 1400);
}

/* Sunday: the curtains open on Benji's easel, then the recap page if you want it */
function recapScene() {
  if (typeof Scenes === "undefined") return openRecap();
  settings.recapSeen = recapWeekKey(); saveSettings();
  const r = recapData();
  Scenes.play("recap", { saved: r.saved, used: r.used, foods: r.foods });
}
