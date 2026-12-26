# Protein Planner: content review

**Status: DRAFT. Every nutrient value and every clinical g/kg rate below is TO BE VERIFIED by Dr Amar Damodar before release.** Nothing here is medical advice. The app keeps `DRAFT = true` until sign-off.

## How values were made

- **No protein / phosphorus / potassium / sodium number is typed by hand.** `tools/extract_sources.py` copies per-100 g values from USDA FoodData Central CSV downloads into `tools/source_data.json`. `tools/build_content.py` multiplies by the serving gram weight.
- Sources:
  - **USDA FDC SR Legacy (April 2018)** for groceries and plainly cooked foods.
  - **USDA FDC FNDDS 2021–2023** (survey download Oct 2024) for fast-food / restaurant-style items. These are **standard recipes / survey averages**, not measured restaurant dishes. Flagged on each card.
- Protein rounded to 0.1 g. Phosphorus, potassium, and sodium rounded to nearest 5 mg (nearest 25 mg above 1,000 mg).
- Build **fails** if any cited FDC record is missing protein, P, K, or Na.
- The app shows running mineral totals for CKD and dialysis profiles but **does not invent daily phosphorus / potassium / sodium caps**. If official caps are added later, cite them and flag for review.

## Clinical protein rates (NEEDS VERIFICATION)

