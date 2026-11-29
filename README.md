# Benji's Kitchen

A kitchen app that plans and preps meals around the food you already have. Works offline, in English, with no account or server. It also works without a pantry: anyone can browse recipes, plan meals, and use cook mode.

## The look
A farmers market style: a striped awning across the top, price-tag food cards, fruit-sticker expiration dates, and a color for each tab. Benji, the money-saving dollar sign, reacts to what's in your fridge and talks to you in a casual, friendly voice. Dark mode follows your phone's setting.

## How it moves
- **Opening screen.** Benji hops on a crate of produce while the app unpacks every page and recipe, with a progress bar.
- **Every button opens its own page.** Pages slide in from the right with a striped awning in the color of their tab, and a Back button up top. Your phone's back button and swipe-back work too.
- **Every page has an address,** so you can bookmark or share it. For example `#/recipe/shakshuka`, `#/cook/shakshuka`, `#/place/Fridge`, `#/collection/quick`, `#/plan/week`, `#/badges`, `#/tips`, `#/settings`.

## New in version 11.28
- **Five more cutscenes.** Big moments now get a short animated scene with sound, a Skip button, and a calm version for phones set to reduce motion:
  - **Your first rescue:** Benji swings in wearing a cape and grabs the food before it hits the trash.
  - **This week's goal:** coins rain into the jar until it overflows, and Benji pops up cheering.
  - **Streaks of 7, 30, and 100 days:** a row of flames lights up one by one, and 30 and 100 days earn a trophy.
  - **A new hat:** a fashion show, with Benji strutting down a runway under spotlights and camera flashes. Wear it now with one tap.
  - **Sunday recap:** the curtains open on Benji's easel with what you saved this week, then See my week opens the full recap.
- **Benji's movies.** Watch any scene you've seen again, plus the intro, from Settings, Search, or `#/movies`. The code is in `js/features/cutscenes/cutscenes.js` and `css/components/cutscenes.css`.

## New in version 11.27
- **An intro cutscene.** The first time someone opens Benji's Kitchen, it's night and the shop is shut. Benji walks up the street with a crate of groceries, snaps his fingers, and the shutter rolls up. The lamp, the sign, and the sun come on, he leaps into the shop window, and the food flies out of his crate onto the shelves. Then the terms notice slides in underneath. It has sound effects (after the first tap), a Skip button, and a short, calm fade for phones set to reduce motion. Watch it again from Settings, Search, or `#/intro`. The code is in `js/features/intro/intro.js` and `css/components/intro.css`.

## New in version 11.26
- **Today's mission.** When a food is about to go bad, the chalkboard on Today becomes a mission: "Save your bananas," with one recipe and a Cook it button. Cook it, or use the food, and Benji celebrates.
- **A weekly goal in the jar.** The jar on the shelf now fills toward a savings goal for the week ($10 to start), counted from the food you use in time. Tap the jar to change the goal.
- **A forgiving streak.** A little flame on Today counts the days in a row you've opened Benji's Kitchen. Miss one day and Benji covers for you, once a week.
- **The sticker book.** Every food you use before its date earns its sticker, with a gold ring for foods saved on their last day, and each season has a set of six to collect. It's in your jar (`#/jar`) and in Search.
- **The evening check.** After 5 PM, Benji may ask for 10 seconds to check a few foods, one tap each: Still have it, Used it, or Tossed it. It's also in Search (`#/evening-check`).
- **Benji's shop moved off the fridge.** It's now at the top of Benji's hats and in Settings, so the fridge is all food. The fridge shows up to four foods to eat first.

## New in version 11.25
- **No more loading your whole kitchen.** Setup now asks only about the fresh food in your fridge that could go bad this week, with a tap for when you last shopped, so the dates start in the right place. No amounts and no typed dates.
- **Kitchen staples.** Tell Benji once which staples you keep, like salt, spices, rice, pasta, canned tomatoes, broth, and garlic, and he counts them as on hand for every recipe. There's nothing to track. When you run out, tap Out of it on the recipe or on the Kitchen staples page (in Settings and Search, or `#/staples`), and it goes on your shopping list. Checking it off with I bought these puts it back on hand.
- **Your kitchen fills in as you go.** After you cook, Benji asks about anything in the recipe he didn't know you had: Used it up, Have some left (it goes in My Food), or Always keep it (it becomes a staple).
- **Amounts are optional.** Add food now just says Some. Tap Add an amount if you want to give one.

## New in version 11.24
- **Opens about three times faster.** The published site joins the app's 158 scripts, 51 style sheets, and 40 pages into three files, so a phone makes about 35 downloads instead of over 300 to open it. On a slow connection the start screen shows up in about 3 seconds instead of 8. The joining happens automatically on GitHub (`.github/workflows/publish.yml` runs `tools/bundle.py`), and the repo keeps the separate files for editing.
- **Easier to read.** The What can I cook? button, the photo booth's picked buttons in dark mode, the shop's Best deal ribbon, and the old bundle price have stronger contrast. Buttons that fill in their words later now have a label from the start, for screen readers.
- **Tidier.** Four pictures nothing used anymore are gone.

