# Kedai Kita

Open `index.html` in a browser. Keep `business.js`, `scene.js`, `app.js` and `audio.js` beside it. No installation or server is required.

Every outlet runs automatically. A starter chef and waiter are included with each new restaurant. Hire additional chefs to cook in parallel and waiters to deliver in parallel. Food and staff costs are deducted from each sale. Staff have no fixed idle wage.

The Outlets tab opens actual additional restaurants with independent menus, tables, staff, ratings, customers, Fever and upgrades. Mamak, Kopitiam, Noodle House and Grill concepts can each be opened multiple times. All outlets contribute to shared group funds.

Each concept now has a distinct busy period. Mamak draws late-night diners, with a football-night surge after 20:00 every third game day. Kopitiam draws breakfast customers from 06:00–11:00 and diners finish eating 40% sooner. Noodle House gets its biggest crowd at lunch from 11:00–14:00. Grill draws dinner customers from 18:00–23:00, charging 25% more for orders placed then while those orders take 35% longer to prepare. The active outlet's specialty is shown below the Fever bar. Open **Staff** to move an idle chef or waiter to another outlet; each outlet must retain at least one of each, and a busy staff member finishes their job before becoming eligible to move. Transfers are saved with the existing `kedaiEmpire2` data.

One game day takes four real minutes. Restaurants never close. Night traffic is quieter and lunch and dinner are busier. The HUD shows the current period and next peak. Fever fills after six diners, stays ready until you press **Start Fever**, and lasts 10 seconds plus upgrades. Tap a VIP or a table with under 15 seconds of patience to make it the kitchen priority. Staff still run the outlet automatically if you do nothing. VIPs are limited to one per outlet per game day.

Progress saves in browser local storage under `kedaiEmpire2`. The previous `kedaiKita1` save is migrated on first launch and left intact. Previous passive branches become real outlets. The starter crew is included when migrating.

When the browser is closed or the tab is hidden, trade is estimated on return using each outlet's prices, demand, seating and staff capacity. Offline earnings start with an eight real-hour cap per absence. The **Goals** tab offers four group-wide Offline capacity upgrades, each adding two hours, to a maximum of 16 hours. The welcome report shows the credited time and amount and explicitly says when the cap was reached. The visible customers resume their existing visits. This is a local game, with no background server or cloud save.

Kitchen training adds visible equipment, local advertising adds a sign, and a rating of at least 4.5 stars adds a recommendation sticker. Cooking chefs flip a pan, and waiters carry a colored dish labelled by the order. Casual passersby are subdued so the waiting line stands out. Tap **Sound off** to enable the locally synthesized cash and wok cues plus a short rhythmic Fever music loop; sound starts muted and needs no audio files.

Run `node business.test.cjs` to check staff service, manual Fever, table priority, concept busy periods, saved staff transfers, independent outlets, save migration, base and upgraded offline caps, visual drawing paths and VIP limits.

The Goals tab adds six milestones followed by repeatable growth contracts. Rewards are claimed once per stage. Existing business progress counts toward milestones.

Live events begin after an outlet has served 20 guests. Food blogger visits bring extra traffic. Kitchen faults and ingredient shortages expire after a minute or can be resolved with a payment. New events do not start while the game is offline. Active events expire with elapsed offline time.

Guest comfort adds patience and tips. Supplier contracts reduce ingredient costs on new orders. Group operations research speeds up every outlet. Paid food festivals offer a repeatable traffic boost. All progression is included in the existing save.

Concept pricing gives Kopitiam, Noodle House and Grill small menu premiums capped at RM3 per base item. Entry drinks keep their existing prices. Fair prices increase alongside selling prices, and ingredient costs stay the same. Local upgrades and hires cost 6%, 10% and 15% more respectively, while Mamak keeps its original costs. Recipe upgrades use the original recipe price to avoid multiplying both premiums. Existing saves are adjusted once, preserving the player's markup relative to fair prices. Active bills stay unchanged.