| Profile | App default g/kg | Guideline range used | Citation | Status |
|---|---:|---|---|---|
| CKD, not on dialysis | **0.6** | 0.55–0.6 | KDOQI Clinical Practice Guideline for Nutrition in CKD: 2020 Update (NKF / Academy of Nutrition and Dietetics). Statement 3.0.1: 0.55–0.60 g dietary protein/kg body weight/day (or very-low-protein diet with keto-analogs). Statement 3.0.2 (diabetes, OPINION): 0.6–0.8 g/kg/day. | **NEEDS VERIFICATION** |
| Dialysis (HD / PD) | **1.2** | 1.0–1.2 | KDOQI 2020 Update. Statement 3.0.3: MHD (1C) or PD (OPINION) 1.0–1.2 g/kg body weight/day. Statement 3.0.4 (diabetes, OPINION): same 1.0–1.2 g/kg/day. | **NEEDS VERIFICATION** |
| General adult (no kidney disease) | **1.2** | 0.8–1.6 | Dietary Guidelines for Americans, 2025–2030: protein goal of 1.2–1.6 g/kg/day, adjusted for calorie needs (https://cdn.realfood.gov/DGA.pdf). Adult RDA 0.8 g/kg (National Academies, 2002/2005) is the adjustable minimum. | **NEEDS VERIFICATION** |
| Older adult (65+) | **1.2** | 0.8–1.6 | Same default and range as General adult, from the 2025–2030 Dietary Guidelines for Americans (https://cdn.realfood.gov/DGA.pdf). Adult RDA 0.8 g/kg is the adjustable minimum. | **NEEDS VERIFICATION** |
| Active / athlete | **1.6** | 1.2–2.0 | ACSM/Academy/Dietitians of Canada Joint Position Statement, Nutrition and Athletic Performance (Thomas, Erdman, Burke, Med Sci Sports Exerc. 2016): 1.2–2.0 g/kg/day. ISSN Position Stand (Jäger et al., J Int Soc Sports Nutr. 2017): typically 1.4–2.0 g/kg/day. Default 1.6 is mid-range. | **NEEDS VERIFICATION** |

### Body-weight basis (NEEDS VERIFICATION)
- The app currently multiplies the entered body weight (lb or kg) by the selected g/kg rate.
- KDOQI / renal nutrition practice often uses **ideal body weight** or **adjusted body weight** rather than actual weight for obese or underweight patients. **Please decide which weight basis the app should use** before release.
- CKD diabetes range (0.6–0.8 g/kg, KDOQI opinion) is noted in-app but is not a separate profile yet.

## Profile notes

### CKD, not on dialysis
- Suggested range for metabolically stable adults with CKD stages 3–5 without diabetes, under close clinical supervision.
- Citation: KDOQI Clinical Practice Guideline for Nutrition in CKD: 2020 Update (NKF / Academy of Nutrition and Dietetics). Statement 3.0.1: 0.55–0.60 g dietary protein/kg body weight/day (or very-low-protein diet with keto-analogs). Statement 3.0.2 (diabetes, OPINION): 0.6–0.8 g/kg/day.
- URL: https://www.ajkd.org/article/S0272-6386(20)30726-5/fulltext
- Diabetes CKD suggestion in KDOQI is 0.6–0.8 g/kg/day (opinion) — not the default used here.
- Very-low-protein diet with keto-analogs (0.28–0.43 g/kg + analogs) is not modeled in this app.
- Whether to use actual, ideal, or adjusted body weight for the g/kg calculation needs clinician decision.

### Dialysis (HD / PD)
- Suggested range for metabolically stable adults on maintenance hemodialysis or peritoneal dialysis.
- Citation: KDOQI 2020 Update. Statement 3.0.3: MHD (1C) or PD (OPINION) 1.0–1.2 g/kg body weight/day. Statement 3.0.4 (diabetes, OPINION): same 1.0–1.2 g/kg/day.
- URL: https://www.ajkd.org/article/S0272-6386(20)30726-5/fulltext
- Higher intakes may be considered for glycemic control in some patients with diabetes (KDOQI opinion).
- Actual vs ideal/adjusted body weight for dosing needs clinician decision.

### General adult (no kidney disease)
- Everyday protein goal for adults under 65 without kidney disease. Default 1.2 g/kg/day from the 2025–2030 Dietary Guidelines for Americans (goal 1.2–1.6 g/kg/day, adjusted for calorie needs). The adult RDA of 0.8 g/kg is the minimum you can set.
- Citation: Dietary Guidelines for Americans, 2025–2030: protein goal of 1.2–1.6 g/kg/day, adjusted for calorie needs. The adult RDA of 0.8 g protein/kg/day (Institute of Medicine / National Academies Dietary Reference Intakes, 2002/2005) is the minimum you can set in the app.
- URL (DGA 2025–2030): https://cdn.realfood.gov/DGA.pdf
- URL (RDA): https://nap.nationalacademies.org/catalog/10490/dietary-reference-intakes-for-energy-carbohydrate-fiber-fat-fatty-acids-cholesterol-protein-and-amino-acids
- Dr D approved 1.2 g/kg as the default (was 0.8). At 150 lb the suggested goal is now ~82 g (was ~54 g).
- People with kidney disease should follow their care team's goal, not this profile.

### Older adult (65+)
- Everyday protein goal for adults 65 and older without kidney disease. Same default (1.2 g/kg) and adjustable range (0.8–1.6) as General adult, from the 2025–2030 Dietary Guidelines for Americans.
- Citation and URLs: same as General adult.
- Reached when the person says they do not have kidney disease, are 65 or older, and have an everyday activity level. Regular training still maps to the Active / athlete profile (1.6 g/kg).
- People with kidney disease should follow their care team's goal, not this profile.

### Active / athlete
- A training-oriented protein goal for people who work out regularly or compete. Default 1.6 g/kg/day, adjustable 1.2–2.0 g/kg/day.
- Citation: ACSM/Academy/Dietitians of Canada Joint Position Statement, Nutrition and Athletic Performance (Thomas, Erdman, Burke, Med Sci Sports Exerc. 2016): 1.2–2.0 g protein/kg/day. ISSN Position Stand: protein and exercise (Jäger et al., J Int Soc Sports Nutr. 2017): typically 1.4–2.0 g/kg/day for exercising individuals. App default 1.6 g/kg is mid-range; strength-focused training is often toward the higher end.
- URL (ACSM 2016): https://doi.org/10.1249/MSS.0000000000000852
- URL (ISSN 2017): https://doi.org/10.1186/s12970-017-0177-8
- Educational only — not a training or body-composition prescription.
- People with kidney disease should follow their care team's goal, not this profile.

## Food sets

- **Everyday US (`us`)**: groceries + common US restaurant items + branded shakes/bars.
- **I'm a vegetarian (`veg`)**: no meat or fish; eggs and dairy included. Meaty restaurant items and gelatin bars excluded.
- **Desi vegetarian (`desi`)**: lacto-vegetarian (dairy ok). No meat, fish, or eggs. Split moong dal is not a separate USDA cooked record — whole cooked moong is used.
- **Desi non-veg (`desinv`)**: added Dec 26 2026 at Dr D's request. All Desi vegetarian staples, plus eggs, chicken, fish & seafood (including shrimp), lamb/goat, whey / milk-based shakes and powders, and 10 new USDA Desi non-veg dishes. Beef, pork, turkey, duck and US fast-food items are not included (editorial choice — NEEDS VERIFICATION).
- Counts: us=228, veg=172, desi=132, desinv=210, total=256 (Desi non-veg update; Vegetarian went 171 → 172 because the new vegetable omelet is an egg dish)

## Meal pattern suggestion (NEEDS VERIFICATION)

- Educational defaults only — **not** a treatment for kidney disease.
- CKD / general: **3 meals** (no snacks).
- Dialysis: **3 meals + 1 snack** because daily protein targets are higher — rationale pending Dr D sign-off.
- User can change total eating times from 2–6. Daily protein is split evenly across those slots for simple per-meal goals.
- No guideline citation found that mandates a meal count for CKD protein distribution; mark as educational default.

## Meal-role tags for ranking (EDITORIAL — not USDA)

- Each food card has a `meals` list: one or more of `breakfast`, `lunch`, `dinner`, `snack`.
- **These tags are editorial metadata only.** They do not change nutrient values.
- The app uses them so top picks and the default food list match the current meal slot (e.g. eggs/yogurt at breakfast, not fish fillets).
- Within a meal-appropriate set, existing profile ranking still applies (protein usefulness; P/K/Na burden for CKD/dialysis).
- Top picks also enforce category diversity (at most one fish item unless the user searched for fish).
- Fallback: lunch↔dinner may share foods when a slot is thin; fish and dinner meats are never promoted into breakfast or snack top picks.
- **NEEDS VERIFICATION** — confirm meal tags with Dr D before release.

## Food cards

Total foods: **256** (246 before the Desi non-veg update; 235 before the Dec 26 additions)

| ID | Sets | Meals | Food | Serving | g | Protein g | P mg | K mg | Na mg | Source | Flags |
|---|---|---|---|---|---:|---:|---:|---:|---:|---|---|
| chicken-breast | us,desinv | lunch,dinner | 🍗 Chicken breast, roasted | 3 oz cooked (≈½ breast) | 85 | 26.4 | 195 | 220 | 65 | SR 171477 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| chicken-thigh | us,desinv | lunch,dinner | 🍗 Chicken thigh, roasted, meat only | 3 oz cooked | 85 | 21.0 | 195 | 230 | 90 | SR 172388 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| turkey-breast | us | lunch,dinner | 🦃 Turkey breast, roasted | 3 oz cooked | 85 | 25.6 | 195 | 210 | 85 | SR 171496 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| ground-beef-90 | us | lunch,dinner | 🥩 Ground beef 90% lean, broiled | 3 oz cooked patty | 85 | 22.2 | 170 | 285 | 60 | SR 174031 | NEEDS VERIFICATION |
| sirloin | us | dinner | 🥩 Top sirloin steak, broiled, lean | 3 oz cooked | 85 | 25.7 | 200 | 325 | 55 | SR 168635 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| pork-loin | us | dinner | 🐷 Pork loin chop, lean, broiled | 3 oz cooked | 85 | 22.7 | 195 | 305 | 50 | SR 168240 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| pork-tenderloin | us | dinner | 🐷 Pork tenderloin, roasted, lean | 3 oz cooked | 85 | 22.2 | 225 | 360 | 50 | SR 168250 | NEEDS VERIFICATION |
| ham-deli | us | breakfast,lunch | 🥓 Deli ham, sliced (96% fat free) | 2 oz (56 g) | 56 | 9.4 | 140 | 260 | 530 | SR 173863 | CHOSEN SERVING; See nv; See note; NEEDS VERIFICATION |
| salmon | us,desinv | lunch,dinner | 🐟 Atlantic salmon, farmed, cooked | 3 oz cooked | 85 | 18.8 | 215 | 325 | 50 | SR 175168 | NEEDS VERIFICATION |
| cod | us,desinv | dinner | 🐟 Atlantic cod, cooked | 3 oz cooked | 85 | 19.4 | 115 | 205 | 65 | SR 171956 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| tuna-canned | us,desinv | lunch,dinner,snack | 🐟 Canned light tuna in water, drained | 3 oz drained | 85 | 16.5 | 120 | 150 | 210 | SR 173709 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| shrimp | us,desinv | lunch,dinner | 🦐 Shrimp, cooked | 3 oz cooked | 85 | 20.4 | 200 | 220 | 95 | SR 175180 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| tilapia | us,desinv | dinner | 🐟 Tilapia, cooked, dry heat | 1 fillet (87 g) | 87 | 22.8 | 175 | 330 | 50 | SR 175177 | NEEDS VERIFICATION |
| catfish | us,desinv | dinner | 🐟 Catfish, farmed, cooked, dry heat | 3 oz cooked | 85 | 15.7 | 210 | 310 | 100 | SR 175166 | NEEDS VERIFICATION |
| trout | us,desinv | dinner | 🐟 Rainbow trout, farmed, cooked, dry heat | 3 oz cooked | 85 | 20.2 | 230 | 380 | 50 | SR 173718 | NEEDS VERIFICATION |
| tuna-fresh | us,desinv | dinner | 🐟 Yellowfin tuna, fresh, cooked, dry heat | 3 oz cooked | 85 | 24.8 | 285 | 450 | 45 | SR 172006 | NEEDS VERIFICATION |
| sardines-oil | us,desinv | lunch,dinner | 🐟 Sardines, Atlantic, canned in oil, drained | 1 can drained (~3.2 oz / 92 g) | 92 | 22.7 | 450 | 365 | 280 | SR 175139 | NEEDS VERIFICATION |
| pollock | us,desinv | dinner | 🐟 Alaska pollock, cooked | 3 oz cooked | 85 | 16.5 | 175 | 310 | 140 | SR 173726 | NEEDS VERIFICATION |
| halibut | us,desinv | dinner | 🐟 Halibut, Atlantic & Pacific, cooked, dry heat | 3 oz cooked | 85 | 19.2 | 245 | 450 | 70 | SR 174201 | NEEDS VERIFICATION |
| mahi | us,desinv | dinner | 🐟 Mahi-mahi, cooked, dry heat | 3 oz cooked | 85 | 20.2 | 155 | 455 | 95 | SR 171992 | NEEDS VERIFICATION |
| egg | us,veg,desinv | breakfast,lunch | 🥚 Hard-boiled egg | 1 large | 50 | 6.3 | 85 | 65 | 60 | SR 173424 | NEEDS VERIFICATION |
| egg-white | us,veg,desinv | breakfast,lunch,snack | 🥚 Egg white, raw | 3 large whites (≈99 g) | 99 | 10.8 | 15 | 160 | 165 | SR 172183 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| greek-yogurt | us,desi,veg,desinv | breakfast,lunch,snack | 🥛 Greek yogurt, plain, nonfat | 1 container (170 g) | 170 | 17.3 | 230 | 240 | 60 | SR 170894 | NEEDS VERIFICATION |
| greek-yogurt-lowfat | us,desi,veg,desinv | breakfast,lunch,snack | 🥛 Greek yogurt, plain, lowfat | 1 container (200 g) | 200 | 19.9 | 275 | 280 | 70 | SR 170903 | NEEDS VERIFICATION |
| greek-yogurt-whole | us,desi,veg,desinv | breakfast,lunch,snack | 🥛 Greek yogurt, plain, whole milk | ¾ cup (170 g) | 170 | 15.3 | 230 | 240 | 60 | SR 171304 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| yogurt-lf | us,desi,veg,desinv | breakfast,lunch,snack | 🥛 Yogurt (dahi-style), plain, low fat | 1 cup (245 g) | 245 | 12.9 | 355 | 575 | 170 | SR 170886 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| yogurt-whole | us,desi,veg,desinv | breakfast,lunch,snack | 🥛 Yogurt (dahi), plain, whole milk | 1 cup (245 g) | 245 | 8.5 | 235 | 380 | 115 | SR 171284 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| cottage | us,veg,desi,desinv | breakfast,lunch,snack | 🧀 Cottage cheese, 2% milkfat | ½ cup (113 g) | 113 | 11.8 | 170 | 140 | 350 | SR 172182 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| cottage-1pct | us,veg,desi,desinv | breakfast,lunch,snack | 🧀 Cottage cheese, 1% milkfat | ½ cup (113 g) | 113 | 14.0 | 150 | 95 | 460 | SR 173417 | NEEDS VERIFICATION |
| cheddar | us,veg,desi,desinv | lunch,snack | 🧀 Cheddar cheese | 1 oz (28 g) | 28 | 6.8 | 130 | 20 | 180 | SR 170899 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| mozzarella | us,veg,desi,desinv | lunch,snack | 🧀 Mozzarella, part-skim | 1 oz (28 g) | 28 | 6.8 | 130 | 25 | 175 | SR 170847 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| milk-2pct | us,desi,veg,desinv | breakfast,snack | 🥛 Milk, 2% reduced fat | 1 cup (244 g) | 244 | 8.1 | 225 | 340 | 115 | SR 171267 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| buttermilk | us,desi,veg,desinv | breakfast,lunch,snack | 🥛 Buttermilk (chaas-style), cultured, reduced fat | 1 cup (245 g) | 245 | 10.0 | 200 | 440 | 255 | SR 167697 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| paneer | desi,veg,desinv | lunch,dinner | 🧀 Paneer | 3 oz (85 g) | 85 | 13.5 | 415 | 620 | 155 | FNDDS 2705740 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| tofu-firm | us,desi,veg,desinv | lunch,dinner | 🧈 Firm tofu (calcium-set) | ¼ cup (63 g) | 63 | 10.9 | 120 | 150 | 10 | SR 172475 | NEEDS VERIFICATION |
| tempeh | us,veg,desi,desinv | lunch,dinner | 🫘 Tempeh | 3 oz (85 g) | 85 | 17.2 | 225 | 350 | 10 | SR 174272 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| edamame | us,veg,desi,desinv | lunch,snack | 🫛 Edamame, prepared from frozen | ½ cup (78 g) | 78 | 9.3 | 130 | 340 | 0 | SR 168411 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| black-beans | us,veg,desi,desinv | lunch,dinner | 🫘 Black beans, boiled, no salt | ½ cup (86 g) | 86 | 7.6 | 120 | 305 | 0 | SR 173735 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| lentils | us,desi,veg,desinv | lunch,dinner | 🥣 Lentils (masoor), boiled, no salt | ½ cup (99 g) | 99 | 8.9 | 180 | 365 | 0 | SR 172421 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| chickpeas | us,desi,veg,desinv | lunch,dinner | 🫘 Chickpeas (chana), boiled, no salt | ½ cup (82 g) | 82 | 7.3 | 140 | 240 | 5 | SR 173757 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| kidney-beans | us,desi,veg,desinv | lunch,dinner | 🫘 Kidney beans (rajma), boiled, no salt | ½ cup (89 g) | 89 | 7.7 | 125 | 360 | 0 | SR 173740 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| moong | us,desi,veg,desinv | breakfast,lunch,dinner | 🫘 Moong (mung beans), boiled, no salt | ½ cup (101 g) | 101 | 7.1 | 100 | 270 | 0 | SR 174257 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| moong-sprouts | desi,veg,desinv | breakfast,lunch,snack | 🌱 Moong sprouts, boiled, no salt | 1 cup (124 g) | 124 | 2.5 | 35 | 125 | 10 | SR 169137 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| toor | desi,veg,desinv | lunch,dinner | 🥣 Toor / arhar (pigeon peas), boiled, no salt | ½ cup (84 g) | 84 | 5.7 | 100 | 325 | 0 | SR 172437 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| lobia | desi,veg,desinv | lunch,dinner | 🫘 Lobia (black-eyed peas), boiled, no salt | ½ cup (86 g) | 86 | 6.6 | 135 | 240 | 0 | SR 173759 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| urad | desi,veg,desinv | lunch,dinner | 🥣 Urad (mungo beans), boiled, no salt | ½ cup (90 g) | 90 | 6.8 | 140 | 210 | 5 | SR 172427 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| peanut-butter | us,desi,veg,desinv | breakfast,snack | 🥜 Peanut butter, smooth, no salt | 2 tbsp (32 g) | 32 | 7.1 | 105 | 180 | 5 | SR 172470 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| peanuts | us,desi,veg,desinv | snack | 🥜 Peanuts, dry-roasted, no salt | 1 oz (28 g) | 28 | 6.8 | 100 | 180 | 0 | SR 173806 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| almonds | us,veg,desi,desinv | snack | 🌰 Almonds | 1 oz (28 g) | 28 | 5.9 | 135 | 205 | 0 | SR 170567 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| quinoa | us,veg,desi,desinv | lunch,dinner | 🍚 Quinoa, cooked | 1 cup (185 g) | 185 | 8.1 | 280 | 320 | 15 | SR 168917 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| soymilk | us,desi,veg,desinv | breakfast,snack | 🥛 Soymilk, original, unfortified | 1 cup (243 g) | 243 | 7.9 | 125 | 285 | 125 | SR 172446 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| soy-isolate | desi,veg,desinv | lunch,dinner,snack | 🥤 Soy protein isolate (dry) | 1 oz (28 g) | 28 | 24.7 | 215 | 25 | 280 | SR 174276 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| oats | us,veg,desi,desinv | breakfast | 🥣 Oatmeal, cooked in water, no salt | 1 cup (234 g) | 234 | 5.9 | 180 | 165 | 10 | SR 173905 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| ww-bread | us,veg,desi,desinv | breakfast,lunch | 🍞 Whole-wheat bread | 1 slice (28 g) | 28 | 3.5 | 60 | 70 | 125 | SR 172688 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| rice | us,desi,veg,desinv | lunch,dinner | 🍚 White rice, cooked | 1 cup (158 g) | 158 | 4.3 | 70 | 55 | 0 | SR 168878 | NEEDS VERIFICATION |
| potato | us,veg,desi,desinv | lunch,dinner | 🥔 Potato, boiled in skin, flesh only | 1 medium (167 g) | 167 | 3.1 | 75 | 635 | 5 | SR 170438 | CHOSEN SERVING; See nv; See note; NEEDS VERIFICATION |
| broccoli | us,veg,desi,desinv | lunch,dinner | 🥦 Broccoli, boiled, no salt | ½ cup (78 g) | 78 | 1.9 | 50 | 230 | 30 | SR 169967 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| spinach | us,desi,veg,desinv | lunch,dinner | 🥬 Spinach, boiled, no salt | ½ cup (90 g) | 90 | 2.7 | 50 | 420 | 65 | SR 168463 | CHOSEN SERVING; See nv; See note; NEEDS VERIFICATION |
| avocado | us,veg,desi,desinv | breakfast,lunch | 🥑 Avocado | ½ fruit (68 g) | 68 | 1.4 | 35 | 330 | 0 | SR 171705 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| banana | us,veg,desi,desinv | breakfast,snack | 🍌 Banana | 1 medium (118 g) | 118 | 1.3 | 25 | 420 | 0 | SR 173944 | See note; NEEDS VERIFICATION |
| apple | us,veg,desi,desinv | snack | 🍎 Apple, with skin | 1 medium (182 g) | 182 | 0.5 | 20 | 195 | 0 | SR 171688 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| idli | desi,veg,desinv | breakfast | 🍚 Idli (USDA recipe) | 2 idli (76 g) | 76 | 4.8 | 50 | 175 | 190 | FNDDS 2708346 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| dosa-plain | desi,veg,desinv | breakfast | 🥞 Plain dosa (USDA recipe) | 1 medium (80 g) | 80 | 4.6 | 60 | 85 | 245 | FNDDS 2708347 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| mcdonalds-burger | us | lunch,dinner | 🍔 Hamburger (McDonald's style, USDA) | 1 hamburger (100 g) | 100 | 13.3 | 110 | 195 | 485 | FNDDS 2706924 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| cheeseburger-ff | us | lunch,dinner | 🍔 Cheeseburger, fast food, small patty | 1 cheeseburger (115 g) | 115 | 18.9 | 245 | 220 | 585 | FNDDS 2706889 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| grilled-chicken-sandwich | us | lunch,dinner | 🥪 Grilled chicken sandwich, fast food | 1 regular sandwich (140 g) | 140 | 30.1 | 240 | 360 | 600 | FNDDS 2707005 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| fried-fish-sandwich | us | lunch,dinner | 🐟 Fried fish sandwich, fast food | 1 regular sandwich (130 g) | 130 | 18.8 | 240 | 300 | 600 | FNDDS 2707020 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| egg-meat-cheese-sandwich | us | breakfast | 🥪 Egg sandwich with meat and cheese | 1 regular (180 g) | 180 | 23.5 | 345 | 300 | 920 | FNDDS 2707310 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| cheese-pizza | us,veg | lunch,dinner | 🍕 Cheese pizza, restaurant, thin crust | 1 medium-pizza slice (63 g) | 63 | 7.2 | 135 | 110 | 340 | FNDDS 2708615 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| burrito-beans-cheese | us | lunch,dinner | 🌯 Burrito with beans and cheese (and beef) | 1 small/regular (220 g) | 220 | 24.5 | 380 | 465 | 1075 | FNDDS 2708537 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| taco-beef-cheese | us | lunch,dinner | 🌮 Hard taco, beef and cheese | 1 taco (105 g) | 105 | 16.2 | 235 | 225 | 395 | FNDDS 2708515 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| pad-thai-chicken | us | lunch,dinner | 🍜 Pad Thai with chicken (USDA recipe) | 1 cup (200 g) | 200 | 16.3 | 180 | 305 | 770 | FNDDS 2708806 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| beef-veg-stirfry | us | dinner | 🥡 Beef and vegetables, soy-based sauce | 1 cup (217 g) | 217 | 25.4 | 210 | 510 | 540 | FNDDS 2706737 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| california-roll | us | lunch,dinner | 🍣 California sushi roll | 6 pieces (180 g) | 180 | 5.3 | 110 | 85 | 770 | FNDDS 2708961 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| protein-shake-rtd | us,veg,desinv | breakfast,lunch,snack | 🥤 High-protein shake, ready-to-drink (NFS) | 1 cup / ~8 fl oz (256 g) | 256 | 16.9 | 350 | 460 | 185 | FNDDS 2710726 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| shake-premier-chocolate | us,veg,desinv | breakfast,lunch,snack | 🥤 Premier Protein shake, chocolate | 1 shake (330 ml ≈ 330 g) | 330 | 30.0 | 620 | 420 | 180 | BRAND 2666265 | See nv; NEEDS VERIFICATION |
| shake-premier-vanilla | us,veg,desinv | breakfast,lunch,snack | 🥤 Premier Protein shake, vanilla | 1 shake (330 ml ≈ 330 g) | 330 | 30.0 | 550 | 180 | 230 | BRAND 2622649 | See nv; NEEDS VERIFICATION |
| shake-orgain-chocolate | us,veg,desinv | breakfast,lunch,snack | 🥤 Orgain grass-fed protein shake, chocolate fudge (16 g) | 1 carton (330 ml ≈ 330 g) | 330 | 16.0 | 390 | 320 | 270 | BRAND 2665167 | See nv; NEEDS VERIFICATION |
| shake-orgain-plant-vanilla | us,desi,veg,desinv | breakfast,lunch,snack | 🥤 Orgain plant protein shake, vanilla bean (16 g) | 1 carton (330 ml ≈ 330 g) | 330 | 16.0 | 100 | 120 | 260 | BRAND 2640564 | See nv; NEEDS VERIFICATION |
| shake-on-vanilla | us,veg,desinv | breakfast,lunch,snack | 🥤 Optimum Nutrition Gold Standard shake, vanilla (24 g) | 1 carton (325 ml ≈ 325 g) | 325 | 24.0 | 400 | 300 | 250 | BRAND 2627740 | See nv; NEEDS VERIFICATION |
| shake-ensure-max-chocolate | us,veg,desinv | breakfast,lunch,snack | 🥤 Ensure Max Protein shake, milk chocolate (30 g) | 1 carton (330 ml ≈ 330 g) | 330 | 30.0 | 400 | 420 | 240 | BRAND 2381365 | See nv; NEEDS VERIFICATION |
| bar-clif-builders-mint | us,veg | snack,breakfast | 🍫 Clif Builder's Max protein bar, mint chocolate chip | 1 bar (97 g) | 97 | 30.0 | 200 | 240 | 390 | BRAND 498022 | See nv; NEEDS VERIFICATION |
| bar-kirkland-pb-choc | us,veg | snack,breakfast | 🍫 Kirkland Signature protein bar, chocolate peanut butter chunk | 1 bar (60 g) | 60 | 21.0 | 100 | 140 | 250 | BRAND 2160566 | See nv; NEEDS VERIFICATION |
| bar-one-cookie-dough | us,veg | snack,breakfast | 🍫 ONE protein bar, chocolate chip cookie dough | 1 bar (60 g) | 60 | 20.0 | 155 | 115 | 130 | BRAND 2666696 | See nv; NEEDS VERIFICATION |
| bar-zoneperfect-cinnamon | us,veg | snack,breakfast | 🍫 ZonePerfect bar, cinnamon roll | 1 bar (50 g) | 50 | 15.0 | 150 | 60 | 230 | BRAND 1837730 | See nv; NEEDS VERIFICATION |
| bar-kind-protein-cinnamon | us,veg | snack,breakfast | 🍫 KIND Protein bar, white chocolate cinnamon almond | 1 bar (50 g) | 50 | 12.0 | 100 | 140 | 80 | BRAND 1949774 | See nv; NEEDS VERIFICATION |
| bar-luna-nutz-choc | us,veg | breakfast,snack | 🍫 Luna whole nutrition bar, Nutz Over Chocolate | 1 bar (48 g) | 48 | 9.0 | 100 | 145 | 160 | BRAND 2660113 | See nv; NEEDS VERIFICATION |
| bar-premier-yogurt-pb | us | snack,breakfast | 🍫 Premier Protein bar, yogurt peanut crunch | 1 bar (72 g) | 72 | 30.0 | 200 | 190 | 440 | BRAND 2297389 | See nv; NEEDS VERIFICATION |
| bar-nutrigrain-cherry | us,veg | breakfast,snack | 🍪 Kellogg's Nutri-Grain granola bar, cherry | 1 bar (34 g) | 34 | 4.4 | 75 | 150 | 50 | BRAND 345442 | See nv; NEEDS VERIFICATION |
| bar-specialk-granola-pb | us,veg | breakfast,snack | 🍪 Kellogg's Special K granola bar, chocolate peanut butter | 1 bar (27 g) | 27 | 4.4 | 70 | 55 | 90 | BRAND 345580 | See nv; NEEDS VERIFICATION |
| bar-specialk-almond-honey | us,veg | breakfast,snack | 🍪 Kellogg's Special K granola bar, almond honey oat | 1 bar (27 g) | 27 | 4.2 | 45 | 40 | 85 | BRAND 348054 | See nv; NEEDS VERIFICATION |
| bar-rxbar-choc-sea-salt | us,veg | snack | 🍫 RXBAR protein bar, chocolate sea salt | 1 bar (52 g) | 52 | 12.0 | 100 | 330 | 270 | BRAND 641088 | See nv; NEEDS VERIFICATION |
| bar-rxbar-peanut-butter | us,veg | snack | 🍫 RXBAR protein bar, peanut butter | 1 bar (52 g) | 52 | 12.0 | 150 | 350 | 310 | BRAND 537419 | See nv; NEEDS VERIFICATION |
| bar-rxbar-blueberry | us,veg | snack | 🍫 RXBAR protein bar, blueberry | 1 bar (52 g) | 52 | 12.0 | 80 | 330 | 115 | BRAND 641086 | See nv; NEEDS VERIFICATION |
| bar-perfect-pb | us,veg | snack | 🍫 Perfect Bar, peanut butter | 1 bar (71 g) | 71 | 17.0 | 200 | 350 | 50 | BRAND 2664698 | See nv; NEEDS VERIFICATION |
| bar-perfect-choc-pb | us,veg | snack | 🍫 Perfect Bar, dark chocolate chip peanut butter with sea salt | 1 bar (65 g) | 65 | 15.0 | 200 | 400 | 105 | BRAND 2664730 | See nv; NEEDS VERIFICATION |
| bar-kind-protein-plus-awm | us,desi,veg,desinv | snack | 🍫 KIND Protein Plus bar, almond walnut macadamia | 1 bar (40 g) | 40 | 10.0 | 150 | 160 | 65 | BRAND 1291127 | See nv; NEEDS VERIFICATION |
| bar-kind-crunchy-pb | us,desi,veg,desinv | snack | 🍫 KIND protein bar, crunchy peanut butter | 1 bar (50 g) | 50 | 12.0 | 100 | 140 | 140 | BRAND 2585614 | See nv; NEEDS VERIFICATION |
| mushrooms-white | us,desi,veg,desinv | lunch,dinner | 🍄 White mushrooms, boiled, no salt | ½ cup pieces (78 g) | 78 | 1.7 | 70 | 280 | 0 | SR 169252 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| mushrooms-portabella | us,desi,veg,desinv | lunch,dinner | 🍄 Portabella mushrooms, grilled | 1 cup sliced (121 g) | 121 | 4.0 | 165 | 530 | 15 | SR 169243 | NEEDS VERIFICATION |
| mushrooms-shiitake | us,desi,veg,desinv | lunch,dinner | 🍄 Shiitake mushrooms, cooked, no salt | 4 mushrooms (72 g) | 72 | 1.1 | 20 | 85 | 0 | SR 168437 | NEEDS VERIFICATION |
| mushrooms-oyster | us,desi,veg,desinv | lunch,dinner | 🍄 Oyster mushrooms, raw | 1 cup sliced (86 g) | 86 | 2.8 | 105 | 360 | 15 | SR 168580 | See nv; NEEDS VERIFICATION |
| mushrooms-crimini | us,desi,veg,desinv | lunch,dinner | 🍄 Crimini (brown) mushrooms, raw | 1 cup whole (87 g) | 87 | 2.2 | 105 | 390 | 5 | SR 168434 | See nv; NEEDS VERIFICATION |
| chicken-drumstick | us,desinv | lunch,dinner | 🍗 Chicken drumstick, roasted, meat only | 1 drumstick (~3.4 oz / 96 g) | 96 | 23.3 | 190 | 245 | 125 | SR 172376 | NEEDS VERIFICATION |
| chicken-wing | us,desinv | lunch,dinner | 🍗 Chicken wing, roasted, meat only | 4 wings meat only (≈84 g) | 84 | 25.6 | 140 | 175 | 75 | SR 172392 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| chicken-dark | us,desinv | lunch,dinner | 🍗 Chicken dark meat, roasted, meat only | 3 oz cooked | 85 | 23.3 | 150 | 205 | 80 | SR 171069 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| chicken-rotisserie-breast | us,desinv | lunch,dinner | 🍗 Rotisserie chicken breast, BBQ, meat only | 3 oz cooked | 85 | 23.8 | 210 | 240 | 280 | SR 171445 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| ground-turkey | us | lunch,dinner | 🦃 Ground turkey, cooked | 3 oz cooked | 85 | 23.3 | 215 | 250 | 65 | SR 171506 | NEEDS VERIFICATION |
| turkey-deli | us | breakfast,lunch | 🦃 Turkey breast, deli sliced | 2 oz (≈2 slices / 56 g) | 56 | 8.3 | 140 | 210 | 505 | SR 172941 | CHOSEN SERVING; See nv; See note; NEEDS VERIFICATION |
| duck-roast | us | dinner | 🦆 Duck, roasted, meat only | 3 oz cooked | 85 | 20.0 | 175 | 215 | 55 | SR 172411 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| ground-beef-93 | us | lunch,dinner | 🥩 Ground beef 93% lean, broiled | 3 oz cooked patty | 85 | 22.3 | 175 | 290 | 55 | SR 174752 | NEEDS VERIFICATION |
| ground-beef-95 | us | lunch,dinner | 🥩 Ground beef 95% lean, broiled | 3 oz cooked patty | 85 | 22.3 | 175 | 295 | 55 | SR 171791 | NEEDS VERIFICATION |
| beef-tenderloin | us | dinner | 🥩 Beef tenderloin steak, broiled, lean | 3 oz cooked | 85 | 26.1 | 240 | 330 | 50 | SR 170641 | NEEDS VERIFICATION |
| pot-roast | us | dinner | 🥩 Beef pot roast (arm), braised, lean | 3 oz cooked | 85 | 28.4 | 170 | 225 | 45 | SR 170615 | NEEDS VERIFICATION |
| lamb-leg | us,desinv | dinner | 🐑 Lamb leg, roasted, lean | 3 oz cooked | 85 | 24.1 | 175 | 285 | 60 | SR 174314 | NEEDS VERIFICATION |
| ground-pork | us | lunch,dinner | 🐷 Ground pork, cooked | 3 oz cooked | 85 | 21.8 | 190 | 310 | 60 | SR 167903 | NEEDS VERIFICATION |
| ham-roast | us | lunch,dinner | 🥓 Ham, boneless, extra lean, roasted | 3 oz cooked | 85 | 17.8 | 165 | 245 | 1025 | SR 167871 | See note; NEEDS VERIFICATION |
| egg-scrambled | us,veg,desinv | breakfast,lunch | 🍳 Scrambled egg | 1 large | 61 | 6.1 | 100 | 80 | 90 | SR 172187 | NEEDS VERIFICATION |
| egg-fried | us,veg,desinv | breakfast | 🍳 Fried egg | 1 large | 46 | 6.3 | 100 | 70 | 95 | SR 173423 | NEEDS VERIFICATION |
| egg-omelet | us,veg,desinv | breakfast,lunch | 🍳 Omelet (1 large egg) | 1 large | 61 | 6.4 | 100 | 70 | 95 | SR 172185 | NEEDS VERIFICATION |
| egg-substitute | us,veg,desinv | breakfast,lunch,snack | 🥚 Egg substitute, liquid, fat free | ¼ cup (60 g) | 60 | 6.0 | 45 | 130 | 120 | SR 173462 | NEEDS VERIFICATION |
| cottage-nonfat | us,veg,desi,desinv | breakfast,lunch,snack | 🧀 Cottage cheese, nonfat (dry curd) | ½ cup (113 g) | 113 | 11.7 | 215 | 155 | 420 | SR 172181 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| cottage-creamed | us,veg,desi,desinv | breakfast,lunch,snack | 🧀 Cottage cheese, creamed | ½ cup (113 g) | 113 | 12.6 | 180 | 120 | 355 | SR 172179 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| ricotta-skim | us,veg,desi,desinv | breakfast,lunch,snack | 🧀 Ricotta cheese, part-skim | ½ cup (124 g) | 124 | 14.1 | 225 | 155 | 125 | SR 171248 | NEEDS VERIFICATION |
| ricotta-whole | us,veg,desi,desinv | breakfast,lunch,snack | 🧀 Ricotta cheese, whole milk | ½ cup (124 g) | 124 | 9.3 | 190 | 270 | 135 | SR 170851 | NEEDS VERIFICATION |
| swiss | us,veg,desi,desinv | lunch,snack | 🧀 Swiss cheese | 1 oz (28 g) | 28 | 7.5 | 160 | 20 | 50 | SR 171251 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| feta | us,veg,desi,desinv | lunch,snack | 🧀 Feta cheese | 1 oz (28 g) | 28 | 4.0 | 95 | 15 | 320 | SR 173420 | CHOSEN SERVING; See nv; See note; NEEDS VERIFICATION |
| parmesan | us,veg,desi,desinv | lunch,dinner | 🧀 Parmesan cheese, grated | 2 tbsp (10 g) | 10 | 2.8 | 65 | 20 | 180 | SR 171247 | See note; NEEDS VERIFICATION |
| provolone | us,veg,desi,desinv | lunch,snack | 🧀 Provolone cheese | 1 oz (28 g) | 28 | 7.2 | 140 | 40 | 205 | SR 170850 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| goat-cheese | us,veg,desi,desinv | lunch,snack | 🧀 Goat cheese, soft | 1 oz (28 g) | 28 | 6.0 | 105 | 45 | 115 | SR 173433 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| mozzarella-whole | us,veg,desi,desinv | lunch,snack | 🧀 Mozzarella, whole milk | 1 oz (28 g) | 28 | 6.2 | 100 | 20 | 135 | SR 170845 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| milk-skim | us,desi,veg,desinv | breakfast,snack | 🥛 Milk, nonfat (skim) | 1 cup (245 g) | 245 | 8.3 | 245 | 380 | 105 | SR 171269 | NEEDS VERIFICATION |
| milk-whole | us,desi,veg,desinv | breakfast,snack | 🥛 Milk, whole (3.25%) | 1 cup (244 g) | 244 | 7.7 | 205 | 320 | 105 | SR 171265 | NEEDS VERIFICATION |
| yogurt-skim | us,desi,veg,desinv | breakfast,lunch,snack | 🥛 Yogurt, plain, skim milk | 1 cup (245 g) | 245 | 14.0 | 385 | 625 | 190 | SR 170887 | NEEDS VERIFICATION |
| tuna-oil | us,desinv | lunch,dinner,snack | 🐟 Canned light tuna in oil, drained | 3 oz drained | 85 | 24.8 | 265 | 175 | 355 | SR 173708 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| mackerel | us,desinv | dinner | 🐟 Atlantic mackerel, cooked | 3 oz cooked | 85 | 20.3 | 235 | 340 | 70 | SR 175120 | NEEDS VERIFICATION |
| anchovies | us,desinv | lunch,dinner | 🐟 Anchovies, canned in oil, drained | 1 can drained (45 g) | 45 | 13.0 | 115 | 245 | 1650 | SR 174183 | See note; NEEDS VERIFICATION |
| striped-bass | us,desinv | dinner | 🐟 Striped bass, cooked | 3 oz cooked | 85 | 19.3 | 215 | 280 | 75 | SR 174228 | NEEDS VERIFICATION |
| snapper | us,desinv | dinner | 🐟 Snapper, cooked | 3 oz cooked | 85 | 22.4 | 170 | 445 | 50 | SR 173699 | NEEDS VERIFICATION |
| swordfish | us,desinv | dinner | 🐟 Swordfish, cooked | 3 oz cooked | 85 | 19.9 | 260 | 425 | 80 | SR 173704 | NEEDS VERIFICATION |
| haddock | us,desinv | dinner | 🐟 Haddock, cooked | 3 oz cooked | 85 | 17.0 | 235 | 300 | 220 | SR 174198 | NEEDS VERIFICATION |
| grouper | us,desinv | dinner | 🐟 Grouper, cooked | 3 oz cooked | 85 | 21.1 | 120 | 405 | 45 | SR 171963 | NEEDS VERIFICATION |
| perch | us,desinv | dinner | 🐟 Perch, cooked | 3 oz cooked | 85 | 21.1 | 220 | 290 | 65 | SR 173679 | NEEDS VERIFICATION |
| flounder | us,desinv | dinner | 🐟 Flounder / sole, cooked | 3 oz cooked | 85 | 13.0 | 265 | 165 | 310 | SR 174197 | NEEDS VERIFICATION |
| crab | us,desinv | lunch,dinner | 🦀 Blue crab, cooked | 3 oz cooked | 85 | 15.2 | 200 | 220 | 335 | SR 174205 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| lobster | us,desinv | dinner | 🦞 Lobster, cooked | 3 oz cooked | 85 | 16.1 | 155 | 195 | 415 | SR 174209 | NEEDS VERIFICATION |
| scallops | us,desinv | lunch,dinner | 🐚 Scallops, steamed | 3 oz cooked | 85 | 17.5 | 360 | 265 | 565 | SR 167742 | See note; NEEDS VERIFICATION |
| clams | us,desinv | lunch,dinner | 🐚 Clams, cooked, moist heat | 3 oz cooked | 85 | 21.7 | 285 | 535 | 1025 | SR 171975 | NEEDS VERIFICATION |
| tofu-soft | us,desi,veg,desinv | lunch,dinner | 🧈 Soft tofu (nigari) | ½ cup cubes (124 g) | 124 | 8.9 | 115 | 150 | 10 | SR 172449 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| tofu-extra-firm | us,desi,veg,desinv | lunch,dinner | 🧈 Extra-firm tofu (nigari) | ≈⅕ block (91 g) | 91 | 9.1 | 100 | 120 | 0 | SR 174290 | NEEDS VERIFICATION |
| natto | us,veg,desi,desinv | breakfast,lunch | 🫘 Natto (fermented soybeans) | ½ cup (88 g) | 88 | 17.1 | 155 | 640 | 5 | SR 172443 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| navy-beans | us,veg,desi,desinv | lunch,dinner | 🫘 Navy beans, boiled, no salt | ½ cup (91 g) | 91 | 7.5 | 130 | 355 | 0 | SR 173746 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| pinto-beans | us,veg,desi,desinv | lunch,dinner | 🫘 Pinto beans, boiled, no salt | ½ cup (86 g) | 86 | 7.7 | 125 | 375 | 0 | SR 175200 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| great-northern | us,veg,desi,desinv | lunch,dinner | 🫘 Great northern beans, boiled, no salt | ½ cup (89 g) | 89 | 7.4 | 145 | 350 | 0 | SR 175191 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| white-beans | us,desi,veg,desinv | lunch,dinner | 🫘 White beans, boiled, no salt | ½ cup (90 g) | 90 | 8.8 | 100 | 505 | 5 | SR 175203 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| lima-beans | us,veg,desi,desinv | lunch,dinner | 🫘 Lima beans, boiled, no salt | ½ cup (94 g) | 94 | 7.3 | 105 | 480 | 0 | SR 174253 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| split-peas | us,desi,veg,desinv | lunch,dinner | 🥣 Split peas (matar dal-style), boiled, no salt | ½ cup (98 g) | 98 | 8.2 | 95 | 355 | 0 | SR 172429 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| green-soybeans | us,veg,desi,desinv | lunch,snack | 🫛 Green soybeans, boiled | ½ cup (90 g) | 90 | 11.1 | 140 | 485 | 15 | SR 169283 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| pumpkin-seeds | us,veg,desi,desinv | snack | 🎃 Pumpkin seeds, roasted, no salt | 1 oz (28 g) | 28 | 8.4 | 330 | 220 | 5 | SR 170557 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| hemp-seeds | us,veg,desi,desinv | breakfast,snack | 🌱 Hemp seeds, hulled | 3 tbsp (30 g) | 30 | 9.5 | 495 | 360 | 0 | SR 170148 | NEEDS VERIFICATION |
| sunflower-seeds | us,veg,desi,desinv | snack | 🌻 Sunflower seeds, dry roasted, no salt | 1 oz (28 g) | 28 | 5.4 | 325 | 240 | 0 | SR 170563 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| chia-seeds | us,veg,desi,desinv | breakfast,snack | 🌱 Chia seeds, dried | 1 oz (28 g) | 28.35 | 4.7 | 245 | 115 | 0 | SR 170554 | NEEDS VERIFICATION |
| cashews | us,desi,veg,desinv | snack | 🥜 Cashews, dry roasted, no salt | 1 oz (28 g) | 28 | 4.3 | 135 | 160 | 0 | SR 170571 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| pistachios | us,veg,desi,desinv | snack | 🥜 Pistachios, dry roasted, no salt | 1 oz (28 g) | 28 | 5.9 | 130 | 280 | 0 | SR 170185 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| hummus | us,veg,desi,desinv | lunch,snack | 🥣 Hummus, commercial | ¼ cup (60 g) | 60 | 4.7 | 110 | 185 | 255 | SR 174289 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| brown-rice | us,desi,veg,desinv | lunch,dinner | 🍚 Brown rice, cooked | 1 cup (202 g) | 202 | 5.5 | 210 | 175 | 10 | SR 169704 | NEEDS VERIFICATION |
| dal | desi,veg,desinv | lunch,dinner | 🥣 Dal (USDA recipe) | 1 cup (240 g) | 240 | 20.6 | 415 | 845 | 740 | FNDDS 2707427 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| sambar | desi,veg,desinv | lunch,dinner | 🥣 Sambar (vegetable stew, USDA recipe) | 1 cup (248 g) | 248 | 10.7 | 225 | 590 | 515 | FNDDS 2707430 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| naan | desi,veg,desinv | lunch,dinner | 🫓 Naan bread (USDA recipe) | 1 piece (¼ of 10″ / 44 g) | 44 | 4.9 | 90 | 90 | 225 | FNDDS 2707613 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| paratha | desi,veg,desinv | breakfast,lunch | 🫓 Paratha (USDA recipe) | 1 paratha (70 g) | 70 | 4.5 | 85 | 95 | 315 | FNDDS 2707715 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| palak-paneer | desi,veg,desinv | lunch,dinner | 🧀 Palak paneer (USDA recipe) | 1 cup (200 g) | 200 | 10.8 | 150 | 490 | 485 | FNDDS 2709631 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| veggie-burger | us,veg,desi,desinv | lunch,dinner | 🍔 Veggie burger patty (no bun) | 1 patty (100 g) | 100 | 15.7 | 205 | 335 | 570 | FNDDS 2707473 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| falafel | us,veg,desi,desinv | lunch,dinner | 🧆 Falafel patties | 3 small patties (≈51 g) | 51 | 4.2 | 55 | 130 | 255 | FNDDS 2707408 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| shake-fairlife-chocolate | us,veg,desinv | breakfast,lunch,snack | 🥤 fairlife Core Power / Nutrition shake, chocolate (30 g) | 1 bottle (340 ml ≈ 340 g) | 340 | 30.0 | 510 | 460 | 230 | BRAND 2482477 | See nv; NEEDS VERIFICATION |
| shake-fairlife-vanilla | us,veg,desinv | breakfast,lunch,snack | 🥤 fairlife Nutrition shake, vanilla (30 g) | 1 bottle (340 ml ≈ 340 g) | 340 | 30.0 | 510 | 410 | 190 | BRAND 2624250 | See nv; NEEDS VERIFICATION |
| chicken-breast-grilled | us,desinv | lunch,dinner | 🍗 Chicken breast, grilled, skinless | 3 oz cooked | 85 | 26.0 | 220 | 330 | 45 | SR 171534 | NEEDS VERIFICATION |
| chicken-rotisserie-thigh | us,desinv | lunch,dinner | 🍗 Rotisserie chicken thigh, BBQ, meat only | 3 oz cooked | 85 | 20.5 | 185 | 225 | 285 | SR 171118 | See note; NEEDS VERIFICATION |
| turkey-deli-low-salt | us | breakfast,lunch | 🦃 Deli turkey breast, low salt | 2 oz (57 g) | 57 | 12.4 | 90 | 120 | 440 | SR 174572 | See note; NEEDS VERIFICATION |
| bison-ground | us | lunch,dinner | 🥩 Ground bison, grass-fed, cooked | 3 oz cooked | 85 | 21.6 | 180 | 300 | 65 | SR 173847 | NEEDS VERIFICATION |
| salmon-wild | us,desinv | lunch,dinner | 🐟 Atlantic salmon, wild, cooked | 3 oz cooked | 85 | 21.6 | 220 | 535 | 50 | SR 171998 | NEEDS VERIFICATION |
| salmon-canned | us,desinv | lunch,dinner,snack | 🐟 Canned pink salmon, drained, no skin or bones | 3 oz drained | 85 | 20.9 | 215 | 275 | 320 | SR 173724 | NEEDS VERIFICATION |
| cod-pacific | us,desinv | dinner | 🐟 Pacific cod, cooked | 3 oz cooked | 85 | 17.4 | 175 | 315 | 115 | SR 175178 | NEEDS VERIFICATION |
| tuna-white-canned | us,desinv | lunch,dinner,snack | 🐟 Canned white (albacore) tuna in water, drained | 3 oz drained | 85 | 20.1 | 185 | 200 | 320 | SR 175158 | NEEDS VERIFICATION |
| tuna-light-no-salt | us,desinv | lunch,dinner,snack | 🐟 Canned light tuna in water, no salt added, drained | 3 oz drained | 85 | 21.7 | 140 | 200 | 40 | SR 171986 | NEEDS VERIFICATION |
| sea-bass | us,desinv | dinner | 🐟 Sea bass, cooked | 3 oz cooked | 85 | 20.1 | 210 | 280 | 75 | SR 173694 | NEEDS VERIFICATION |
| rockfish | us,desinv | dinner | 🐟 Pacific rockfish, cooked | 3 oz cooked | 85 | 18.9 | 210 | 395 | 75 | SR 175131 | NEEDS VERIFICATION |
| orange-roughy | us,desinv | dinner | 🐟 Orange roughy, cooked | 3 oz cooked | 85 | 19.2 | 85 | 155 | 60 | SR 174251 | NEEDS VERIFICATION |
| mussels | us,desinv | lunch,dinner | 🦪 Mussels, cooked | 3 oz cooked | 85 | 20.2 | 240 | 230 | 315 | SR 174217 | NEEDS VERIFICATION |
| spiny-lobster | us,desinv | dinner | 🦞 Spiny lobster, cooked | 3 oz cooked | 85 | 22.4 | 195 | 175 | 195 | SR 172009 | NEEDS VERIFICATION |
| egg-poached | us,veg,desinv | breakfast,lunch | 🥚 Poached egg | 1 large | 50 | 6.3 | 100 | 70 | 150 | SR 172186 | NEEDS VERIFICATION |
| egg-white-liquid | us,veg,desinv | breakfast,lunch,snack | 🥚 Liquid egg whites, pasteurized | 3 tbsp (≈3 oz / 84 g) | 84 | 8.6 | 10 | 140 | 140 | SR 172203 | NEEDS VERIFICATION |
| kefir-plain | us,desi,veg,desinv | breakfast,snack | 🥛 Kefir, plain, lowfat | 1 cup (243 g) | 243 | 9.2 | 255 | 400 | 95 | SR 170904 | NEEDS VERIFICATION |
| milk-1pct | us,desi,veg,desinv | breakfast,snack | 🥛 Milk, 1% lowfat | 1 cup (244 g) | 244 | 8.2 | 230 | 365 | 105 | SR 170872 | NEEDS VERIFICATION |
| milk-fairlife | us,desi,veg,desinv | breakfast,snack | 🥛 fairlife ultra-filtered milk, 2% | 1 cup (240 ml ≈ 240 g) | 240 | 13.0 | 250 | 400 | 120 | BRAND 1789480 | See nv; NEEDS VERIFICATION |
| string-cheese | us,desi,veg,desinv | lunch,snack | 🧀 String cheese, reduced fat (Sargento) | 1 stick (21 g) | 21 | 6.0 | 100 | 20 | 160 | BRAND 393370 | See nv; NEEDS VERIFICATION |
| mozzarella-low-moisture | us,desi,veg,desinv | lunch,snack | 🧀 Mozzarella, low-moisture, part-skim | 1 oz (28 g) | 28 | 6.7 | 155 | 55 | 185 | SR 171244 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| cheddar-reduced-fat | us,desi,veg,desinv | lunch,snack | 🧀 Cheddar cheese, reduced fat | 1 slice (21 g) | 21 | 5.7 | 110 | 15 | 130 | SR 171292 | NEEDS VERIFICATION |
| cottage-no-salt | us,desi,veg,desinv | breakfast,lunch,snack | 🧀 Cottage cheese, 1% milkfat, no salt added | ½ cup (113 g) | 113 | 14.0 | 150 | 95 | 15 | SR 168114 | NEEDS VERIFICATION |
| besan | us,desi,veg,desinv | breakfast,lunch,dinner | 🥣 Besan (chickpea flour), dry | ¼ cup dry (23 g) | 23 | 5.1 | 75 | 195 | 15 | SR 174288 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| chana-dal-dry | us,desi,veg,desinv | lunch,dinner | 🥣 Chana dal (split chickpeas), dry (Bob's Red Mill) | ¼ cup dry (51 g) | 51 | 11.0 | 250 | 560 | 0 | BRAND 2055007 | See nv; NEEDS VERIFICATION |
| chickpeas-canned-rinsed | us,desi,veg,desinv | lunch,dinner | 🫘 Chickpeas (chana), canned, drained and rinsed | ½ cup (76 g) | 76 | 5.4 | 60 | 85 | 160 | SR 173801 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| kidney-beans-canned-rinsed | us,desi,veg,desinv | lunch,dinner | 🫘 Kidney beans (rajma), canned, drained and rinsed | ½ cup (79 g) | 79 | 6.4 | 95 | 200 | 165 | SR 175243 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| roasted-chickpeas | us,desi,veg,desinv | snack | 🫘 Roasted chickpeas, barbecue (Three Farmers) | ⅓ cup (30 g) | 30 | 6.0 | 70 | 150 | 85 | BRAND 2428635 | See nv; NEEDS VERIFICATION |
| green-peas | us,desi,veg,desinv | lunch,dinner | 🟢 Green peas, boiled, no salt | ½ cup (80 g) | 80 | 4.3 | 95 | 215 | 0 | SR 170420 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| fava-beans | us,desi,veg,desinv | lunch,dinner | 🫘 Fava beans (broad beans), boiled, no salt | ½ cup (85 g) | 85 | 6.5 | 105 | 230 | 0 | SR 173753 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| moth-beans | us,desi,veg,desinv | breakfast,lunch,dinner | 🫘 Moth beans (matki), boiled, no salt | ½ cup (88.5 g) | 88.5 | 6.9 | 135 | 270 | 10 | SR 172426 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| adzuki-beans | us,desi,veg,desinv | lunch,dinner | 🫘 Adzuki beans, boiled, no salt | ½ cup (115 g) | 115 | 8.6 | 195 | 610 | 10 | SR 173728 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| lupins | us,veg | snack,lunch | 🫘 Lupini beans, boiled, no salt | ½ cup (83 g) | 83 | 12.9 | 105 | 205 | 0 | SR 172424 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| soybeans-boiled | us,desi,veg,desinv | lunch,dinner | 🫘 Soybeans, mature, boiled, no salt | ½ cup (86 g) | 86 | 15.7 | 210 | 445 | 0 | SR 174271 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| soybeans-roasted | us,desi,veg,desinv | snack | 🫘 Roasted soybeans (soy nuts), no salt | 1 oz (28 g) | 28 | 10.8 | 100 | 410 | 0 | SR 174300 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| tofu-silken-extra-firm | us,desi,veg,desinv | lunch,dinner | 🧈 Silken tofu, extra firm (Mori-Nu) | 1 slice (84 g) | 84 | 6.2 | 85 | 130 | 55 | SR 172462 | NEEDS VERIFICATION |
| tofu-hard | us,desi,veg,desinv | lunch,dinner | 🧈 Hard tofu (nigari) | ¼ block (122 g) | 122 | 15.5 | 280 | 180 | 0 | SR 174291 | NEEDS VERIFICATION |
| tvp-dry | us,desi,veg,desinv | lunch,dinner | 🫘 Soya chunks / TVP (textured vegetable protein), dry | ¼ cup dry (17 g) | 17 | 8.7 | 125 | 420 | 0 | FNDDS 2707451 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| lentil-curry | desi,veg,desinv | lunch,dinner | 🥣 Lentil curry (USDA recipe) | 1 cup (240 g) | 240 | 8.8 | 185 | 700 | 920 | FNDDS 2707431 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| flaxseed | us,desi,veg,desinv | breakfast,snack | 🌱 Flaxseed, ground | 2 tbsp ground (14 g) | 14 | 2.6 | 90 | 115 | 0 | SR 169414 | NEEDS VERIFICATION |
| walnuts | us,desi,veg,desinv | snack | 🌰 Walnuts | 1 oz (28 g) | 28.35 | 4.3 | 100 | 125 | 0 | SR 170187 | NEEDS VERIFICATION |
| tahini | us,desi,veg,desinv | lunch,snack | 🥣 Tahini (sesame butter) | 2 tbsp (30 g) | 30 | 5.1 | 220 | 125 | 35 | SR 170189 | NEEDS VERIFICATION |
| sesame-seeds | us,desi,veg,desinv | snack | 🌱 Sesame seeds, roasted | 1 oz (28 g) | 28.35 | 4.8 | 180 | 135 | 0 | SR 170151 | NEEDS VERIFICATION |
| ezekiel-bread | us,desi,veg,desinv | breakfast,lunch | 🍞 Ezekiel 4:9 sprouted grain bread, sesame | 1 slice (34 g) | 34 | 4.0 | 80 | 75 | 80 | BRAND 372404 | See nv; NEEDS VERIFICATION |
| ezekiel-bread-low-sodium | us,desi,veg,desinv | breakfast,lunch | 🍞 Ezekiel 4:9 sprouted grain bread, low sodium | 1 slice (34 g) | 34 | 4.0 | 80 | 75 | 0 | BRAND 372408 | See nv; NEEDS VERIFICATION |
| sprouted-wheat-bread | us,desi,veg,desinv | breakfast,lunch | 🍞 Sprouted wheat bread | 1 slice (38 g) | 38 | 5.0 | 65 | 75 | 180 | SR 171850 | NEEDS VERIFICATION |
| roti | desi,veg,desinv | breakfast,lunch,dinner | 🫓 Chapati / roti (USDA recipe) | 1 medium roti (7" / 40 g) | 40 | 3.1 | 65 | 80 | 120 | FNDDS 2707713 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| dosa-masala | desi,veg,desinv | breakfast,lunch | 🥞 Masala dosa (dosa with filling, USDA recipe) | 1 small (113 g) | 113 | 6.2 | 80 | 155 | 375 | FNDDS 2709129 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| samosa | desi,veg,desinv | snack | 🥟 Samosa (USDA recipe) | 1 small (25 g) | 25 | 1.3 | 20 | 40 | 95 | FNDDS 2708730 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| pakora | desi,veg,desinv | snack | 🧆 Pakora (USDA recipe) | 4 pakoras (48 g) | 48 | 2.4 | 30 | 105 | 180 | FNDDS 2710066 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| powder-whey | us,veg,desinv | snack | 🥤 Whey protein powder (USDA generic) | ⅓ cup (32 g) | 32 | 25.0 | 425 | 160 | 50 | SR 173180 | See nv; NEEDS VERIFICATION |
| powder-whey-isolate | us,veg,desinv | snack | 🥤 Whey protein isolate powder (USDA generic) | 1 scoop (≈30 g) | 30 | 17.4 | 175 | 260 | 110 | SR 173177 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| powder-soy | us,desi,veg,desinv | snack | 🥤 Soy protein powder (USDA generic) | 1 scoop (45 g) | 45 | 25.0 | 570 | 420 | 330 | SR 173181 | See nv; NEEDS VERIFICATION |
| powder-quest-pb | us,veg,desinv | snack | 🥤 Quest protein powder, peanut butter | 1 scoop (30 g) | 30 | 23.0 | 200 | 110 | 190 | BRAND 2338652 | See nv; NEEDS VERIFICATION |
| powder-isopure | us,veg,desinv | snack | 🥤 Isopure whey protein isolate powder | 2 scoops (61 g) | 61 | 50.0 | 500 | 750 | 340 | BRAND 2339518 | See nv; NEEDS VERIFICATION |
| powder-casein | us,veg,desinv | snack | 🥤 Nutricost micellar casein powder, vanilla | ⅓ cup (32 g) | 32 | 24.0 | 335 | 130 | 190 | BRAND 2412811 | See nv; NEEDS VERIFICATION |
| powder-gol-plant | us,desi,veg,desinv | snack | 🥤 Garden of Life organic plant protein powder, coffee | 1 packet (24 g) | 24 | 15.0 | 200 | 50 | 170 | BRAND 2340283 | See nv; NEEDS VERIFICATION |
| powder-orgain-plant | us,desi,veg,desinv | snack | 🥤 Orgain plant-based protein & greens powder, vanilla bean | 2 scoops (49 g) | 49 | 21.0 | 250 | 200 | 320 | BRAND 2338335 | See nv; NEEDS VERIFICATION |
| bar-quest-mixed-berry | us,desi,veg,desinv | snack,breakfast | 🍫 Quest protein bar, mixed berry bliss | 1 bar (60 g) | 60 | 20.0 | 60 | 40 | 210 | BRAND 2669757 | See nv; NEEDS VERIFICATION |
| bar-built-banana | us | snack,breakfast | 🍫 Built Bar puff, banana cream pie | 1 bar (40 g) | 40 | 17.0 | 35 | 150 | 80 | BRAND 2272146 | See nv; NEEDS VERIFICATION |
| powder-ascent-vanilla | us,veg,desinv | snack | 🥤 Ascent whey protein powder, vanilla bean | 1 scoop (31 g) | 31 | 25.0 | not listed | 160 | 40 | BRAND 2608632 | See nv; NEEDS VERIFICATION |
| powder-on-gold-vanilla | us,veg,desinv | snack | 🥤 Optimum Nutrition Gold Standard 100% Whey powder, vanilla ice cream | 1 scoop (31 g) | 31 | 24.0 | not listed | 150 | 105 | BRAND 2508555 | See nv; NEEDS VERIFICATION |
| bar-barebells-caramel-cashew | us | snack,breakfast | 🍫 Barebells protein bar, caramel cashew | 1 bar (55 g) | 55 | 20.0 | not listed | None | 50 | BRAND 2663833 | See nv; NEEDS VERIFICATION |
| skyr-siggis-plain | us,desi,veg,desinv | breakfast,lunch,snack | 🥛 Siggi's Icelandic skyr, plain nonfat | 1 container (150 g) | 150 | 16.0 | not listed | 190 | 55 | BRAND 2744861 | See nv; NEEDS VERIFICATION |
| skyr-siggis-vanilla | us,desi,veg,desinv | breakfast,lunch,snack | 🥛 Siggi's Icelandic skyr, vanilla nonfat | 1 container (150 g) | 150 | 15.0 | not listed | None | 55 | BRAND 2756761 | See nv; NEEDS VERIFICATION |
| seitan-sweet-earth | us,desi,veg,desinv | lunch,dinner | 🌾 Seitan slices, traditional (Sweet Earth) | 3 oz (85 g) | 85 | 22.0 | not listed | 100 | 340 | BRAND 2658596 | See nv; NEEDS VERIFICATION |
| powder-pea-now | us,desi,veg,desinv | snack | 🥤 NOW pea protein powder | 1 scoop (33 g) | 33 | 24.0 | not listed | 85 | 320 | BRAND 2586352 | See nv; NEEDS VERIFICATION |
| bar-aloha-cookie-dough | us,desi,veg,desinv | snack,breakfast | 🍫 ALOHA organic protein bar, chocolate chip cookie dough | 1 bar (56 g) | 56 | 14.0 | not listed | 110 | 105 | BRAND 2652715 | See nv; NEEDS VERIFICATION |
| bar-iqbar-choc-sea-salt | us,desi,veg,desinv | snack,breakfast | 🍫 IQBAR, chocolate sea salt | 1 bar (45 g) | 45 | 12.0 | not listed | 140 | 140 | BRAND 2663640 | See nv; NEEDS VERIFICATION |
| bar-larabar-protein-pb-choc | us,desi,veg,desinv | snack,breakfast | 🍫 Larabar Protein, peanut butter chocolate | 1 bar (45 g) | 45 | 12.0 | not listed | 200 | 180 | BRAND 2772242 | See nv; NEEDS VERIFICATION |
| bar-gomacro-oatmeal-choc | us,desi,veg,desinv | snack,breakfast | 🍫 GoMacro MacroBar, oatmeal chocolate chip | 1 bar (65 g) | 65 | 12.0 | not listed | 155 | 60 | BRAND 2664498 | See nv; NEEDS VERIFICATION |

## Per-card source text and notes

### 🍗 Chicken breast, roasted (`chicken-breast`)
- USDA description: Chicken, broilers or fryers, breast, meat only, cooked, roasted
- Release: SR Legacy (April 2018)
- Per 100 g: protein 31.02 g; P 228.0 mg; K 256.0 mg; Na 74.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171477: Chicken, broilers or fryers, breast, meat only, cooked, roasted; 31.02 g protein / 228 mg P / 256 mg K / 74 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🍗 Chicken thigh, roasted, meat only (`chicken-thigh`)
- USDA description: Chicken, broilers or fryers, thigh, meat only, cooked, roasted
- Release: SR Legacy (April 2018)
- Per 100 g: protein 24.76 g; P 230.0 mg; K 269.0 mg; Na 106.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172388: Chicken, broilers or fryers, thigh, meat only, cooked, roasted; 24.76 g protein / 230 mg P / 269 mg K / 106 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🦃 Turkey breast, roasted (`turkey-breast`)
- USDA description: Turkey, whole, breast, meat only, cooked, roasted
- Release: SR Legacy (April 2018)
- Per 100 g: protein 30.13 g; P 230.0 mg; K 249.0 mg; Na 99.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171496: Turkey, whole, breast, meat only, cooked, roasted; 30.13 g protein / 230 mg P / 249 mg K / 99 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥩 Ground beef 90% lean, broiled (`ground-beef-90`)
- USDA description: Beef, ground, 90% lean meat / 10% fat, patty, cooked, broiled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 26.11 g; P 202.0 mg; K 333.0 mg; Na 68.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174031: Beef, ground, 90% lean meat / 10% fat, patty, cooked, broiled; 26.11 g protein / 202 mg P / 333 mg K / 68 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🥩 Top sirloin steak, broiled, lean (`sirloin`)
- USDA description: Beef, top sirloin, steak, separable lean only, trimmed to 0" fat, choice, cooked, broiled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 30.29 g; P 237.0 mg; K 380.0 mg; Na 63.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168635: Beef, top sirloin, steak, separable lean only, trimmed to 0" fat, cho…; 30.29 g protein / 237 mg P / 380 mg K / 63 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🐷 Pork loin chop, lean, broiled (`pork-loin`)
- USDA description: Pork, fresh, loin, center loin (chops), bone-in, separable lean only, cooked, broiled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 26.76 g; P 228.0 mg; K 356.0 mg; Na 56.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168240: Pork, fresh, loin, center loin (chops), bone-in, separable lean only,…; 26.76 g protein / 228 mg P / 356 mg K / 56 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🐷 Pork tenderloin, roasted, lean (`pork-tenderloin`)
- USDA description: Pork, fresh, loin, tenderloin, separable lean only, cooked, roasted
- Release: SR Legacy (April 2018)
- Per 100 g: protein 26.17 g; P 267.0 mg; K 421.0 mg; Na 57.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168250: Pork, fresh, loin, tenderloin, separable lean only, cooked, roasted; 26.17 g protein / 267 mg P / 421 mg K / 57 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🥓 Deli ham, sliced (96% fat free) (`ham-deli`)
- USDA description: Ham, sliced, pre-packaged, deli meat (96%fat free, water added)
- Release: SR Legacy (April 2018)
- Per 100 g: protein 16.85 g; P 252.0 mg; K 463.0 mg; Na 945.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173863: Ham, sliced, pre-packaged, deli meat (96%fat free, water added); 16.85 g protein / 252 mg P / 463 mg K / 945 mg Na per 100 g; serving 56 g (chosen serving)
- Meal roles (editorial): breakfast, lunch
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.
- Note: Deli meats are often high in sodium.

### 🐟 Atlantic salmon, farmed, cooked (`salmon`)
- USDA description: Fish, salmon, Atlantic, farmed, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 22.1 g; P 252.0 mg; K 384.0 mg; Na 61.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175168: Fish, salmon, Atlantic, farmed, cooked, dry heat; 22.1 g protein / 252 mg P / 384 mg K / 61 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🐟 Atlantic cod, cooked (`cod`)
- USDA description: Fish, cod, Atlantic, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 22.83 g; P 138.0 mg; K 244.0 mg; Na 78.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171956: Fish, cod, Atlantic, cooked, dry heat; 22.83 g protein / 138 mg P / 244 mg K / 78 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🐟 Canned light tuna in water, drained (`tuna-canned`)
- USDA description: Fish, tuna, light, canned in water, drained solids (Includes foods for USDA's Food Distribution Program)
- Release: SR Legacy (April 2018)
- Per 100 g: protein 19.44 g; P 139.0 mg; K 179.0 mg; Na 247.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173709: Fish, tuna, light, canned in water, drained solids (Includes foods fo…; 19.44 g protein / 139 mg P / 179 mg K / 247 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): lunch, dinner, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🦐 Shrimp, cooked (`shrimp`)
- USDA description: Crustaceans, shrimp, cooked
- Release: SR Legacy (April 2018)
- Per 100 g: protein 23.98 g; P 237.0 mg; K 259.0 mg; Na 111.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175180: Crustaceans, shrimp, cooked; 23.98 g protein / 237 mg P / 259 mg K / 111 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🐟 Tilapia, cooked, dry heat (`tilapia`)
- USDA description: Fish, tilapia, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 26.15 g; P 204.0 mg; K 380.0 mg; Na 56.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175177: Fish, tilapia, cooked, dry heat; 26.15 g protein / 204 mg P / 380 mg K / 56 mg Na per 100 g; serving 1 × 87 g
- Meal roles (editorial): dinner

### 🐟 Catfish, farmed, cooked, dry heat (`catfish`)
- USDA description: Fish, catfish, channel, farmed, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 18.44 g; P 247.0 mg; K 366.0 mg; Na 119.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175166: Fish, catfish, channel, farmed, cooked, dry heat; 18.44 g protein / 247 mg P / 366 mg K / 119 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐟 Rainbow trout, farmed, cooked, dry heat (`trout`)
- USDA description: Fish, trout, rainbow, farmed, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 23.8 g; P 270.0 mg; K 450.0 mg; Na 61.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173718: Fish, trout, rainbow, farmed, cooked, dry heat; 23.8 g protein / 270 mg P / 450 mg K / 61 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐟 Yellowfin tuna, fresh, cooked, dry heat (`tuna-fresh`)
- USDA description: Fish, tuna, yellowfin, fresh, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 29.15 g; P 333.0 mg; K 527.0 mg; Na 54.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172006: Fish, tuna, yellowfin, fresh, cooked, dry heat; 29.15 g protein / 333 mg P / 527 mg K / 54 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐟 Sardines, Atlantic, canned in oil, drained (`sardines-oil`)
- USDA description: Fish, sardine, Atlantic, canned in oil, drained solids with bone
- Release: SR Legacy (April 2018)
- Per 100 g: protein 24.62 g; P 490.0 mg; K 397.0 mg; Na 307.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175139: Fish, sardine, Atlantic, canned in oil, drained solids with bone; 24.62 g protein / 490 mg P / 397 mg K / 307 mg Na per 100 g; serving 1 × 92 g
- Meal roles (editorial): lunch, dinner

### 🐟 Alaska pollock, cooked (`pollock`)
- USDA description: Fish, pollock, Alaska, cooked
- Release: SR Legacy (April 2018)
- Per 100 g: protein 19.42 g; P 206.0 mg; K 364.0 mg; Na 166.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173726: Fish, pollock, Alaska, cooked; 19.42 g protein / 206 mg P / 364 mg K / 166 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐟 Halibut, Atlantic & Pacific, cooked, dry heat (`halibut`)
- USDA description: Fish, halibut, Atlantic and Pacific, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 22.54 g; P 287.0 mg; K 528.0 mg; Na 82.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174201: Fish, halibut, Atlantic and Pacific, cooked, dry heat; 22.54 g protein / 287 mg P / 528 mg K / 82 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐟 Mahi-mahi, cooked, dry heat (`mahi`)
- USDA description: Fish, mahimahi, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 23.72 g; P 183.0 mg; K 533.0 mg; Na 113.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171992: Fish, mahimahi, cooked, dry heat; 23.72 g protein / 183 mg P / 533 mg K / 113 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🥚 Hard-boiled egg (`egg`)
- USDA description: Egg, whole, cooked, hard-boiled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 12.58 g; P 172.0 mg; K 126.0 mg; Na 124.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173424: Egg, whole, cooked, hard-boiled; 12.58 g protein / 172 mg P / 126 mg K / 124 mg Na per 100 g; serving 1 × 50 g
- Meal roles (editorial): breakfast, lunch

### 🥚 Egg white, raw (`egg-white`)
- USDA description: Egg, white, raw, fresh
- Release: SR Legacy (April 2018)
- Per 100 g: protein 10.9 g; P 15.0 mg; K 163.0 mg; Na 166.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172183: Egg, white, raw, fresh; 10.9 g protein / 15 mg P / 163 mg K / 166 mg Na per 100 g; serving 99 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥛 Greek yogurt, plain, nonfat (`greek-yogurt`)
- USDA description: Yogurt, Greek, plain, nonfat (Includes foods for USDA's Food Distribution Program)
- Release: SR Legacy (April 2018)
- Per 100 g: protein 10.19 g; P 135.0 mg; K 141.0 mg; Na 36.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170894: Yogurt, Greek, plain, nonfat (Includes foods for USDA's Food Distribu…; 10.19 g protein / 135 mg P / 141 mg K / 36 mg Na per 100 g; serving 1 × 170 g
- Meal roles (editorial): breakfast, lunch, snack

### 🥛 Greek yogurt, plain, lowfat (`greek-yogurt-lowfat`)
- USDA description: Yogurt, Greek, plain, lowfat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 9.95 g; P 137.0 mg; K 141.0 mg; Na 34.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170903: Yogurt, Greek, plain, lowfat; 9.95 g protein / 137 mg P / 141 mg K / 34 mg Na per 100 g; serving 1 × 200 g
- Meal roles (editorial): breakfast, lunch, snack

### 🥛 Greek yogurt, plain, whole milk (`greek-yogurt-whole`)
- USDA description: Yogurt, Greek, plain, whole milk
- Release: SR Legacy (April 2018)
- Per 100 g: protein 9.0 g; P 135.0 mg; K 141.0 mg; Na 35.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171304: Yogurt, Greek, plain, whole milk; 9 g protein / 135 mg P / 141 mg K / 35 mg Na per 100 g; serving 170 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row. USDA had no portion row for this record.

### 🥛 Yogurt (dahi-style), plain, low fat (`yogurt-lf`)
- USDA description: Yogurt, plain, low fat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 5.25 g; P 144.0 mg; K 234.0 mg; Na 70.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170886: Yogurt, plain, low fat; 5.25 g protein / 144 mg P / 234 mg K / 70 mg Na per 100 g; serving 245 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥛 Yogurt (dahi), plain, whole milk (`yogurt-whole`)
- USDA description: Yogurt, plain, whole milk
- Release: SR Legacy (April 2018)
- Per 100 g: protein 3.47 g; P 95.0 mg; K 155.0 mg; Na 46.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171284: Yogurt, plain, whole milk; 3.47 g protein / 95 mg P / 155 mg K / 46 mg Na per 100 g; serving 245 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🧀 Cottage cheese, 2% milkfat (`cottage`)
- USDA description: Cheese, cottage, lowfat, 2% milkfat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 10.45 g; P 150.0 mg; K 125.0 mg; Na 308.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172182: Cheese, cottage, lowfat, 2% milkfat; 10.45 g protein / 150 mg P / 125 mg K / 308 mg Na per 100 g; serving 113 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🧀 Cottage cheese, 1% milkfat (`cottage-1pct`)
- USDA description: Cheese, cottage, lowfat, 1% milkfat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 12.39 g; P 134.0 mg; K 86.0 mg; Na 406.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173417: Cheese, cottage, lowfat, 1% milkfat; 12.39 g protein / 134 mg P / 86 mg K / 406 mg Na per 100 g; serving 1 × 113 g
- Meal roles (editorial): breakfast, lunch, snack

### 🧀 Cheddar cheese (`cheddar`)
- USDA description: Cheese, cheddar, sharp, sliced
- Release: SR Legacy (April 2018)
- Per 100 g: protein 24.25 g; P 460.0 mg; K 76.0 mg; Na 644.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170899: Cheese, cheddar, sharp, sliced; 24.25 g protein / 460 mg P / 76 mg K / 644 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🧀 Mozzarella, part-skim (`mozzarella`)
- USDA description: Cheese, mozzarella, part skim milk
- Release: SR Legacy (April 2018)
- Per 100 g: protein 24.26 g; P 463.0 mg; K 84.0 mg; Na 619.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170847: Cheese, mozzarella, part skim milk; 24.26 g protein / 463 mg P / 84 mg K / 619 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥛 Milk, 2% reduced fat (`milk-2pct`)
- USDA description: Milk, reduced fat, fluid, 2% milkfat, with added vitamin A and vitamin D
- Release: SR Legacy (April 2018)
- Per 100 g: protein 3.3 g; P 92.0 mg; K 140.0 mg; Na 47.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171267: Milk, reduced fat, fluid, 2% milkfat, with added vitamin A and vitami…; 3.3 g protein / 92 mg P / 140 mg K / 47 mg Na per 100 g; serving 244 g (chosen serving)
- Meal roles (editorial): breakfast, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥛 Buttermilk (chaas-style), cultured, reduced fat (`buttermilk`)
- USDA description: Milk, buttermilk, fluid, cultured, reduced fat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 4.1 g; P 82.0 mg; K 180.0 mg; Na 105.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 167697: Milk, buttermilk, fluid, cultured, reduced fat; 4.1 g protein / 82 mg P / 180 mg K / 105 mg Na per 100 g; serving 245 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🧀 Paneer (`paneer`)
- USDA description: Cheese, paneer
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 15.86 g; P 490.0 mg; K 728.0 mg; Na 185.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2705740: Cheese, paneer; 15.86 g protein / 490 mg P / 728 mg K / 185 mg Na per 100 g; serving 85 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary. Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🧈 Firm tofu (calcium-set) (`tofu-firm`)
- USDA description: Tofu, raw, firm, prepared with calcium sulfate
- Release: SR Legacy (April 2018)
- Per 100 g: protein 17.27 g; P 190.0 mg; K 237.0 mg; Na 14.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172475: Tofu, raw, firm, prepared with calcium sulfate; 17.27 g protein / 190 mg P / 237 mg K / 14 mg Na per 100 g; serving 0.5 × 126 g
- Serving label: "¼ cup (63 g)". USDA SR Legacy portion for FDC 172475 is "0.5 cup" = 126 g; this card uses 0.5 × that portion = 63 g, i.e. ¼ cup. Label corrected Dec 26, 2026 (was "½ cup (126 g)", which did not match the 63 g used for the values). Nutrient values unchanged: 17.27 g protein × 63 / 100 = 10.9 g.
- Meal roles (editorial): lunch, dinner

### 🫘 Tempeh (`tempeh`)
- USDA description: Tempeh
- Release: SR Legacy (April 2018)
- Per 100 g: protein 20.29 g; P 266.0 mg; K 412.0 mg; Na 9.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174272: Tempeh; 20.29 g protein / 266 mg P / 412 mg K / 9 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫛 Edamame, prepared from frozen (`edamame`)
- USDA description: Edamame, frozen, prepared
- Release: SR Legacy (April 2018)
- Per 100 g: protein 11.91 g; P 169.0 mg; K 436.0 mg; Na 6.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168411: Edamame, frozen, prepared; 11.91 g protein / 169 mg P / 436 mg K / 6 mg Na per 100 g; serving 78 g (chosen serving)
- Meal roles (editorial): lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Black beans, boiled, no salt (`black-beans`)
- USDA description: Beans, black, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.86 g; P 140.0 mg; K 355.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173735: Beans, black, mature seeds, cooked, boiled, without salt; 8.86 g protein / 140 mg P / 355 mg K / 1 mg Na per 100 g; serving 86 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥣 Lentils (masoor), boiled, no salt (`lentils`)
- USDA description: Lentils, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 9.02 g; P 180.0 mg; K 369.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172421: Lentils, mature seeds, cooked, boiled, without salt; 9.02 g protein / 180 mg P / 369 mg K / 2 mg Na per 100 g; serving 99 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Chickpeas (chana), boiled, no salt (`chickpeas`)
- USDA description: Chickpeas (garbanzo beans, bengal gram), mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.86 g; P 168.0 mg; K 291.0 mg; Na 7.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173757: Chickpeas (garbanzo beans, bengal gram), mature seeds, cooked, boiled…; 8.86 g protein / 168 mg P / 291 mg K / 7 mg Na per 100 g; serving 82 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Kidney beans (rajma), boiled, no salt (`kidney-beans`)
- USDA description: Beans, kidney, all types, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.67 g; P 138.0 mg; K 405.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173740: Beans, kidney, all types, mature seeds, cooked, boiled, without salt; 8.67 g protein / 138 mg P / 405 mg K / 1 mg Na per 100 g; serving 89 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Moong (mung beans), boiled, no salt (`moong`)
- USDA description: Mung beans, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.02 g; P 99.0 mg; K 266.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174257: Mung beans, mature seeds, cooked, boiled, without salt; 7.02 g protein / 99 mg P / 266 mg K / 2 mg Na per 100 g; serving 101 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row. USDA cup = 202 g; half cup used. Split moong dal is not a separate USDA cooked record.

### 🌱 Moong sprouts, boiled, no salt (`moong-sprouts`)
- USDA description: Mung beans, mature seeds, sprouted, cooked, boiled, drained, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 2.03 g; P 28.0 mg; K 101.0 mg; Na 10.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 169137: Mung beans, mature seeds, sprouted, cooked, boiled, drained, without…; 2.03 g protein / 28 mg P / 101 mg K / 10 mg Na per 100 g; serving 124 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥣 Toor / arhar (pigeon peas), boiled, no salt (`toor`)
- USDA description: Pigeon peas (red gram), mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 6.76 g; P 119.0 mg; K 384.0 mg; Na 5.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172437: Pigeon peas (red gram), mature seeds, cooked, boiled, without salt; 6.76 g protein / 119 mg P / 384 mg K / 5 mg Na per 100 g; serving 84 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Lobia (black-eyed peas), boiled, no salt (`lobia`)
- USDA description: Cowpeas, common (blackeyes, crowder, southern), mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.73 g; P 156.0 mg; K 278.0 mg; Na 4.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173759: Cowpeas, common (blackeyes, crowder, southern), mature seeds, cooked,…; 7.73 g protein / 156 mg P / 278 mg K / 4 mg Na per 100 g; serving 86 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥣 Urad (mungo beans), boiled, no salt (`urad`)
- USDA description: Mungo beans, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.54 g; P 156.0 mg; K 231.0 mg; Na 7.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172427: Mungo beans, mature seeds, cooked, boiled, without salt; 7.54 g protein / 156 mg P / 231 mg K / 7 mg Na per 100 g; serving 90 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥜 Peanut butter, smooth, no salt (`peanut-butter`)
- USDA description: Peanut butter, smooth style, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 22.21 g; P 335.0 mg; K 558.0 mg; Na 17.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172470: Peanut butter, smooth style, without salt; 22.21 g protein / 335 mg P / 558 mg K / 17 mg Na per 100 g; serving 32 g (chosen serving)
- Meal roles (editorial): breakfast, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥜 Peanuts, dry-roasted, no salt (`peanuts`)
- USDA description: Peanuts, all types, dry-roasted, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 24.35 g; P 363.0 mg; K 634.0 mg; Na 6.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173806: Peanuts, all types, dry-roasted, without salt; 24.35 g protein / 363 mg P / 634 mg K / 6 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🌰 Almonds (`almonds`)
- USDA description: Nuts, almonds
- Release: SR Legacy (April 2018)
- Per 100 g: protein 21.15 g; P 481.0 mg; K 733.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170567: Nuts, almonds; 21.15 g protein / 481 mg P / 733 mg K / 1 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🍚 Quinoa, cooked (`quinoa`)
- USDA description: Quinoa, cooked
- Release: SR Legacy (April 2018)
- Per 100 g: protein 4.4 g; P 152.0 mg; K 172.0 mg; Na 7.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168917: Quinoa, cooked; 4.4 g protein / 152 mg P / 172 mg K / 7 mg Na per 100 g; serving 185 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥛 Soymilk, original, unfortified (`soymilk`)
- USDA description: Soymilk, original and vanilla, unfortified
- Release: SR Legacy (April 2018)
- Per 100 g: protein 3.27 g; P 52.0 mg; K 118.0 mg; Na 51.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172446: Soymilk, original and vanilla, unfortified; 3.27 g protein / 52 mg P / 118 mg K / 51 mg Na per 100 g; serving 243 g (chosen serving)
- Meal roles (editorial): breakfast, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥤 Soy protein isolate (dry) (`soy-isolate`)
- USDA description: Soy protein isolate
- Release: SR Legacy (April 2018)
- Per 100 g: protein 88.32 g; P 776.0 mg; K 81.0 mg; Na 1005.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174276: Soy protein isolate; 88.32 g protein / 776 mg P / 81 mg K / 1005 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): lunch, dinner, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row. Dry powder, not a prepared soy-chunk curry. Closest USDA stand-in for soy protein; NEEDS VERIFICATION for portion vs market soy chunks.

### 🥣 Oatmeal, cooked in water, no salt (`oats`)
- USDA description: Cereals, oats, regular and quick, unenriched, cooked with water (includes boiling and microwaving), without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 2.54 g; P 77.0 mg; K 70.0 mg; Na 4.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173905: Cereals, oats, regular and quick, unenriched, cooked with water (incl…; 2.54 g protein / 77 mg P / 70 mg K / 4 mg Na per 100 g; serving 234 g (chosen serving)
- Meal roles (editorial): breakfast
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🍞 Whole-wheat bread (`ww-bread`)
- USDA description: Bread, whole-wheat, commercially prepared
- Release: SR Legacy (April 2018)
- Per 100 g: protein 12.45 g; P 212.0 mg; K 254.0 mg; Na 455.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172688: Bread, whole-wheat, commercially prepared; 12.45 g protein / 212 mg P / 254 mg K / 455 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): breakfast, lunch
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🍚 White rice, cooked (`rice`)
- USDA description: Rice, white, long-grain, regular, enriched, cooked
- Release: SR Legacy (April 2018)
- Per 100 g: protein 2.69 g; P 43.0 mg; K 35.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168878: Rice, white, long-grain, regular, enriched, cooked; 2.69 g protein / 43 mg P / 35 mg K / 1 mg Na per 100 g; serving 1 × 158 g
- Meal roles (editorial): lunch, dinner

### 🥔 Potato, boiled in skin, flesh only (`potato`)
- USDA description: Potatoes, boiled, cooked in skin, flesh, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 1.87 g; P 44.0 mg; K 379.0 mg; Na 4.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170438: Potatoes, boiled, cooked in skin, flesh, without salt; 1.87 g protein / 44 mg P / 379 mg K / 4 mg Na per 100 g; serving 167 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.
- Note: Potatoes are higher in potassium.

### 🥦 Broccoli, boiled, no salt (`broccoli`)
- USDA description: Broccoli, cooked, boiled, drained, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 2.38 g; P 67.0 mg; K 293.0 mg; Na 41.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 169967: Broccoli, cooked, boiled, drained, without salt; 2.38 g protein / 67 mg P / 293 mg K / 41 mg Na per 100 g; serving 78 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥬 Spinach, boiled, no salt (`spinach`)
- USDA description: Spinach, cooked, boiled, drained, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 2.97 g; P 56.0 mg; K 466.0 mg; Na 70.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168463: Spinach, cooked, boiled, drained, without salt; 2.97 g protein / 56 mg P / 466 mg K / 70 mg Na per 100 g; serving 90 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.
- Note: Spinach is high in potassium.

### 🥑 Avocado (`avocado`)
- USDA description: Avocados, raw, all commercial varieties
- Release: SR Legacy (April 2018)
- Per 100 g: protein 2.0 g; P 52.0 mg; K 485.0 mg; Na 7.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171705: Avocados, raw, all commercial varieties; 2 g protein / 52 mg P / 485 mg K / 7 mg Na per 100 g; serving 68 g (chosen serving)
- Meal roles (editorial): breakfast, lunch
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🍌 Banana (`banana`)
- USDA description: Bananas, raw
- Release: SR Legacy (April 2018)
- Per 100 g: protein 1.09 g; P 22.0 mg; K 358.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173944: Bananas, raw; 1.09 g protein / 22 mg P / 358 mg K / 1 mg Na per 100 g; serving 1 × 118 g
- Meal roles (editorial): breakfast, snack
- Note: Bananas are high in potassium.

### 🍎 Apple, with skin (`apple`)
- USDA description: Apples, raw, with skin (Includes foods for USDA's Food Distribution Program)
- Release: SR Legacy (April 2018)
- Per 100 g: protein 0.26 g; P 11.0 mg; K 107.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171688: Apples, raw, with skin (Includes foods for USDA's Food Distribution P…; 0.26 g protein / 11 mg P / 107 mg K / 1 mg Na per 100 g; serving 182 g (chosen serving)
- Meal roles (editorial): snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🍚 Idli (USDA recipe) (`idli`)
- USDA description: Idli
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 6.36 g; P 67.0 mg; K 233.0 mg; Na 252.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708346: Idli; 6.36 g protein / 67 mg P / 233 mg K / 252 mg Na per 100 g; serving 2 × 38 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥞 Plain dosa (USDA recipe) (`dosa-plain`)
- USDA description: Dosa, plain
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 5.7 g; P 72.0 mg; K 104.0 mg; Na 309.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708347: Dosa, plain; 5.7 g protein / 72 mg P / 104 mg K / 309 mg Na per 100 g; serving 1 × 80 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍔 Hamburger (McDonald's style, USDA) (`mcdonalds-burger`)
- USDA description: Hamburger (McDonalds)
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 13.3 g; P 110.0 mg; K 197.0 mg; Na 487.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706924: Hamburger (McDonalds); 13.3 g protein / 110 mg P / 197 mg K / 487 mg Na per 100 g; serving 1 × 100 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍔 Cheeseburger, fast food, small patty (`cheeseburger-ff`)
- USDA description: Cheeseburger, from fast food, 1 small patty
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 16.42 g; P 215.0 mg; K 192.0 mg; Na 510.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706889: Cheeseburger, from fast food, 1 small patty; 16.42 g protein / 215 mg P / 192 mg K / 510 mg Na per 100 g; serving 1 × 115 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥪 Grilled chicken sandwich, fast food (`grilled-chicken-sandwich`)
- USDA description: Chicken fillet sandwich, grilled, from fast food
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 21.5 g; P 173.0 mg; K 258.0 mg; Na 430.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707005: Chicken fillet sandwich, grilled, from fast food; 21.5 g protein / 173 mg P / 258 mg K / 430 mg Na per 100 g; serving 1 × 140 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🐟 Fried fish sandwich, fast food (`fried-fish-sandwich`)
- USDA description: Fish sandwich, fried, from fast food
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 14.46 g; P 185.0 mg; K 229.0 mg; Na 462.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707020: Fish sandwich, fried, from fast food; 14.46 g protein / 185 mg P / 229 mg K / 462 mg Na per 100 g; serving 1 × 130 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥪 Egg sandwich with meat and cheese (`egg-meat-cheese-sandwich`)
- USDA description: Egg sandwich on white bread, with meat and cheese
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 13.08 g; P 193.0 mg; K 168.0 mg; Na 510.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707310: Egg sandwich on white bread, with meat and cheese; 13.08 g protein / 193 mg P / 168 mg K / 510 mg Na per 100 g; serving 1 × 180 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍕 Cheese pizza, restaurant, thin crust (`cheese-pizza`)
- USDA description: Pizza, cheese, from restaurant or fast food, thin crust
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 11.39 g; P 216.0 mg; K 172.0 mg; Na 540.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708615: Pizza, cheese, from restaurant or fast food, thin crust; 11.39 g protein / 216 mg P / 172 mg K / 540 mg Na per 100 g; serving 1 × 63 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🌯 Burrito with beans and cheese (and beef) (`burrito-beans-cheese`)
- USDA description: Burrito, beef, with beans, cheese
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 11.12 g; P 173.0 mg; K 212.0 mg; Na 486.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708537: Burrito, beef, with beans, cheese; 11.12 g protein / 173 mg P / 212 mg K / 486 mg Na per 100 g; serving 1 × 220 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🌮 Hard taco, beef and cheese (`taco-beef-cheese`)
- USDA description: Taco, corn tortilla, beef, cheese
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 15.47 g; P 225.0 mg; K 214.0 mg; Na 375.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708515: Taco, corn tortilla, beef, cheese; 15.47 g protein / 225 mg P / 214 mg K / 375 mg Na per 100 g; serving 1 × 105 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍜 Pad Thai with chicken (USDA recipe) (`pad-thai-chicken`)
- USDA description: Pad Thai with chicken
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 8.13 g; P 91.0 mg; K 152.0 mg; Na 384.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708806: Pad Thai with chicken; 8.13 g protein / 91 mg P / 152 mg K / 384 mg Na per 100 g; serving 1 × 200 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥡 Beef and vegetables, soy-based sauce (`beef-veg-stirfry`)
- USDA description: Beef and vegetables including carrots, broccoli, and/or dark-green leafy; no potatoes, soy-based sauce
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 11.72 g; P 97.0 mg; K 234.0 mg; Na 249.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706737: Beef and vegetables including carrots, broccoli, and/or dark-green le…; 11.72 g protein / 97 mg P / 234 mg K / 249 mg Na per 100 g; serving 1 × 217 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍣 California sushi roll (`california-roll`)
- USDA description: Sushi roll, California
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 2.92 g; P 60.0 mg; K 48.0 mg; Na 428.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708961: Sushi roll, California; 2.92 g protein / 60 mg P / 48 mg K / 428 mg Na per 100 g; serving 180 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary. Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥤 High-protein shake, ready-to-drink (NFS) (`protein-shake-rtd`)
- USDA description: Nutritional drink or shake, high protein, ready-to-drink, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 6.59 g; P 136.0 mg; K 179.0 mg; Na 72.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710726: Nutritional drink or shake, high protein, ready-to-drink, NFS; 6.59 g protein / 136 mg P / 179 mg K / 72 mg Na per 100 g; serving 1 × 256 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch, snack
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary. Generic NFS shake; brand labels differ.

### 🥤 Premier Protein shake, chocolate (`shake-premier-chocolate`)
- USDA description: CHOCOLATE HIGH PROTEIN SHAKE, CHOCOLATE
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 9.09 g; P 188.0 mg; K 127.0 mg; Na 55.0 mg
- Card source line: USDA FoodData Central, Branded Foods (PREMIER PROTEIN), FDC 2666265: CHOCOLATE HIGH PROTEIN SHAKE, CHOCOLATE; 9.09 g protein / 188 mg P / 127 mg K / 55 mg Na per 100 g; serving label serving 330 MLT (ml treated ≈ g) [liquid label serving; ml≈g]
- Meal roles (editorial): breakfast, lunch, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Phosphorus additives are common in commercial shakes — check the label for CKD/dialysis.

### 🥤 Premier Protein shake, vanilla (`shake-premier-vanilla`)
- USDA description: VANILLA HIGH PROTEIN SHAKE, VANILLA
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 9.09 g; P 167.0 mg; K 55.0 mg; Na 70.0 mg
- Card source line: USDA FoodData Central, Branded Foods (PREMIER PROTEIN), FDC 2622649: VANILLA HIGH PROTEIN SHAKE, VANILLA; 9.09 g protein / 167 mg P / 55 mg K / 70 mg Na per 100 g; serving label serving 330 MLT (ml treated ≈ g) [liquid label serving; ml≈g]
- Meal roles (editorial): breakfast, lunch, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Phosphorus additives are common in commercial shakes — check the label for CKD/dialysis.

### 🥤 Orgain grass-fed protein shake, chocolate fudge (16 g) (`shake-orgain-chocolate`)
- USDA description: ORGANIC NUTRITION GRASS-FED PROTEIN 16 G SHAKE, CREAMY CHOCOLATE FUDGE, CREAMY CHOCOLATE FUDGE
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 4.85 g; P 118.0 mg; K 97.0 mg; Na 82.0 mg
- Card source line: USDA FoodData Central, Branded Foods (ORGAIN), FDC 2665167: ORGANIC NUTRITION GRASS-FED PROTEIN 16 G SHAKE, CREAMY CHOCOLATE FUDG…; 4.85 g protein / 118 mg P / 97 mg K / 82 mg Na per 100 g; serving label serving 330 MLT (ml treated ≈ g) [liquid label serving; ml≈g]
- Meal roles (editorial): breakfast, lunch, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Phosphorus additives are common in commercial shakes — check the label for CKD/dialysis.

### 🥤 Orgain plant protein shake, vanilla bean (16 g) (`shake-orgain-plant-vanilla`)
- USDA description: ORGANIC NUTRITION PLANT PROTEIN SHAKE, VANILLA BEAN, VANILLA BEAN
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 4.85 g; P 30.0 mg; K 36.0 mg; Na 79.0 mg
- Card source line: USDA FoodData Central, Branded Foods (ORGAIN), FDC 2640564: ORGANIC NUTRITION PLANT PROTEIN SHAKE, VANILLA BEAN, VANILLA BEAN; 4.85 g protein / 30 mg P / 36 mg K / 79 mg Na per 100 g; serving label serving 330 MLT (ml treated ≈ g) [liquid label serving; ml≈g]
- Meal roles (editorial): breakfast, lunch, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Phosphorus additives are common in commercial shakes — check the label for CKD/dialysis.

### 🥤 Optimum Nutrition Gold Standard shake, vanilla (24 g) (`shake-on-vanilla`)
- USDA description: PROTEIN 24 G GOLD STANDARD SHAKE, VANILLA, VANILLA
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 7.38 g; P 123.0 mg; K 92.0 mg; Na 77.0 mg
- Card source line: USDA FoodData Central, Branded Foods (OPTIMUM NUTRITION), FDC 2627740: PROTEIN 24 G GOLD STANDARD SHAKE, VANILLA, VANILLA; 7.38 g protein / 123 mg P / 92 mg K / 77 mg Na per 100 g; serving label serving 325 MLT (ml treated ≈ g) [liquid label serving; ml≈g]
- Meal roles (editorial): breakfast, lunch, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Phosphorus additives are common in commercial shakes — check the label for CKD/dialysis.

### 🥤 Ensure Max Protein shake, milk chocolate (30 g) (`shake-ensure-max-chocolate`)
- USDA description: MILK CHOCOLATE FLAVOR MAX PROTEIN NUTRITION SHAKE, MILK CHOCOLATE
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 9.09 g; P 121.0 mg; K 127.0 mg; Na 73.0 mg
- Card source line: USDA FoodData Central, Branded Foods (ENSURE), FDC 2381365: MILK CHOCOLATE FLAVOR MAX PROTEIN NUTRITION SHAKE, MILK CHOCOLATE; 9.09 g protein / 121 mg P / 127 mg K / 73 mg Na per 100 g; serving label serving 330 ml (ml treated ≈ g) [liquid label serving; ml≈g]
- Meal roles (editorial): breakfast, lunch, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Phosphorus additives are common in commercial shakes — check the label for CKD/dialysis.

### 🍫 Clif Builder's Max protein bar, mint chocolate chip (`bar-clif-builders-mint`)
- USDA description: CLIF, BUILDER'S, MAX PROTEIN BAR, MINT CHOCOLATE CHIP
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 30.93 g; P 206.0 mg; K 247.0 mg; Na 402.0 mg
- Card source line: USDA FoodData Central, Branded Foods (Clif Bar and Company), FDC 498022: CLIF, BUILDER'S, MAX PROTEIN BAR, MINT CHOCOLATE CHIP; 30.93 g protein / 206 mg P / 247 mg K / 402 mg Na per 100 g; serving label serving 97 g
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION.

### 🍫 Kirkland Signature protein bar, chocolate peanut butter chunk (`bar-kirkland-pb-choc`)
- USDA description: CHOCOLATE PEANUT BUTTER CHUNK PROTEIN BAR, CHOCOLATE PEANUT BUTTER CHUNK
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 35.0 g; P 167.0 mg; K 233.0 mg; Na 417.0 mg
- Card source line: USDA FoodData Central, Branded Foods (KIRKLAND SIGNATURE), FDC 2160566: CHOCOLATE PEANUT BUTTER CHUNK PROTEIN BAR, CHOCOLATE PEANUT BUTTER CH…; 35 g protein / 167 mg P / 233 mg K / 417 mg Na per 100 g; serving label serving 60 g
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION.

### 🍫 ONE protein bar, chocolate chip cookie dough (`bar-one-cookie-dough`)
- USDA description: CHOCOLATE CHIP COOKIE DOUGH FLAVORED PROTEIN BAR, CHOCOLATE CHIP COOKIE DOUGH
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 33.33 g; P 262.0 mg; K 195.0 mg; Na 217.0 mg
- Card source line: USDA FoodData Central, Branded Foods (ONE), FDC 2666696: CHOCOLATE CHIP COOKIE DOUGH FLAVORED PROTEIN BAR, CHOCOLATE CHIP COOK…; 33.33 g protein / 262 mg P / 195 mg K / 217 mg Na per 100 g; serving label serving 60 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION.

### 🍫 ZonePerfect bar, cinnamon roll (`bar-zoneperfect-cinnamon`)
- USDA description: CINNAMON ROLL BARS, CINNAMON ROLL
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 30.0 g; P 300.0 mg; K 120.0 mg; Na 460.0 mg
- Card source line: USDA FoodData Central, Branded Foods (ZONE PERFECT), FDC 1837730: CINNAMON ROLL BARS, CINNAMON ROLL; 30 g protein / 300 mg P / 120 mg K / 460 mg Na per 100 g; serving label serving 50 g
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION.

### 🍫 KIND Protein bar, white chocolate cinnamon almond (`bar-kind-protein-cinnamon`)
- USDA description: PROTEIN BAR, WHITE CHOCOLATE CINNAMON ALMOND
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 24.0 g; P 200.0 mg; K 280.0 mg; Na 160.0 mg
- Card source line: USDA FoodData Central, Branded Foods (KIND), FDC 1949774: PROTEIN BAR, WHITE CHOCOLATE CINNAMON ALMOND; 24 g protein / 200 mg P / 280 mg K / 160 mg Na per 100 g; serving label serving 50 g
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION.

### 🍫 Luna whole nutrition bar, Nutz Over Chocolate (`bar-luna-nutz-choc`)
- USDA description: NUTZ OVER CHOCOLATE WHOLE NUTRITION BAR, NUTZ OVER CHOCOLATE
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 18.75 g; P 208.0 mg; K 300.0 mg; Na 333.0 mg
- Card source line: USDA FoodData Central, Branded Foods (LUNA), FDC 2660113: NUTZ OVER CHOCOLATE WHOLE NUTRITION BAR, NUTZ OVER CHOCOLATE; 18.75 g protein / 208 mg P / 300 mg K / 333 mg Na per 100 g; serving label serving 48 GRM
- Meal roles (editorial): breakfast, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION.

### 🍫 Premier Protein bar, yogurt peanut crunch (`bar-premier-yogurt-pb`)
- USDA description: YOGURT PEANUT CRUNCH FLAVORED PROTEIN BARS, YOGURT PEANUT CRUNCH
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 41.67 g; P 278.0 mg; K 264.0 mg; Na 611.0 mg
- Card source line: USDA FoodData Central, Branded Foods (PREMIER PROTEIN), FDC 2297389: YOGURT PEANUT CRUNCH FLAVORED PROTEIN BARS, YOGURT PEANUT CRUNCH; 41.67 g protein / 278 mg P / 264 mg K / 611 mg Na per 100 g; serving label serving 72 g
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION. Ingredients include gelatin — not for Desi vegetarian set.

### 🍪 Kellogg's Nutri-Grain granola bar, cherry (`bar-nutrigrain-cherry`)
- USDA description: Kellogg's Nutri-Grain Granola Bars Cherry 1.2oz
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 12.8 g; P 225.0 mg; K 436.0 mg; Na 148.0 mg
- Card source line: USDA FoodData Central, Branded Foods (Kellogg Company US), FDC 345442: Kellogg's Nutri-Grain Granola Bars Cherry 1.2oz; 12.8 g protein / 225 mg P / 436 mg K / 148 mg Na per 100 g; serving label serving 34 g
- Meal roles (editorial): breakfast, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION.

### 🍪 Kellogg's Special K granola bar, chocolate peanut butter (`bar-specialk-granola-pb`)
- USDA description: Kellogg's Special K Granola Bars Chocolate Peanut Butter .95oz
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 16.3 g; P 255.0 mg; K 205.0 mg; Na 325.0 mg
- Card source line: USDA FoodData Central, Branded Foods (Kellogg Company US), FDC 345580: Kellogg's Special K Granola Bars Chocolate Peanut Butter .95oz; 16.3 g protein / 255 mg P / 205 mg K / 325 mg Na per 100 g; serving label serving 27 g
- Meal roles (editorial): breakfast, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION.

### 🍪 Kellogg's Special K granola bar, almond honey oat (`bar-specialk-almond-honey`)
- USDA description: KELLOGG SPECIAL K GRANOLA BARS ALMOND HONEY OAT .95OZ
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 15.5 g; P 161.0 mg; K 142.0 mg; Na 323.0 mg
- Card source line: USDA FoodData Central, Branded Foods (Kellogg Company US), FDC 348054: KELLOGG SPECIAL K GRANOLA BARS ALMOND HONEY OAT .95OZ; 15.5 g protein / 161 mg P / 142 mg K / 323 mg Na per 100 g; serving label serving 27 g
- Meal roles (editorial): breakfast, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION.

### 🍫 RXBAR protein bar, chocolate sea salt (`bar-rxbar-choc-sea-salt`)
- USDA description: PROTEIN BAR, CHOCOLATE SEA SALT
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 23.08 g; P 192.0 mg; K 635.0 mg; Na 519.0 mg
- Card source line: USDA FoodData Central, Branded Foods (Chicago Bar Company), FDC 641088: PROTEIN BAR, CHOCOLATE SEA SALT; 23.08 g protein / 192 mg P / 635 mg K / 519 mg Na per 100 g; serving label serving 52 g
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION. Egg whites — lacto-ovo OK; not for Desi lacto-only.

### 🍫 RXBAR protein bar, peanut butter (`bar-rxbar-peanut-butter`)
- USDA description: PROTEIN BAR
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 23.08 g; P 288.0 mg; K 673.0 mg; Na 596.0 mg
- Card source line: USDA FoodData Central, Branded Foods (Chicago Bar Company), FDC 537419: PROTEIN BAR; 23.08 g protein / 288 mg P / 673 mg K / 596 mg Na per 100 g; serving label serving 52 g
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION. Egg whites — lacto-ovo OK; not for Desi lacto-only. USDA description is generic; peanut butter identified from ingredients.

### 🍫 RXBAR protein bar, blueberry (`bar-rxbar-blueberry`)
- USDA description: PROTEIN BAR, BLUEBERRY
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 23.08 g; P 154.0 mg; K 635.0 mg; Na 221.0 mg
- Card source line: USDA FoodData Central, Branded Foods (Chicago Bar Company), FDC 641086: PROTEIN BAR, BLUEBERRY; 23.08 g protein / 154 mg P / 635 mg K / 221 mg Na per 100 g; serving label serving 52 g
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION. Egg whites — lacto-ovo OK; not for Desi lacto-only.

### 🍫 Perfect Bar, peanut butter (`bar-perfect-pb`)
- USDA description: PEANUT BUTTER PROTEIN BAR, PEANUT BUTTER
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 23.94 g; P 282.0 mg; K 493.0 mg; Na 70.0 mg
- Card source line: USDA FoodData Central, Branded Foods (PERFECT BAR), FDC 2664698: PEANUT BUTTER PROTEIN BAR, PEANUT BUTTER; 23.94 g protein / 282 mg P / 493 mg K / 70 mg Na per 100 g; serving label serving 71 GRM
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION. Contains milk and dried whole egg — lacto-ovo OK; not for Desi lacto-only.

### 🍫 Perfect Bar, dark chocolate chip peanut butter with sea salt (`bar-perfect-choc-pb`)
- USDA description: DARK CHOCOLATE CHIP PEANUT BUTTER WITH SEA SALT PROTEIN BARS, DARK CHOCOLATE CHIP PEANUT BUTTER WITH SEA SALT
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 23.08 g; P 308.0 mg; K 615.0 mg; Na 162.0 mg
- Card source line: USDA FoodData Central, Branded Foods (PERFECT BAR), FDC 2664730: DARK CHOCOLATE CHIP PEANUT BUTTER WITH SEA SALT PROTEIN BARS, DARK CH…; 23.08 g protein / 308 mg P / 615 mg K / 162 mg Na per 100 g; serving label serving 65 GRM
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION. Contains milk and dried whole egg — lacto-ovo OK; not for Desi lacto-only.

### 🍫 KIND Protein Plus bar, almond walnut macadamia (`bar-kind-protein-plus-awm`)
- USDA description: KIND, PROTEIN PLUS BAR, ALMOND WALNUT MACADAMIA
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 25.0 g; P 375.0 mg; K 400.0 mg; Na 162.0 mg
- Card source line: USDA FoodData Central, Branded Foods (KIND), FDC 1291127: KIND, PROTEIN PLUS BAR, ALMOND WALNUT MACADAMIA; 25 g protein / 375 mg P / 400 mg K / 162 mg Na per 100 g; serving label serving 40 g
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION.

### 🍫 KIND protein bar, crunchy peanut butter (`bar-kind-crunchy-pb`)
- USDA description: CRUNCHY PEANUT BUTTER PROTEIN BAR, CRUNCHY PEANUT BUTTER
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 24.0 g; P 200.0 mg; K 280.0 mg; Na 280.0 mg
- Card source line: USDA FoodData Central, Branded Foods (KIND), FDC 2585614: CRUNCHY PEANUT BUTTER PROTEIN BAR, CRUNCHY PEANUT BUTTER; 24 g protein / 200 mg P / 280 mg K / 280 mg Na per 100 g; serving label serving 50 GRM
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION. Contains nonfat milk powder — OK for lacto vegetarian.

### 🍄 White mushrooms, boiled, no salt (`mushrooms-white`)
- USDA description: Mushrooms, white, cooked, boiled, drained, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 2.17 g; P 87.0 mg; K 356.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 169252: Mushrooms, white, cooked, boiled, drained, without salt; 2.17 g protein / 87 mg P / 356 mg K / 2 mg Na per 100 g; serving 78 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row. USDA cup pieces = 156 g; half cup used.

### 🍄 Portabella mushrooms, grilled (`mushrooms-portabella`)
- USDA description: Mushrooms, portabella, grilled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 3.28 g; P 135.0 mg; K 437.0 mg; Na 11.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 169243: Mushrooms, portabella, grilled; 3.28 g protein / 135 mg P / 437 mg K / 11 mg Na per 100 g; serving 1 × 121 g
- Meal roles (editorial): lunch, dinner

### 🍄 Shiitake mushrooms, cooked, no salt (`mushrooms-shiitake`)
- USDA description: Mushrooms, shiitake, cooked, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 1.56 g; P 29.0 mg; K 117.0 mg; Na 4.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168437: Mushrooms, shiitake, cooked, without salt; 1.56 g protein / 29 mg P / 117 mg K / 4 mg Na per 100 g; serving 1 × 72 g
- Meal roles (editorial): lunch, dinner

### 🍄 Oyster mushrooms, raw (`mushrooms-oyster`)
- USDA description: Mushrooms, oyster, raw
- Release: SR Legacy (April 2018)
- Per 100 g: protein 3.31 g; P 120.0 mg; K 420.0 mg; Na 18.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168580: Mushrooms, oyster, raw; 3.31 g protein / 120 mg P / 420 mg K / 18 mg Na per 100 g; serving 1 × 86 g
- Meal roles (editorial): lunch, dinner
- NV: USDA has no cooked oyster mushroom record; this card is raw.

### 🍄 Crimini (brown) mushrooms, raw (`mushrooms-crimini`)
- USDA description: Mushrooms, brown, italian, or crimini, raw
- Release: SR Legacy (April 2018)
- Per 100 g: protein 2.5 g; P 120.0 mg; K 448.0 mg; Na 6.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168434: Mushrooms, brown, italian, or crimini, raw; 2.5 g protein / 120 mg P / 448 mg K / 6 mg Na per 100 g; serving 1 × 87 g
- Meal roles (editorial): lunch, dinner
- NV: USDA has no cooked crimini record; this card is raw.

### 🍗 Chicken drumstick, roasted, meat only (`chicken-drumstick`)
- USDA description: Chicken, broilers or fryers, dark meat, drumstick, meat only, cooked, roasted
- Release: SR Legacy (April 2018)
- Per 100 g: protein 24.24 g; P 200.0 mg; K 256.0 mg; Na 128.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172376: Chicken, broilers or fryers, dark meat, drumstick, meat only, cooked,…; 24.24 g protein / 200 mg P / 256 mg K / 128 mg Na per 100 g; serving 1 × 96 g
- Meal roles (editorial): lunch, dinner

### 🍗 Chicken wing, roasted, meat only (`chicken-wing`)
- USDA description: Chicken, broilers or fryers, wing, meat only, cooked, roasted
- Release: SR Legacy (April 2018)
- Per 100 g: protein 30.46 g; P 166.0 mg; K 210.0 mg; Na 92.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172392: Chicken, broilers or fryers, wing, meat only, cooked, roasted; 30.46 g protein / 166 mg P / 210 mg K / 92 mg Na per 100 g; serving 84 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🍗 Chicken dark meat, roasted, meat only (`chicken-dark`)
- USDA description: Chicken, broilers or fryers, dark meat, meat only, cooked, roasted
- Release: SR Legacy (April 2018)
- Per 100 g: protein 27.37 g; P 179.0 mg; K 240.0 mg; Na 93.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171069: Chicken, broilers or fryers, dark meat, meat only, cooked, roasted; 27.37 g protein / 179 mg P / 240 mg K / 93 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🍗 Rotisserie chicken breast, BBQ, meat only (`chicken-rotisserie-breast`)
- USDA description: Chicken, broiler, rotisserie, BBQ, breast, meat only
- Release: SR Legacy (April 2018)
- Per 100 g: protein 28.04 g; P 246.0 mg; K 284.0 mg; Na 328.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171445: Chicken, broiler, rotisserie, BBQ, breast, meat only; 28.04 g protein / 246 mg P / 284 mg K / 328 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row. Rotisserie BBQ seasoning — sodium higher than plain roast.

### 🦃 Ground turkey, cooked (`ground-turkey`)
- USDA description: Turkey, Ground, cooked
- Release: SR Legacy (April 2018)
- Per 100 g: protein 27.37 g; P 254.0 mg; K 294.0 mg; Na 78.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171506: Turkey, Ground, cooked; 27.37 g protein / 254 mg P / 294 mg K / 78 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🦃 Turkey breast, deli sliced (`turkey-deli`)
- USDA description: Turkey breast, sliced, prepackaged
- Release: SR Legacy (April 2018)
- Per 100 g: protein 14.81 g; P 249.0 mg; K 371.0 mg; Na 898.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172941: Turkey breast, sliced, prepackaged; 14.81 g protein / 249 mg P / 371 mg K / 898 mg Na per 100 g; serving 56 g (chosen serving)
- Meal roles (editorial): breakfast, lunch
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.
- Note: Deli turkey is often high in sodium.

### 🦆 Duck, roasted, meat only (`duck-roast`)
- USDA description: Duck, domesticated, meat only, cooked, roasted
- Release: SR Legacy (April 2018)
- Per 100 g: protein 23.48 g; P 203.0 mg; K 252.0 mg; Na 65.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172411: Duck, domesticated, meat only, cooked, roasted; 23.48 g protein / 203 mg P / 252 mg K / 65 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥩 Ground beef 93% lean, broiled (`ground-beef-93`)
- USDA description: Beef, ground, 93% lean meat / 7% fat, patty, cooked, broiled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 26.22 g; P 205.0 mg; K 342.0 mg; Na 66.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174752: Beef, ground, 93% lean meat / 7% fat, patty, cooked, broiled; 26.22 g protein / 205 mg P / 342 mg K / 66 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🥩 Ground beef 95% lean, broiled (`ground-beef-95`)
- USDA description: Beef, ground, 95% lean meat / 5% fat, patty, cooked, broiled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 26.29 g; P 206.0 mg; K 347.0 mg; Na 65.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171791: Beef, ground, 95% lean meat / 5% fat, patty, cooked, broiled; 26.29 g protein / 206 mg P / 347 mg K / 65 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🥩 Beef tenderloin steak, broiled, lean (`beef-tenderloin`)
- USDA description: Beef, loin, tenderloin steak, boneless, separable lean only, trimmed to 0" fat, all grades, cooked, grilled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 30.7 g; P 285.0 mg; K 390.0 mg; Na 59.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170641: Beef, loin, tenderloin steak, boneless, separable lean only, trimmed…; 30.7 g protein / 285 mg P / 390 mg K / 59 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🥩 Beef pot roast (arm), braised, lean (`pot-roast`)
- USDA description: Beef, chuck, arm pot roast, separable lean only, trimmed to 0" fat, choice, cooked, braised
- Release: SR Legacy (April 2018)
- Per 100 g: protein 33.36 g; P 202.0 mg; K 262.0 mg; Na 54.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170615: Beef, chuck, arm pot roast, separable lean only, trimmed to 0" fat, c…; 33.36 g protein / 202 mg P / 262 mg K / 54 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐑 Lamb leg, roasted, lean (`lamb-leg`)
- USDA description: Lamb, leg, whole (shank and sirloin), separable lean only, trimmed to 1/4" fat, choice, cooked, roasted
- Release: SR Legacy (April 2018)
- Per 100 g: protein 28.3 g; P 206.0 mg; K 338.0 mg; Na 68.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174314: Lamb, leg, whole (shank and sirloin), separable lean only, trimmed to…; 28.3 g protein / 206 mg P / 338 mg K / 68 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐷 Ground pork, cooked (`ground-pork`)
- USDA description: Pork, fresh, ground, cooked
- Release: SR Legacy (April 2018)
- Per 100 g: protein 25.69 g; P 226.0 mg; K 362.0 mg; Na 73.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 167903: Pork, fresh, ground, cooked; 25.69 g protein / 226 mg P / 362 mg K / 73 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🥓 Ham, boneless, extra lean, roasted (`ham-roast`)
- USDA description: Pork, cured, ham, boneless, extra lean (approximately 5% fat), roasted
- Release: SR Legacy (April 2018)
- Per 100 g: protein 20.93 g; P 196.0 mg; K 287.0 mg; Na 1203.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 167871: Pork, cured, ham, boneless, extra lean (approximately 5% fat), roasted; 20.93 g protein / 196 mg P / 287 mg K / 1203 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner
- Note: Cured ham is often high in sodium.

### 🍳 Scrambled egg (`egg-scrambled`)
- USDA description: Egg, whole, cooked, scrambled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 9.99 g; P 165.0 mg; K 132.0 mg; Na 145.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172187: Egg, whole, cooked, scrambled; 9.99 g protein / 165 mg P / 132 mg K / 145 mg Na per 100 g; serving 1 × 61 g
- Meal roles (editorial): breakfast, lunch

### 🍳 Fried egg (`egg-fried`)
- USDA description: Egg, whole, cooked, fried
- Release: SR Legacy (April 2018)
- Per 100 g: protein 13.61 g; P 215.0 mg; K 152.0 mg; Na 207.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173423: Egg, whole, cooked, fried; 13.61 g protein / 215 mg P / 152 mg K / 207 mg Na per 100 g; serving 1 × 46 g
- Meal roles (editorial): breakfast

### 🍳 Omelet (1 large egg) (`egg-omelet`)
- USDA description: Egg, whole, cooked, omelet
- Release: SR Legacy (April 2018)
- Per 100 g: protein 10.57 g; P 167.0 mg; K 117.0 mg; Na 155.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172185: Egg, whole, cooked, omelet; 10.57 g protein / 167 mg P / 117 mg K / 155 mg Na per 100 g; serving 1 × 61 g
- Meal roles (editorial): breakfast, lunch

### 🥚 Egg substitute, liquid, fat free (`egg-substitute`)
- USDA description: Egg substitute, liquid or frozen, fat free
- Release: SR Legacy (April 2018)
- Per 100 g: protein 10.0 g; P 72.0 mg; K 213.0 mg; Na 199.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173462: Egg substitute, liquid or frozen, fat free; 10 g protein / 72 mg P / 213 mg K / 199 mg Na per 100 g; serving 1 × 60 g
- Meal roles (editorial): breakfast, lunch, snack

### 🧀 Cottage cheese, nonfat (dry curd) (`cottage-nonfat`)
- USDA description: Cheese, cottage, nonfat, uncreamed, dry, large or small curd
- Release: SR Legacy (April 2018)
- Per 100 g: protein 10.34 g; P 190.0 mg; K 137.0 mg; Na 372.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172181: Cheese, cottage, nonfat, uncreamed, dry, large or small curd; 10.34 g protein / 190 mg P / 137 mg K / 372 mg Na per 100 g; serving 113 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🧀 Cottage cheese, creamed (`cottage-creamed`)
- USDA description: Cheese, cottage, creamed, large or small curd
- Release: SR Legacy (April 2018)
- Per 100 g: protein 11.12 g; P 159.0 mg; K 104.0 mg; Na 315.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172179: Cheese, cottage, creamed, large or small curd; 11.12 g protein / 159 mg P / 104 mg K / 315 mg Na per 100 g; serving 113 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🧀 Ricotta cheese, part-skim (`ricotta-skim`)
- USDA description: Cheese, ricotta, part skim milk
- Release: SR Legacy (April 2018)
- Per 100 g: protein 11.39 g; P 183.0 mg; K 125.0 mg; Na 99.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171248: Cheese, ricotta, part skim milk; 11.39 g protein / 183 mg P / 125 mg K / 99 mg Na per 100 g; serving 1 × 124 g
- Meal roles (editorial): breakfast, lunch, snack

### 🧀 Ricotta cheese, whole milk (`ricotta-whole`)
- USDA description: Cheese, ricotta, whole milk
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.54 g; P 154.0 mg; K 219.0 mg; Na 110.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170851: Cheese, ricotta, whole milk; 7.54 g protein / 154 mg P / 219 mg K / 110 mg Na per 100 g; serving 1 × 124 g
- Meal roles (editorial): breakfast, lunch, snack

### 🧀 Swiss cheese (`swiss`)
- USDA description: Cheese, swiss
- Release: SR Legacy (April 2018)
- Per 100 g: protein 26.96 g; P 574.0 mg; K 72.0 mg; Na 187.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171251: Cheese, swiss; 26.96 g protein / 574 mg P / 72 mg K / 187 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🧀 Feta cheese (`feta`)
- USDA description: Cheese, feta
- Release: SR Legacy (April 2018)
- Per 100 g: protein 14.21 g; P 337.0 mg; K 62.0 mg; Na 1139.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173420: Cheese, feta; 14.21 g protein / 337 mg P / 62 mg K / 1139 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.
- Note: Feta is high in sodium.

### 🧀 Parmesan cheese, grated (`parmesan`)
- USDA description: Cheese, parmesan, grated
- Release: SR Legacy (April 2018)
- Per 100 g: protein 28.42 g; P 627.0 mg; K 180.0 mg; Na 1804.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171247: Cheese, parmesan, grated; 28.42 g protein / 627 mg P / 180 mg K / 1804 mg Na per 100 g; serving 2 × 5 g
- Meal roles (editorial): lunch, dinner
- Note: Parmesan is high in sodium and phosphorus per spoonful.

### 🧀 Provolone cheese (`provolone`)
- USDA description: Cheese, provolone
- Release: SR Legacy (April 2018)
- Per 100 g: protein 25.58 g; P 496.0 mg; K 138.0 mg; Na 727.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170850: Cheese, provolone; 25.58 g protein / 496 mg P / 138 mg K / 727 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🧀 Goat cheese, soft (`goat-cheese`)
- USDA description: Cheese, goat, semisoft type
- Release: SR Legacy (April 2018)
- Per 100 g: protein 21.58 g; P 375.0 mg; K 158.0 mg; Na 415.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173433: Cheese, goat, semisoft type; 21.58 g protein / 375 mg P / 158 mg K / 415 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🧀 Mozzarella, whole milk (`mozzarella-whole`)
- USDA description: Cheese, mozzarella, whole milk
- Release: SR Legacy (April 2018)
- Per 100 g: protein 22.17 g; P 354.0 mg; K 76.0 mg; Na 486.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170845: Cheese, mozzarella, whole milk; 22.17 g protein / 354 mg P / 76 mg K / 486 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥛 Milk, nonfat (skim) (`milk-skim`)
- USDA description: Milk, nonfat, fluid, with added vitamin A and vitamin D (fat free or skim)
- Release: SR Legacy (April 2018)
- Per 100 g: protein 3.37 g; P 101.0 mg; K 156.0 mg; Na 42.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171269: Milk, nonfat, fluid, with added vitamin A and vitamin D (fat free or…; 3.37 g protein / 101 mg P / 156 mg K / 42 mg Na per 100 g; serving 1 × 245 g
- Meal roles (editorial): breakfast, snack

### 🥛 Milk, whole (3.25%) (`milk-whole`)
- USDA description: Milk, whole, 3.25% milkfat, with added vitamin D
- Release: SR Legacy (April 2018)
- Per 100 g: protein 3.15 g; P 84.0 mg; K 132.0 mg; Na 43.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171265: Milk, whole, 3.25% milkfat, with added vitamin D; 3.15 g protein / 84 mg P / 132 mg K / 43 mg Na per 100 g; serving 1 × 244 g
- Meal roles (editorial): breakfast, snack

### 🥛 Yogurt, plain, skim milk (`yogurt-skim`)
- USDA description: Yogurt, plain, skim milk
- Release: SR Legacy (April 2018)
- Per 100 g: protein 5.73 g; P 157.0 mg; K 255.0 mg; Na 77.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170887: Yogurt, plain, skim milk; 5.73 g protein / 157 mg P / 255 mg K / 77 mg Na per 100 g; serving 1 × 245 g
- Meal roles (editorial): breakfast, lunch, snack

### 🐟 Canned light tuna in oil, drained (`tuna-oil`)
- USDA description: Fish, tuna, light, canned in oil, drained solids
- Release: SR Legacy (April 2018)
- Per 100 g: protein 29.13 g; P 311.0 mg; K 207.0 mg; Na 416.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173708: Fish, tuna, light, canned in oil, drained solids; 29.13 g protein / 311 mg P / 207 mg K / 416 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): lunch, dinner, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🐟 Atlantic mackerel, cooked (`mackerel`)
- USDA description: Fish, mackerel, Atlantic, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 23.85 g; P 278.0 mg; K 401.0 mg; Na 83.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175120: Fish, mackerel, Atlantic, cooked, dry heat; 23.85 g protein / 278 mg P / 401 mg K / 83 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐟 Anchovies, canned in oil, drained (`anchovies`)
- USDA description: Fish, anchovy, european, canned in oil, drained solids
- Release: SR Legacy (April 2018)
- Per 100 g: protein 28.89 g; P 252.0 mg; K 544.0 mg; Na 3668.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174183: Fish, anchovy, european, canned in oil, drained solids; 28.89 g protein / 252 mg P / 544 mg K / 3668 mg Na per 100 g; serving 1 × 45 g
- Meal roles (editorial): lunch, dinner
- Note: Anchovies are very high in sodium.

### 🐟 Striped bass, cooked (`striped-bass`)
- USDA description: Fish, bass, striped, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 22.73 g; P 254.0 mg; K 328.0 mg; Na 88.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174228: Fish, bass, striped, cooked, dry heat; 22.73 g protein / 254 mg P / 328 mg K / 88 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐟 Snapper, cooked (`snapper`)
- USDA description: Fish, snapper, mixed species, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 26.3 g; P 201.0 mg; K 522.0 mg; Na 57.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173699: Fish, snapper, mixed species, cooked, dry heat; 26.3 g protein / 201 mg P / 522 mg K / 57 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐟 Swordfish, cooked (`swordfish`)
- USDA description: Fish, swordfish, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 23.45 g; P 304.0 mg; K 499.0 mg; Na 97.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173704: Fish, swordfish, cooked, dry heat; 23.45 g protein / 304 mg P / 499 mg K / 97 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐟 Haddock, cooked (`haddock`)
- USDA description: Fish, haddock, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 19.99 g; P 278.0 mg; K 351.0 mg; Na 261.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174198: Fish, haddock, cooked, dry heat; 19.99 g protein / 278 mg P / 351 mg K / 261 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐟 Grouper, cooked (`grouper`)
- USDA description: Fish, grouper, mixed species, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 24.84 g; P 143.0 mg; K 475.0 mg; Na 53.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171963: Fish, grouper, mixed species, cooked, dry heat; 24.84 g protein / 143 mg P / 475 mg K / 53 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐟 Perch, cooked (`perch`)
- USDA description: Fish, perch, mixed species, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 24.86 g; P 257.0 mg; K 344.0 mg; Na 79.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173679: Fish, perch, mixed species, cooked, dry heat; 24.86 g protein / 257 mg P / 344 mg K / 79 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐟 Flounder / sole, cooked (`flounder`)
- USDA description: Fish, flatfish (flounder and sole species), cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 15.24 g; P 309.0 mg; K 197.0 mg; Na 363.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174197: Fish, flatfish (flounder and sole species), cooked, dry heat; 15.24 g protein / 309 mg P / 197 mg K / 363 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🦀 Blue crab, cooked (`crab`)
- USDA description: Crustaceans, crab, blue, cooked, moist heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 17.88 g; P 234.0 mg; K 259.0 mg; Na 395.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174205: Crustaceans, crab, blue, cooked, moist heat; 17.88 g protein / 234 mg P / 259 mg K / 395 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🦞 Lobster, cooked (`lobster`)
- USDA description: Crustaceans, lobster, northern, cooked, moist heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 19.0 g; P 185.0 mg; K 230.0 mg; Na 486.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174209: Crustaceans, lobster, northern, cooked, moist heat; 19 g protein / 185 mg P / 230 mg K / 486 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐚 Scallops, steamed (`scallops`)
- USDA description: Mollusks, scallop, (bay and sea), cooked, steamed
- Release: SR Legacy (April 2018)
- Per 100 g: protein 20.54 g; P 426.0 mg; K 314.0 mg; Na 667.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 167742: Mollusks, scallop, (bay and sea), cooked, steamed; 20.54 g protein / 426 mg P / 314 mg K / 667 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner
- Note: Scallops can be high in sodium.

### 🐚 Clams, cooked, moist heat (`clams`)
- USDA description: Mollusks, clam, mixed species, cooked, moist heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 25.55 g; P 338.0 mg; K 628.0 mg; Na 1202.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171975: Mollusks, clam, mixed species, cooked, moist heat; 25.55 g protein / 338 mg P / 628 mg K / 1202 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🧈 Soft tofu (nigari) (`tofu-soft`)
- USDA description: Tofu, soft, prepared with calcium sulfate and magnesium chloride (nigari)
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.17 g; P 92.0 mg; K 120.0 mg; Na 8.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172449: Tofu, soft, prepared with calcium sulfate and magnesium chloride (nig…; 7.17 g protein / 92 mg P / 120 mg K / 8 mg Na per 100 g; serving 124 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🧈 Extra-firm tofu (nigari) (`tofu-extra-firm`)
- USDA description: Tofu, extra firm, prepared with nigari
- Release: SR Legacy (April 2018)
- Per 100 g: protein 9.98 g; P 111.0 mg; K 130.0 mg; Na 4.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174290: Tofu, extra firm, prepared with nigari; 9.98 g protein / 111 mg P / 130 mg K / 4 mg Na per 100 g; serving 1 × 91 g
- Meal roles (editorial): lunch, dinner

### 🫘 Natto (fermented soybeans) (`natto`)
- USDA description: Natto
- Release: SR Legacy (April 2018)
- Per 100 g: protein 19.4 g; P 174.0 mg; K 729.0 mg; Na 7.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172443: Natto; 19.4 g protein / 174 mg P / 729 mg K / 7 mg Na per 100 g; serving 88 g (chosen serving)
- Meal roles (editorial): breakfast, lunch
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Navy beans, boiled, no salt (`navy-beans`)
- USDA description: Beans, navy, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.23 g; P 144.0 mg; K 389.0 mg; Na 0.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173746: Beans, navy, mature seeds, cooked, boiled, without salt; 8.23 g protein / 144 mg P / 389 mg K / 0 mg Na per 100 g; serving 91 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Pinto beans, boiled, no salt (`pinto-beans`)
- USDA description: Beans, pinto, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 9.01 g; P 147.0 mg; K 436.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175200: Beans, pinto, mature seeds, cooked, boiled, without salt; 9.01 g protein / 147 mg P / 436 mg K / 1 mg Na per 100 g; serving 86 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Great northern beans, boiled, no salt (`great-northern`)
- USDA description: Beans, great northern, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.33 g; P 165.0 mg; K 391.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175191: Beans, great northern, mature seeds, cooked, boiled, without salt; 8.33 g protein / 165 mg P / 391 mg K / 2 mg Na per 100 g; serving 89 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 White beans, boiled, no salt (`white-beans`)
- USDA description: Beans, white, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 9.73 g; P 113.0 mg; K 561.0 mg; Na 6.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175203: Beans, white, mature seeds, cooked, boiled, without salt; 9.73 g protein / 113 mg P / 561 mg K / 6 mg Na per 100 g; serving 90 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Lima beans, boiled, no salt (`lima-beans`)
- USDA description: Lima beans, large, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.8 g; P 111.0 mg; K 508.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174253: Lima beans, large, mature seeds, cooked, boiled, without salt; 7.8 g protein / 111 mg P / 508 mg K / 2 mg Na per 100 g; serving 94 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥣 Split peas (matar dal-style), boiled, no salt (`split-peas`)
- USDA description: Peas, split, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.34 g; P 99.0 mg; K 362.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172429: Peas, split, mature seeds, cooked, boiled, without salt; 8.34 g protein / 99 mg P / 362 mg K / 2 mg Na per 100 g; serving 98 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫛 Green soybeans, boiled (`green-soybeans`)
- USDA description: Soybeans, green, cooked, boiled, drained, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 12.35 g; P 158.0 mg; K 539.0 mg; Na 14.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 169283: Soybeans, green, cooked, boiled, drained, without salt; 12.35 g protein / 158 mg P / 539 mg K / 14 mg Na per 100 g; serving 90 g (chosen serving)
- Meal roles (editorial): lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🎃 Pumpkin seeds, roasted, no salt (`pumpkin-seeds`)
- USDA description: Seeds, pumpkin and squash seed kernels, roasted, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 29.84 g; P 1174.0 mg; K 788.0 mg; Na 18.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170557: Seeds, pumpkin and squash seed kernels, roasted, without salt; 29.84 g protein / 1174 mg P / 788 mg K / 18 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🌱 Hemp seeds, hulled (`hemp-seeds`)
- USDA description: Seeds, hemp seed, hulled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 31.56 g; P 1650.0 mg; K 1200.0 mg; Na 5.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170148: Seeds, hemp seed, hulled; 31.56 g protein / 1650 mg P / 1200 mg K / 5 mg Na per 100 g; serving 1 × 30 g
- Meal roles (editorial): breakfast, snack

### 🌻 Sunflower seeds, dry roasted, no salt (`sunflower-seeds`)
- USDA description: Seeds, sunflower seed kernels, dry roasted, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 19.33 g; P 1155.0 mg; K 850.0 mg; Na 3.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170563: Seeds, sunflower seed kernels, dry roasted, without salt; 19.33 g protein / 1155 mg P / 850 mg K / 3 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🌱 Chia seeds, dried (`chia-seeds`)
- USDA description: Seeds, chia seeds, dried
- Release: SR Legacy (April 2018)
- Per 100 g: protein 16.54 g; P 860.0 mg; K 407.0 mg; Na 16.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170554: Seeds, chia seeds, dried; 16.54 g protein / 860 mg P / 407 mg K / 16 mg Na per 100 g; serving 1 × 28.35 g
- Meal roles (editorial): breakfast, snack

### 🥜 Cashews, dry roasted, no salt (`cashews`)
- USDA description: Nuts, cashew nuts, dry roasted, without salt added
- Release: SR Legacy (April 2018)
- Per 100 g: protein 15.31 g; P 490.0 mg; K 565.0 mg; Na 16.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170571: Nuts, cashew nuts, dry roasted, without salt added; 15.31 g protein / 490 mg P / 565 mg K / 16 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥜 Pistachios, dry roasted, no salt (`pistachios`)
- USDA description: Nuts, pistachio nuts, dry roasted, without salt added
- Release: SR Legacy (April 2018)
- Per 100 g: protein 21.05 g; P 469.0 mg; K 1007.0 mg; Na 6.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170185: Nuts, pistachio nuts, dry roasted, without salt added; 21.05 g protein / 469 mg P / 1007 mg K / 6 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥣 Hummus, commercial (`hummus`)
- USDA description: Hummus, commercial
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.78 g; P 181.0 mg; K 312.0 mg; Na 426.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174289: Hummus, commercial; 7.78 g protein / 181 mg P / 312 mg K / 426 mg Na per 100 g; serving 60 g (chosen serving)
- Meal roles (editorial): lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🍚 Brown rice, cooked (`brown-rice`)
- USDA description: Rice, brown, long-grain, cooked (Includes foods for USDA's Food Distribution Program)
- Release: SR Legacy (April 2018)
- Per 100 g: protein 2.74 g; P 103.0 mg; K 86.0 mg; Na 4.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 169704: Rice, brown, long-grain, cooked (Includes foods for USDA's Food Distr…; 2.74 g protein / 103 mg P / 86 mg K / 4 mg Na per 100 g; serving 1 × 202 g
- Meal roles (editorial): lunch, dinner

### 🥣 Dal (USDA recipe) (`dal`)
- USDA description: Dal
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 8.6 g; P 172.0 mg; K 352.0 mg; Na 309.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707427: Dal; 8.6 g protein / 172 mg P / 352 mg K / 309 mg Na per 100 g; serving 1 × 240 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥣 Sambar (vegetable stew, USDA recipe) (`sambar`)
- USDA description: Sambar, vegetable stew
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 4.33 g; P 90.0 mg; K 237.0 mg; Na 207.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707430: Sambar, vegetable stew; 4.33 g protein / 90 mg P / 237 mg K / 207 mg Na per 100 g; serving 1 × 248 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🫓 Naan bread (USDA recipe) (`naan`)
- USDA description: Bread, naan
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 11.09 g; P 204.0 mg; K 201.0 mg; Na 508.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707613: Bread, naan; 11.09 g protein / 204 mg P / 201 mg K / 508 mg Na per 100 g; serving 1 × 44 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🫓 Paratha (USDA recipe) (`paratha`)
- USDA description: Bread, paratha
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 6.36 g; P 120.0 mg; K 139.0 mg; Na 452.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707715: Bread, paratha; 6.36 g protein / 120 mg P / 139 mg K / 452 mg Na per 100 g; serving 1 × 70 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🧀 Palak paneer (USDA recipe) (`palak-paneer`)
- USDA description: Palak Paneer
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 5.42 g; P 75.0 mg; K 244.0 mg; Na 242.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709631: Palak Paneer; 5.42 g protein / 75 mg P / 244 mg K / 242 mg Na per 100 g; serving 1 × 200 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍔 Veggie burger patty (no bun) (`veggie-burger`)
- USDA description: Veggie burger patty, no bun
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 15.7 g; P 206.0 mg; K 333.0 mg; Na 569.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707473: Veggie burger patty, no bun; 15.7 g protein / 206 mg P / 333 mg K / 569 mg Na per 100 g; serving 1 × 100 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🧆 Falafel patties (`falafel`)
- USDA description: Falafel
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 8.28 g; P 112.0 mg; K 259.0 mg; Na 499.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707408: Falafel; 8.28 g protein / 112 mg P / 259 mg K / 499 mg Na per 100 g; serving 51 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary. Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥤 fairlife Core Power / Nutrition shake, chocolate (30 g) (`shake-fairlife-chocolate`)
- USDA description: PROTEIN 30 G NUTRITION SHAKE, CHOCOLATE, CHOCOLATE
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 8.82 g; P 150.0 mg; K 135.0 mg; Na 68.0 mg
- Card source line: USDA FoodData Central, Branded Foods (FAIRLIFE), FDC 2482477: PROTEIN 30 G NUTRITION SHAKE, CHOCOLATE, CHOCOLATE; 8.82 g protein / 150 mg P / 135 mg K / 68 mg Na per 100 g; serving label serving 340 ml (ml treated ≈ g) [liquid label serving; ml≈g]
- Meal roles (editorial): breakfast, lunch, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Phosphorus additives are common in commercial shakes — check the label for CKD/dialysis.

### 🥤 fairlife Nutrition shake, vanilla (30 g) (`shake-fairlife-vanilla`)
- USDA description: VANILLA NUTRITION SHAKE, VANILLA
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 8.82 g; P 150.0 mg; K 121.0 mg; Na 56.0 mg
- Card source line: USDA FoodData Central, Branded Foods (FAIRLIFE), FDC 2624250: VANILLA NUTRITION SHAKE, VANILLA; 8.82 g protein / 150 mg P / 121 mg K / 56 mg Na per 100 g; serving label serving 340 MLT (ml treated ≈ g) [liquid label serving; ml≈g]
- Meal roles (editorial): breakfast, lunch, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Phosphorus additives are common in commercial shakes — check the label for CKD/dialysis.

### 🍗 Chicken breast, grilled, skinless (`chicken-breast-grilled`)
- USDA description: Chicken, broiler or fryers, breast, skinless, boneless, meat only, cooked, grilled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 30.54 g; P 258.0 mg; K 391.0 mg; Na 52.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171534: Chicken, broiler or fryers, breast, skinless, boneless, meat only, co…; 30.54 g protein / 258 mg P / 391 mg K / 52 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🍗 Rotisserie chicken thigh, BBQ, meat only (`chicken-rotisserie-thigh`)
- USDA description: Chicken, broiler, rotisserie, BBQ, thigh, meat only
- Release: SR Legacy (April 2018)
- Per 100 g: protein 24.09 g; P 216.0 mg; K 262.0 mg; Na 335.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171118: Chicken, broiler, rotisserie, BBQ, thigh, meat only; 24.09 g protein / 216 mg P / 262 mg K / 335 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner
- Note: Rotisserie / BBQ seasoned chicken is higher in sodium than plain roasted chicken.

### 🦃 Deli turkey breast, low salt (`turkey-deli-low-salt`)
- USDA description: Turkey breast, low salt, prepackaged or deli, luncheon meat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 21.81 g; P 162.0 mg; K 211.0 mg; Na 772.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174572: Turkey breast, low salt, prepackaged or deli, luncheon meat; 21.81 g protein / 162 mg P / 211 mg K / 772 mg Na per 100 g; serving 1 × 57 g
- Meal roles (editorial): breakfast, lunch
- Note: Still high in sodium per serving despite the 'low salt' label.

### 🥩 Ground bison, grass-fed, cooked (`bison-ground`)
- USDA description: Bison, ground, grass-fed, cooked
- Release: SR Legacy (April 2018)
- Per 100 g: protein 25.45 g; P 213.0 mg; K 353.0 mg; Na 76.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173847: Bison, ground, grass-fed, cooked; 25.45 g protein / 213 mg P / 353 mg K / 76 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🐟 Atlantic salmon, wild, cooked (`salmon-wild`)
- USDA description: Fish, salmon, Atlantic, wild, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 25.44 g; P 256.0 mg; K 628.0 mg; Na 56.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171998: Fish, salmon, Atlantic, wild, cooked, dry heat; 25.44 g protein / 256 mg P / 628 mg K / 56 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🐟 Canned pink salmon, drained, no skin or bones (`salmon-canned`)
- USDA description: Fish, Salmon, pink, canned, drained solids, without skin and bones
- Release: SR Legacy (April 2018)
- Per 100 g: protein 24.62 g; P 253.0 mg; K 326.0 mg; Na 378.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173724: Fish, Salmon, pink, canned, drained solids, without skin and bones; 24.62 g protein / 253 mg P / 326 mg K / 378 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner, snack

### 🐟 Pacific cod, cooked (`cod-pacific`)
- USDA description: Fish, cod, Pacific, cooked
- Release: SR Legacy (April 2018)
- Per 100 g: protein 20.42 g; P 205.0 mg; K 372.0 mg; Na 134.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175178: Fish, cod, Pacific, cooked; 20.42 g protein / 205 mg P / 372 mg K / 134 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐟 Canned white (albacore) tuna in water, drained (`tuna-white-canned`)
- USDA description: Fish, tuna, white, canned in water, drained solids
- Release: SR Legacy (April 2018)
- Per 100 g: protein 23.62 g; P 217.0 mg; K 237.0 mg; Na 377.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175158: Fish, tuna, white, canned in water, drained solids; 23.62 g protein / 217 mg P / 237 mg K / 377 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner, snack

### 🐟 Canned light tuna in water, no salt added, drained (`tuna-light-no-salt`)
- USDA description: Fish, tuna, light, canned in water, without salt, drained solids
- Release: SR Legacy (April 2018)
- Per 100 g: protein 25.51 g; P 163.0 mg; K 237.0 mg; Na 50.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171986: Fish, tuna, light, canned in water, without salt, drained solids; 25.51 g protein / 163 mg P / 237 mg K / 50 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner, snack

### 🐟 Sea bass, cooked (`sea-bass`)
- USDA description: Fish, sea bass, mixed species, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 23.63 g; P 248.0 mg; K 328.0 mg; Na 87.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173694: Fish, sea bass, mixed species, cooked, dry heat; 23.63 g protein / 248 mg P / 328 mg K / 87 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐟 Pacific rockfish, cooked (`rockfish`)
- USDA description: Fish, rockfish, Pacific, mixed species, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 22.23 g; P 248.0 mg; K 467.0 mg; Na 89.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175131: Fish, rockfish, Pacific, mixed species, cooked, dry heat; 22.23 g protein / 248 mg P / 467 mg K / 89 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🐟 Orange roughy, cooked (`orange-roughy`)
- USDA description: Fish, roughy, orange, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 22.64 g; P 102.0 mg; K 181.0 mg; Na 69.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174251: Fish, roughy, orange, cooked, dry heat; 22.64 g protein / 102 mg P / 181 mg K / 69 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🦪 Mussels, cooked (`mussels`)
- USDA description: Mollusks, mussel, blue, cooked, moist heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 23.8 g; P 285.0 mg; K 268.0 mg; Na 369.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174217: Mollusks, mussel, blue, cooked, moist heat; 23.8 g protein / 285 mg P / 268 mg K / 369 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🦞 Spiny lobster, cooked (`spiny-lobster`)
- USDA description: Crustaceans, spiny lobster, mixed species, cooked, moist heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 26.41 g; P 229.0 mg; K 208.0 mg; Na 227.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172009: Crustaceans, spiny lobster, mixed species, cooked, moist heat; 26.41 g protein / 229 mg P / 208 mg K / 227 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🥚 Poached egg (`egg-poached`)
- USDA description: Egg, whole, cooked, poached
- Release: SR Legacy (April 2018)
- Per 100 g: protein 12.51 g; P 197.0 mg; K 138.0 mg; Na 297.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172186: Egg, whole, cooked, poached; 12.51 g protein / 197 mg P / 138 mg K / 297 mg Na per 100 g; serving 1 × 50 g
- Meal roles (editorial): breakfast, lunch

### 🥚 Liquid egg whites, pasteurized (`egg-white-liquid`)
- USDA description: Egg, white, raw, frozen, pasteurized
- Release: SR Legacy (April 2018)
- Per 100 g: protein 10.2 g; P 13.0 mg; K 169.0 mg; Na 169.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172203: Egg, white, raw, frozen, pasteurized; 10.2 g protein / 13 mg P / 169 mg K / 169 mg Na per 100 g; serving 3 × 28 g
- Meal roles (editorial): breakfast, lunch, snack

### 🥛 Kefir, plain, lowfat (`kefir-plain`)
- USDA description: Kefir, lowfat, plain, LIFEWAY
- Release: SR Legacy (April 2018)
- Per 100 g: protein 3.79 g; P 105.0 mg; K 164.0 mg; Na 40.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170904: Kefir, lowfat, plain, LIFEWAY; 3.79 g protein / 105 mg P / 164 mg K / 40 mg Na per 100 g; serving 1 × 243 g
- Meal roles (editorial): breakfast, snack

### 🥛 Milk, 1% lowfat (`milk-1pct`)
- USDA description: Milk, lowfat, fluid, 1% milkfat, with added vitamin A and vitamin D
- Release: SR Legacy (April 2018)
- Per 100 g: protein 3.37 g; P 95.0 mg; K 150.0 mg; Na 44.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170872: Milk, lowfat, fluid, 1% milkfat, with added vitamin A and vitamin D; 3.37 g protein / 95 mg P / 150 mg K / 44 mg Na per 100 g; serving 1 × 244 g
- Meal roles (editorial): breakfast, snack

### 🥛 fairlife ultra-filtered milk, 2% (`milk-fairlife`)
- USDA description: ULTRA-FILTERED MILK
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 5.42 g; P 104.0 mg; K 167.0 mg; Na 50.0 mg
- Card source line: USDA FoodData Central, Branded Foods (FAIRLIFE), FDC 1789480: ULTRA-FILTERED MILK; 5.42 g protein / 104 mg P / 167 mg K / 50 mg Na per 100 g; serving label serving 240 ml (ml treated ≈ g) [liquid label serving; ml≈g]
- Meal roles (editorial): breakfast, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1).

### 🧀 String cheese, reduced fat (Sargento) (`string-cheese`)
- USDA description: STRING CHEESE
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 28.57 g; P 476.0 mg; K 95.0 mg; Na 762.0 mg
- Card source line: USDA FoodData Central, Branded Foods (Sargento Foods Inc), FDC 393370: STRING CHEESE; 28.57 g protein / 476 mg P / 95 mg K / 762 mg Na per 100 g; serving label serving 21 g
- Meal roles (editorial): lunch, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1).

### 🧀 Mozzarella, low-moisture, part-skim (`mozzarella-low-moisture`)
- USDA description: Cheese, mozzarella, low moisture, part-skim
- Release: SR Legacy (April 2018)
- Per 100 g: protein 23.75 g; P 548.0 mg; K 188.0 mg; Na 666.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171244: Cheese, mozzarella, low moisture, part-skim; 23.75 g protein / 548 mg P / 188 mg K / 666 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🧀 Cheddar cheese, reduced fat (`cheddar-reduced-fat`)
- USDA description: Cheese, cheddar, reduced fat (Includes foods for USDA's Food Distribution Program)
- Release: SR Legacy (April 2018)
- Per 100 g: protein 27.35 g; P 520.0 mg; K 63.0 mg; Na 628.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171292: Cheese, cheddar, reduced fat (Includes foods for USDA's Food Distribu…; 27.35 g protein / 520 mg P / 63 mg K / 628 mg Na per 100 g; serving 1 × 21 g
- Meal roles (editorial): lunch, snack

### 🧀 Cottage cheese, 1% milkfat, no salt added (`cottage-no-salt`)
- USDA description: Cheese, cottage, lowfat, 1% milkfat, no sodium added
- Release: SR Legacy (April 2018)
- Per 100 g: protein 12.4 g; P 134.0 mg; K 86.0 mg; Na 13.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168114: Cheese, cottage, lowfat, 1% milkfat, no sodium added; 12.4 g protein / 134 mg P / 86 mg K / 13 mg Na per 100 g; serving 1 × 113 g
- Meal roles (editorial): breakfast, lunch, snack

### 🥣 Besan (chickpea flour), dry (`besan`)
- USDA description: Chickpea flour (besan)
- Release: SR Legacy (April 2018)
- Per 100 g: protein 22.39 g; P 318.0 mg; K 846.0 mg; Na 64.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174288: Chickpea flour (besan); 22.39 g protein / 318 mg P / 846 mg K / 64 mg Na per 100 g; serving 23 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row. Dry flour, not a cooked dish; potassium is high per 100 g.

### 🥣 Chana dal (split chickpeas), dry (Bob's Red Mill) (`chana-dal-dry`)
- USDA description: BOB'S RED MILL, CHANA DAL HERITAGE BEANS
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 21.57 g; P 490.0 mg; K 1098.0 mg; Na 0.0 mg
- Card source line: USDA FoodData Central, Branded Foods (BOB'S RED MILL), FDC 2055007: BOB'S RED MILL, CHANA DAL HERITAGE BEANS; 21.57 g protein / 490 mg P / 1098 mg K / 0 mg Na per 100 g; serving label serving 51 g
- Meal roles (editorial): lunch, dinner
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Dry, uncooked dal; cooked values differ.

### 🫘 Chickpeas (chana), canned, drained and rinsed (`chickpeas-canned-rinsed`)
- USDA description: Chickpeas (garbanzo beans, bengal gram), mature seeds, canned, drained, rinsed in tap water
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.04 g; P 80.0 mg; K 109.0 mg; Na 212.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173801: Chickpeas (garbanzo beans, bengal gram), mature seeds, canned, draine…; 7.04 g protein / 80 mg P / 109 mg K / 212 mg Na per 100 g; serving 76 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Kidney beans (rajma), canned, drained and rinsed (`kidney-beans-canned-rinsed`)
- USDA description: Beans, kidney, red, mature seeds, canned, drained solids, rinsed in tap water
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.12 g; P 118.0 mg; K 250.0 mg; Na 208.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175243: Beans, kidney, red, mature seeds, canned, drained solids, rinsed in t…; 8.12 g protein / 118 mg P / 250 mg K / 208 mg Na per 100 g; serving 79 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Roasted chickpeas, barbecue (Three Farmers) (`roasted-chickpeas`)
- USDA description: BARBECUE ROASTED CHICKPEAS, BARBECUE
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 20.0 g; P 237.0 mg; K 500.0 mg; Na 283.0 mg
- Card source line: USDA FoodData Central, Branded Foods (THREE FARMERS), FDC 2428635: BARBECUE ROASTED CHICKPEAS, BARBECUE; 20 g protein / 237 mg P / 500 mg K / 283 mg Na per 100 g; serving label serving 30 g
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1).

### 🟢 Green peas, boiled, no salt (`green-peas`)
- USDA description: Peas, green, cooked, boiled, drained, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 5.36 g; P 117.0 mg; K 271.0 mg; Na 3.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170420: Peas, green, cooked, boiled, drained, without salt; 5.36 g protein / 117 mg P / 271 mg K / 3 mg Na per 100 g; serving 80 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Fava beans (broad beans), boiled, no salt (`fava-beans`)
- USDA description: Broadbeans (fava beans), mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.6 g; P 125.0 mg; K 268.0 mg; Na 5.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173753: Broadbeans (fava beans), mature seeds, cooked, boiled, without salt; 7.6 g protein / 125 mg P / 268 mg K / 5 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Moth beans (matki), boiled, no salt (`moth-beans`)
- USDA description: Mothbeans, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.81 g; P 150.0 mg; K 304.0 mg; Na 10.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172426: Mothbeans, mature seeds, cooked, boiled, without salt; 7.81 g protein / 150 mg P / 304 mg K / 10 mg Na per 100 g; serving 88.5 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Adzuki beans, boiled, no salt (`adzuki-beans`)
- USDA description: Beans, adzuki, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.52 g; P 168.0 mg; K 532.0 mg; Na 8.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173728: Beans, adzuki, mature seeds, cooked, boiled, without salt; 7.52 g protein / 168 mg P / 532 mg K / 8 mg Na per 100 g; serving 115 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Lupini beans, boiled, no salt (`lupins`)
- USDA description: Lupins, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 15.57 g; P 128.0 mg; K 245.0 mg; Na 4.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172424: Lupins, mature seeds, cooked, boiled, without salt; 15.57 g protein / 128 mg P / 245 mg K / 4 mg Na per 100 g; serving 83 g (chosen serving)
- Meal roles (editorial): snack, lunch
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row. Plain boiled lupins; brined/pickled lupini sold as snacks are much higher in sodium.

### 🫘 Soybeans, mature, boiled, no salt (`soybeans-boiled`)
- USDA description: Soybeans, mature cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 18.21 g; P 245.0 mg; K 515.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174271: Soybeans, mature cooked, boiled, without salt; 18.21 g protein / 245 mg P / 515 mg K / 1 mg Na per 100 g; serving 86 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Roasted soybeans (soy nuts), no salt (`soybeans-roasted`)
- USDA description: Soybeans, mature seeds, roasted, no salt added
- Release: SR Legacy (April 2018)
- Per 100 g: protein 38.55 g; P 363.0 mg; K 1470.0 mg; Na 4.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174300: Soybeans, mature seeds, roasted, no salt added; 38.55 g protein / 363 mg P / 1470 mg K / 4 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🧈 Silken tofu, extra firm (Mori-Nu) (`tofu-silken-extra-firm`)
- USDA description: MORI-NU, Tofu, silken, extra firm
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.4 g; P 100.0 mg; K 154.0 mg; Na 63.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172462: MORI-NU, Tofu, silken, extra firm; 7.4 g protein / 100 mg P / 154 mg K / 63 mg Na per 100 g; serving 1 × 84 g
- Meal roles (editorial): lunch, dinner

### 🧈 Hard tofu (nigari) (`tofu-hard`)
- USDA description: Tofu, hard, prepared with nigari
- Release: SR Legacy (April 2018)
- Per 100 g: protein 12.68 g; P 231.0 mg; K 146.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174291: Tofu, hard, prepared with nigari; 12.68 g protein / 231 mg P / 146 mg K / 2 mg Na per 100 g; serving 1 × 122 g
- Meal roles (editorial): lunch, dinner

### 🫘 Soya chunks / TVP (textured vegetable protein), dry (`tvp-dry`)
- USDA description: Textured vegetable protein, dry
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 51.1 g; P 726.0 mg; K 2480.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707451: Textured vegetable protein, dry; 51.1 g protein / 726 mg P / 2480 mg K / 2 mg Na per 100 g; serving 1 × 17 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: Dry textured vegetable protein; potassium is very high per 100 g dry. Cooked/rehydrated portions differ. NEEDS VERIFICATION.

### 🥣 Lentil curry (USDA recipe) (`lentil-curry`)
- USDA description: Lentil curry
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 3.68 g; P 78.0 mg; K 292.0 mg; Na 383.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707431: Lentil curry; 3.68 g protein / 78 mg P / 292 mg K / 383 mg Na per 100 g; serving 1 × 240 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🌱 Flaxseed, ground (`flaxseed`)
- USDA description: Seeds, flaxseed
- Release: SR Legacy (April 2018)
- Per 100 g: protein 18.29 g; P 642.0 mg; K 813.0 mg; Na 30.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 169414: Seeds, flaxseed; 18.29 g protein / 642 mg P / 813 mg K / 30 mg Na per 100 g; serving 2 × 7 g
- Meal roles (editorial): breakfast, snack

### 🌰 Walnuts (`walnuts`)
- USDA description: Nuts, walnuts, english
- Release: SR Legacy (April 2018)
- Per 100 g: protein 15.23 g; P 346.0 mg; K 441.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170187: Nuts, walnuts, english; 15.23 g protein / 346 mg P / 441 mg K / 2 mg Na per 100 g; serving 1 × 28.35 g
- Meal roles (editorial): snack

### 🥣 Tahini (sesame butter) (`tahini`)
- USDA description: Seeds, sesame butter, tahini, from roasted and toasted kernels (most common type)
- Release: SR Legacy (April 2018)
- Per 100 g: protein 17.0 g; P 732.0 mg; K 414.0 mg; Na 115.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170189: Seeds, sesame butter, tahini, from roasted and toasted kernels (most…; 17 g protein / 732 mg P / 414 mg K / 115 mg Na per 100 g; serving 2 × 15 g
- Meal roles (editorial): lunch, snack

### 🌱 Sesame seeds, roasted (`sesame-seeds`)
- USDA description: Seeds, sesame seeds, whole, roasted and toasted
- Release: SR Legacy (April 2018)
- Per 100 g: protein 16.96 g; P 638.0 mg; K 475.0 mg; Na 11.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170151: Seeds, sesame seeds, whole, roasted and toasted; 16.96 g protein / 638 mg P / 475 mg K / 11 mg Na per 100 g; serving 1 × 28.35 g
- Meal roles (editorial): snack

### 🍞 Ezekiel 4:9 sprouted grain bread, sesame (`ezekiel-bread`)
- USDA description: FOOD FOR LIFE, EZEKIEL 4:9, SESAME SPROUTED GRAIN BREAD
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 11.76 g; P 235.0 mg; K 221.0 mg; Na 235.0 mg
- Card source line: USDA FoodData Central, Branded Foods (Food For Life Baking Co Inc), FDC 372404: FOOD FOR LIFE, EZEKIEL 4:9, SESAME SPROUTED GRAIN BREAD; 11.76 g protein / 235 mg P / 221 mg K / 235 mg Na per 100 g; serving label serving 34 g
- Meal roles (editorial): breakfast, lunch
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1).

### 🍞 Ezekiel 4:9 sprouted grain bread, low sodium (`ezekiel-bread-low-sodium`)
- USDA description: FOOD FOR LIFE, EZEKIEL 4:9, LOW SODIUM SPROUTED GRAIN BREAD, ORIGINAL
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 11.76 g; P 235.0 mg; K 221.0 mg; Na 0.0 mg
- Card source line: USDA FoodData Central, Branded Foods (Food For Life Baking Co Inc), FDC 372408: FOOD FOR LIFE, EZEKIEL 4:9, LOW SODIUM SPROUTED GRAIN BREAD, ORIGINAL; 11.76 g protein / 235 mg P / 221 mg K / 0 mg Na per 100 g; serving label serving 34 g
- Meal roles (editorial): breakfast, lunch
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1).

### 🍞 Sprouted wheat bread (`sprouted-wheat-bread`)
- USDA description: Bread, wheat, sprouted
- Release: SR Legacy (April 2018)
- Per 100 g: protein 13.16 g; P 176.0 mg; K 198.0 mg; Na 474.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171850: Bread, wheat, sprouted; 13.16 g protein / 176 mg P / 198 mg K / 474 mg Na per 100 g; serving 1 × 38 g
- Meal roles (editorial): breakfast, lunch

### 🫓 Chapati / roti (USDA recipe) (`roti`)
- USDA description: Bread, chappatti or roti
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 7.85 g; P 158.0 mg; K 196.0 mg; Na 298.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707713: Bread, chappatti or roti; 7.85 g protein / 158 mg P / 196 mg K / 298 mg Na per 100 g; serving 1 × 40 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥞 Masala dosa (dosa with filling, USDA recipe) (`dosa-masala`)
- USDA description: Dosa, with filling
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 5.46 g; P 70.0 mg; K 137.0 mg; Na 330.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709129: Dosa, with filling; 5.46 g protein / 70 mg P / 137 mg K / 330 mg Na per 100 g; serving 1 × 113 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥟 Samosa (USDA recipe) (`samosa`)
- USDA description: Samosa
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 5.14 g; P 73.0 mg; K 166.0 mg; Na 388.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708730: Samosa; 5.14 g protein / 73 mg P / 166 mg K / 388 mg Na per 100 g; serving 1 × 25 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🧆 Pakora (USDA recipe) (`pakora`)
- USDA description: Pakora
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 4.92 g; P 64.0 mg; K 214.0 mg; Na 380.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710066: Pakora; 4.92 g protein / 64 mg P / 214 mg K / 380 mg Na per 100 g; serving 4 × 12 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥤 Whey protein powder (USDA generic) (`powder-whey`)
- USDA description: Beverages, Protein powder whey based
- Release: SR Legacy (April 2018)
- Per 100 g: protein 78.13 g; P 1321.0 mg; K 500.0 mg; Na 156.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173180: Beverages, Protein powder whey based; 78.13 g protein / 1321 mg P / 500 mg K / 156 mg Na per 100 g; serving 1 × 32 g
- Meal roles (editorial): snack
- NV: Generic USDA whey-based powder; brand products vary. Phosphorus is high.

### 🥤 Whey protein isolate powder (USDA generic) (`powder-whey-isolate`)
- USDA description: Beverages, Whey protein powder isolate
- Release: SR Legacy (April 2018)
- Per 100 g: protein 58.14 g; P 581.0 mg; K 872.0 mg; Na 372.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173177: Beverages, Whey protein powder isolate; 58.14 g protein / 581 mg P / 872 mg K / 372 mg Na per 100 g; serving 30 g (chosen serving)
- Meal roles (editorial): snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row. Generic USDA whey isolate; brand products vary.

### 🥤 Soy protein powder (USDA generic) (`powder-soy`)
- USDA description: Beverages, Protein powder soy based
- Release: SR Legacy (April 2018)
- Per 100 g: protein 55.56 g; P 1272.0 mg; K 933.0 mg; Na 733.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173181: Beverages, Protein powder soy based; 55.56 g protein / 1272 mg P / 933 mg K / 733 mg Na per 100 g; serving 1 × 45 g
- Meal roles (editorial): snack
- NV: Generic USDA soy-based powder; brand products vary.

### 🥤 Quest protein powder, peanut butter (`powder-quest-pb`)
- USDA description: PROTEIN POWDER, PEANUT BUTTER
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 76.67 g; P 667.0 mg; K 367.0 mg; Na 633.0 mg
- Card source line: USDA FoodData Central, Branded Foods (QUEST), FDC 2338652: PROTEIN POWDER, PEANUT BUTTER; 76.67 g protein / 667 mg P / 367 mg K / 633 mg Na per 100 g; serving label serving 30 g
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Phosphorus additives are common in commercial shakes — check the label for CKD/dialysis.

### 🥤 Isopure whey protein isolate powder (`powder-isopure`)
- USDA description: ISOPURE PROTEIN POWDER
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 81.97 g; P 820.0 mg; K 1230.0 mg; Na 557.0 mg
- Card source line: USDA FoodData Central, Branded Foods (NATURE'S BEST), FDC 2339518: ISOPURE PROTEIN POWDER; 81.97 g protein / 820 mg P / 1230 mg K / 557 mg Na per 100 g; serving label serving 61 g
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Phosphorus additives are common in commercial shakes — check the label for CKD/dialysis. Label lists calcium/phosphorus as dicalcium phosphate.

### 🥤 Nutricost micellar casein powder, vanilla (`powder-casein`)
- USDA description: CASEIN PROTEIN 24 G MICELLAR CASEIN POWDER, VANILLA, VANILLA
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 75.0 g; P 1053.0 mg; K 400.0 mg; Na 594.0 mg
- Card source line: USDA FoodData Central, Branded Foods (NUTRICOST), FDC 2412811: CASEIN PROTEIN 24 G MICELLAR CASEIN POWDER, VANILLA, VANILLA; 75 g protein / 1053 mg P / 400 mg K / 594 mg Na per 100 g; serving label serving 32 g
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Phosphorus additives are common in commercial shakes — check the label for CKD/dialysis.

### 🥤 Garden of Life organic plant protein powder, coffee (`powder-gol-plant`)
- USDA description: ORGANIC PLANT PROTEIN POWDER, SMOOTH COFFEE, SMOOTH COFFEE
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 62.5 g; P 833.0 mg; K 208.0 mg; Na 708.0 mg
- Card source line: USDA FoodData Central, Branded Foods (GARDEN OF LIFE), FDC 2340283: ORGANIC PLANT PROTEIN POWDER, SMOOTH COFFEE, SMOOTH COFFEE; 62.5 g protein / 833 mg P / 208 mg K / 708 mg Na per 100 g; serving label serving 24 g
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Phosphorus additives are common in commercial shakes — check the label for CKD/dialysis.

### 🥤 Orgain plant-based protein & greens powder, vanilla bean (`powder-orgain-plant`)
- USDA description: VANILLA BEAN PLANT BASED PROTEIN & GREENS POWDER, VANILLA BEAN
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 42.86 g; P 510.0 mg; K 408.0 mg; Na 653.0 mg
- Card source line: USDA FoodData Central, Branded Foods (ORGAIN), FDC 2338335: VANILLA BEAN PLANT BASED PROTEIN & GREENS POWDER, VANILLA BEAN; 42.86 g protein / 510 mg P / 408 mg K / 653 mg Na per 100 g; serving label serving 49 g
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Phosphorus additives are common in commercial shakes — check the label for CKD/dialysis.

### 🍫 Quest protein bar, mixed berry bliss (`bar-quest-mixed-berry`)
- USDA description: PROTEIN BAR, MIXED BERRY BLISS
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 33.33 g; P 100.0 mg; K 67.0 mg; Na 350.0 mg
- Card source line: USDA FoodData Central, Branded Foods (QUEST BAR), FDC 2669757: PROTEIN BAR, MIXED BERRY BLISS; 33.33 g protein / 100 mg P / 67 mg K / 350 mg Na per 100 g; serving label serving 60 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION.

### 🍫 Built Bar puff, banana cream pie (`bar-built-banana`)
- USDA description: BANANA CREAM PIE MARSHMALLOW PUFFS BAR, BANANA CREAM PIE MARSHMALLOW
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 42.5 g; P 91.0 mg; K 375.0 mg; Na 200.0 mg
- Card source line: USDA FoodData Central, Branded Foods (BUILT), FDC 2272146: BANANA CREAM PIE MARSHMALLOW PUFFS BAR, BANANA CREAM PIE MARSHMALLOW; 42.5 g protein / 91 mg P / 375 mg K / 200 mg Na per 100 g; serving label serving 40 g
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Bar formulations change — NEEDS VERIFICATION. Contains collagen peptides and gelatin — not vegetarian.

### 🥤 Ascent whey protein powder, vanilla bean (`powder-ascent-vanilla`)
- USDA description: VANILLA BEAN FLAVORED WHEY PROTEIN POWDER BLEND, VANILLA BEAN
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 80.65 g; P not listed; K 510.0 mg; Na 129.0 mg
- Card source line: USDA FoodData Central, Branded Foods (ASCENT), FDC 2608632: VANILLA BEAN FLAVORED WHEY PROTEIN POWDER BLEND, VANILLA BEAN; 80.65 g protein / P not listed / 510 mg K / 129 mg Na per 100 g; serving label serving 31 GRM
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed. Dry powder.

### 🥤 Optimum Nutrition Gold Standard 100% Whey powder, vanilla ice cream (`powder-on-gold-vanilla`)
- USDA description: GOLD STANDARD 100% WHEY PROTEIN 24 G POWDER DRINK MIX, VANILLA ICE CREAM, VANILLA ICE CREAM
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 77.42 g; P not listed; K 484.0 mg; Na 339.0 mg
- Card source line: USDA FoodData Central, Branded Foods (OPTIMUM NUTRITION), FDC 2508555: GOLD STANDARD 100% WHEY PROTEIN 24 G POWDER DRINK MIX, VANILLA ICE CR…; 77.42 g protein / P not listed / 484 mg K / 339 mg Na per 100 g; serving label serving 31 GRM
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed. Dry powder.

### 🍫 Barebells protein bar, caramel cashew (`bar-barebells-caramel-cashew`)
- USDA description: CARAMEL-CASHEW PROTEIN BAR, CARAMEL-CASHEW
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 36.36 g; P not listed; K not listed; Na 95.0 mg
- Card source line: USDA FoodData Central, Branded Foods (BAREBELLS), FDC 2663833: CARAMEL-CASHEW PROTEIN BAR, CARAMEL-CASHEW; 36.36 g protein / P not listed / K not listed / 95 mg Na per 100 g; serving label serving 55 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus or potassium for this product. Contains collagen — not vegetarian.

### 🥛 Siggi's Icelandic skyr, plain nonfat (`skyr-siggis-plain`)
- USDA description: siggis Icelandic Skyr Nonfat Yogurt, Plain, 5.3 oz
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 10.67 g; P not listed; K 125.0 mg; Na 37.0 mg
- Card source line: USDA FoodData Central, Branded Foods (siggi's), FDC 2744861: siggis Icelandic Skyr Nonfat Yogurt, Plain, 5.3 oz; 10.67 g protein / P not listed / 125 mg K / 37 mg Na per 100 g; serving label serving 150 GRM
- Meal roles (editorial): breakfast, lunch, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed.

### 🥛 Siggi's Icelandic skyr, vanilla nonfat (`skyr-siggis-vanilla`)
- USDA description: Siggi's 0% Milkfat Strained Non- Fat Vanilla Yogurt
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 10.0 g; P not listed; K not listed; Na 36.6667 mg
- Card source line: USDA FoodData Central, Branded Foods (Siggi's), FDC 2756761: Siggi's 0% Milkfat Strained Non- Fat Vanilla Yogurt; 10 g protein / P not listed / K not listed / 36.6667 mg Na per 100 g; serving label serving 150 g
- Meal roles (editorial): breakfast, lunch, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus or potassium for this product.

### 🌾 Seitan slices, traditional (Sweet Earth) (`seitan-sweet-earth`)
- USDA description: TRADITIONAL SEITAN SLICES, TRADITIONAL
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 25.88 g; P not listed; K 118.0 mg; Na 400.0 mg
- Card source line: USDA FoodData Central, Branded Foods (SWEET EARTH), FDC 2658596: TRADITIONAL SEITAN SLICES, TRADITIONAL; 25.88 g protein / P not listed / 118 mg K / 400 mg Na per 100 g; serving label serving 85 GRM
- Meal roles (editorial): lunch, dinner
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed. Prepared, ready to eat. Contains wheat and soy.

### 🥤 NOW pea protein powder (`powder-pea-now`)
- USDA description: PEA PROTEIN 24 G PROTEIN POWDER
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 72.73 g; P not listed; K 252.0 mg; Na 970.0 mg
- Card source line: USDA FoodData Central, Branded Foods (NOW), FDC 2586352: PEA PROTEIN 24 G PROTEIN POWDER; 72.73 g protein / P not listed / 252 mg K / 970 mg Na per 100 g; serving label serving 33 GRM
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed. Dry powder. Label sodium is high.

### 🍫 ALOHA organic protein bar, chocolate chip cookie dough (`bar-aloha-cookie-dough`)
- USDA description: CHOCOLATE CHIP COOKIE DOUGH ORGANIC PROTEIN BARS, CHOCOLATE CHIP COOKIE DOUGH
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 25.0 g; P not listed; K 198.0 mg; Na 188.0 mg
- Card source line: USDA FoodData Central, Branded Foods (ALOHA), FDC 2652715: CHOCOLATE CHIP COOKIE DOUGH ORGANIC PROTEIN BARS, CHOCOLATE CHIP COOK…; 25 g protein / P not listed / 198 mg K / 188 mg Na per 100 g; serving label serving 56 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed.

### 🍫 IQBAR, chocolate sea salt (`bar-iqbar-choc-sea-salt`)
- USDA description: CHOCOLATE SEA SALT BAR, CHOCOLATE SEA SALT
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 26.67 g; P not listed; K 311.0 mg; Na 311.0 mg
- Card source line: USDA FoodData Central, Branded Foods (IQBAR), FDC 2663640: CHOCOLATE SEA SALT BAR, CHOCOLATE SEA SALT; 26.67 g protein / P not listed / 311 mg K / 311 mg Na per 100 g; serving label serving 45 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed.

### 🍫 Larabar Protein, peanut butter chocolate (`bar-larabar-protein-pb-choc`)
- USDA description: Larabar Protein Peanut Butter Chocolate Bars 5 Count
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 26.67 g; P not listed; K 444.0 mg; Na 400.0 mg
- Card source line: USDA FoodData Central, Branded Foods (Larabar), FDC 2772242: Larabar Protein Peanut Butter Chocolate Bars 5 Count; 26.67 g protein / P not listed / 444 mg K / 400 mg Na per 100 g; serving label serving 45 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed.

### 🍫 GoMacro MacroBar, oatmeal chocolate chip (`bar-gomacro-oatmeal-choc`)
- USDA description: OATMEAL CHOCOLATE CHIP MACROBAR, OATMEAL CHOCOLATE CHIP
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 18.46 g; P not listed; K 237.0 mg; Na 92.0 mg
- Card source line: USDA FoodData Central, Branded Foods (GOMACRO), FDC 2664498: OATMEAL CHOCOLATE CHIP MACROBAR, OATMEAL CHOCOLATE CHIP; 18.46 g protein / P not listed / 237 mg K / 92 mg Na per 100 g; serving label serving 65 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed.
### 🍛 Chicken curry (USDA recipe) (`chicken-curry`)
- USDA description: Chicken curry
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 6.48 g; P 78.0 mg; K 280.0 mg; Na 376.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706437: Chicken curry; 6.48 g protein / 78 mg P / 280 mg K / 376 mg Na per 100 g; serving 1 × 240 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍛 Fish curry (USDA recipe) (`fish-curry`)
- USDA description: Fish curry
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 4.94 g; P 90.0 mg; K 275.0 mg; Na 351.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706460: Fish curry; 4.94 g protein / 90 mg P / 275 mg K / 351 mg Na per 100 g; serving 1 × 240 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍚 Chicken biryani (USDA recipe) (`chicken-biryani`)
- USDA description: Biryani with chicken
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 7.15 g; P 93.0 mg; K 256.0 mg; Na 161.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706538: Biryani with chicken; 7.15 g protein / 93 mg P / 256 mg K / 161 mg Na per 100 g; serving 1 × 196 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍚 Meat biryani (USDA recipe) (`meat-biryani`)
- USDA description: Biryani with meat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 8.5 g; P 76.0 mg; K 229.0 mg; Na 98.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706490: Biryani with meat; 8.5 g protein / 76 mg P / 229 mg K / 98 mg Na per 100 g; serving 1 × 196 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary. USDA description is 'Biryani with meat'; the meat type is not specified.

### 🐐 Goat, roasted (`goat-roasted`)
- USDA description: Game meat, goat, cooked, roasted
- Release: SR Legacy (April 2018)
- Per 100 g: protein 27.1 g; P 201.0 mg; K 405.0 mg; Na 86.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175304: Game meat, goat, cooked, roasted; 27.1 g protein / 201 mg P / 405 mg K / 86 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🍖 Lamb or mutton with gravy (USDA recipe) (`lamb-mutton-gravy`)
- USDA description: Lamb or mutton with gravy
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 17.29 g; P 137.0 mg; K 228.0 mg; Na 359.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706413: Lamb or mutton with gravy; 17.29 g protein / 137 mg P / 228 mg K / 359 mg Na per 100 g; serving 1 × 244 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary. Closest USDA survey record to a lamb/mutton curry; it is gravy-based, not labeled curry.

### 🍢 Chicken shish kabob with vegetables (USDA recipe) (`chicken-kabob`)
- USDA description: Chicken or turkey shish kabob with vegetables, excluding potatoes
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 13.04 g; P 133.0 mg; K 250.0 mg; Na 346.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706783: Chicken or turkey shish kabob with vegetables, excluding potatoes; 13.04 g protein / 133 mg P / 250 mg K / 346 mg Na per 100 g; serving 1 × 202 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary. USDA description says 'Chicken or turkey'.

### 🍢 Lamb shish kabob with vegetables (USDA recipe) (`lamb-kabob`)
- USDA description: Lamb shish kabob with vegetables, excluding potatoes
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 12.02 g; P 111.0 mg; K 265.0 mg; Na 222.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706780: Lamb shish kabob with vegetables, excluding potatoes; 12.02 g protein / 111 mg P / 265 mg K / 222 mg Na per 100 g; serving 1 × 202 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍢 Shrimp shish kabob with vegetables (USDA recipe) (`shrimp-kabob`)
- USDA description: Shrimp shish kabob with vegetables, excluding potatoes
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 11.23 g; P 164.0 mg; K 201.0 mg; Na 240.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706855: Shrimp shish kabob with vegetables, excluding potatoes; 11.23 g protein / 164 mg P / 201 mg K / 240 mg Na per 100 g; serving 1 × 202 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍳 Vegetable omelet / scrambled eggs with tomato & greens (USDA recipe) (`egg-omelet-veg`)
- USDA description: Egg omelet or scrambled egg, with tomatoes and dark-green vegetables, NS as to fat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 10.34 g; P 155.0 mg; K 155.0 mg; Na 222.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707237: Egg omelet or scrambled egg, with tomatoes and dark-green vegetables,…; 10.34 g protein / 155 mg P / 155 mg K / 222 mg Na per 100 g; serving 1 × 75 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary. Closest USDA survey record to a masala omelet / egg bhurji; not labeled as either.


## Sign-off

- [ ] Clinical g/kg rates accepted or corrected
- [ ] Body-weight basis decided (actual / ideal / adjusted)
- [ ] CKD diabetes handling decided
- [ ] Food list and servings reviewed
- [ ] Restaurant / FNDDS items accepted as education-only approximations
- [ ] Mineral display (P/K/Na totals without caps) accepted for CKD/dialysis
- [ ] Disclaimer wording accepted
- [ ] Meal pattern defaults accepted or corrected
- [ ] Editorial meal-role tags (breakfast/lunch/dinner/snack) accepted or corrected
- [ ] Desi vegetarian food set accepted
- [ ] Branded shake list accepted
- [ ] Ready to set `DRAFT = false`

Reviewer: ______________________  Date: __________  (generated 2026-12-26)

## Skipped brands — incomplete USDA minerals (do not invent)

## Client-side share & shopping list (v0.3.6-draft)

Added Share plan + Shopping list (Amazon / Costco search links). Entirely on-device: `navigator.share`, `mailto:`, `sms:`, clipboard, and public retailer search URLs. No login, no backend, no analytics, no affiliate tags, no cart automation. Restaurant/fast-food plate items are omitted from the grocery list. Nutrient math unchanged. DRAFT remains on.

Requested or considered items that **lack phosphorus and/or potassium** in USDA FoodData Central Branded Foods (Oct 2026). Build refuses incomplete P/K/Na/protein. Food count after v0.3.5 expansion: **175**. DRAFT remains on.

### Barebells protein bars (Dr D ask) — NOT ADDED
All **16** Barebells branded rows checked. **None** have phosphorus (nutrient 1091). Several also lack potassium. Also contain bovine collagen hydrolysate (not vegetarian). Examples: Cookies & Cream 2643090, Caramel Cashew 2643091, Chocolate Dough 2643092, Salty Peanut 2593341, Hazelnut & Nougat 2612845, Salted Peanut Caramel Soft 2612846, Holiday Crisp 2485182.

### Ascent protein powder — NOT ADDED
**0 of 107** Ascent whey powder rows have phosphorus (e.g. Chocolate scoop 2664129, Vanilla Bean 2608632, Mocha Cold Brew 2643010).

### Optimum Nutrition Gold Standard 100% Whey powder (“Optimum One”) — NOT ADDED
No USDA product named Optimum One. ON whey **powder**: **0 of 292** rows have phosphorus. ON Gold Standard vanilla **RTD shake** (`shake-on-vanilla`, FDC 2627740) remains in the draft.

### Skyr / Siggi’s Icelandic yogurt — NOT ADDED this round
Checked branded skyr / Icelandic strained yogurt rows; nearly all missing P and/or K (e.g. plain cream-skyr 1107957, vanilla nonfat 1108536 / 1124778). Cannot invent minerals.

### Other healthier bars (prior) — NOT ADDED
GoMacro (2677577…), ALOHA (2652715…), IQBAR (2663640…), Larabar Protein (2772242…), newer RXBAR rows missing P — older Chicago Bar Company RXBAR rows with complete minerals already used.

### Added this round with complete minerals
fairlife Nutrition shake chocolate (2482477) and vanilla (2624250); plus ~70 SR Legacy / FNDDS grocery & Desi staples (poultry, meats, fish/shellfish, dairy/cheeses, legumes/seeds, dal/sambar/naan/paratha/palak paneer, veggie burger, falafel).

## Friendlier onboarding: new user-facing copy (v0.3.8-draft) — NEEDS DR D SIGN-OFF

Dr D feedback: the protein-target start screen felt discouraging. Redesigned as a 2-step start (pick profile → enter weight → instant goal). **No math changes:** same g/kg defaults (0.6 / 1.2 / 0.8), same weight × rate rounding, same clinician override, same meal split. Verified in a headless browser: 36/36 cases (3 profiles × lb/kg × 4 weights, plus unit toggle and clinician override) give the same target and per-meal numbers as v0.3.7. DRAFT stays on.

New copy to approve:
- Step 1: "Step 1 of 2" · "Let's find your protein goal 👋" · "Two quick steps, then you'll build your plate." · "Which fits you best?"
- Profile cards:
  - "CKD, not on dialysis": "We'll suggest a kidney-conscious goal from your weight."
  - "On dialysis (HD or PD)": "Dialysis raises protein needs. We'll help you get there."
  - "General health & fitness": "An everyday goal for healthy adults."
- Footer note: "🔒 Stays on this device. For learning only. Your care team has the final say." (replaces "Education only — not medical advice. Follow your clinician or dietitian." on the onboarding screens; the old wording stays on the More tab and in shared plans)
- Step 2: "About how much do you weigh?" · "A rough number is fine. You can change it anytime." · weight field with − / + buttons and an lb | kg toggle
- Empty result: "Your daily goal will pop up here."
- Result: "🎉 Your daily goal" · "~41 g" · "of protein a day" · "About 14 g at each of 3 meals" (or "3 meals + 1 snack") · "Next: pick foods you already enjoy."
- Clinician result: "✅ Your clinician's goal" · "Great, we'll plan around it."
- Button: "Build my plate →" (was "Pick foods →")
- Collapsible "How we got this · adjust":
  - "The math": e.g. "150 lb ≈ 68 kg × 0.6 g per kg = 41 g a day"
  - "Rate: 0.6 g per kg, from the KDOQI 2020 kidney nutrition guideline. Rates pending physician review." (General: "Adult RDA (National Academies)")
  - "My clinician gave me a number" · "Their number replaces the suggested goal." · "Use the suggested goal instead"
  - "Meals & snacks a day" − N + · "We split your goal evenly. A planning aid, not a prescription."

Removed from onboarding: the g/kg rate shown up front, the meal-split chip grid, and the duplicate disclaimer and "Rates pending physician review" lines (that line now sits inside "How we got this").

## Easy custom protein goal (v0.3.9-draft) — NEEDS DR D SIGN-OFF

Dr D feedback: Protein Planner is good, but custom protein intake should be easy to enter. Added a clear fourth option on Step 1 so people can type a daily goal directly (grams/day, or g/kg × weight) and skip straight to the result. The goal stays editable later by tapping the number on the result card. **No changes to existing profile math:** same g/kg defaults (0.6 / 1.2 / 0.8), same weight × rate rounding, same meal split for CKD / dialysis / general. DRAFT stays on.

New copy to approve:
- Step 1 divider: "or"
- Fourth card: "I already have a goal from my care team" · "Type it in grams a day, or as g per kg."
- Custom screen eyebrow: "Your own goal"
- Pill: "My own goal" · "Change"
- Title: "What's your daily protein goal?"
- Sub: "Enter the number from your care team. You can change it anytime."
- Unit toggle: "g / day" · "g / kg"
- g/day hint: "Grams of protein for the whole day."
- g/kg hint: "We'll multiply this by your weight."
- g/kg weight: "And your weight?" · "A rough number is fine."
- g/kg empty math: "Add your weight to see your daily goal."
- g/kg math (example): "150 lb ≈ 68.0 kg × 1.2 g per kg = 82 g a day"
- Validation (g/day, out of 10–300): "That one's outside the range we plan for (10–300 g a day). Double-check the number, and we'll take it from there."
- Validation (g/kg, out of 0.3–3.0): "We plan for rates between 0.3 and 3.0 g per kg. Take another look at the number, and we'll keep going."
- Validation (g/kg × weight lands outside 10–300 g): "That comes to a daily goal outside the range we plan for (10–300 g). Double-check the rate or weight."
- Result (custom number): "✅ Your goal" · "Great, we'll plan around it." · "Tap the number to edit" (the previous clinician result line "✅ Your clinician's goal" is now the shorter "✅ Your goal")
- Edit mode: "Edit your daily goal" · unit "g / day" · "Tap outside or press Enter to save."
- How we got this (custom path): "Your number" · "You entered 80 g a day." (or the g/kg math line) · "This is the number we'll plan around. Tap the goal anytime to edit."
- Meals & snacks copy is unchanged: "We split your goal evenly. A planning aid, not a prescription."
- Care note unchanged: "For learning only. Your care team has the final say." (Step 1 still prefixed with "🔒 Stays on this device.")

## General adult + Active/athlete profiles (v0.3.10-draft) — NEEDS DR D SIGN-OFF

Dr D approved adding the two profiles discussed with the usual healthy-adult and athlete ranges, and asked for Step 1 to stay slick and attractive. **Existing CKD / dialysis / general default math is unchanged** (same 0.6 / 1.2 / 0.8 g/kg, same rounding and meal split). The previous "General health & fitness" card is the same `general` profile, relabeled "General adult (no kidney disease)" with an older-adult note and an optional 1.0–1.2 g/kg adjust (default stays 0.8). New `athlete` profile defaults to 1.6 g/kg, adjustable 1.2–2.0. Custom-goal card is unchanged. DRAFT stays on.

New and updated user-facing copy to approve:
- Group labels: "Kidney care" · "Everyone else"
- CKD card sub (tightened for the two-column layout): "A kidney-conscious goal from your weight." (was "We'll suggest a kidney-conscious goal from your weight.")
- Dialysis card sub: unchanged ("Dialysis raises protein needs. We'll help you get there.")
- General adult card: "General adult (no kidney disease)" · "The usual adult RDA from your weight."
- Active / athlete card: "Active / athlete" · "A training goal from your weight."
- Under Everyone else: "Older adults are often advised 1.0–1.2 g per kg — adjust this in the next step. If you have kidney disease, follow the goal from your care team."
- The kidney-care sentence is also shown on the general and athlete setup screens, and in About & sources: "If you have kidney disease, follow the goal from your care team."
- Custom card unchanged: "I already have a goal from my care team" · "Type it in grams a day, or as g per kg."
- Adjust panel heading: "Protein rate" · current value e.g. "1.6 g/kg" with − / +
- General rate note: "The usual adult RDA is 0.8 g per kg. Older adults are often advised 1.0–1.2 g per kg."
- Athlete rate note: "You can set this anywhere in the ACSM range of 1.2–2.0 g per kg (ISSN typically cites 1.4–2.0). Strength training is often toward the higher end."
- Rate source lines: "Rate: 0.8 g per kg, from the Adult RDA (National Academies). Older adults are often advised 1.0–1.2 g per kg." · "Rate: 1.6 g per kg, from the ACSM / ISSN sports nutrition guidance." · "(You adjusted this.)" when the rate is changed
- More tab section: "About & sources" · "Protein goals in this app come from published nutrition guidelines. They are for learning only — your care team has the final say." · "Open source" links on each citation
- Header shorts: "Adult" · "Athlete"

## Guided goal setup + DGA 1.2 default (v0.3.12-draft) — NEEDS DR D SIGN-OFF

Dr D approved making 1.2 g/kg the default for the General adult profile, citing the 2025–2030 Dietary Guidelines for Americans (goal 1.2–1.6 g/kg/day, adjusted for calorie needs). He also asked for a totally different, slick first-time setup: a guided one-question-per-screen flow instead of the profile-card grid. **CKD, dialysis, athlete, and custom math are unchanged.** The general-profile default changed from 0.8 to 1.2 g/kg (150 lb → ~82 g). A new Older adult (65+) profile uses the same 1.2 default. DRAFT stays on.

How the flow maps to profiles:
- Kidney disease? Yes → Which fits you? CKD (not on dialysis) / On dialysis → existing CKD 0.6 or dialysis 1.2 math.
- Kidney disease? No → Your age? Under 65 / 65 or older → How active are you? Everyday / Regular training / athlete.
  - Under 65 + Everyday → General adult, 1.2 g/kg
  - 65 or older + Everyday → Older adult, 1.2 g/kg
  - Regular training / athlete (any age) → Active / athlete, 1.6 g/kg
- "I have a goal from my care team" → existing custom-entry path.

New and updated user-facing copy to approve:
- Q1: "Do you have kidney disease?" · "A few quick questions, then you'll build your plate."
- Answers: "Yes" · "No" · "I have a goal from my care team" · "Type it in grams a day, or as g per kg."
- Kidney-care note (still shown): "If you have kidney disease, follow the goal from your care team."
- Q2 after Yes: "Which fits you?" · "We'll suggest a kidney-conscious protein goal from your weight."
  - "CKD, not on dialysis" · "A kidney-conscious goal from your weight."
  - "On dialysis (HD or PD)" · "Dialysis raises protein needs. We'll help you get there."
- Q2 after No: "Your age?" · "This helps us suggest the right everyday goal."
  - "Under 65" · "65 or older"
- Q3: "How active are you?" · "Everyday routines and regular training use different protein goals."
  - "Everyday" · "A usual daily routine."
  - "Regular training / athlete" · "I work out or compete regularly."
- Progress: "Step 1 of 3" (or of 4 on the no-kidney path) · weight is the last step · "‹ Back"
- General / older card subtitle and rate source: "The 2025–2030 US Dietary Guidelines goal from your weight."
- "Rate: 1.2 g per kg, from the 2025–2030 Dietary Guidelines for Americans. The Guidelines suggest 1.2–1.6 g per kg, adjusted for calorie needs. The adult RDA of 0.8 g per kg is the minimum you can set."
- Adjust panel: "The 2025–2030 Dietary Guidelines for Americans suggest 1.2–1.6 g per kg, adjusted for calorie needs. The adult RDA of 0.8 g per kg is the minimum you can set here."
- Adjustable range for General adult and Older adult: 0.8–1.6 g/kg (default 1.2).
- Header short for the new profile: "Older"
- Care note unchanged: "For learning only. Your care team has the final say." (Q1 still prefixed with "🔒 Stays on this device.")

## One-screen opening redesign (v0.3.13-draft) — NEEDS DR D SIGN-OFF

The guided "Do you have kidney disease?" flow (v0.3.12) is replaced by one warm start screen. **No math changes:** same g/kg defaults (CKD 0.6, dialysis 1.2, general 1.2, older 1.2, athlete 1.6), same weight × rate rounding, same rate adjusters, same clinician/custom goal rules (10–300 g/day, 0.3–3.0 g/kg), same meal split. Checked in a headless browser against v0.3.12: 32/32 cases match (5 profiles × lb/kg × weights, unit toggle, rate +1 step, meals +1, clinician 57 g, plus doctor-only g/day and g/kg). DRAFT stays on.

New copy to approve:
- Title: "Let's plan today's protein" · "Two quick taps, and your daily goal appears."
- Step 1: "Which fits you?" · chips: "General health" · "Older adult 65+" · "Active / athlete" · "CKD, not on dialysis" · "On dialysis (HD or PD)"
- Step 2: "About how much do you weigh?" · "A rough number is fine" · − / + with lb | kg
- Empty goal card: "Pick who you are and add your weight." (profile picked: "Add your weight and your goal pops up here."; doctor toggle: "Type your doctor's number and your goal pops up here.")
- Button: "Build today's plate →"
- Toggle: "My doctor gave me a target" · "Optional" (on: "Using your doctor's number") · g / day | g / kg entry as before
- Hint when the doctor toggle is on and no profile is picked: "On dialysis or have CKD? Tap it above too, so each food also shows phosphorus, potassium, and sodium."
- "How we got this · adjust" and the care notes are unchanged.

## Food database expansion (expand-food-database, Dec 26 2026) — NEEDS DR D SIGN-OFF

Branch `expand-food-database` (from `opening-screen-redesign`). Draft only; `DRAFT = true` stays on. Nothing merged to `main`.
Every nutrient value below is computed by `tools/build_content.py` from the cited USDA FoodData Central record in `tools/source_data.json` (SR Legacy April 2018, FNDDS 2021–2023, Branded Foods Oct 2026). All 235 cited records were re-checked against the USDA CSV downloads: 0 mismatches. No number was typed by hand. Existing foods kept identical protein / P / K / Na values; the only change to existing foods is that some lacto/plant items were also added to the Desi vegetarian tab (listed below).

### Counts

| | Total | Everyday US | I'm a vegetarian | Desi vegetarian |
|---|---:|---:|---:|---:|
| Before | 175 | 162 | 116 | 47 |
| After | 235 | 217 | 161 | 124 |

New foods added: **60**. Existing foods newly shown on Desi vegetarian: **40**.

New foods by category: bar 2, dairy 7, egg 2, fish 10, grain 5, meat 4, plant 22, supplement 8.

New foods by tab: us 55, veg 45, desi 37.

### New foods — USDA source and per-serving values

| ID | Sets | Food | Serving | Protein g | P mg | K mg | Na mg | Dataset | FDC ID | Flag |
|---|---|---|---|---:|---:|---:|---:|---|---:|---|
| chicken-breast-grilled | us,desinv | 🍗 Chicken breast, grilled, skinless | 3 oz cooked | 26.0 | 220 | 330 | 45 | SR Legacy | 171534 |  |
| chicken-rotisserie-thigh | us,desinv | 🍗 Rotisserie chicken thigh, BBQ, meat only | 3 oz cooked | 20.5 | 185 | 225 | 285 | SR Legacy | 171118 |  |
| turkey-deli-low-salt | us | 🦃 Deli turkey breast, low salt | 2 oz (57 g) | 12.4 | 90 | 120 | 440 | SR Legacy | 174572 | HIGH SODIUM |
| bison-ground | us | 🥩 Ground bison, grass-fed, cooked | 3 oz cooked | 21.6 | 180 | 300 | 65 | SR Legacy | 173847 |  |
| salmon-wild | us,desinv | 🐟 Atlantic salmon, wild, cooked | 3 oz cooked | 21.6 | 220 | 535 | 50 | SR Legacy | 171998 |  |
| salmon-canned | us,desinv | 🐟 Canned pink salmon, drained, no skin or bones | 3 oz drained | 20.9 | 215 | 275 | 320 | SR Legacy | 173724 |  |
| cod-pacific | us,desinv | 🐟 Pacific cod, cooked | 3 oz cooked | 17.4 | 175 | 315 | 115 | SR Legacy | 175178 |  |
| tuna-white-canned | us,desinv | 🐟 Canned white (albacore) tuna in water, drained | 3 oz drained | 20.1 | 185 | 200 | 320 | SR Legacy | 175158 |  |
| tuna-light-no-salt | us,desinv | 🐟 Canned light tuna in water, no salt added, drained | 3 oz drained | 21.7 | 140 | 200 | 40 | SR Legacy | 171986 |  |
| sea-bass | us,desinv | 🐟 Sea bass, cooked | 3 oz cooked | 20.1 | 210 | 280 | 75 | SR Legacy | 173694 |  |
| rockfish | us,desinv | 🐟 Pacific rockfish, cooked | 3 oz cooked | 18.9 | 210 | 395 | 75 | SR Legacy | 175131 |  |
| orange-roughy | us,desinv | 🐟 Orange roughy, cooked | 3 oz cooked | 19.2 | 85 | 155 | 60 | SR Legacy | 174251 |  |
| mussels | us,desinv | 🦪 Mussels, cooked | 3 oz cooked | 20.2 | 240 | 230 | 315 | SR Legacy | 174217 |  |
| spiny-lobster | us,desinv | 🦞 Spiny lobster, cooked | 3 oz cooked | 22.4 | 195 | 175 | 195 | SR Legacy | 172009 |  |
| egg-poached | us,veg,desinv | 🥚 Poached egg | 1 large | 6.3 | 100 | 70 | 150 | SR Legacy | 172186 |  |
| egg-white-liquid | us,veg,desinv | 🥚 Liquid egg whites, pasteurized | 3 tbsp (≈3 oz / 84 g) | 8.6 | 10 | 140 | 140 | SR Legacy | 172203 |  |
| kefir-plain | us,desi,veg,desinv | 🥛 Kefir, plain, lowfat | 1 cup (243 g) | 9.2 | 255 | 400 | 95 | SR Legacy | 170904 |  |
| milk-1pct | us,desi,veg,desinv | 🥛 Milk, 1% lowfat | 1 cup (244 g) | 8.2 | 230 | 365 | 105 | SR Legacy | 170872 |  |
| milk-fairlife | us,desi,veg,desinv | 🥛 fairlife ultra-filtered milk, 2% | 1 cup (240 ml ≈ 240 g) | 13.0 | 250 | 400 | 120 | Branded Foods (label) | 1789480 | BRANDED LABEL |
| string-cheese | us,desi,veg,desinv | 🧀 String cheese, reduced fat (Sargento) | 1 stick (21 g) | 6.0 | 100 | 20 | 160 | Branded Foods (label) | 393370 | BRANDED LABEL |
| mozzarella-low-moisture | us,desi,veg,desinv | 🧀 Mozzarella, low-moisture, part-skim | 1 oz (28 g) | 6.7 | 155 | 55 | 185 | SR Legacy | 171244 |  |
| cheddar-reduced-fat | us,desi,veg,desinv | 🧀 Cheddar cheese, reduced fat | 1 slice (21 g) | 5.7 | 110 | 15 | 130 | SR Legacy | 171292 |  |
| cottage-no-salt | us,desi,veg,desinv | 🧀 Cottage cheese, 1% milkfat, no salt added | ½ cup (113 g) | 14.0 | 150 | 95 | 15 | SR Legacy | 168114 |  |
| besan | us,desi,veg,desinv | 🥣 Besan (chickpea flour), dry | ¼ cup dry (23 g) | 5.1 | 75 | 195 | 15 | SR Legacy | 174288 | DRY / UNCOOKED |
| chana-dal-dry | us,desi,veg,desinv | 🥣 Chana dal (split chickpeas), dry (Bob's Red Mill) | ¼ cup dry (51 g) | 11.0 | 250 | 560 | 0 | Branded Foods (label) | 2055007 | BRANDED LABEL; DRY / UNCOOKED |
| chickpeas-canned-rinsed | us,desi,veg,desinv | 🫘 Chickpeas (chana), canned, drained and rinsed | ½ cup (76 g) | 5.4 | 60 | 85 | 160 | SR Legacy | 173801 |  |
| kidney-beans-canned-rinsed | us,desi,veg,desinv | 🫘 Kidney beans (rajma), canned, drained and rinsed | ½ cup (79 g) | 6.4 | 95 | 200 | 165 | SR Legacy | 175243 |  |
| roasted-chickpeas | us,desi,veg,desinv | 🫘 Roasted chickpeas, barbecue (Three Farmers) | ⅓ cup (30 g) | 6.0 | 70 | 150 | 85 | Branded Foods (label) | 2428635 | BRANDED LABEL |
| green-peas | us,desi,veg,desinv | 🟢 Green peas, boiled, no salt | ½ cup (80 g) | 4.3 | 95 | 215 | 0 | SR Legacy | 170420 |  |
| fava-beans | us,desi,veg,desinv | 🫘 Fava beans (broad beans), boiled, no salt | ½ cup (85 g) | 6.5 | 105 | 230 | 0 | SR Legacy | 173753 |  |
| moth-beans | us,desi,veg,desinv | 🫘 Moth beans (matki), boiled, no salt | ½ cup (88.5 g) | 6.9 | 135 | 270 | 10 | SR Legacy | 172426 |  |
| adzuki-beans | us,desi,veg,desinv | 🫘 Adzuki beans, boiled, no salt | ½ cup (115 g) | 8.6 | 195 | 610 | 10 | SR Legacy | 173728 |  |
| lupins | us,veg | 🫘 Lupini beans, boiled, no salt | ½ cup (83 g) | 12.9 | 105 | 205 | 0 | SR Legacy | 172424 |  |
| soybeans-boiled | us,desi,veg,desinv | 🫘 Soybeans, mature, boiled, no salt | ½ cup (86 g) | 15.7 | 210 | 445 | 0 | SR Legacy | 174271 |  |
| soybeans-roasted | us,desi,veg,desinv | 🫘 Roasted soybeans (soy nuts), no salt | 1 oz (28 g) | 10.8 | 100 | 410 | 0 | SR Legacy | 174300 |  |
| tofu-silken-extra-firm | us,desi,veg,desinv | 🧈 Silken tofu, extra firm (Mori-Nu) | 1 slice (84 g) | 6.2 | 85 | 130 | 55 | SR Legacy | 172462 |  |
| tofu-hard | us,desi,veg,desinv | 🧈 Hard tofu (nigari) | ¼ block (122 g) | 15.5 | 280 | 180 | 0 | SR Legacy | 174291 |  |
| tvp-dry | us,desi,veg,desinv | 🫘 Soya chunks / TVP (textured vegetable protein), dry | ¼ cup dry (17 g) | 8.7 | 125 | 420 | 0 | FNDDS 2021-2023 | 2707451 | FNDDS RECIPE; DRY / UNCOOKED |
| lentil-curry | desi,veg,desinv | 🥣 Lentil curry (USDA recipe) | 1 cup (240 g) | 8.8 | 185 | 700 | 920 | FNDDS 2021-2023 | 2707431 | FNDDS RECIPE; HIGH SODIUM |
| flaxseed | us,desi,veg,desinv | 🌱 Flaxseed, ground | 2 tbsp ground (14 g) | 2.6 | 90 | 115 | 0 | SR Legacy | 169414 |  |
| walnuts | us,desi,veg,desinv | 🌰 Walnuts | 1 oz (28 g) | 4.3 | 100 | 125 | 0 | SR Legacy | 170187 |  |
| tahini | us,desi,veg,desinv | 🥣 Tahini (sesame butter) | 2 tbsp (30 g) | 5.1 | 220 | 125 | 35 | SR Legacy | 170189 |  |
| sesame-seeds | us,desi,veg,desinv | 🌱 Sesame seeds, roasted | 1 oz (28 g) | 4.8 | 180 | 135 | 0 | SR Legacy | 170151 |  |
| ezekiel-bread | us,desi,veg,desinv | 🍞 Ezekiel 4:9 sprouted grain bread, sesame | 1 slice (34 g) | 4.0 | 80 | 75 | 80 | Branded Foods (label) | 372404 | BRANDED LABEL |
| ezekiel-bread-low-sodium | us,desi,veg,desinv | 🍞 Ezekiel 4:9 sprouted grain bread, low sodium | 1 slice (34 g) | 4.0 | 80 | 75 | 0 | Branded Foods (label) | 372408 | BRANDED LABEL |
| sprouted-wheat-bread | us,desi,veg,desinv | 🍞 Sprouted wheat bread | 1 slice (38 g) | 5.0 | 65 | 75 | 180 | SR Legacy | 171850 |  |
| roti | desi,veg,desinv | 🫓 Chapati / roti (USDA recipe) | 1 medium roti (7" / 40 g) | 3.1 | 65 | 80 | 120 | FNDDS 2021-2023 | 2707713 | FNDDS RECIPE |
| dosa-masala | desi,veg,desinv | 🥞 Masala dosa (dosa with filling, USDA recipe) | 1 small (113 g) | 6.2 | 80 | 155 | 375 | FNDDS 2021-2023 | 2709129 | FNDDS RECIPE |
| samosa | desi,veg,desinv | 🥟 Samosa (USDA recipe) | 1 small (25 g) | 1.3 | 20 | 40 | 95 | FNDDS 2021-2023 | 2708730 | FNDDS RECIPE |
| pakora | desi,veg,desinv | 🧆 Pakora (USDA recipe) | 4 pakoras (48 g) | 2.4 | 30 | 105 | 180 | FNDDS 2021-2023 | 2710066 | FNDDS RECIPE |
| powder-whey | us,veg,desinv | 🥤 Whey protein powder (USDA generic) | ⅓ cup (32 g) | 25.0 | 425 | 160 | 50 | SR Legacy | 173180 |  |
| powder-whey-isolate | us,veg,desinv | 🥤 Whey protein isolate powder (USDA generic) | 1 scoop (≈30 g) | 17.4 | 175 | 260 | 110 | SR Legacy | 173177 |  |
| powder-soy | us,desi,veg,desinv | 🥤 Soy protein powder (USDA generic) | 1 scoop (45 g) | 25.0 | 570 | 420 | 330 | SR Legacy | 173181 |  |
| powder-quest-pb | us,veg,desinv | 🥤 Quest protein powder, peanut butter | 1 scoop (30 g) | 23.0 | 200 | 110 | 190 | Branded Foods (label) | 2338652 | BRANDED LABEL |
| powder-isopure | us,veg,desinv | 🥤 Isopure whey protein isolate powder | 2 scoops (61 g) | 50.0 | 500 | 750 | 340 | Branded Foods (label) | 2339518 | BRANDED LABEL |
| powder-casein | us,veg,desinv | 🥤 Nutricost micellar casein powder, vanilla | ⅓ cup (32 g) | 24.0 | 335 | 130 | 190 | Branded Foods (label) | 2412811 | BRANDED LABEL |
| powder-gol-plant | us,desi,veg,desinv | 🥤 Garden of Life organic plant protein powder, coffee | 1 packet (24 g) | 15.0 | 200 | 50 | 170 | Branded Foods (label) | 2340283 | BRANDED LABEL |
| powder-orgain-plant | us,desi,veg,desinv | 🥤 Orgain plant-based protein & greens powder, vanilla bean | 2 scoops (49 g) | 21.0 | 250 | 200 | 320 | Branded Foods (label) | 2338335 | BRANDED LABEL |
| bar-quest-mixed-berry | us,desi,veg,desinv | 🍫 Quest protein bar, mixed berry bliss | 1 bar (60 g) | 20.0 | 60 | 40 | 210 | Branded Foods (label) | 2669757 | BRANDED LABEL |
| bar-built-banana | us | 🍫 Built Bar puff, banana cream pie | 1 bar (40 g) | 17.0 | 35 | 150 | 80 | Branded Foods (label) | 2272146 | BRANDED LABEL; GELATIN + COLLAGEN: Everyday US only |

### Existing foods newly added to the Desi vegetarian tab

These were already on Everyday US and/or I'm a vegetarian. They are dairy, plant foods, vegetables, or fruit — no eggs, meat, or fish. Existing shakes and bars were **not** moved onto Desi. No nutrient values changed. **Editorial — please confirm.**

Cottage cheese, 2% milkfat (`cottage`), Cottage cheese, 1% milkfat (`cottage-1pct`), Cheddar cheese (`cheddar`), Mozzarella, part-skim (`mozzarella`), Tempeh (`tempeh`), Edamame, prepared from frozen (`edamame`), Black beans, boiled, no salt (`black-beans`), Almonds (`almonds`), Quinoa, cooked (`quinoa`), Oatmeal, cooked in water, no salt (`oats`), Whole-wheat bread (`ww-bread`), Potato, boiled in skin, flesh only (`potato`), Broccoli, boiled, no salt (`broccoli`), Avocado (`avocado`), Banana (`banana`), Apple, with skin (`apple`), Cottage cheese, nonfat (dry curd) (`cottage-nonfat`), Cottage cheese, creamed (`cottage-creamed`), Ricotta cheese, part-skim (`ricotta-skim`), Ricotta cheese, whole milk (`ricotta-whole`), Swiss cheese (`swiss`), Feta cheese (`feta`), Parmesan cheese, grated (`parmesan`), Provolone cheese (`provolone`), Goat cheese, soft (`goat-cheese`), Mozzarella, whole milk (`mozzarella-whole`), Natto (fermented soybeans) (`natto`), Navy beans, boiled, no salt (`navy-beans`), Pinto beans, boiled, no salt (`pinto-beans`), Great northern beans, boiled, no salt (`great-northern`), Lima beans, boiled, no salt (`lima-beans`), Green soybeans, boiled (`green-soybeans`), Pumpkin seeds, roasted, no salt (`pumpkin-seeds`), Hemp seeds, hulled (`hemp-seeds`), Sunflower seeds, dry roasted, no salt (`sunflower-seeds`), Chia seeds, dried (`chia-seeds`), Pistachios, dry roasted, no salt (`pistachios`), Hummus, commercial (`hummus`), Veggie burger patty (no bun) (`veggie-burger`), Falafel patties (`falafel`)

Kept off Desi vegetarian: all eggs; RXBAR and Perfect Bar (egg whites); Premier Protein yogurt peanut crunch bar and Built Bar (gelatin / collagen); existing dairy shakes and bars (left as before).

### Requested items NOT added (no complete USDA protein + P + K + Na record)

- **Skyr**: 900 branded skyr / Icelandic yogurt rows checked in USDA Branded Foods (Oct 2026); **0** have complete P and K. Not in SR Legacy or FNDDS. Plain nonfat Greek yogurt remains the closest strained-yogurt card.
- **Seitan**: no SR Legacy or FNDDS seitan record; **0 of 255** branded seitan rows have complete minerals. SR Legacy *Vital wheat gluten* (FDC 168147) is dry flour, not prepared seitan, so it was not used as a stand-in.
- **Pea protein powder (branded)**: **0 of 184** branded pea-protein rows have complete minerals. Added instead: Garden of Life organic plant protein powder (pea-based blend, FDC 2340283) and Orgain plant-based protein & greens powder (pea/rice/chia, FDC 2338335).
- **Barebells bars**: rechecked, **0 of 16** have phosphorus (unchanged from earlier skip).
- **Soya chunks**: no branded soya-chunk row (Nutrela etc.) has complete minerals. Added FNDDS *Textured vegetable protein, dry* (FDC 2707451) as the USDA stand-in, labeled dry.
- **Optimum Nutrition / Ascent whey powder**: previously documented, no USDA phosphorus; not added. Generic USDA whey and whey-isolate powders were added instead.

### Items for Dr D's eyes

- **Dry ingredients**: besan, dry chana dal (Bob's Red Mill label), and dry TVP / soya chunks are uncooked. Their per-serving values are for the dry weight shown; cooked portions differ.
- **TVP / soya chunks**: 2,480 mg potassium per 100 g dry (about 420 mg in ¼ cup / 17 g dry).
- **Lentil curry (USDA recipe)**: 920 mg sodium and 700 mg potassium per cup.
- **Deli turkey breast, low salt**: 440 mg sodium per 2 oz.
- **Rotisserie chicken thigh, BBQ**: 285 mg sodium per 3 oz, vs plain roasted thigh.
- **Canned fish**: canned pink salmon 320 mg Na and canned white tuna 320 mg Na per 3 oz; no-salt-added light tuna is 40 mg Na.
- **Protein powders**: generic whey powder has 425 mg P per ⅓ cup; soy powder 570 mg P per scoop; Isopure 500 mg P and 750 mg K per 2 scoops (label lists dicalcium phosphate). Powders are tagged **snack only** so they do not enter breakfast top picks.
- **fairlife ultra-filtered milk**: 13.0 g protein per cup (USDA Branded label, FDC 1789480, 2021 record).
- **Lupini beans**: plain boiled, no salt. Brined lupini sold as snacks are much higher in sodium. Not placed on the Desi tab.
- **Breakfast ranking**: hard-boiled egg still leads breakfast on General adult; on CKD/dialysis, egg whites still lead (as before this expansion). Poached egg and liquid egg whites are searchable but not boosted.
- **Desi lunch/dinner top picks changed**: quinoa and tempeh are now on Desi vegetarian. On CKD, quinoa replaced firm tofu in the Desi lunch and dinner top 3. On dialysis, tempeh replaced firm tofu there. On dialysis snack, the new Quest mixed berry bar entered the Desi top 3. On dialysis breakfast and snack, that Quest bar replaced the ONE bar as the third pick on Everyday US and I'm a vegetarian. General adult top picks are unchanged, and hard-boiled egg still leads General breakfast. Please confirm.
- **Meal-role tags** for all new foods are editorial. Please confirm.
- **Desi tab expansion** of existing dairy, legumes, nuts, seeds, grains, vegetables, and fruit: please confirm these belong on Desi vegetarian.


## Dec 26 2026: potassium & phosphorus tracking removed; previously skipped staples added — NEEDS DR D SIGN-OFF

**Decision (Dr D, Dec 26 2026):** "We are not keeping a track of k and phos in the app." Protein Planner no longer tracks or shows potassium or phosphorus anywhere:

- Food cards, quick-shop sheet, Plate tab, and Play reveals (Daily Challenge, Higher or Lower, Guess the Protein) no longer show P or K chips.
- The progress card totals and the shared/copied plan text no longer include P or K.
- "Low phosphorus" and "Low potassium" were removed from the sort menu. The menu is now: Best for meal, Most protein, and (CKD / dialysis only) Low sodium.
- The opening-screen doctor-target hint no longer says CKD/dialysis foods show phosphorus, potassium, and sodium. It now reads: "On dialysis or have CKD? Tap it above too, so your protein goal matches that profile."
- "Best for meal" ranking on CKD / dialysis used to weigh P and K. It now uses protein and sodium only, so the order of top picks on those profiles can differ from before.
- **Sodium kept, small:** on CKD / dialysis only, each food shows a tiny "Na … mg" badge and the progress card shows "Sodium today: … mg". General / older / athlete profiles show no mineral badges. Say if you want sodium removed too.
- CKD and Dialysis protein-target profiles, their g/kg rates, and the kidney care note ("If you have kidney disease, follow the goal from your care team.") are unchanged. Protein math is unchanged.
- The P and K numbers already stored for existing foods stay in `content.js` for reference only; the app does not display or use them. For the new foods below, P (and sometimes K) is `null` because USDA does not list it. Nothing was invented.

### Foods added (USDA FoodData Central, Branded Foods, Oct 2026 release)

All were skipped earlier only because USDA lists no phosphorus. Each has a verified USDA protein value and label serving.

| id | Food | USDA FDC ID | Dataset | Serving | Protein (g) | Sodium (mg) | P | K (mg) | Sets |
|---|---|---:|---|---|---:|---:|---|---:|---|
| powder-ascent-vanilla | us,veg,desinv | 2608632 | Branded (ASCENT), 2023-07-13 | 1 scoop (31 g) | 25.0 | 40 | not listed | 160 | us, veg |
| powder-on-gold-vanilla | us,veg,desinv | 2508555 | Branded (OPTIMUM NUTRITION), 2023-03-16 | 1 scoop (31 g) | 24.0 | 105 | not listed | 150 | us, veg |
| bar-barebells-caramel-cashew | us | 2663833 | Branded (BAREBELLS), 2023-11-16 | 1 bar (55 g) | 20.0 | 50 | not listed | not listed | us |
| skyr-siggis-plain | us,desi,veg,desinv | 2744861 | Branded (siggi's), 2025-11-20 | 1 container (150 g) | 16.0 | 55 | not listed | 190 | us, veg, desi |
| skyr-siggis-vanilla | us,desi,veg,desinv | 2756761 | Branded (Siggi's), 2026-04-23 | 1 container (150 g) | 15.0 | 55 | not listed | not listed | us, veg, desi |
| seitan-sweet-earth | us,desi,veg,desinv | 2658596 | Branded (SWEET EARTH), 2023-10-26 | 3 oz (85 g) | 22.0 | 340 | not listed | 100 | us, veg, desi |
| powder-pea-now | us,desi,veg,desinv | 2586352 | Branded (NOW), 2023-06-29 | 1 scoop (33 g) | 24.0 | 320 | not listed | 85 | us, veg, desi |
| bar-aloha-cookie-dough | us,desi,veg,desinv | 2652715 | Branded (ALOHA), 2023-10-26 | 1 bar (56 g) | 14.0 | 105 | not listed | 110 | us, veg, desi |
| bar-iqbar-choc-sea-salt | us,desi,veg,desinv | 2663640 | Branded (IQBAR), 2023-11-16 | 1 bar (45 g) | 12.0 | 140 | not listed | 140 | us, veg, desi |
| bar-larabar-protein-pb-choc | us,desi,veg,desinv | 2772242 | Branded (Larabar), 2026-07-23 | 1 bar (45 g) | 12.0 | 180 | not listed | 200 | us, veg, desi |
| bar-gomacro-oatmeal-choc | us,desi,veg,desinv | 2664498 | Branded (GOMACRO), 2023-11-16 | 1 bar (65 g) | 12.0 | 60 | not listed | 155 | us, veg, desi |
| chicken-curry | desinv | lunch,dinner | 🍛 Chicken curry (USDA recipe) | 1 cup (240 g) | 240 | 15.6 | 185 | 670 | 900 | FNDDS 2706437 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| fish-curry | desinv | lunch,dinner | 🍛 Fish curry (USDA recipe) | 1 cup (240 g) | 240 | 11.9 | 215 | 660 | 840 | FNDDS 2706460 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| chicken-biryani | desinv | lunch,dinner | 🍚 Chicken biryani (USDA recipe) | 1 cup (196 g) | 196 | 14.0 | 180 | 500 | 315 | FNDDS 2706538 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| meat-biryani | desinv | lunch,dinner | 🍚 Meat biryani (USDA recipe) | 1 cup (196 g) | 196 | 16.7 | 150 | 450 | 190 | FNDDS 2706490 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| goat-roasted | desinv | lunch,dinner | 🐐 Goat, roasted | 3 oz cooked | 85 | 23.0 | 170 | 345 | 75 | SR 175304 | NEEDS VERIFICATION |
| lamb-mutton-gravy | desinv | lunch,dinner | 🍖 Lamb or mutton with gravy (USDA recipe) | 1 cup (244 g) | 244 | 42.2 | 335 | 555 | 875 | FNDDS 2706413 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| chicken-kabob | desinv | lunch,dinner | 🍢 Chicken shish kabob with vegetables (USDA recipe) | 1 shish kabob (202 g) | 202 | 26.3 | 270 | 505 | 700 | FNDDS 2706783 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| lamb-kabob | desinv | lunch,dinner | 🍢 Lamb shish kabob with vegetables (USDA recipe) | 1 shish kabob (202 g) | 202 | 24.3 | 225 | 535 | 450 | FNDDS 2706780 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| shrimp-kabob | desinv | lunch,dinner | 🍢 Shrimp shish kabob with vegetables (USDA recipe) | 1 shish kabob (202 g) | 202 | 22.7 | 330 | 405 | 485 | FNDDS 2706855 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| egg-omelet-veg | desinv,veg | breakfast,lunch | 🍳 Vegetable omelet / scrambled eggs with tomato & greens (USDA recipe) | 1 egg portion (75 g) | 75 | 7.8 | 115 | 115 | 165 | FNDDS 2707237 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |

Notes:
- **Ascent**: newest USDA Vanilla Bean record (FDC 2608632). The older Vanilla Bean record FDC 1383893 (2021) has the same 80.65 g protein / 129 mg Na per 100 g.
- **Barebells**: contains collagen, so it is on Everyday US only (same rule as Built Bar).
- **Whey powders (Ascent, ON)**: dairy, placed like the existing whey powders (Everyday US + Vegetarian, not Desi). Dry powders are snack-tagged and kept out of Play rounds. The ON card name includes "powder" so the existing Play rule excludes it.
- **Seitan**: prepared, ready-to-eat slices; 340 mg sodium per 3 oz. Contains wheat and soy.
- **NOW pea protein powder**: 320 mg sodium per scoop (label 970 mg / 100 g).
- **Soya chunks / Nutrela**: still no branded soya-chunk record in USDA FoodData Central. The existing FNDDS *Textured vegetable protein, dry* card (`tvp-dry`, FDC 2707451) remains the stand-in.
- Meal-role tags are editorial. Please confirm.
- Counts now: Everyday US **228**, Vegetarian **171**, Desi vegetarian **132**, total **246** (was 217 / 161 / 124 / 235).
- `DRAFT = true` stays on. Nothing merged to `main`.

## Desi non-veg option + smoothness polish (expand-food-database, Dec 26 2026) — NEEDS DR D SIGN-OFF

Dr D asked for a **Desi non-veg** diet option (4 options: Everyday US, Vegetarian, Desi veg, Desi non-veg) and for the app to feel smoother and more appealing. `DRAFT = true` stays on. Nothing merged to `main`.

### How the Desi non-veg list is built (EDITORIAL — NEEDS VERIFICATION)

- Every food on the Desi vegetarian list (132 foods) is also on Desi non-veg.
- Plus all egg foods (hard-boiled, scrambled, fried, omelet, poached, egg whites, egg substitute).
- Plus all chicken cuts already in the app (breast, thigh, drumstick, wing, dark meat, grilled, rotisserie).
- Plus all fish & seafood already in the app, including shrimp, crab, lobster, scallops, clams, mussels.
- Plus lamb leg, and roasted goat (new).
- Plus whey / milk-based protein shakes and powders (Premier, ON, fairlife, Ensure Max, Orgain grass-fed, generic RTD shake, whey, whey isolate, casein, Quest, Isopure, Ascent). Plant shakes/powders were already Desi vegetarian staples.
- **Not included:** beef, pork, ham, turkey, duck, bison, and US fast-food items (burgers, sandwiches, tacos). Please confirm or change this choice.
- The new vegetable omelet is an egg dish, so the existing vegetarian rule also puts it on the Vegetarian list (Vegetarian 171 → 172). It is not on Desi vegetarian.
- Ranking: Desi non-veg uses the Desi staple boosts and keeps the egg boosts (only Desi vegetarian is egg-free). Editorial only; no nutrient values change.

### New USDA foods (10) — values computed by `tools/build_content.py` from `/workspace/pp-db-work/fdc.sqlite`

Protein rounded to 0.1 g; sodium rounded to nearest 5 mg. Calories are listed per serving for review only; the app does not show or track calories. Potassium and phosphorus are not tracked in the app.

| ID | Food | FDC ID | USDA description | Serving | g | Protein g | Sodium mg | Calories kcal (per serving, review only) | Sets |
|---|---|---|---|---|---:|---:|---:|---:|---|
| chicken-curry | 🍛 Chicken curry (USDA recipe) | FNDDS 2706437 | Chicken curry | 1 cup (240 g) | 240 | 15.6 | 900 | 257 | desinv |
| fish-curry | 🍛 Fish curry (USDA recipe) | FNDDS 2706460 | Fish curry | 1 cup (240 g) | 240 | 11.9 | 840 | 223 | desinv |
| chicken-biryani | 🍚 Chicken biryani (USDA recipe) | FNDDS 2706538 | Biryani with chicken | 1 cup (196 g) | 196 | 14.0 | 315 | 204 | desinv |
| meat-biryani | 🍚 Meat biryani (USDA recipe) | FNDDS 2706490 | Biryani with meat | 1 cup (196 g) | 196 | 16.7 | 190 | 284 | desinv |
| goat-roasted | 🐐 Goat, roasted | SR 175304 | Game meat, goat, cooked, roasted | 3 oz cooked | 85 | 23.0 | 75 | 122 | desinv |
| lamb-mutton-gravy | 🍖 Lamb or mutton with gravy (USDA recipe) | FNDDS 2706413 | Lamb or mutton with gravy | 1 cup (244 g) | 244 | 42.2 | 875 | 534 | desinv |
| chicken-kabob | 🍢 Chicken shish kabob with vegetables (USDA recipe) | FNDDS 2706783 | Chicken or turkey shish kabob with vegetables, excluding potatoes | 1 shish kabob (202 g) | 202 | 26.3 | 700 | 210 | desinv |
| lamb-kabob | 🍢 Lamb shish kabob with vegetables (USDA recipe) | FNDDS 2706780 | Lamb shish kabob with vegetables, excluding potatoes | 1 shish kabob (202 g) | 202 | 24.3 | 450 | 327 | desinv |
| shrimp-kabob | 🍢 Shrimp shish kabob with vegetables (USDA recipe) | FNDDS 2706855 | Shrimp shish kabob with vegetables, excluding potatoes | 1 shish kabob (202 g) | 202 | 22.7 | 485 | 168 | desinv |
| egg-omelet-veg | 🍳 Vegetable omelet / scrambled eggs with tomato & greens (USDA recipe) | FNDDS 2707237 | Egg omelet or scrambled egg, with tomatoes and dark-green vegetables, NS as to fat | 1 egg portion (75 g) | 75 | 7.8 | 165 | 124 | desinv,veg |

Notes:
- FNDDS rows are USDA standard-recipe / survey values, not measured home or restaurant dishes. Curries, biryanis and kabobs vary a lot by recipe; sodium is high in several (chicken curry 900 mg, lamb or mutton with gravy 875 mg, fish curry 840 mg per cup).
- **Meat biryani**: USDA description is "Biryani with meat"; the meat type is not specified.
- **Chicken shish kabob**: USDA description says "Chicken or turkey shish kabob with vegetables, excluding potatoes".
- **Lamb or mutton with gravy** is the closest USDA survey record to a lamb/mutton curry; it is gravy-based and not labeled curry. No generic USDA "lamb curry" or "goat curry" record exists in SR Legacy / FNDDS.
- **Vegetable omelet / scrambled eggs with tomato & greens** is the closest USDA survey record to a masala omelet / egg bhurji. Serving is the USDA "1 egg" portion (75 g).
- **Not added — no generic USDA record:** SR Legacy and FNDDS have no record named tandoori chicken, chicken tikka, keema, egg bhurji or masala omelet. USDA Branded Foods has frozen packaged versions (e.g. Tandoor Chef chicken tikka masala, seekh kabab), but those are brand-specific products with rice/sauce included, so they were not added. Existing grilled/roasted chicken, omelet, scrambled eggs and hard-boiled egg cover those dishes approximately.
- Goat: SR Legacy 175304 "Game meat, goat, cooked, roasted", 3 oz (85 g) portion from the USDA portion table.
- Source records for the 10 new foods were copied from `fdc.sqlite` into `tools/source_data.json`; all 246 existing source records are unchanged and match `fdc.sqlite`.

### Smoothness / visual polish (no medical content or protein math changed)

- Springy press feedback on buttons, suggestion cards, game cards.
- Short fade/slide when switching tabs, screens or games.
- Progress ring animates from its previous value to the new value, with a small bump when protein goes up.
- Floating "+Xg" pill rises from the tapped food when it is added (uses that food's own USDA protein).
- Count badge on the + button for foods already in today's plan made larger/clearer; added foods get a light tint.
- Play: combo / momentum meter (5 segments) with streak and personal best (stored locally), "New best!" marker, snappier card entry and reveal animations.
- Play: Higher or Lower / Guess the Protein next button reads "Next challenge →"; Daily Challenge result adds "Play Higher or Lower" and "Guess the Protein" buttons.
- Diet selector is a balanced 2×2 grid on phones (Build and Play).

- Counts now: Everyday US **228**, Vegetarian **172**, Desi vegetarian **132**, Desi non-veg **210**, total **256**.
- [ ] Desi non-veg food list and exclusions accepted or corrected
- [ ] 10 new USDA Desi non-veg foods and servings accepted