## New in version 11.23
- **A new name: Benji's Kitchen.** Pantry Pal is now Benji's Kitchen, named after its mascot. The web address and everything saved on your phone stay the same.

## New in version 11.22
- **Shared kitchens.** Keep My Food, the shopping lists, and the meal plan the same on every phone in your home. Start one in Settings, under Share or move your kitchen, and join from another phone with the code or by scanning it. Everything is locked with the kitchen code before it leaves the phone, so the sync server can't read it.

## New in version 11.19
- **Your week with Benji.** Every Sunday (or the first time you open the app after), Benji shows how your week went: the food you used before it went bad, about how much money that saved, what got tossed, and how many meals you cooked. It's also on Waste Less and in Search, at `#/week-recap`.
- **Share your week.** The recap is a picture with Benji, your savings, and stickers of the foods you saved. Tap Share my week to send it in a text or post it, or save it to your phone.
- **Try a sample kitchen.** New here? Tap Try a sample kitchen on Today (or Just looking? during setup) to fill the kitchen with realistic food and see what Benji's Kitchen does before typing anything. Sample food never counts toward Waste Less or badges, and Clear the sample empties it in one tap.
- **Paste an online order.** Ordered groceries from Walmart, Instacart, Kroger, Target, Amazon Fresh, or another store? Copy the item list from the order email or app, then use Add food > Online order (or Search) to paste it. Benji picks out the food with amounts and prices, skips things like paper towels and fees, and lets you check the list before adding it.

## New in version 11.18
- **Move your kitchen with a code.** Settings > Share or move your kitchen now shows a code to scan. Point another phone or tablet's camera at it, tap the link, and your kitchen copies over. The code is made right on the phone, and nothing goes through a server. To move to a computer, send yourself the link instead. Links and codes are also smaller now, because empty details are left out.
- **Benji's guessed dates are marked.** Food added from a receipt, the notepad, Say it, the pantry check, setup, or I bought these gets a "guessed date" tag on My Food until you check it. Its page explains where the date came from, with Looks right and Change the date buttons. Picking or changing a date yourself clears the tag.
- **Small phones with big text fit.** On a small phone with Large or Extra large text, Today's kitchen shrinks a little more when it has to, so everything stays above Add food.
- **Sideways phones.** With the phone turned sideways, the header scrolls away, the tabs get slim, and each room keeps its full height so you can scroll instead of squinting. Benji suggests turning it upright once per visit.

## New in version 11.17
- **The same size everywhere (11.17.4).** On a computer, a tablet, or a phone in desktop mode, the app now reliably grows to look the way it does on a phone. Before, a phone in desktop mode with its address bar showing could skip this and show a tiny app stretched tall. Settings > Display > Screen size lets you pick Automatic, Phone (keep it small), or Big screen (as big as the screen allows).
- **Setup only offers pantry staples (11.17.3).** The foods you tap during setup are now things that keep for months, like rice, pasta, flour, canned goods, broth, oats, and coffee, and they all go in the Pantry. Fresh food like milk and eggs goes in with Add food, so nothing you tap on day one is about to go bad.
- **Fits every screen (11.17.2).** On a computer, a tablet, or a phone in desktop mode, the app shows as one phone-shaped column made bigger to fit the screen, with the header and tabs lined up to it, instead of a tiny kitchen stretched tall. On a phone with bigger text, Today's kitchen tightens up so everything fits above Add food. Canned, boxed, and dried foods (like canned tomatoes, tomato soup, and chicken broth) now keep for months in the pantry instead of getting the fresh food's date, and ones already saved with the short date are fixed.
- **Benji says hello on the start screen (11.17.1).** Instead of bouncing, he stands behind the counter, waves his glove, and moves his mouth as his welcome fills in word by word, then waves again every few seconds.
- **Benji comes alive.** He looks toward wherever you tap, blinks, and his mouth moves while his speech bubble fills in word by word. He waves his glove, hops when he's happy, wrings his gloves when he's worried, and yawns late at night. His victory dance has a spin, his hat pops off and lands back on, and his sprout wiggles. When you've saved $10, $50, and $100 of food, he takes his hat off so you can watch new leaves unfurl and the flower open.
- **Big moments.** Food you use in time drops into the jar on Today with a splash. A coin flips up when you save money and Benji catches it. A tossed price tag strains, rips, and falls away in pieces. New groceries hop out of a bag and into the fridge. A new badge slams down with a puff of dust.
- **A living kitchen.** The fridge door swings open before My Food slides in. A window over the counter shows the sky for the time of day (morning, afternoon, evening, or a moon and stars at night), the light through it leans with the sun, and the weather follows the season: falling leaves, snow, spring petals, rain, or drifting clouds. A magnet clock on the freezer keeps the real time. When music is on, the game console's lights blink to the beat.
- **Pages that move like paper.** Cook mode opens with steam rising off the dish, a recipe flips over like a card when you open it, and the days on Plan turn like calendar pages.
- **Reduce motion.** If your phone is set to reduce motion, every one of these has a calm version that fades in and out instead.

