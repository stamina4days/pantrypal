"use strict";
/* The words on the Help page and in the one-time tips. Edit the text here to change them. */
const HELP = [
  ["How Benji's numbers work", ["Dates: Benji guesses how long each food keeps from general food safety guidelines, counted from the day you add it. Milk is about a week in the fridge, for example. Opening a package shortens it and freezing makes it much longer. It's only an estimate, so if the package says something different, open the food and tap Edit. Each food's page has a How Benji picks this date link.",
    "Money: every food gets a price, from your receipts when you've scanned one, or a typical US grocery price. Money at risk on Today is his guess at what could be thrown out this week. Saved from the trash on Waste Less adds up the food you finished before its date. Tap either one to see how it's worked out."]],
  ["Getting started", ["You don't need to load your whole kitchen. Add the fresh food that could go bad, with Add food, the notepad (several at once), a receipt, or the barcode camera. Amounts are optional: Benji assumes you have some.",
    "Staples like salt, rice, and canned tomatoes don't need adding at all. Pick the ones you keep in Settings, under Kitchen staples, and Benji counts them as on hand. When you run out of one, tap Out of it and it goes on your shopping list.",
    "After you cook, Benji asks about anything in the recipe he didn't know you had, so your kitchen fills in as you go.",
    "Then use Recipes for ideas, or Plan my week to have meals planned for you. Everything works even if you never add food."]],
  ["My Food", ["Items are sorted by what expires first. Orange means 3 days or less, red means it's past the date.",
    "Tap an item to edit it, freeze it, set a reminder, or find recipes that use it. The -1 button uses one up.",
    "Every few days the app asks if you still have things, which keeps your list accurate."]],
  ["Recipes", ["For you ranks recipes by what you have and what's expiring. Browse all lists every recipe, and Saved keeps favorites, your own recipes, and ones you've made.",
    "In a recipe, change servings with + and -, see nutrition and cost, tap Cook mode for step-by-step cooking, and use the thumbs to teach the app your taste."]],
  ["Plan my week", ["Plan my week builds your meals around your food, your schedule, and your budget. Lock meals you like and swap the rest, then Save and shop.",
    "If you set a prep day, Prep day gives you one combined cooking plan and moves the finished meals into My Food."]],
  ["Shopping", ["Lists are grouped by store section. Check things off, then Move checked to My Food. Share a list by text with the share button."]],
  ["Install it like an app", ["Android (Chrome): open the menu and tap Add to Home screen or Install app.",
    "iPhone (Safari): tap the Share button, then Add to Home Screen."]],
  ["Your data", ["Everything stays on this phone, in this browser. Use Settings, then Export backup to keep a copy or move to a new phone."]]
];
const HINTS = {
  food: "Tap any item to edit it, freeze it, or find recipes that use it. The -1 button uses one up.",
  recipes: "For you ranks recipes by what's expiring. Browse all has every recipe, and Saved keeps your favorites. Tap a recipe for servings, nutrition, and cook mode.",
  plan: "Tap Plan my week and Benji's Kitchen builds your meals. Swap or lock any meal, then get your shopping list in one tap.",
  shopping: "Check items off as you shop, then tap Move checked to My Food. The list is grouped by store section.",
  prep: "Check things off as you go and tap a time to start a timer. When you're done, your meals move into My Food as prepped containers.",
  cook: "Tap Next to move through the steps. Turn on Voice commands to say \"next\" or \"timer\" with messy hands."
};