## New in version 11.16
- **What can I cook?** A big green button on Today says how many recipes you can make with nothing to buy. Tap it for those recipes first, then ones that need just one thing, with filters for Nothing to buy, Under 20 min, and Uses what's expiring. Each recipe says what you'd still need and which of your foods it uses. It's also in Search and on the tour.
- **Smarter receipt reading.** Benji knows nearly 190 more store codes (like STRWBRY, CRMCHS, and SPGTI SCE), works out other shortened or misread words on his own (BANAMAS becomes Banana), merges the same food rung up twice into one line, and never mistakes things like dish soap or paper towels for food. The check sheet shows where each food will go and how long it keeps, puts the lines he isn't sure about in their own group, and the button says exactly how many foods it will add.
- **First foods fix.** Foods you tap during setup no longer count as just one of each, so recipes don't ask for more eggs than you have.

## New in version 11.15
- **Fewer interruptions.** The tour shows once, the first time, instead of every visit (turn on "Show the tour every time I open the app" in Settings if you want it back). Benji asks for at most one thing per visit, whether that's the home screen tip, the backup reminder, or his hats, and he brings up his hats much less often.
- **A faster first minute.** Setup is now two quick steps: how the app looks, then tapping the foods you have right now from a grid of common ones. Benji guesses where each goes and how long it keeps, so Today has something to show right away. The household, diet, and cooking questions are still in Settings under People, diet, cooking time, and equipment. The Next and Done buttons stay in reach at the bottom of setup.
- **Quicker loading.** Pages and recipes download at the same time, and the opening screen leaves sooner.
- **Undo for every delete.** Taking something off a shopping list, clearing checked items, deleting a list, removing a meal from your plan, answering Used up or Tossed in a check-in, deleting one of your recipes, emptying your whole kitchen, and bringing back a copy all show an Undo button now.

## New in version 11.14
- **Visitor counts (11.14.4).** Benji's Kitchen now uses Cloudflare Web Analytics to count visits, so we can see how many people use it. It uses no cookies and never sees your food or anything you type. The Terms page explains it under Your information.
- **How Benji works out his numbers (11.14.3).** Each food's page has a How Benji picks this date link that explains where that food's date came from (general food safety times, counted from the day you added it) and how to change it. Tap the money tag on Today, or How is this counted? under the savings on Waste Less, to see how prices and money at risk are worked out. The Help page has a new How Benji's numbers work section.
- **No surprise sound, and backup reminders (11.14.2).** The first time, Benji asks "Play music while you cook?" right after you tell him your name (or on the start screen), so music never starts until you say yes. Anyone who hasn't answered yet sees the question once. Benji also reminds you to save a copy of your kitchen, since it's saved only on your phone: the first time once you've added about 10 foods or used the app for a week, then about once a month, with a Save a copy button right in the reminder.
- **Ready for testers (11.14.1).** A Send feedback button in Settings and on the Help page (and in Search) opens an email to us with the app version, phone, and screen size filled in. Benji's shop now says up top that unlock codes arrive by email within 24 hours. The songs are half the size, with even volume. TESTING.md is rewritten as a checklist for testers.
- **The music menu.** The music button at the top now opens a menu: what's playing with a Play or Off button, a volume slider, and every song. Pick any song you own, or "Your kitchen's song" to let the music follow your kitchen theme. Locked songs show a lock, play a 10 second sample when tapped, and say which shop item unlocks them, with a button to Benji's shop. The Play page's radio card and Search ("music") open it too, and so does `#/music`.
- **The tabs stay in one row.** If a style file fails to load, for example on a weak connection while the site is updating, the app now notices and loads it again, so the tabs no longer break into two rows with a gap above them. The tab labels also stay on one line when your phone's text size is turned up.

## New in version 11.13
- **Real music.** Benji's Kitchen now plays real songs. The Benji's Kitchen song starts when you tap Start, and the music button at the top turns it on and off. Each kitchen theme has its own song, like "Bubblegum Love" in the diner. The radio pack stations are real songs too, including "All I Move Is Caffeine" at the Coffee Shop. Shop samples play from the middle of each song. Songs need a connection and aren't saved for offline use.

## New in version 11.12
- **Theme pictures in Settings (11.12.1).** The kitchen theme picker in Settings now shows the same mini kitchens as Benji's shop, including the classic kitchen, instead of the old color swatches.
- **Benji's shop got its posters.** Every item is a poster like its Square picture: a striped awning, the price on a gold coin, and polaroids of what's inside. The theme pack shows each kitchen drawn with the theme's real colors and wall piece: the diner, log cabin, beach shack, and space station. Tap any station in the radio pack to hear a 10 second sample. The tip jar shows three tiers, Thank you, Big thanks, and You're a star, each more golden than the last, and the bundle has a Best deal ribbon.

## New in version 11.11
- **A warmer welcome (11.11.1).** The first screens now show Benji in his lit shop window. The terms are a paper notice taped under the counter with two numbered steps, read the terms and tick the box, and the "Let's get started" sign unlocks once both are done. The name screen uses the same notice.
- **A new start screen.** Benji's shop front got a full makeover: a marquee sign with light bulbs, a lit shop window with a hanging lamp and stocked shelves, Benji behind the counter saying hello, crates of produce, and wooden signs on ropes. Benji's shop now has its own sign there too.
- **Benji's shop on Today.** A shop flyer is stuck to the fridge door, so the shop is one tap away.
- **Agree to the terms first.** The first time you open Benji's Kitchen, you open the terms, tick the box, and then continue. People who already use the app see it once too.

## New in version 11.10
- **Everything in the shop is for sale (11.10.1).** Every item now has its Square checkout link. Bigger tips grow a bigger golden sprout: $1 a golden sprout, $3 a leafy one, and $5 a golden sprout in full bloom with a star flower, and the tip jar shows all three.
- **A bigger Benji's shop.** New optional extras, each unlocked with a code made for your phone's shop ID, the same way as the Fun hat pack. Everything that saves food and money stays free.
- **Kitchen theme pack ($2.99).** Four new looks for every tab: a diner with a neon EAT sign and a checkered floor, a log cabin with a window and a plaid rug, a beach shack with a life ring and a sandy floor, and a space station with a porthole full of stars. The cloth across the top and the tab shelf change too. Pick one in Settings under Display.
- **Three new hat packs ($1.99 each).** Holiday: an elf hat, reindeer antlers, a witch hat, and bunny ears. Food: a taco, sushi, a pizza slice, and a cupcake. Jobs: a firefighter helmet, a hard hat, a space helmet, and a pilot cap.
- **Benji's outfit pack ($1.99).** Round glasses, a bow tie, a cozy scarf, and a kitchen apron, worn with any hat. Pick one on the hats page.
- **Kitchen radio pack ($1.99).** Four new stations made on the phone: Coffee shop, Campfire, Ocean waves, and Holiday tunes.
- **Tip jar ($1, $3, or $5).** Any tip turns Benji's sprout gold (you can switch it back on the hats page) and earns the Supporter badge.
- **Everything bundle ($9.99).** Every item above except tips, for less than buying them one at a time.
- **The jack-o'-lantern hat.** Benji's free October hat is now a carved jack-o'-lantern with a glowing face.

## New in version 11.9
- **Easier to read, and nicer to share (11.9.3).** The red date tags, the calendar top, the Cook these note, the recipe ribbons, and the cook mode step count all have stronger contrast. On the cookbook page in dark mode, the "Grab" tags and the Show more button were nearly invisible and are now clear. Sharing the Benji's Kitchen link in a text or social app now shows a picture of Benji with a short description. Purchase help goes to the support email, signaftersix@gmail.com, which is in the shop and the Terms, and the Terms explain what Square shares for a purchase.
- **Shop codes work on one phone (11.9.2).** Benji's shop shows each phone its own shop ID, like PP-7K3Q-M9WX, and Buy copies it for you. Paste it at checkout, and the unlock code you get back only works on that phone, so it can't be shared. Your purchases and shop ID are saved in your backup, so restoring it on a new phone keeps your hats.
- **Smaller pieces in every room (11.9.1).** The tips, recipe cards, calendar, fridge shelves, and notepad are all more compact, so more of your food, recipes, and days fit on the screen at once. The recipe ribbons now sit above the cookbook page instead of over the first recipe, and the pantry audit button on an empty fridge is easy to read.
- **Every tab is its own room, and fits on the screen.** Each tab now fills exactly the space between the header and the tabs, so a normal phone never has to scroll the page. Long lists scroll inside their spot instead. The header is smaller on every tab, with round Search, Help, and Settings buttons.
- **Start screen: Benji's shop front.** A striped awning, a glowing Benji's Kitchen sign, and Benji in the shop window behind crates of produce, with a chalkboard that welcomes you back. Start and the other choices are wooden signs hanging on ropes.
- **My Food: the open fridge.** Fridge, Freezer, Pantry, and Counter are little appliance buttons. Your food sits inside a lit fridge with glass shelves, each with a price tag that says how long it has. Add food is the grocery bag. When it's empty, Benji peeks in.
- **Recipes: a recipe box and a cookbook.** Collections are index cards standing in a wooden recipe box. For you, All, and Saved are ribbon bookmarks on a lined cookbook page.
- **Plan: a wall calendar.** This week hangs on a nail, each day with its meal as a sticker and today circled. Tap an empty day to add a meal, or a planned day to turn to its page. Today's page is a chalkboard, and Week at a glance and the shopping list sit on the table.
- **Shopping: a notepad on the fridge door.** The list is written on a ruled pad. Pick another list from the tab, tear off a new one with + New, and share or rename with the two magnets. "I bought these" sits right under the pad.
- **Today fits too.** The kitchen shrinks to fit shorter screens, and the money-at-risk line is a small tag at the top of the kitchen.
- **Tips are sticky notes.** The first-time tips are small taped notes instead of big boxes.
- **Buying the Fun hat pack is turned on** through Square.

## New in version 11.8
- **Colors fixed on phones with automatic dark mode (11.8.1).** Some phones darken websites on their own, which turned the fridge, the sticky note, the game console, and the Add food bag murky. Benji's Kitchen now tells the phone it has its own dark mode, so its colors show as designed.
- **Today is Benji's kitchen.** The home screen is now a little kitchen instead of a stack of boxes. The foods to eat first are magnets on the fridge, each with how long it has. Tonight's recipe is on a chalkboard, the jar of food you saved sits on a shelf and fills up, Benji's hat hangs on a peg (tap it for his hat closet), and a game console on the counter opens Play. Benji stands on the counter and sways, and Add food is a grocery bag on the floor that stays in view on small phones. The header on Today is smaller to make room. Light and dark kitchens both.
- **Money smarts for everyone, free.** Money at risk, recipes ranked by money saved, the week plan that rescues the most money, and the smarter Fridge Sort (all described under 11.7) are now part of the free app.
- **Benji's shop.** Settings, Search, or `#/shop` opens a shop for optional extras. The first is the Fun hat pack ($1.99): a cowboy hat, a pirate hat, a viking helmet, and a frog hat, which also show on the hats page under "From Benji's shop." Buy opens a Square checkout; the buyer then gets an unlock code or link (`#/redeem/<code>`). Codes are signed, so the app can check them on the phone and nobody can make one up, and they're saved in backups. Everything that saves food and money stays free. Buying goes through the Square payment link in `buyUrl` in `data/store.js`.
- **Terms and food safety.** A new page in Settings, About, and Search (or `#/terms`) explains that every date is an estimate and to check food before eating it, plus notes on allergies, estimates, your data, and no guarantees. The start screen mentions it the first time, and each food's page has a short reminder under its freshness bar.
## New in version 11.7
- **Money at risk.** Benji now thinks about waste in dollars. Each food gets a value (from your receipts when known) and a chance of spoiling before it's used, which starts from the days left and rises for foods your kitchen has tossed before. Today shows how much food money could go to waste this week. The engine and everything that plugs it in live in `js/features/money/money.js`.
- **Recipes ranked by money saved.** For You puts the recipes that save the most food money first, each card says "Saves about $X", and All recipes has a "Saves the most food money" sort. Today's special picks the rescue that saves the most.
- **A week plan that rescues the most money.** The planner scores each meal by the dollars of food it rescues on the day it's cooked, tags each meal with what it rescues, totals it up, and lists what's still at risk with a one-tap Freeze button.
- **Fridge Sort checks your kitchen smartly.** The real-food cards are the foods Benji is least sure are still there, weighted by the money riding on them. Answer All there, About half, Almost gone, Used it up, or Tossed it, and the amounts update. Benji shows how sure he is about your kitchen on the Play page and at the end of each round.
- **A fifth game hat:** the Detective cap, for checking 25 of your real foods in Fridge Sort.

## New in version 11.6
- **Start screen.** Once the app loads, Benji greets you on a game-style start menu: Start, Benji's hats, Play a game, or Take the tour. The first time, he asks what to call you.
- **The tour on every visit.** It runs each time you open the app, until you tick "Don't show this when I open the app". You can turn it back on in Settings, and it's always in Help, Settings, and on the start screen. Shared links and bookmarks skip it.
- **Hats are easier to find.** A Hats button sits next to Play on Today, Benji's hats is near the top of Settings and on the start screen, and Benji brings up his hats every few taps and every few visits.
- **Hats you win in games.** Four new badges in the Play corner each win Benji a hat: Sweatband (play 5 rounds of Fridge Sort), Propeller cap (a perfect Fridge Sort round), Graduation cap (solve the daily food word 3 times), and Wizard hat (solve it 5 days in a row). Benji talks them up in the Play corner.
- **English only.** Spanish is gone for now: the language button, the setting, the setup choice, Benji's Spanish lines, and the Spanish text files. More languages will come in a future update. Older recipe files still carry their Spanish text, but the app ignores it.

## New in version 11.5
- **Meet Benji:** the mascot is now Benji, a green dollar sign with white gloves and a sprout on top, because every food you save is money saved.
- **The sprout grows as you save:** a seed at first, then a sprout at $10 of food saved, more leaves at $50, and a flower at $100.
- **More moods and poses:** Benji waves, cheers, points, holds a coin when the fridge is empty, gets sleepy late at night, and looks surprised.
- **Benji's hats:** Settings, Badges, or Search ("hats") opens Benji's closet. He can change hats with the seasons (knit hats, a holiday hat, a sun hat, a pumpkin hat, and a spring flower), wear any hat you pick, or go without. Badges unlock eight more: a chef's hat (First dish), an upside-down turkey with the drumsticks up like horns (Rescue squad), a party hat (On a roll), a top hat (Money saver), a crown (Zero waste week), a beret (World kitchen), a night cap (Midnight snack), and a ball cap (Little helper).
- **New app icon** with Benji on it.
- **Guided tour:** after first-time setup, Benji walks new visitors through what Benji's Kitchen is for and where everything is on Today. Take it again anytime from Help, Settings, or Search ("tour"), or at `#/tour`.

## New in version 11.4
- **Play corner:** a yellow Play button on Today opens little games that help your kitchen, plus the kitchen radio. A red dot means today's word puzzle is waiting.
- **Fridge Sort:** ten quick cards asking where foods keep best, each with a tip. A few cards are your real food ("Is your milk still in the fridge?"), so playing also keeps My Food accurate.
- **Daily food word:** guess the day's 5-letter food in 6 tries, then unlock a recipe that uses it. Keeps a streak and you can share your result.
- **Kitchen radio:** Lo-fi kitchen, Simmering pot, or Rain on the window, made right on the phone (no downloads). A little player shows above the page title while it plays. On an iPhone, silent mode mutes it.
- **Number on the app icon:** how many foods need eating today, where the phone supports it. Turn it off in Settings under Reminders.

## New in version 11.3.1
- **Smarter put-away:** bananas, avocados, tomatoes, peaches, mangoes, and pineapple go on the Counter, and onions and bread go in the Pantry, everywhere food gets added (Add food, receipts, the notepad, and "I bought these").
- **Receipts read pack sizes:** "12CT," "DOZEN," "6PK," "GAL," "1/2 GAL," and weights like "3LB" become the amount, and "2 @ 0.50" on its own line counts for the item under it.
- **Less clutter when checking a receipt:** the store name, address, and phone number no longer show up as rows.

## New in version 11.3
- **Text size:** Settings (and setup) has Regular, Large, and Extra large. The whole app grows with it, not just some words.
- **Running low:** the shopping list suggests foods you're almost out of, usually run out of about now, just finished, or always keep on hand. Tap Add, Add all, or the X to hide one for a week.
- **Cook these:** when food is close to its date, Today shows a Cook these button. It lists recipes that use up the most of that food, soonest first, and says which of your foods each one uses.

## New in version 11.2
- **Search everything:** the Search button at the top of every tab opens one box that finds your food, recipes (by name or ingredient), shopping list items, storage tips, and things the app can do, like "plan my week" or "backup." Tap any result to go straight there.
- **Nothing found?** Add what you typed to My Food or the shopping list in one tap.
- Every page has an address, so `#/search` opens search directly.

## New in version 11.1
- **Family kitchen table look:** cream paper, a red gingham cloth along the top, cards taped down with butter yellow tape, handwritten headings, and a honey wood shelf for the tabs. Today's special is a recipe card now.
- **Warm evening colors:** in dark mode the same table sits under lamplight instead of cold blue.
- **Easier to see:** buttons and boxes have clear wooden edges, and every word still meets the contrast standard.

## New in version 11
- **Today:** a new home screen that fits on one phone screen. It shows Benji's note, the three foods to use first, tonight's pick, your saved-food jar, and a big Add food button. Waste Less opens from the jar.
- **Swipe on My Food:** swipe a food left for "Used it" or "Tossed," or right to freeze it. Foods are grouped into "Eat soon" and "Good for now," with shelf buttons across the top.
- **A quicker Add food:** a sheet slides up. Type the name or tap a quick pick, tap where it goes, and tap when it goes bad (Benji's guess is already picked). Extra details are tucked away.
- **No more browser pop-ups:** new lists, renaming, deleting, and shared kitchens all use Benji sheets that slide up from the bottom.
- **Feels like an app:** opens instantly after the first visit, with no tap flashes or accidental text selection.

## New in version 10
- **Say it:** tap the microphone on My Food and say what you bought ("milk, a dozen eggs, and two pounds of chicken"). Works in Chrome on Android; the button hides itself where the phone can't do it.
- **I bought these:** check things off your shopping list, then one tap puts them all in My Food with their amounts and dates.
- **I opened it:** on a food's page. Milk, salsa, sauces, and the like switch to their shorter opened shelf life and move to the fridge.
- **Faster first load:** recipes come from one file instead of 347.
- **Home screen guide:** pictures for iPhone and Android, plus a one-tap button where the phone allows it (Settings, or Benji asks after a couple of days).
- **Share your kitchen:** Settings, then "Share your kitchen" sends a link that copies your food, lists, plan, and recipes onto another phone. No accounts, no server.
- **Readability:** every word passes the standard contrast check in day and evening colors, and keyboard focus shows a clear ring.
- **English only for now.** More languages are planned for a future update.

## Made for every age
- **Simple view by default:** one big "Add food" button, large rows, and Benji. "Show me everything" at the bottom of My Food (or in Settings) brings back filters and extras. Setup asks which you prefer.
- **A word under every tab,** everyday words instead of computer words ("Save a copy," not "Export backup"), and dates like "Eat by Thursday" or "bought Saturday."
- **Easy to read:** bigger text, Undo stays up for 12 seconds, and a speaker button on Benji's bubble reads it aloud.
- **A warm kitchen look:** paper grain, a wooden shelf, masking tape labels, recipe index cards, a notepad shopping list with a magnet, and lamplight colors at night.
- **Your kitchen:** Benji uses your name and the header says whose kitchen it is. Add your own notes to any recipe on a sticky note, and mark whose favorite it is.
- **Waste Less jar:** fills with stickers of the food you saved.
- **Little helper:** steps kids can safely do get a hand mark in cook mode, and finishing earns a sticker.

## Benji's personality
- **Hand-drawn everything.** 55 icons, 68 food stickers, and 28 dish drawings replace the phone's emoji, so the app looks the same on every phone.
- **Benji is alive.** Benji blinks, bounces and says something when you tap it, dances when you rescue food, greets you differently by time of day, and wears a hat for the season (pick a different hat, or none, in Benji's hats).
- **Moments you can feel.** A RESCUED stamp thunks down when you save food, a price tag tears in half when something's tossed, and little sounds and buzzes go with them (Settings > Sounds and buzzes).
- **Today's special** on My Food: a chalkboard with one recipe, either rescuing something that's about to go bad or the day's theme (Taco Tuesday, Soup Sunday, and so on).
- **Benji's lines** live in `data/pal/voice-en.js`. Edit them to change what Benji says.
- **Custom controls:** dropdowns, search boxes, checkboxes, and Settings switches drawn to match the market look.

## New pages
- **Food page:** tap anything on My Food. A freshness bar, what Benji thinks, quick buttons (use one, freeze, add to list, used or tossed), the best recipes that use it, how long it keeps in the fridge, pantry, and freezer, a storage tip, and the details.
- **Shelf pages:** the Fridge, Freezer, Pantry, and Counter tiles on My Food each open a page for that shelf, with "All still good" to mark everything checked.
- **Collections:** the cards across the top of Recipes. Use it up, Make it now, Ready in 20, Meal prep, Freezer friendly, Kid-friendly, Budget bites, High protein, Lighter meals, Set it and forget it, Breakfast, Something sweet, and six cuisines.
- **Week at a glance:** a placemat for each day with breakfast, lunch, and dinner, plus cost, calories, and how much food the plan rescues.
- **Badges:** 24 stickers to earn, like First rescue, Prep pro, Zero waste week, and Money saver. Benji celebrates new ones.
- **Make food last:** storage tips for 42 foods, with the ones you have listed first.
- **Waste Less** now shows money saved and a chart of the last 8 weeks.
- **About Benji's Kitchen** in Settings.

## Features
**Plan my week (Plan tab)**
- Builds 3 to 7 days of dinners. Food that expires soonest gets used first, meals share ingredients so you buy less, and repeats are avoided.
- Packs leftovers as the next day's lunch and batches breakfasts (egg muffins, overnight oats), if you turn those on.
- Respects cooking time limits, equipment, diets, dislikes, and your thumbs up and down.
- Swap any meal, lock the ones you like, then save the plan and get a shopping list in one step.

**Prep day**
- One combined plan for cooking several meals at once: preheat once, cook rice once, chop everything together, oven dishes first, then how to pack and store each one (and what to freeze).
- Built-in timers. "Done" takes the food used out of My Food and puts the cooked meals in the fridge.

**Cook mode:** big text, one step at a time, tap-to-start timers, screen stays on, read aloud, and voice commands ("next", "back", "repeat", "timer", "ingredients").

**Smarter pantry**
- Real quantities: it knows 2 lbs of chicken covers a recipe that needs 1 lb, and tells you when you're low.
- Receipt scanning, barcode scanning, quick add, and reading dates from packages.
- Learns how fast you use things and suggests restocking before you run out.
- "Still have these?" check-ins every few days keep the list accurate.
- Shopping lists grouped by store section.

**Nutrition and budget:** calories, protein, carbs, fat, and cost per serving on every recipe. Set a weekly grocery budget and a goal (high protein or lighter meals) in setup, and the planner aims for them. Shopping lists show an estimated total, and prices update from your scanned receipts.

**Helpful extras:** leftover ideas when you open leftovers, a kid-friendly filter, a "20 minutes, use what I have" button, paste a recipe from any website into the add-recipe form, add your meal plan to your calendar, and print the plan, shopping list, or prep sheet.

**Help:** the ? button explains everything, and short tips appear the first time you open each section. Settings > Check what this phone supports shows which features work on your phone.

**Recipes:** 347 recipes, including 100 new meal-prep recipes (egg muffins, overnight oats, burrito bowls, soy-ginger and Mediterranean bowls, freezer burritos, pasta bakes, slow cooker and pressure cooker meals, soups, and chili). Each one lists how long it keeps, whether it freezes, and what equipment it needs.

## How the project is organized
```
index.html            the shell: header, tabs, splash screen, and the script list
sw.js                 offline support (offline-files.js lists what it saves)
manifest.json         home screen icon and shortcuts
screens/              one HTML file per page
  tabs/               My Food, Recipes, Plan, Shopping, Waste Less
  food/ recipes/ plan/ stats/ settings/ sheets/
css/
  base/ layout/ components/ screens/ themes/
js/
  boot/               splash screen and the loader that pulls in every page and recipe
  router/             page addresses, sliding pages, and the back button
  core/               saving, dates, amounts, matching names, diets, scoring, shelf life
  ui/                 small shared pieces (cards, toasts, confetti)
  pal/                Benji's face, moods, lines, and emoji
  planner/            the automatic week planner and prep day builder
  features/           timers, voice, receipts, reminders, backup, badges, budget, and more
  screens/            the code for each page
  app/                wiring buttons and starting the app
data/
  recipes/            347 recipes, one file each, in category folders, plus index.json
    breakfast/ (84)  lunch/ (35)  drinks/ (15)  sides-and-snacks/ (10)  desserts/ (3)
    dinner-asian/ (72)  dinner-american/ (49)  dinner-italian/ (26)
    dinner-mexican/ (21)  dinner-indian/ (21)  dinner-mediterranean/ (11)
  food/               shelf life, nutrition, prices, aisles, storage tips, and more
  lang/en/            Benji's casual English and plain-word versions
  pal/                Benji's lines
  badges.js, collections.js, specials.js
img/
  pal/ places/ badges/ illustrations/ icons/ (icons/ui/ has the hand-drawn icons)
  food/               food stickers
  dishes/             dish drawings for recipes
tools/list-files.py   rebuilds offline-files.js after you add or rename files
```

## Setup
- **GitHub Pages:** upload everything, keeping the folders, to a public repository. GitHub's website takes up to 100 files per upload. Every recipe folder is under 100 files, so each one can go up in a single batch.
- **It needs a web address.** Because pages and recipes load as separate files, opening `index.html` straight from your phone's files won't work. Use your GitHub Pages link. In Acode, use its preview server.
- **After an update,** the app may show the old version once while it saves the new one in the background. Close and reopen it.

## Adding a recipe
1. Copy any file from the folder it belongs in (like `data/recipes/breakfast/`) and rename it, like `my-new-dish.json`.
2. Change the name, time, servings, ingredients (`"amount|ingredient"`, add `|o` at the end for optional), and steps.
3. Add it to `data/recipes/index.json` with its folder, like `"breakfast/my-new-dish.json"`. A new category is just a new folder.
That's it. To open fast, the app reads `data/recipes.json`, which holds every recipe in one file, and downloads only the recipe files it doesn't find there, so new recipes show up right away. Edits to an existing recipe file are picked up by a quiet check once a day. To have them show up immediately, ask me to rebuild `data/recipes.json`.

## Recipe suggestions
Set your address near the top of `js/core/config.js`: `const SUGGEST_EMAIL = ["yourname", "gmail.com"].join("@");`

## Known limits
- **Fonts** load from Google Fonts the first time you open the app online. After that they're saved for offline use.
- **Nutrition and prices are estimates** based on typical US values. Prices get more accurate as you scan receipts.
- **Quantities are estimates.** Weights for things like "1 onion" or "1 bag of spinach" are typical averages.
- **Receipt and date reading** need internet the first time and can misread text, so there's always a review step.
- **Voice commands** work best in Chrome on Android. iPhone support is limited.
- **Background notifications** only work in Chrome on Android with the app on the home screen. Calendar reminders and in-app timers work everywhere, but a timer may not sound if your phone locks the browser.
- **Diet and allergy labels** are a helper, not a guarantee. Always check package labels.
- **Data stays on each device.** Use Settings > Export backup to move it or keep it safe.
