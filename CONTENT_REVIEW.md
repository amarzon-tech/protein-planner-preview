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

Total foods: **350** (256 before the Dec 27 expansion; 246 before the Desi non-veg update; 235 before the Dec 26 additions)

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
| edamame | us,veg,desi,desinv | lunch,snack | 🫛 Edamame, cooked (prepared from frozen) | ½ cup cooked (78 g) | 78 | 9.3 | 130 | 340 | 0 | SR 168411 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| black-beans | us,veg,desi,desinv | lunch,dinner | 🫘 Black beans, cooked (boiled), no salt | ½ cup cooked (86 g) | 86 | 7.6 | 120 | 305 | 0 | SR 173735 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| lentils | us,desi,veg,desinv | lunch,dinner | 🥣 Masoor dal (lentils), cooked (boiled), no salt | ½ cup cooked (99 g) | 99 | 8.9 | 180 | 365 | 0 | SR 172421 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| chickpeas | us,desi,veg,desinv | lunch,dinner | 🫘 Chickpeas (chana), cooked (boiled), no salt | ½ cup cooked (82 g) | 82 | 7.3 | 140 | 240 | 5 | SR 173757 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| kidney-beans | us,desi,veg,desinv | lunch,dinner | 🫘 Rajma (kidney beans), cooked (boiled), no salt | ½ cup cooked (89 g) | 89 | 7.7 | 125 | 360 | 0 | SR 173740 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| moong | us,desi,veg,desinv | breakfast,lunch,dinner | 🫘 Moong dal (whole mung beans), cooked (boiled), no salt | ½ cup cooked (101 g) | 101 | 7.1 | 100 | 270 | 0 | SR 174257 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| moong-sprouts | desi,veg,desinv | breakfast,lunch,snack | 🌱 Moong sprouts, cooked (boiled), no salt | 1 cup cooked (124 g) | 124 | 2.5 | 35 | 125 | 10 | SR 169137 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| toor | desi,veg,desinv | lunch,dinner | 🥣 Toor / arhar dal (pigeon peas), cooked (boiled), no salt | ½ cup cooked (84 g) | 84 | 5.7 | 100 | 325 | 0 | SR 172437 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| lobia | desi,veg,desinv | lunch,dinner | 🫘 Lobia (black-eyed peas), cooked (boiled), no salt | ½ cup cooked (86 g) | 86 | 6.6 | 135 | 240 | 0 | SR 173759 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| urad | desi,veg,desinv | lunch,dinner | 🥣 Urad dal (mungo beans), cooked (boiled), no salt | ½ cup cooked (90 g) | 90 | 6.8 | 140 | 210 | 5 | SR 172427 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| peanut-butter | us,desi,veg,desinv | breakfast,snack | 🥜 Peanut butter, smooth, no salt | 2 tbsp (32 g) | 32 | 7.1 | 105 | 180 | 5 | SR 172470 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| peanuts | us,desi,veg,desinv | snack | 🥜 Peanuts, dry-roasted, no salt | 1 oz (28 g) | 28 | 6.8 | 100 | 180 | 0 | SR 173806 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| almonds | us,veg,desi,desinv | snack | 🌰 Almonds | 1 oz (28 g) | 28 | 5.9 | 135 | 205 | 0 | SR 170567 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| quinoa | us,veg,desi,desinv | lunch,dinner | 🍚 Quinoa, cooked | 1 cup cooked (185 g) | 185 | 8.1 | 280 | 320 | 15 | SR 168917 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| soymilk | us,desi,veg,desinv | breakfast,snack | 🥛 Soymilk, original, unfortified | 1 cup (243 g) | 243 | 7.9 | 125 | 285 | 125 | SR 172446 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| soy-isolate | desi,veg,desinv | lunch,dinner,snack | 🥤 Soy protein isolate (dry) | 1 oz (28 g) | 28 | 24.7 | 215 | 25 | 280 | SR 174276 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| oats | us,veg,desi,desinv | breakfast | 🥣 Oatmeal, cooked in water, no salt | 1 cup cooked (234 g) | 234 | 5.9 | 180 | 165 | 10 | SR 173905 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| ww-bread | us,veg,desi,desinv | breakfast,lunch | 🍞 Whole-wheat bread | 1 slice (28 g) | 28 | 3.5 | 60 | 70 | 125 | SR 172688 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| rice | us,desi,veg,desinv | lunch,dinner | 🍚 White rice, cooked | 1 cup cooked (158 g) | 158 | 4.3 | 70 | 55 | 0 | SR 168878 | NEEDS VERIFICATION |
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
| natto | us,veg,desi,desinv | breakfast,lunch | 🫘 Natto (fermented soybeans, ready to eat) | ½ cup (88 g) | 88 | 17.1 | 155 | 640 | 5 | SR 172443 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| navy-beans | us,veg,desi,desinv | lunch,dinner | 🫘 Navy beans, cooked (boiled), no salt | ½ cup cooked (91 g) | 91 | 7.5 | 130 | 355 | 0 | SR 173746 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| pinto-beans | us,veg,desi,desinv | lunch,dinner | 🫘 Pinto beans, cooked (boiled), no salt | ½ cup cooked (86 g) | 86 | 7.7 | 125 | 375 | 0 | SR 175200 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| great-northern | us,veg,desi,desinv | lunch,dinner | 🫘 Great northern beans, cooked (boiled), no salt | ½ cup cooked (89 g) | 89 | 7.4 | 145 | 350 | 0 | SR 175191 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| white-beans | us,desi,veg,desinv | lunch,dinner | 🫘 White beans, cooked (boiled), no salt | ½ cup cooked (90 g) | 90 | 8.8 | 100 | 505 | 5 | SR 175203 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| lima-beans | us,veg,desi,desinv | lunch,dinner | 🫘 Lima beans, cooked (boiled), no salt | ½ cup cooked (94 g) | 94 | 7.3 | 105 | 480 | 0 | SR 174253 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| split-peas | us,desi,veg,desinv | lunch,dinner | 🥣 Split peas (matar dal-style), cooked (boiled), no salt | ½ cup cooked (98 g) | 98 | 8.2 | 95 | 355 | 0 | SR 172429 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| green-soybeans | us,veg,desi,desinv | lunch,snack | 🫛 Green soybeans, cooked (boiled) | ½ cup cooked (90 g) | 90 | 11.1 | 140 | 485 | 15 | SR 169283 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| pumpkin-seeds | us,veg,desi,desinv | snack | 🎃 Pumpkin seeds, roasted, no salt | 1 oz (28 g) | 28 | 8.4 | 330 | 220 | 5 | SR 170557 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| hemp-seeds | us,veg,desi,desinv | breakfast,snack | 🌱 Hemp seeds, hulled | 3 tbsp (30 g) | 30 | 9.5 | 495 | 360 | 0 | SR 170148 | NEEDS VERIFICATION |
| sunflower-seeds | us,veg,desi,desinv | snack | 🌻 Sunflower seeds, dry roasted, no salt | 1 oz (28 g) | 28 | 5.4 | 325 | 240 | 0 | SR 170563 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| chia-seeds | us,veg,desi,desinv | breakfast,snack | 🌱 Chia seeds, dried | 1 oz (28 g) | 28.35 | 4.7 | 245 | 115 | 0 | SR 170554 | NEEDS VERIFICATION |
| cashews | us,desi,veg,desinv | snack | 🥜 Cashews, dry roasted, no salt | 1 oz (28 g) | 28 | 4.3 | 135 | 160 | 0 | SR 170571 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| pistachios | us,veg,desi,desinv | snack | 🥜 Pistachios, dry roasted, no salt | 1 oz (28 g) | 28 | 5.9 | 130 | 280 | 0 | SR 170185 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| hummus | us,veg,desi,desinv | lunch,snack | 🥣 Hummus, commercial | ¼ cup (60 g) | 60 | 4.7 | 110 | 185 | 255 | SR 174289 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| brown-rice | us,desi,veg,desinv | lunch,dinner | 🍚 Brown rice, cooked | 1 cup cooked (202 g) | 202 | 5.5 | 210 | 175 | 10 | SR 169704 | NEEDS VERIFICATION |
| dal | desi,veg,desinv | lunch,dinner | 🥣 Dal (cooked lentil dish, USDA recipe) | 1 cup prepared (240 g) | 240 | 20.6 | 415 | 845 | 740 | FNDDS 2707427 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| sambar | desi,veg,desinv | lunch,dinner | 🥣 Sambar (cooked lentil-vegetable stew, USDA recipe) | 1 cup prepared (248 g) | 248 | 10.7 | 225 | 590 | 515 | FNDDS 2707430 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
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
| besan | us,desi,veg,desinv | breakfast,lunch,dinner | 🥣 Besan (chickpea flour), dry / uncooked | ¼ cup dry (23 g) | 23 | 5.1 | 75 | 195 | 15 | SR 174288 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| chana-dal-dry | us,desi,veg,desinv | lunch,dinner | 🥣 Chana dal (split chickpeas), dry / uncooked (Bob's Red Mill) | ¼ cup dry / uncooked (51 g) | 51 | 11.0 | 250 | 560 | 0 | BRAND 2055007 | See nv; NEEDS VERIFICATION |
| chickpeas-canned-rinsed | us,desi,veg,desinv | lunch,dinner | 🫘 Chickpeas (chana), canned (cooked), drained and rinsed | ½ cup canned (76 g) | 76 | 5.4 | 60 | 85 | 160 | SR 173801 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| kidney-beans-canned-rinsed | us,desi,veg,desinv | lunch,dinner | 🫘 Rajma (kidney beans), canned (cooked), drained and rinsed | ½ cup canned (79 g) | 79 | 6.4 | 95 | 200 | 165 | SR 175243 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| roasted-chickpeas | us,desi,veg,desinv | snack | 🫘 Roasted chickpeas, barbecue (cooked, crunchy) (Three Farmers) | ⅓ cup (30 g) | 30 | 6.0 | 70 | 150 | 85 | BRAND 2428635 | See nv; NEEDS VERIFICATION |
| green-peas | us,desi,veg,desinv | lunch,dinner | 🟢 Green peas, cooked (boiled), no salt | ½ cup cooked (80 g) | 80 | 4.3 | 95 | 215 | 0 | SR 170420 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| fava-beans | us,desi,veg,desinv | lunch,dinner | 🫘 Fava beans (broad beans), cooked (boiled), no salt | ½ cup cooked (85 g) | 85 | 6.5 | 105 | 230 | 0 | SR 173753 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| moth-beans | us,desi,veg,desinv | breakfast,lunch,dinner | 🫘 Moth beans (matki), cooked (boiled), no salt | ½ cup cooked (88.5 g) | 88.5 | 6.9 | 135 | 270 | 10 | SR 172426 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| adzuki-beans | us,desi,veg,desinv | lunch,dinner | 🫘 Adzuki beans, cooked (boiled), no salt | ½ cup cooked (115 g) | 115 | 8.6 | 195 | 610 | 10 | SR 173728 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| lupins | us,veg | snack,lunch | 🫘 Lupini beans, cooked (boiled), no salt | ½ cup cooked (83 g) | 83 | 12.9 | 105 | 205 | 0 | SR 172424 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| soybeans-boiled | us,desi,veg,desinv | lunch,dinner | 🫘 Soybeans, mature, cooked (boiled), no salt | ½ cup cooked (86 g) | 86 | 15.7 | 210 | 445 | 0 | SR 174271 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| soybeans-roasted | us,desi,veg,desinv | snack | 🫘 Roasted soybeans (soy nuts), no salt | 1 oz (28 g) | 28 | 10.8 | 100 | 410 | 0 | SR 174300 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| tofu-silken-extra-firm | us,desi,veg,desinv | lunch,dinner | 🧈 Silken tofu, extra firm (Mori-Nu) | 1 slice (84 g) | 84 | 6.2 | 85 | 130 | 55 | SR 172462 | NEEDS VERIFICATION |
| tofu-hard | us,desi,veg,desinv | lunch,dinner | 🧈 Hard tofu (nigari) | ¼ block (122 g) | 122 | 15.5 | 280 | 180 | 0 | SR 174291 | NEEDS VERIFICATION |
| tvp-dry | us,desi,veg,desinv | lunch,dinner | 🫘 Soya chunks / TVP (textured vegetable protein), dry / uncooked | ¼ cup dry (17 g) | 17 | 8.7 | 125 | 420 | 0 | FNDDS 2707451 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| lentil-curry | desi,veg,desinv | lunch,dinner | 🥣 Lentil curry (cooked dal curry, USDA recipe) | 1 cup prepared (240 g) | 240 | 8.8 | 185 | 700 | 920 | FNDDS 2707431 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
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

### 🫛 Edamame, cooked (prepared from frozen) (`edamame`)
- USDA description: Edamame, frozen, prepared
- Release: SR Legacy (April 2018)
- Per 100 g: protein 11.91 g; P 169.0 mg; K 436.0 mg; Na 6.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168411: Edamame, frozen, prepared; 11.91 g protein / 169 mg P / 436 mg K / 6 mg Na per 100 g; serving 78 g (chosen serving)
- Meal roles (editorial): lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Black beans, cooked (boiled), no salt (`black-beans`)
- USDA description: Beans, black, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.86 g; P 140.0 mg; K 355.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173735: Beans, black, mature seeds, cooked, boiled, without salt; 8.86 g protein / 140 mg P / 355 mg K / 1 mg Na per 100 g; serving 86 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥣 Masoor dal (lentils), cooked (boiled), no salt (`lentils`)
- USDA description: Lentils, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 9.02 g; P 180.0 mg; K 369.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172421: Lentils, mature seeds, cooked, boiled, without salt; 9.02 g protein / 180 mg P / 369 mg K / 2 mg Na per 100 g; serving 99 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Chickpeas (chana), cooked (boiled), no salt (`chickpeas`)
- USDA description: Chickpeas (garbanzo beans, bengal gram), mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.86 g; P 168.0 mg; K 291.0 mg; Na 7.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173757: Chickpeas (garbanzo beans, bengal gram), mature seeds, cooked, boiled…; 8.86 g protein / 168 mg P / 291 mg K / 7 mg Na per 100 g; serving 82 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Rajma (kidney beans), cooked (boiled), no salt (`kidney-beans`)
- USDA description: Beans, kidney, all types, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.67 g; P 138.0 mg; K 405.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173740: Beans, kidney, all types, mature seeds, cooked, boiled, without salt; 8.67 g protein / 138 mg P / 405 mg K / 1 mg Na per 100 g; serving 89 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Moong dal (whole mung beans), cooked (boiled), no salt (`moong`)
- USDA description: Mung beans, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.02 g; P 99.0 mg; K 266.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174257: Mung beans, mature seeds, cooked, boiled, without salt; 7.02 g protein / 99 mg P / 266 mg K / 2 mg Na per 100 g; serving 101 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row. USDA cup = 202 g; half cup used. Split moong dal is not a separate USDA cooked record.

### 🌱 Moong sprouts, cooked (boiled), no salt (`moong-sprouts`)
- USDA description: Mung beans, mature seeds, sprouted, cooked, boiled, drained, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 2.03 g; P 28.0 mg; K 101.0 mg; Na 10.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 169137: Mung beans, mature seeds, sprouted, cooked, boiled, drained, without…; 2.03 g protein / 28 mg P / 101 mg K / 10 mg Na per 100 g; serving 124 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥣 Toor / arhar dal (pigeon peas), cooked (boiled), no salt (`toor`)
- USDA description: Pigeon peas (red gram), mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 6.76 g; P 119.0 mg; K 384.0 mg; Na 5.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172437: Pigeon peas (red gram), mature seeds, cooked, boiled, without salt; 6.76 g protein / 119 mg P / 384 mg K / 5 mg Na per 100 g; serving 84 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Lobia (black-eyed peas), cooked (boiled), no salt (`lobia`)
- USDA description: Cowpeas, common (blackeyes, crowder, southern), mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.73 g; P 156.0 mg; K 278.0 mg; Na 4.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173759: Cowpeas, common (blackeyes, crowder, southern), mature seeds, cooked,…; 7.73 g protein / 156 mg P / 278 mg K / 4 mg Na per 100 g; serving 86 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥣 Urad dal (mungo beans), cooked (boiled), no salt (`urad`)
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

### 🫘 Natto (fermented soybeans, ready to eat) (`natto`)
- USDA description: Natto
- Release: SR Legacy (April 2018)
- Per 100 g: protein 19.4 g; P 174.0 mg; K 729.0 mg; Na 7.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172443: Natto; 19.4 g protein / 174 mg P / 729 mg K / 7 mg Na per 100 g; serving 88 g (chosen serving)
- Meal roles (editorial): breakfast, lunch
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Navy beans, cooked (boiled), no salt (`navy-beans`)
- USDA description: Beans, navy, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.23 g; P 144.0 mg; K 389.0 mg; Na 0.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173746: Beans, navy, mature seeds, cooked, boiled, without salt; 8.23 g protein / 144 mg P / 389 mg K / 0 mg Na per 100 g; serving 91 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Pinto beans, cooked (boiled), no salt (`pinto-beans`)
- USDA description: Beans, pinto, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 9.01 g; P 147.0 mg; K 436.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175200: Beans, pinto, mature seeds, cooked, boiled, without salt; 9.01 g protein / 147 mg P / 436 mg K / 1 mg Na per 100 g; serving 86 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Great northern beans, cooked (boiled), no salt (`great-northern`)
- USDA description: Beans, great northern, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.33 g; P 165.0 mg; K 391.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175191: Beans, great northern, mature seeds, cooked, boiled, without salt; 8.33 g protein / 165 mg P / 391 mg K / 2 mg Na per 100 g; serving 89 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 White beans, cooked (boiled), no salt (`white-beans`)
- USDA description: Beans, white, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 9.73 g; P 113.0 mg; K 561.0 mg; Na 6.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175203: Beans, white, mature seeds, cooked, boiled, without salt; 9.73 g protein / 113 mg P / 561 mg K / 6 mg Na per 100 g; serving 90 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Lima beans, cooked (boiled), no salt (`lima-beans`)
- USDA description: Lima beans, large, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.8 g; P 111.0 mg; K 508.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174253: Lima beans, large, mature seeds, cooked, boiled, without salt; 7.8 g protein / 111 mg P / 508 mg K / 2 mg Na per 100 g; serving 94 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥣 Split peas (matar dal-style), cooked (boiled), no salt (`split-peas`)
- USDA description: Peas, split, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.34 g; P 99.0 mg; K 362.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172429: Peas, split, mature seeds, cooked, boiled, without salt; 8.34 g protein / 99 mg P / 362 mg K / 2 mg Na per 100 g; serving 98 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫛 Green soybeans, cooked (boiled) (`green-soybeans`)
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

### 🥣 Dal (cooked lentil dish, USDA recipe) (`dal`)
- USDA description: Dal
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 8.6 g; P 172.0 mg; K 352.0 mg; Na 309.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707427: Dal; 8.6 g protein / 172 mg P / 352 mg K / 309 mg Na per 100 g; serving 1 × 240 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥣 Sambar (cooked lentil-vegetable stew, USDA recipe) (`sambar`)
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

### 🥣 Besan (chickpea flour), dry / uncooked (`besan`)
- USDA description: Chickpea flour (besan)
- Release: SR Legacy (April 2018)
- Per 100 g: protein 22.39 g; P 318.0 mg; K 846.0 mg; Na 64.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174288: Chickpea flour (besan); 22.39 g protein / 318 mg P / 846 mg K / 64 mg Na per 100 g; serving 23 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row. Dry flour, not a cooked dish; potassium is high per 100 g.

### 🥣 Chana dal (split chickpeas), dry / uncooked (Bob's Red Mill) (`chana-dal-dry`)
- USDA description: BOB'S RED MILL, CHANA DAL HERITAGE BEANS
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 21.57 g; P 490.0 mg; K 1098.0 mg; Na 0.0 mg
- Card source line: USDA FoodData Central, Branded Foods (BOB'S RED MILL), FDC 2055007: BOB'S RED MILL, CHANA DAL HERITAGE BEANS; 21.57 g protein / 490 mg P / 1098 mg K / 0 mg Na per 100 g; serving label serving 51 g
- Meal roles (editorial): lunch, dinner
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). Dry, uncooked dal; cooked values differ.

### 🫘 Chickpeas (chana), canned (cooked), drained and rinsed (`chickpeas-canned-rinsed`)
- USDA description: Chickpeas (garbanzo beans, bengal gram), mature seeds, canned, drained, rinsed in tap water
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.04 g; P 80.0 mg; K 109.0 mg; Na 212.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173801: Chickpeas (garbanzo beans, bengal gram), mature seeds, canned, draine…; 7.04 g protein / 80 mg P / 109 mg K / 212 mg Na per 100 g; serving 76 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Rajma (kidney beans), canned (cooked), drained and rinsed (`kidney-beans-canned-rinsed`)
- USDA description: Beans, kidney, red, mature seeds, canned, drained solids, rinsed in tap water
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.12 g; P 118.0 mg; K 250.0 mg; Na 208.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175243: Beans, kidney, red, mature seeds, canned, drained solids, rinsed in t…; 8.12 g protein / 118 mg P / 250 mg K / 208 mg Na per 100 g; serving 79 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Roasted chickpeas, barbecue (cooked, crunchy) (Three Farmers) (`roasted-chickpeas`)
- USDA description: BARBECUE ROASTED CHICKPEAS, BARBECUE
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 20.0 g; P 237.0 mg; K 500.0 mg; Na 283.0 mg
- Card source line: USDA FoodData Central, Branded Foods (THREE FARMERS), FDC 2428635: BARBECUE ROASTED CHICKPEAS, BARBECUE; 20 g protein / 237 mg P / 500 mg K / 283 mg Na per 100 g; serving label serving 30 g
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1).

### 🟢 Green peas, cooked (boiled), no salt (`green-peas`)
- USDA description: Peas, green, cooked, boiled, drained, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 5.36 g; P 117.0 mg; K 271.0 mg; Na 3.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170420: Peas, green, cooked, boiled, drained, without salt; 5.36 g protein / 117 mg P / 271 mg K / 3 mg Na per 100 g; serving 80 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Fava beans (broad beans), cooked (boiled), no salt (`fava-beans`)
- USDA description: Broadbeans (fava beans), mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.6 g; P 125.0 mg; K 268.0 mg; Na 5.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173753: Broadbeans (fava beans), mature seeds, cooked, boiled, without salt; 7.6 g protein / 125 mg P / 268 mg K / 5 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Moth beans (matki), cooked (boiled), no salt (`moth-beans`)
- USDA description: Mothbeans, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.81 g; P 150.0 mg; K 304.0 mg; Na 10.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172426: Mothbeans, mature seeds, cooked, boiled, without salt; 7.81 g protein / 150 mg P / 304 mg K / 10 mg Na per 100 g; serving 88.5 g (chosen serving)
- Meal roles (editorial): breakfast, lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Adzuki beans, cooked (boiled), no salt (`adzuki-beans`)
- USDA description: Beans, adzuki, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.52 g; P 168.0 mg; K 532.0 mg; Na 8.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173728: Beans, adzuki, mature seeds, cooked, boiled, without salt; 7.52 g protein / 168 mg P / 532 mg K / 8 mg Na per 100 g; serving 115 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🫘 Lupini beans, cooked (boiled), no salt (`lupins`)
- USDA description: Lupins, mature seeds, cooked, boiled, without salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 15.57 g; P 128.0 mg; K 245.0 mg; Na 4.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172424: Lupins, mature seeds, cooked, boiled, without salt; 15.57 g protein / 128 mg P / 245 mg K / 4 mg Na per 100 g; serving 83 g (chosen serving)
- Meal roles (editorial): snack, lunch
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row. Plain boiled lupins; brined/pickled lupini sold as snacks are much higher in sodium.

### 🫘 Soybeans, mature, cooked (boiled), no salt (`soybeans-boiled`)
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

### 🫘 Soya chunks / TVP (textured vegetable protein), dry / uncooked (`tvp-dry`)
- USDA description: Textured vegetable protein, dry
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 51.1 g; P 726.0 mg; K 2480.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707451: Textured vegetable protein, dry; 51.1 g protein / 726 mg P / 2480 mg K / 2 mg Na per 100 g; serving 1 × 17 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: Dry textured vegetable protein; potassium is very high per 100 g dry. Cooked/rehydrated portions differ. NEEDS VERIFICATION.

### 🥣 Lentil curry (cooked dal curry, USDA recipe) (`lentil-curry`)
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


### 🍗 Chicken thigh, roasted, with skin (`chicken-thigh-skin`)
- USDA description: Chicken, broilers or fryers, thigh, meat and skin, cooked, roasted
- Release: SR Legacy (April 2018)
- Per 100 g: protein 23.26 g; P 216.0 mg; K 253.0 mg; Na 102.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173625: Chicken, broilers or fryers, thigh, meat and skin, cooked, roasted; 23.26 g protein / 216 mg P / 253 mg K / 102 mg Na per 100 g; serving 1 × 137 g
- Meal roles (editorial): lunch, dinner

### 🍗 Chicken breast, fried, meat only (no breading listed) (`chicken-breast-fried`)
- USDA description: Chicken, broilers or fryers, breast, meat only, cooked, fried
- Release: SR Legacy (April 2018)
- Per 100 g: protein 33.44 g; P 246.0 mg; K 276.0 mg; Na 79.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171078: Chicken, broilers or fryers, breast, meat only, cooked, fried; 33.44 g protein / 246 mg P / 276 mg K / 79 mg Na per 100 g; serving 85 g (chosen serving)
- Meal roles (editorial): lunch, dinner
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🦃 Turkey, dark meat, roasted (`turkey-dark`)
- USDA description: Turkey, whole, dark meat, cooked, roasted
- Release: SR Legacy (April 2018)
- Per 100 g: protein 27.71 g; P 212.0 mg; K 227.0 mg; Na 104.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171091: Turkey, whole, dark meat, cooked, roasted; 27.71 g protein / 212 mg P / 227 mg K / 104 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🦃 Ground turkey 93% lean, broiled patty (`ground-turkey-93`)
- USDA description: Turkey, ground, 93% lean, 7% fat, patties, broiled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 25.86 g; P 210.0 mg; K 247.0 mg; Na 91.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174492: Turkey, ground, 93% lean, 7% fat, patties, broiled; 25.86 g protein / 210 mg P / 247 mg K / 91 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🍔 Ground beef 85% lean, broiled patty (`ground-beef-85`)
- USDA description: Beef, ground, 85% lean meat / 15% fat, patty, cooked, broiled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 25.93 g; P 198.0 mg; K 318.0 mg; Na 72.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174032: Beef, ground, 85% lean meat / 15% fat, patty, cooked, broiled; 25.93 g protein / 198 mg P / 318 mg K / 72 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🍔 Ground beef 80% lean, broiled patty (`ground-beef-80`)
- USDA description: Beef, ground, 80% lean meat / 20% fat, patty, cooked, broiled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 25.75 g; P 194.0 mg; K 304.0 mg; Na 75.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171797: Beef, ground, 80% lean meat / 20% fat, patty, cooked, broiled; 25.75 g protein / 194 mg P / 304 mg K / 75 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🥩 Flank steak, broiled, lean (`flank-steak`)
- USDA description: Beef, flank, steak, separable lean only, trimmed to 0" fat, all grades, cooked, broiled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 27.89 g; P 217.0 mg; K 350.0 mg; Na 57.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174774: Beef, flank, steak, separable lean only, trimmed to 0" fat, all grade…; 27.89 g protein / 217 mg P / 350 mg K / 57 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🥩 Beef brisket, flat half, braised (`brisket`)
- USDA description: Beef, brisket, flat half, separable lean and fat, trimmed to 0" fat, all grades, cooked, braised
- Release: SR Legacy (April 2018)
- Per 100 g: protein 32.9 g; P 200.0 mg; K 264.0 mg; Na 54.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170613: Beef, brisket, flat half, separable lean and fat, trimmed to 0" fat,…; 32.9 g protein / 200 mg P / 264 mg K / 54 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🥩 Rib eye steak, boneless, broiled (`ribeye`)
- USDA description: Beef, rib eye steak, boneless, lip off, separable lean and fat, trimmed to 0" fat, all grades, cooked, grilled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 24.85 g; P 163.0 mg; K 279.0 mg; Na 58.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172164: Beef, rib eye steak, boneless, lip off, separable lean and fat, trimm…; 24.85 g protein / 163 mg P / 279 mg K / 58 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): dinner

### 🥓 Bacon, cooked (pan-fried) (`bacon`)
- USDA description: Pork, cured, bacon, pre-sliced, cooked, pan-fried
- Release: SR Legacy (April 2018)
- Per 100 g: protein 33.92 g; P 388.0 mg; K 499.0 mg; Na 1684.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168322: Pork, cured, bacon, pre-sliced, cooked, pan-fried; 33.92 g protein / 388 mg P / 499 mg K / 1684 mg Na per 100 g; serving 3 × 11.5 g
- Meal roles (editorial): breakfast

### 🌭 Italian pork sausage, cooked (`italian-sausage`)
- USDA description: Sausage, Italian, pork, mild, cooked, pan-fried
- Release: SR Legacy (April 2018)
- Per 100 g: protein 18.4 g; P 152.0 mg; K 339.0 mg; Na 801.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174586: Sausage, Italian, pork, mild, cooked, pan-fried; 18.4 g protein / 152 mg P / 339 mg K / 801 mg Na per 100 g; serving 1 × 87 g
- Meal roles (editorial): breakfast, dinner

### 🍖 Ground lamb, broiled (`lamb-ground`)
- USDA description: Lamb, ground, cooked, broiled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 24.75 g; P 201.0 mg; K 339.0 mg; Na 81.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172544: Lamb, ground, cooked, broiled; 24.75 g protein / 201 mg P / 339 mg K / 81 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🍖 Lamb chop (USDA survey) (`lamb-chop`)
- USDA description: Lamb, chop
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 27.36 g; P 209.0 mg; K 349.0 mg; Na 387.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2705906: Lamb, chop; 27.36 g protein / 209 mg P / 349 mg K / 387 mg Na per 100 g; serving 1 × 90 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🐟 Sockeye salmon, cooked (`sockeye-salmon`)
- USDA description: Fish, salmon, sockeye, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 26.48 g; P 305.0 mg; K 436.0 mg; Na 92.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173692: Fish, salmon, sockeye, cooked, dry heat; 26.48 g protein / 305 mg P / 436 mg K / 92 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🐟 Sockeye salmon, canned, drained (`sockeye-canned`)
- USDA description: Fish, salmon, sockeye, canned, drained solids
- Release: SR Legacy (April 2018)
- Per 100 g: protein 23.59 g; P 338.0 mg; K 314.0 mg; Na 408.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173693: Fish, salmon, sockeye, canned, drained solids; 23.59 g protein / 338 mg P / 314 mg K / 408 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🐟 Chinook (king) salmon, cooked (`chinook-salmon`)
- USDA description: Fish, salmon, chinook, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 25.72 g; P 371.0 mg; K 505.0 mg; Na 60.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171999: Fish, salmon, chinook, cooked, dry heat; 25.72 g protein / 371 mg P / 505 mg K / 60 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🐟 Atlantic herring, cooked (`herring`)
- USDA description: Fish, herring, Atlantic, cooked, dry heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 23.03 g; P 303.0 mg; K 419.0 mg; Na 115.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175117: Fish, herring, Atlantic, cooked, dry heat; 23.03 g protein / 303 mg P / 419 mg K / 115 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🐙 Octopus, cooked (`octopus`)
- USDA description: Mollusks, octopus, common, cooked, moist heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 29.82 g; P 279.0 mg; K 630.0 mg; Na 460.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174249: Mollusks, octopus, common, cooked, moist heat; 29.82 g protein / 279 mg P / 630 mg K / 460 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🦑 Squid (calamari), fried (`squid-fried`)
- USDA description: Mollusks, squid, mixed species, cooked, fried
- Release: SR Legacy (April 2018)
- Per 100 g: protein 17.94 g; P 251.0 mg; K 279.0 mg; Na 306.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171982: Mollusks, squid, mixed species, cooked, fried; 17.94 g protein / 251 mg P / 279 mg K / 306 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🦪 Pacific oysters, cooked (`oysters`)
- USDA description: Mollusks, oyster, Pacific, cooked, moist heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 18.9 g; P 243.0 mg; K 302.0 mg; Na 212.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174250: Mollusks, oyster, Pacific, cooked, moist heat; 18.9 g protein / 243 mg P / 302 mg K / 212 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🦞 Crayfish, cooked (`crayfish`)
- USDA description: Crustaceans, crayfish, mixed species, farmed, cooked, moist heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 17.52 g; P 241.0 mg; K 238.0 mg; Na 97.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175170: Crustaceans, crayfish, mixed species, farmed, cooked, moist heat; 17.52 g protein / 241 mg P / 238 mg K / 97 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): lunch, dinner

### 🥚 Deviled egg (USDA recipe) (`deviled-egg`)
- USDA description: Egg, deviled
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 11.52 g; P 158.0 mg; K 116.0 mg; Na 430.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707181: Egg, deviled; 11.52 g protein / 158 mg P / 116 mg K / 430 mg Na per 100 g; serving 1 × 30 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack, lunch
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥚 Egg salad, made with mayonnaise (USDA recipe) (`egg-salad`)
- USDA description: Egg salad, made with mayonnaise
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 10.26 g; P 142.0 mg; K 105.0 mg; Na 378.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707182: Egg salad, made with mayonnaise; 10.26 g protein / 142 mg P / 105 mg K / 378 mg Na per 100 g; serving 0.5 × 222 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🧀 American cheese, pasteurized process (`american-cheese`)
- USDA description: Cheese, pasteurized process, American, fortified with vitamin D
- Release: SR Legacy (April 2018)
- Per 100 g: protein 18.13 g; P 641.0 mg; K 132.0 mg; Na 1671.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170853: Cheese, pasteurized process, American, fortified with vitamin D; 18.13 g protein / 641 mg P / 132 mg K / 1671 mg Na per 100 g; serving 1 × 28 g
- Meal roles (editorial): lunch, snack

### 🧀 Monterey Jack cheese (`monterey-cheese`)
- USDA description: Cheese, monterey
- Release: SR Legacy (April 2018)
- Per 100 g: protein 24.48 g; P 444.0 mg; K 81.0 mg; Na 600.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170844: Cheese, monterey; 24.48 g protein / 444 mg P / 81 mg K / 600 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): lunch, snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥛 Chocolate milk, reduced fat (`chocolate-milk`)
- USDA description: Milk, chocolate, fluid, commercial, reduced fat, with added vitamin A and vitamin D
- Release: SR Legacy (April 2018)
- Per 100 g: protein 2.99 g; P 102.0 mg; K 169.0 mg; Na 66.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170880: Milk, chocolate, fluid, commercial, reduced fat, with added vitamin A…; 2.99 g protein / 102 mg P / 169 mg K / 66 mg Na per 100 g; serving 1 × 250 g
- Meal roles (editorial): breakfast, snack

### 🥛 Evaporated milk, canned (`evaporated-milk`)
- USDA description: Milk, canned, evaporated, with added vitamin D and without added vitamin A
- Release: SR Legacy (April 2018)
- Per 100 g: protein 6.81 g; P 203.0 mg; K 303.0 mg; Na 106.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171276: Milk, canned, evaporated, with added vitamin D and without added vita…; 6.81 g protein / 203 mg P / 303 mg K / 106 mg Na per 100 g; serving 1 × 126 g
- Meal roles (editorial): breakfast, snack

### 🥛 Nonfat dry milk powder (`milk-powder-nonfat`)
- USDA description: Milk, dry, nonfat, regular, with added vitamin A and vitamin D
- Release: SR Legacy (April 2018)
- Per 100 g: protein 36.16 g; P 968.0 mg; K 1794.0 mg; Na 535.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172195: Milk, dry, nonfat, regular, with added vitamin A and vitamin D; 36.16 g protein / 968 mg P / 1794 mg K / 535 mg Na per 100 g; serving 1 × 30 g
- Meal roles (editorial): breakfast, snack

### 🥬 Chana saag (chickpeas with greens, USDA recipe) (`chana-saag`)
- USDA description: Channa Saag
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 4.1 g; P 69.0 mg; K 429.0 mg; Na 270.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709632: Channa Saag; 4.1 g protein / 69 mg P / 429 mg K / 270 mg Na per 100 g; serving 1 × 245 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍚 Kidney beans (rajma) and white rice (USDA recipe) (`kidney-beans-rice`)
- USDA description: Kidney beans and white rice
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 5.9 g; P 96.0 mg; K 239.0 mg; Na 229.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708993: Kidney beans and white rice; 5.9 g protein / 96 mg P / 239 mg K / 229 mg Na per 100 g; serving 1 × 170 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍚 Black beans and white rice (USDA recipe) (`black-beans-rice`)
- USDA description: Black beans and white rice
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 6.01 g; P 95.0 mg; K 212.0 mg; Na 228.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708994: Black beans and white rice; 6.01 g protein / 95 mg P / 212 mg K / 228 mg Na per 100 g; serving 1 × 170 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍚 White rice with lentils (USDA recipe) (`rice-lentils`)
- USDA description: Rice, white, with lentils, NS as to fat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 5.5 g; P 106.0 mg; K 207.0 mg; Na 189.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709029: Rice, white, with lentils, NS as to fat; 5.5 g protein / 106 mg P / 207 mg K / 189 mg Na per 100 g; serving 1 × 207 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍛 Lentil curry with rice (USDA recipe) (`lentil-curry-rice`)
- USDA description: Lentil curry with rice
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 3.28 g; P 64.0 mg; K 189.0 mg; Na 328.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707432: Lentil curry with rice; 3.28 g protein / 64 mg P / 189 mg K / 328 mg Na per 100 g; serving 1 × 200 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🫘 Baked beans, canned, no salt added (`baked-beans`)
- USDA description: Beans, baked, canned, no salt added
- Release: SR Legacy (April 2018)
- Per 100 g: protein 4.8 g; P 104.0 mg; K 296.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168128: Beans, baked, canned, no salt added; 4.8 g protein / 104 mg P / 296 mg K / 1 mg Na per 100 g; serving 0.5 × 253 g
- Meal roles (editorial): lunch, dinner

### 🥜 Pecans (`pecans`)
- USDA description: Nuts, pecans
- Release: SR Legacy (April 2018)
- Per 100 g: protein 9.17 g; P 277.0 mg; K 410.0 mg; Na 0.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170182: Nuts, pecans; 9.17 g protein / 277 mg P / 410 mg K / 0 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥜 Mixed nuts, dry roasted, no salt (`mixed-nuts`)
- USDA description: Nuts, mixed nuts, dry roasted, with peanuts, without salt added
- Release: SR Legacy (April 2018)
- Per 100 g: protein 19.5 g; P 438.0 mg; K 643.0 mg; Na 4.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170585: Nuts, mixed nuts, dry roasted, with peanuts, without salt added; 19.5 g protein / 438 mg P / 643 mg K / 4 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥜 Macadamia nuts, dry roasted, no salt (`macadamias`)
- USDA description: Nuts, macadamia nuts, dry roasted, without salt added
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.79 g; P 198.0 mg; K 363.0 mg; Na 4.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170179: Nuts, macadamia nuts, dry roasted, without salt added; 7.79 g protein / 198 mg P / 363 mg K / 4 mg Na per 100 g; serving 28 g (chosen serving)
- Meal roles (editorial): snack
- NV: Serving size chosen here (common household / label serving), not from a USDA portion-table row.

### 🥜 Almond butter, no salt (`almond-butter`)
- USDA description: Nuts, almond butter, plain, without salt added
- Release: SR Legacy (April 2018)
- Per 100 g: protein 20.96 g; P 508.0 mg; K 748.0 mg; Na 7.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168588: Nuts, almond butter, plain, without salt added; 20.96 g protein / 508 mg P / 748 mg K / 7 mg Na per 100 g; serving 2 × 16 g
- Meal roles (editorial): breakfast, snack

### 🍝 Pasta, cooked, no salt (`pasta`)
- USDA description: Pasta, cooked, enriched, without added salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 5.8 g; P 58.0 mg; K 44.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 169737: Pasta, cooked, enriched, without added salt; 5.8 g protein / 58 mg P / 44 mg K / 1 mg Na per 100 g; serving 1 × 124 g
- Meal roles (editorial): lunch, dinner

### 🍜 Egg noodles, cooked (`egg-noodles`)
- USDA description: Noodles, egg, cooked, enriched, with added salt
- Release: SR Legacy (April 2018)
- Per 100 g: protein 4.54 g; P 76.0 mg; K 38.0 mg; Na 165.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168919: Noodles, egg, cooked, enriched, with added salt; 4.54 g protein / 76 mg P / 38 mg K / 165 mg Na per 100 g; serving 1 × 160 g
- Meal roles (editorial): lunch, dinner

### 🍞 White bread (`white-bread`)
- USDA description: Bread, white, commercially prepared (includes soft bread crumbs)
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.85 g; P 98.0 mg; K 126.0 mg; Na 490.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174924: Bread, white, commercially prepared (includes soft bread crumbs); 8.85 g protein / 98 mg P / 126 mg K / 490 mg Na per 100 g; serving 1 × 29 g
- Meal roles (editorial): breakfast, lunch

### 🍞 Rye bread (`rye-bread`)
- USDA description: Bread, rye
- Release: SR Legacy (April 2018)
- Per 100 g: protein 8.5 g; P 125.0 mg; K 166.0 mg; Na 603.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172684: Bread, rye; 8.5 g protein / 125 mg P / 166 mg K / 603 mg Na per 100 g; serving 1 × 32 g
- Meal roles (editorial): breakfast, lunch

### 🫓 Pita bread, white (`pita`)
- USDA description: Bread, pita, white, enriched
- Release: SR Legacy (April 2018)
- Per 100 g: protein 9.1 g; P 97.0 mg; K 120.0 mg; Na 536.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 174915: Bread, pita, white, enriched; 9.1 g protein / 97 mg P / 120 mg K / 536 mg Na per 100 g; serving 1 × 60 g
- Meal roles (editorial): lunch, dinner

### 🥯 Bagel, plain (`bagel`)
- USDA description: Bagels, plain, enriched, without calcium propionate (includes onion, poppy, sesame)
- Release: SR Legacy (April 2018)
- Per 100 g: protein 10.5 g; P 96.0 mg; K 101.0 mg; Na 534.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175049: Bagels, plain, enriched, without calcium propionate (includes onion,…; 10.5 g protein / 96 mg P / 101 mg K / 534 mg Na per 100 g; serving 1 × 105 g
- Meal roles (editorial): breakfast

### 🥯 English muffin, plain (`english-muffin`)
- USDA description: English muffins, plain, enriched, without calcium propionate(includes sourdough)
- Release: SR Legacy (April 2018)
- Per 100 g: protein 7.7 g; P 133.0 mg; K 131.0 mg; Na 464.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175063: English muffins, plain, enriched, without calcium propionate(includes…; 7.7 g protein / 133 mg P / 131 mg K / 464 mg Na per 100 g; serving 1 × 57 g
- Meal roles (editorial): breakfast

### 🫓 Flour tortilla (`flour-tortilla`)
- USDA description: Tortilla, flour
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 8.2 g; P 206.0 mg; K 125.0 mg; Na 700.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707824: Tortilla, flour; 8.2 g protein / 206 mg P / 125 mg K / 700 mg Na per 100 g; serving 1 × 45 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🫓 Corn tortilla (`corn-tortilla`)
- USDA description: Tortilla, corn
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 5.7 g; P 314.0 mg; K 186.0 mg; Na 45.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707823: Tortilla, corn; 5.7 g protein / 314 mg P / 186 mg K / 45 mg Na per 100 g; serving 2 × 28 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🌾 Couscous, cooked (`couscous`)
- USDA description: Couscous, cooked
- Release: SR Legacy (April 2018)
- Per 100 g: protein 3.79 g; P 22.0 mg; K 58.0 mg; Na 5.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 169700: Couscous, cooked; 3.79 g protein / 22 mg P / 58 mg K / 5 mg Na per 100 g; serving 1 × 157 g
- Meal roles (editorial): lunch, dinner

### 🌾 Barley, pearled, cooked (`barley`)
- USDA description: Barley, pearled, cooked
- Release: SR Legacy (April 2018)
- Per 100 g: protein 2.26 g; P 54.0 mg; K 93.0 mg; Na 3.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170285: Barley, pearled, cooked; 2.26 g protein / 54 mg P / 93 mg K / 3 mg Na per 100 g; serving 1 × 157 g
- Meal roles (editorial): lunch, dinner

### 🌾 Bulgur, cooked (`bulgur`)
- USDA description: Bulgur, cooked
- Release: SR Legacy (April 2018)
- Per 100 g: protein 3.08 g; P 40.0 mg; K 68.0 mg; Na 5.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170287: Bulgur, cooked; 3.08 g protein / 40 mg P / 68 mg K / 5 mg Na per 100 g; serving 1 × 182 g
- Meal roles (editorial): lunch, dinner

### 🍚 Wild rice, cooked (`wild-rice`)
- USDA description: Wild rice, cooked
- Release: SR Legacy (April 2018)
- Per 100 g: protein 3.99 g; P 82.0 mg; K 101.0 mg; Na 3.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168897: Wild rice, cooked; 3.99 g protein / 82 mg P / 101 mg K / 3 mg Na per 100 g; serving 1 × 164 g
- Meal roles (editorial): lunch, dinner

### 🥣 Rolled oats, dry (uncooked) (`oats-dry`)
- USDA description: Cereals, oats, regular and quick, not fortified, dry
- Release: SR Legacy (April 2018)
- Per 100 g: protein 13.15 g; P 410.0 mg; K 362.0 mg; Na 6.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 173904: Cereals, oats, regular and quick, not fortified, dry; 13.15 g protein / 410 mg P / 362 mg K / 6 mg Na per 100 g; serving 0.5 × 81 g
- Meal roles (editorial): breakfast

### 🌾 Quinoa, dry (uncooked) (`quinoa-dry`)
- USDA description: Quinoa, uncooked
- Release: SR Legacy (April 2018)
- Per 100 g: protein 14.12 g; P 457.0 mg; K 563.0 mg; Na 5.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 168874: Quinoa, uncooked; 14.12 g protein / 457 mg P / 563 mg K / 5 mg Na per 100 g; serving 0.25 × 170 g
- Meal roles (editorial): lunch, dinner

### 🫓 Puri (USDA recipe) (`puri`)
- USDA description: Bread, puri
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 6.84 g; P 120.0 mg; K 134.0 mg; Na 170.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707714: Bread, puri; 6.84 g protein / 120 mg P / 134 mg K / 170 mg Na per 100 g; serving 2 × 36 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥣 Upma (USDA recipe) (`upma`)
- USDA description: Upma
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.98 g; P 29.0 mg; K 111.0 mg; Na 98.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709128: Upma; 1.98 g protein / 29 mg P / 111 mg K / 98 mg Na per 100 g; serving 1 × 170 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥞 Pancakes, plain (`pancakes`)
- USDA description: Pancakes, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 7.41 g; P 326.0 mg; K 174.0 mg; Na 508.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708294: Pancakes, NFS; 7.41 g protein / 326 mg P / 174 mg K / 508 mg Na per 100 g; serving 2 × 50 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast

### 🍞 French toast (`french-toast`)
- USDA description: French toast, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 10.36 g; P 148.0 mg; K 135.0 mg; Na 302.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708331: French toast, NFS; 10.36 g protein / 148 mg P / 135 mg K / 302 mg Na per 100 g; serving 2 × 65 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast

### 🧇 Waffle, plain, frozen (`waffle`)
- USDA description: Waffles, plain, frozen, ready-to-heat
- Release: SR Legacy (April 2018)
- Per 100 g: protein 6.47 g; P 361.0 mg; K 125.0 mg; Na 638.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175038: Waffles, plain, frozen, ready-to-heat; 6.47 g protein / 361 mg P / 125 mg K / 638 mg Na per 100 g; serving 2 × 35 g
- Meal roles (editorial): breakfast

### 🍛 Chicken curry with rice (USDA recipe) (`chicken-curry-rice`)
- USDA description: Chicken curry with rice
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 4.96 g; P 64.0 mg; K 182.0 mg; Na 324.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706438: Chicken curry with rice; 4.96 g protein / 64 mg P / 182 mg K / 324 mg Na per 100 g; serving 1 × 200 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍛 Fish curry with rice (USDA recipe) (`fish-curry-rice`)
- USDA description: Fish curry with rice
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 4.03 g; P 71.0 mg; K 179.0 mg; Na 309.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706461: Fish curry with rice; 4.03 g protein / 71 mg P / 179 mg K / 309 mg Na per 100 g; serving 1 × 200 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍛 Beef curry (USDA recipe) (`beef-curry`)
- USDA description: Beef curry
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 7.57 g; P 76.0 mg; K 288.0 mg; Na 359.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706388: Beef curry; 7.57 g protein / 76 mg P / 288 mg K / 359 mg Na per 100 g; serving 1 × 240 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍚 Vegetable biryani (USDA recipe) (`veg-biryani`)
- USDA description: Biryani with vegetables
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.93 g; P 35.0 mg; K 102.0 mg; Na 177.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708985: Biryani with vegetables; 1.93 g protein / 35 mg P / 102 mg K / 177 mg Na per 100 g; serving 1 × 172 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥪 Grilled cheese sandwich, cheddar, on wheat (`grilled-cheese`)
- USDA description: Grilled cheese sandwich, cheddar cheese, on wheat bread
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 14.4 g; P 254.0 mg; K 128.0 mg; Na 536.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2705805: Grilled cheese sandwich, cheddar cheese, on wheat bread; 14.4 g protein / 254 mg P / 128 mg K / 536 mg Na per 100 g; serving 1 × 116 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥪 Peanut butter sandwich, on white bread (`pb-sandwich`)
- USDA description: Peanut butter sandwich, with regular peanut butter, on white bread
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 13.88 g; P 190.0 mg; K 270.0 mg; Na 442.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707550: Peanut butter sandwich, with regular peanut butter, on white bread; 13.88 g protein / 190 mg P / 270 mg K / 442 mg Na per 100 g; serving 1 × 92 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, snack
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥪 Turkey sandwich on wheat (`turkey-sandwich`)
- USDA description: Turkey sandwich on wheat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 13.05 g; P 206.0 mg; K 277.0 mg; Na 619.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706983: Turkey sandwich on wheat; 13.05 g protein / 206 mg P / 277 mg K / 619 mg Na per 100 g; serving 1 × 115 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥪 Tuna salad sandwich on wheat (`tuna-sandwich`)
- USDA description: Tuna salad sandwich on wheat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 10.52 g; P 109.0 mg; K 166.0 mg; Na 425.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707036: Tuna salad sandwich on wheat; 10.52 g protein / 109 mg P / 166 mg K / 425 mg Na per 100 g; serving 1 × 180 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥪 Chicken salad sandwich on wheat (`chicken-salad-sandwich`)
- USDA description: Chicken salad sandwich on wheat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 13.08 g; P 143.0 mg; K 201.0 mg; Na 469.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706991: Chicken salad sandwich on wheat; 13.08 g protein / 143 mg P / 201 mg K / 469 mg Na per 100 g; serving 1 × 180 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🥪 Egg salad sandwich on wheat (`egg-salad-sandwich`)
- USDA description: Egg salad sandwich on wheat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 10.64 g; P 150.0 mg; K 133.0 mg; Na 399.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707281: Egg salad sandwich on wheat; 10.64 g protein / 150 mg P / 133 mg K / 399 mg Na per 100 g; serving 1 × 180 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🧀 Macaroni and cheese, box mix, prepared (`mac-cheese`)
- USDA description: Macaroni and cheese, box mix with cheese sauce, prepared
- Release: SR Legacy (April 2018)
- Per 100 g: protein 6.68 g; P 234.0 mg; K 80.0 mg; Na 460.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 169770: Macaroni and cheese, box mix with cheese sauce, prepared; 6.68 g protein / 234 mg P / 80 mg K / 460 mg Na per 100 g; serving 1 × 189 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🍝 Lasagna with meat (USDA recipe) (`lasagna-meat`)
- USDA description: Lasagna with meat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 7.45 g; P 115.0 mg; K 207.0 mg; Na 390.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708750: Lasagna with meat; 7.45 g protein / 115 mg P / 207 mg K / 390 mg Na per 100 g; serving 1 × 206 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🫓 Cheese quesadilla (`quesadilla-cheese`)
- USDA description: Quesadilla, cheese only
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 13.36 g; P 291.0 mg; K 107.0 mg; Na 676.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708591: Quesadilla, cheese only; 13.36 g protein / 291 mg P / 107 mg K / 676 mg Na per 100 g; serving 1 × 120 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍗 Chicken nuggets (`chicken-nuggets`)
- USDA description: Chicken nuggets, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 15.92 g; P 272.0 mg; K 251.0 mg; Na 594.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706092: Chicken nuggets, NFS; 15.92 g protein / 272 mg P / 251 mg K / 594 mg Na per 100 g; serving 6 × 16 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍗 Chicken tenders, breaded (`chicken-tenders`)
- USDA description: Chicken tenders or strips, breaded, from other sources
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 17.84 g; P 257.0 mg; K 345.0 mg; Na 696.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706103: Chicken tenders or strips, breaded, from other sources; 17.84 g protein / 257 mg P / 345 mg K / 696 mg Na per 100 g; serving 3 × 50 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍲 Beef stew (USDA recipe) (`beef-stew`)
- USDA description: Stew, beef
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 8.76 g; P 85.0 mg; K 254.0 mg; Na 307.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2706592: Stew, beef; 8.76 g protein / 85 mg P / 254 mg K / 307 mg Na per 100 g; serving 1 × 255 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🌶️ Chili with beans, canned (`chili-beans`)
- USDA description: Chili with beans, canned
- Release: SR Legacy (April 2018)
- Per 100 g: protein 6.12 g; P 154.0 mg; K 365.0 mg; Na 423.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 175207: Chili with beans, canned; 6.12 g protein / 154 mg P / 365 mg K / 423 mg Na per 100 g; serving 1 × 256 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🌮 Chicken taco with cheese, corn tortilla (`taco-chicken`)
- USDA description: Taco, corn tortilla, chicken, cheese
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 16.23 g; P 237.0 mg; K 210.0 mg; Na 378.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708519: Taco, corn tortilla, chicken, cheese; 16.23 g protein / 237 mg P / 210 mg K / 378 mg Na per 100 g; serving 1 × 105 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🌯 Beef and cheese burrito (`burrito-beef-cheese`)
- USDA description: Burrito, beef, cheese
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 13.28 g; P 197.0 mg; K 165.0 mg; Na 454.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708535: Burrito, beef, cheese; 13.28 g protein / 197 mg P / 165 mg K / 454 mg Na per 100 g; serving 1 × 190 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- NV: USDA FNDDS standard-recipe / survey value, not a measured restaurant or home recipe. Real dishes vary.

### 🍗 Tandoori chicken (estimate) (`tandoori-chicken`)
- USDA description: Estimate: Bone-in chicken thigh marinated in spiced yogurt and roasted/grilled in a tandoor.
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 19.23 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: 1 chicken thigh, meat only, roasted (USDA portion 116 g) [SR 172388] + 2 tbsp plain whole-milk yogurt (marinade) [SR 171284] + 1 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230] + ½ tsp cumin [SR 170923] + ½ tsp chili powder [SR 171319]; total 157.85 g; estimated 30.3 g protein, 279 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍢 Chicken tikka (estimate) (`chicken-tikka`)
- USDA description: Estimate: Boneless chicken chunks marinated in spiced yogurt, grilled or roasted.
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 24.78 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: 1 cup chopped/diced chicken breast, roasted (USDA portion 140 g) [SR 171477] + 2 tbsp plain whole-milk yogurt (marinade) [SR 171284] + 1 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230] + ½ tsp cumin [SR 170923] + ½ tsp chili powder [SR 171319]; total 181.85 g; estimated 45.1 g protein, 303 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍛 Lamb keema (spiced minced lamb, estimate) (`lamb-keema`)
- USDA description: Estimate: Spiced minced lamb cooked with onion, tomato, ginger, garlic and spices.
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 12.66 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: 3 oz ground lamb, cooked, broiled [SR 172544] + 3 tbsp chopped onion [SR 170000] + about ¼ cup chopped tomato [SR 170457] + 1 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230] + ½ tsp cumin [SR 170923] + ½ tsp coriander seed [SR 170922]; total 176.4 g; estimated 22.3 g protein, 314 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍛 Chicken keema (spiced minced chicken, estimate) (`chicken-keema`)
- USDA description: Estimate: Spiced minced chicken cooked with onion, tomato, ginger, garlic and spices.
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 11.95 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: 3 oz ground chicken, cooked, pan-browned [SR 171117] + 3 tbsp chopped onion [SR 170000] + about ¼ cup chopped tomato [SR 170457] + 1 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230] + ½ tsp cumin [SR 170923] + ½ tsp coriander seed [SR 170922]; total 176.4 g; estimated 21.1 g protein, 234 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍚 Egg biryani (estimate) (`egg-biryani`)
- USDA description: Estimate: Spiced basmati-style rice with boiled eggs. USDA has no basmati record, so cooked long-grain white rice is used.
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 6.08 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: 1 cup cooked white long-grain rice [SR 168878] + 2 large hard-boiled eggs [SR 173424] + 1 tsp oil [SR 172370] + 2 tbsp chopped onion [SR 170000] + ½ tsp cumin [SR 170923]; total 283.5 g; estimated 17.2 g protein, 412 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍳 Masala omelette (estimate) (`masala-omelette`)
- USDA description: Estimate: Masala omelette (estimate)
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 8.05 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: 2 large eggs, raw [SR 171287] + 2 tbsp chopped onion [SR 170000] + about 3 tbsp chopped tomato [SR 170457] + chopped green chili [SR 170497] + 1 tsp oil [SR 172370]; total 164.5 g; estimated 13.2 g protein, 200 kcal
- Meal roles (editorial): breakfast, lunch
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍳 Egg bhurji (spiced scrambled eggs, estimate) (`egg-bhurji`)
- USDA description: Estimate: Egg bhurji (spiced scrambled eggs, estimate)
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 6.9 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: 2 large eggs, scrambled (USDA portion 61 g each) [SR 172187] + 2 tbsp chopped onion [SR 170000] + about 3 tbsp chopped tomato [SR 170457] + chopped green chili [SR 170497] + 1 tsp oil [SR 172370]; total 186.5 g; estimated 12.9 g protein, 239 kcal
- Meal roles (editorial): breakfast, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍛 Egg curry (anda curry, estimate) (`egg-curry`)
- USDA description: Estimate: Egg curry (anda curry, estimate)
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 6.48 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: 2 large hard-boiled eggs [SR 173424] + 4 tbsp chopped onion [SR 170000] + about ⅓ cup chopped tomato [SR 170457] + 2 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230] + ½ tsp chili powder [SR 171319]; total 215.35 g; estimated 14.0 g protein, 271 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍛 Butter chicken (murgh makhani, estimate) (`butter-chicken`)
- USDA description: Estimate: Butter chicken (murgh makhani, estimate)
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 13.52 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: ¾ cup chopped chicken breast, roasted [SR 171477] + about ½ cup tomato [SR 170457] + 3 tbsp chopped onion [SR 170000] + ½ tbsp butter [SR 173410] + 2 tbsp heavy cream [SR 170859] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230]; total 257 g; estimated 34.7 g protein, 358 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍛 Chicken korma (estimate) (`chicken-korma`)
- USDA description: Estimate: Chicken korma (estimate)
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 16.13 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: ¾ cup chopped chicken breast, roasted [SR 171477] + ¼ cup plain whole-milk yogurt [SR 171284] + 4 tbsp chopped onion [SR 170000] + 2 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230]; total 219 g; estimated 35.3 g protein, 311 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍛 Chana masala (chickpea curry, estimate) (`chana-masala`)
- USDA description: Estimate: Chana masala (chickpea curry, estimate)
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 5.7 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: 1 cup chickpeas, cooked, boiled, no salt [SR 173757] + 4 tbsp chopped onion [SR 170000] + about ⅓ cup chopped tomato [SR 170457] + 2 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230] + ½ tsp cumin [SR 170923]; total 279 g; estimated 15.9 g protein, 385 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍛 Rajma masala (kidney bean curry, estimate) (`rajma-masala`)
- USDA description: Estimate: Rajma masala (kidney bean curry, estimate)
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 5.73 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: 1 cup kidney beans, cooked, boiled, no salt [SR 173740] + 4 tbsp chopped onion [SR 170000] + about ⅓ cup chopped tomato [SR 170457] + 2 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230] + ½ tsp cumin [SR 170923]; total 292 g; estimated 16.7 g protein, 341 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🥣 Dal tadka (estimate) (`dal-tadka`)
- USDA description: Estimate: Dal tadka (estimate)
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 7.49 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: 1 cup masoor dal (lentils), cooked, boiled, no salt [SR 172421] + ½ tbsp ghee [FNDDS 2710168] + 2 tbsp chopped onion [SR 170000] + about 2 tbsp chopped tomato [SR 170457] + 1 garlic clove [SR 169230] + ½ tsp cumin [SR 170923]; total 249 g; estimated 18.6 g protein, 311 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🧀 Matar paneer (estimate) (`matar-paneer`)
- USDA description: Estimate: Matar paneer (estimate)
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 7.25 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: 3 oz paneer [FNDDS 2705740] + ½ cup green peas, cooked [SR 170420] + 3 tbsp chopped onion [SR 170000] + about ¼ cup chopped tomato [SR 170457] + 2 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230]; total 259 g; estimated 18.8 g protein, 428 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🧀 Paneer tikka (estimate) (`paneer-tikka`)
- USDA description: Estimate: Paneer tikka (estimate)
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 12.0 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: 3 oz paneer [FNDDS 2705740] + 2 tbsp plain whole-milk yogurt (marinade) [SR 171284] + 1 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + ½ tsp chili powder [SR 171319]; total 122.85 g; estimated 14.7 g protein, 318 kcal
- Meal roles (editorial): lunch, dinner, snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🥞 Besan chilla (chickpea-flour pancake, estimate) (`besan-chilla`)
- USDA description: Estimate: Besan chilla (chickpea-flour pancake, estimate)
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 14.07 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: ½ cup dry besan (chickpea flour) [SR 174288] + 2 tbsp chopped onion [SR 170000] + 1 tsp oil [SR 172370] + chopped green chili [SR 170497]; total 75.5 g; estimated 10.6 g protein, 228 kcal
- Meal roles (editorial): breakfast, snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🥛 Sweet lassi (estimate) (`lassi-sweet`)
- USDA description: Estimate: Sweet lassi (estimate)
- Release: Computed from USDA component records
- Estimated per 100 g of dish: protein 3.47 g (P/K not tracked)
- Card source line: ESTIMATE from USDA ingredients: 1 cup plain whole-milk yogurt [SR 171284]; total 245 g; estimated 8.5 g protein, 149 kcal
- Meal roles (editorial): snack, lunch
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.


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
| chicken-thigh-skin | us | lunch,dinner | 🍗 Chicken thigh, roasted, with skin | 1 thigh with skin, cooked (137 g) | 137 | 31.9 | 295 | 345 | 140 | SR 173625 | NEEDS VERIFICATION |
| chicken-breast-fried | us | lunch,dinner | 🍗 Chicken breast, fried, meat only (no breading listed) | 3 oz cooked | 85 | 28.4 | 210 | 235 | 65 | SR 171078 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| turkey-dark | us | lunch,dinner | 🦃 Turkey, dark meat, roasted | 3 oz cooked | 85 | 23.6 | 180 | 195 | 90 | SR 171091 | NEEDS VERIFICATION |
| ground-turkey-93 | us | lunch,dinner | 🦃 Ground turkey 93% lean, broiled patty | 3 oz cooked patty | 85 | 22.0 | 180 | 210 | 75 | SR 174492 | NEEDS VERIFICATION |
| ground-beef-85 | us | lunch,dinner | 🍔 Ground beef 85% lean, broiled patty | 3 oz cooked patty | 85 | 22.0 | 170 | 270 | 60 | SR 174032 | NEEDS VERIFICATION |
| ground-beef-80 | us | lunch,dinner | 🍔 Ground beef 80% lean, broiled patty | 3 oz cooked patty | 85 | 21.9 | 165 | 260 | 65 | SR 171797 | NEEDS VERIFICATION |
| flank-steak | us | dinner | 🥩 Flank steak, broiled, lean | 3 oz cooked | 85 | 23.7 | 185 | 300 | 50 | SR 174774 | NEEDS VERIFICATION |
| brisket | us | dinner | 🥩 Beef brisket, flat half, braised | 3 oz cooked | 85 | 28.0 | 170 | 225 | 45 | SR 170613 | NEEDS VERIFICATION |
| ribeye | us | dinner | 🥩 Rib eye steak, boneless, broiled | 3 oz cooked | 85 | 21.1 | 140 | 235 | 50 | SR 172164 | NEEDS VERIFICATION |
| bacon | us | breakfast | 🥓 Bacon, cooked (pan-fried) | 3 slices cooked (34.5 g) | 34.5 | 11.7 | 135 | 170 | 580 | SR 168322 | NEEDS VERIFICATION |
| italian-sausage | us | breakfast,dinner | 🌭 Italian pork sausage, cooked | 1 link (87 g) | 87 | 16.0 | 130 | 295 | 695 | SR 174586 | NEEDS VERIFICATION |
| lamb-ground | desinv | lunch,dinner | 🍖 Ground lamb, broiled | 3 oz cooked | 85 | 21.0 | 170 | 290 | 70 | SR 172544 | NEEDS VERIFICATION |
| lamb-chop | desinv | lunch,dinner | 🍖 Lamb chop (USDA survey) | 1 chop (90 g) | 90 | 24.6 | 190 | 315 | 350 | FNDDS 2705906 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| sockeye-salmon | us,desinv | lunch,dinner | 🐟 Sockeye salmon, cooked | 3 oz cooked | 85 | 22.5 | 260 | 370 | 80 | SR 173692 | NEEDS VERIFICATION |
| sockeye-canned | us,desinv | lunch,dinner | 🐟 Sockeye salmon, canned, drained | 3 oz drained | 85 | 20.1 | 285 | 265 | 345 | SR 173693 | NEEDS VERIFICATION |
| chinook-salmon | us,desinv | lunch,dinner | 🐟 Chinook (king) salmon, cooked | 3 oz cooked | 85 | 21.9 | 315 | 430 | 50 | SR 171999 | NEEDS VERIFICATION |
| herring | us,desinv | lunch,dinner | 🐟 Atlantic herring, cooked | 3 oz cooked | 85 | 19.6 | 260 | 355 | 100 | SR 175117 | NEEDS VERIFICATION |
| octopus | us,desinv | lunch,dinner | 🐙 Octopus, cooked | 3 oz cooked | 85 | 25.3 | 235 | 535 | 390 | SR 174249 | NEEDS VERIFICATION |
| squid-fried | us,desinv | lunch,dinner | 🦑 Squid (calamari), fried | 3 oz cooked | 85 | 15.2 | 215 | 235 | 260 | SR 171982 | NEEDS VERIFICATION |
| oysters | us,desinv | lunch,dinner | 🦪 Pacific oysters, cooked | 3 oz cooked | 85 | 16.1 | 205 | 255 | 180 | SR 174250 | NEEDS VERIFICATION |
| crayfish | us,desinv | lunch,dinner | 🦞 Crayfish, cooked | 3 oz cooked | 85 | 14.9 | 205 | 200 | 80 | SR 175170 | NEEDS VERIFICATION |
| deviled-egg | us,veg,desinv | snack,lunch | 🥚 Deviled egg (USDA recipe) | 2 halves = 1 egg (30 g) | 30 | 3.5 | 45 | 35 | 130 | FNDDS 2707181 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| egg-salad | us,veg,desinv | lunch | 🥚 Egg salad, made with mayonnaise (USDA recipe) | ½ cup (111 g) | 111 | 11.4 | 160 | 115 | 420 | FNDDS 2707182 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| american-cheese | us,veg | lunch,snack | 🧀 American cheese, pasteurized process | 1 slice (28 g) | 28 | 5.1 | 180 | 35 | 470 | SR 170853 | NEEDS VERIFICATION |
| monterey-cheese | us,veg | lunch,snack | 🧀 Monterey Jack cheese | 1 oz (28 g) | 28 | 6.9 | 125 | 25 | 170 | SR 170844 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| chocolate-milk | us,veg | breakfast,snack | 🥛 Chocolate milk, reduced fat | 1 cup (250 g) | 250 | 7.5 | 255 | 420 | 165 | SR 170880 | NEEDS VERIFICATION |
| evaporated-milk | us,veg | breakfast,snack | 🥛 Evaporated milk, canned | ½ cup (126 g) | 126 | 8.6 | 255 | 380 | 135 | SR 171276 | NEEDS VERIFICATION |
| milk-powder-nonfat | us,veg | breakfast,snack | 🥛 Nonfat dry milk powder | ¼ cup dry (30 g) | 30 | 10.8 | 290 | 540 | 160 | SR 172195 | NEEDS VERIFICATION |
| chana-saag | desi,veg,desinv | lunch,dinner | 🥬 Chana saag (chickpeas with greens, USDA recipe) | 1 cup prepared (245 g) | 245 | 10.0 | 170 | 1050 | 660 | FNDDS 2709632 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| kidney-beans-rice | us,veg | lunch,dinner | 🍚 Kidney beans (rajma) and white rice (USDA recipe) | 1 cup prepared (170 g) | 170 | 10.0 | 165 | 405 | 390 | FNDDS 2708993 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| black-beans-rice | us,veg | lunch,dinner | 🍚 Black beans and white rice (USDA recipe) | 1 cup prepared (170 g) | 170 | 10.2 | 160 | 360 | 390 | FNDDS 2708994 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| rice-lentils | desi,veg,desinv | lunch,dinner | 🍚 White rice with lentils (USDA recipe) | 1 cup prepared (207 g) | 207 | 11.4 | 220 | 430 | 390 | FNDDS 2709029 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| lentil-curry-rice | desi,veg,desinv | lunch,dinner | 🍛 Lentil curry with rice (USDA recipe) | 1 cup prepared (200 g) | 200 | 6.6 | 130 | 380 | 655 | FNDDS 2707432 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| baked-beans | us,veg | lunch,dinner | 🫘 Baked beans, canned, no salt added | ½ cup (126.5 g) | 126.5 | 6.1 | 130 | 375 | 0 | SR 168128 | NEEDS VERIFICATION |
| pecans | us,veg | snack | 🥜 Pecans | 1 oz (28 g) | 28 | 2.6 | 80 | 115 | 0 | SR 170182 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| mixed-nuts | us,veg | snack | 🥜 Mixed nuts, dry roasted, no salt | 1 oz (28 g) | 28 | 5.5 | 125 | 180 | 0 | SR 170585 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| macadamias | us,veg | snack | 🥜 Macadamia nuts, dry roasted, no salt | 1 oz (28 g) | 28 | 2.2 | 55 | 100 | 0 | SR 170179 | CHOSEN SERVING; See nv; NEEDS VERIFICATION |
| almond-butter | us,veg | breakfast,snack | 🥜 Almond butter, no salt | 2 tbsp (32 g) | 32 | 6.7 | 165 | 240 | 0 | SR 168588 | NEEDS VERIFICATION |
| pasta | us,veg | lunch,dinner | 🍝 Pasta, cooked, no salt | 1 cup cooked (124 g) | 124 | 7.2 | 70 | 55 | 0 | SR 169737 | NEEDS VERIFICATION |
| egg-noodles | us,veg | lunch,dinner | 🍜 Egg noodles, cooked | 1 cup cooked (160 g) | 160 | 7.3 | 120 | 60 | 265 | SR 168919 | NEEDS VERIFICATION |
| white-bread | us,veg | breakfast,lunch | 🍞 White bread | 1 slice (29 g) | 29 | 2.6 | 30 | 35 | 140 | SR 174924 | NEEDS VERIFICATION |
| rye-bread | us,veg | breakfast,lunch | 🍞 Rye bread | 1 slice (32 g) | 32 | 2.7 | 40 | 55 | 195 | SR 172684 | NEEDS VERIFICATION |
| pita | us,veg | lunch,dinner | 🫓 Pita bread, white | 1 large pita (6½ in / 60 g) | 60 | 5.5 | 60 | 70 | 320 | SR 174915 | NEEDS VERIFICATION |
| bagel | us,veg | breakfast | 🥯 Bagel, plain | 1 medium bagel (105 g) | 105 | 11.0 | 100 | 105 | 560 | SR 175049 | NEEDS VERIFICATION |
| english-muffin | us,veg | breakfast | 🥯 English muffin, plain | 1 muffin (57 g) | 57 | 4.4 | 75 | 75 | 265 | SR 175063 | NEEDS VERIFICATION |
| flour-tortilla | us,veg | lunch,dinner | 🫓 Flour tortilla | 1 medium tortilla (45 g) | 45 | 3.7 | 95 | 55 | 315 | FNDDS 2707824 | STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| corn-tortilla | us,veg | lunch,dinner | 🫓 Corn tortilla | 2 medium tortillas (56 g) | 56 | 3.2 | 175 | 105 | 25 | FNDDS 2707823 | STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| couscous | us,veg | lunch,dinner | 🌾 Couscous, cooked | 1 cup cooked (157 g) | 157 | 6.0 | 35 | 90 | 10 | SR 169700 | NEEDS VERIFICATION |
| barley | us,veg | lunch,dinner | 🌾 Barley, pearled, cooked | 1 cup cooked (157 g) | 157 | 3.5 | 85 | 145 | 0 | SR 170285 | NEEDS VERIFICATION |
| bulgur | us,veg | lunch,dinner | 🌾 Bulgur, cooked | 1 cup cooked (182 g) | 182 | 5.6 | 75 | 125 | 10 | SR 170287 | NEEDS VERIFICATION |
| wild-rice | us,veg | lunch,dinner | 🍚 Wild rice, cooked | 1 cup cooked (164 g) | 164 | 6.5 | 135 | 165 | 0 | SR 168897 | NEEDS VERIFICATION |
| oats-dry | us,veg | breakfast | 🥣 Rolled oats, dry (uncooked) | ½ cup dry (40.5 g) | 40.5 | 5.3 | 165 | 145 | 0 | SR 173904 | NEEDS VERIFICATION |
| quinoa-dry | us,veg | lunch,dinner | 🌾 Quinoa, dry (uncooked) | ¼ cup dry (42.5 g) | 42.5 | 6.0 | 195 | 240 | 0 | SR 168874 | NEEDS VERIFICATION |
| puri | desi,veg,desinv | lunch,dinner | 🫓 Puri (USDA recipe) | 2 puris (72 g) | 72 | 4.9 | 85 | 95 | 120 | FNDDS 2707714 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| upma | desi,veg,desinv | breakfast | 🥣 Upma (USDA recipe) | 1 cup prepared (170 g) | 170 | 3.4 | 50 | 190 | 165 | FNDDS 2709128 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| pancakes | us,veg | breakfast | 🥞 Pancakes, plain | 2 medium pancakes (100 g) | 100 | 7.4 | 325 | 175 | 510 | FNDDS 2708294 | STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| french-toast | us,veg | breakfast | 🍞 French toast | 2 slices (130 g) | 130 | 13.5 | 190 | 175 | 395 | FNDDS 2708331 | STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| waffle | us,veg | breakfast | 🧇 Waffle, plain, frozen | 2 waffles (70 g) | 70 | 4.5 | 255 | 90 | 445 | SR 175038 | NEEDS VERIFICATION |
| chicken-curry-rice | desinv | lunch,dinner | 🍛 Chicken curry with rice (USDA recipe) | 1 cup (200 g) | 200 | 9.9 | 130 | 365 | 650 | FNDDS 2706438 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| fish-curry-rice | desinv | lunch,dinner | 🍛 Fish curry with rice (USDA recipe) | 1 cup (200 g) | 200 | 8.1 | 140 | 360 | 620 | FNDDS 2706461 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| beef-curry | us | lunch,dinner | 🍛 Beef curry (USDA recipe) | 1 cup (240 g) | 240 | 18.2 | 180 | 690 | 860 | FNDDS 2706388 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| veg-biryani | desi,veg,desinv | lunch,dinner | 🍚 Vegetable biryani (USDA recipe) | 1 cup (172 g) | 172 | 3.3 | 60 | 175 | 305 | FNDDS 2708985 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| grilled-cheese | us,veg | lunch | 🥪 Grilled cheese sandwich, cheddar, on wheat | 1 sandwich (116 g) | 116 | 16.7 | 295 | 150 | 620 | FNDDS 2705805 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| pb-sandwich | us,veg | lunch,snack | 🥪 Peanut butter sandwich, on white bread | 1 sandwich (92 g) | 92 | 12.8 | 175 | 250 | 405 | FNDDS 2707550 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| turkey-sandwich | us | lunch | 🥪 Turkey sandwich on wheat | 1 regular sandwich (115 g) | 115 | 15.0 | 235 | 320 | 710 | FNDDS 2706983 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| tuna-sandwich | us | lunch | 🥪 Tuna salad sandwich on wheat | 1 regular sandwich (180 g) | 180 | 18.9 | 195 | 300 | 765 | FNDDS 2707036 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| chicken-salad-sandwich | us | lunch | 🥪 Chicken salad sandwich on wheat | 1 regular sandwich (180 g) | 180 | 23.5 | 255 | 360 | 845 | FNDDS 2706991 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| egg-salad-sandwich | us,veg | lunch | 🥪 Egg salad sandwich on wheat | 1 regular sandwich (180 g) | 180 | 19.2 | 270 | 240 | 720 | FNDDS 2707281 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| mac-cheese | us,veg | lunch,dinner | 🧀 Macaroni and cheese, box mix, prepared | 1 cup (189 g) | 189 | 12.6 | 440 | 150 | 870 | SR 169770 | STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| lasagna-meat | us | dinner | 🍝 Lasagna with meat (USDA recipe) | 1 piece (206 g) | 206 | 15.3 | 235 | 425 | 805 | FNDDS 2708750 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| quesadilla-cheese | us,veg | lunch,dinner | 🫓 Cheese quesadilla | 1 quesadilla (120 g) | 120 | 16.0 | 350 | 130 | 810 | FNDDS 2708591 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| chicken-nuggets | us | lunch,dinner | 🍗 Chicken nuggets | 6 nuggets (96 g) | 96 | 15.3 | 260 | 240 | 570 | FNDDS 2706092 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| chicken-tenders | us | lunch,dinner | 🍗 Chicken tenders, breaded | 3 tenders (150 g) | 150 | 26.8 | 385 | 520 | 1050 | FNDDS 2706103 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| beef-stew | us | dinner | 🍲 Beef stew (USDA recipe) | 1 cup (255 g) | 255 | 22.3 | 215 | 650 | 785 | FNDDS 2706592 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| chili-beans | us | lunch,dinner | 🌶️ Chili with beans, canned | 1 cup (256 g) | 256 | 15.7 | 395 | 935 | 1075 | SR 175207 | STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| taco-chicken | us | lunch,dinner | 🌮 Chicken taco with cheese, corn tortilla | 1 small/regular taco (105 g) | 105 | 17.0 | 250 | 220 | 395 | FNDDS 2708519 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| burrito-beef-cheese | us | lunch,dinner | 🌯 Beef and cheese burrito | 1 small/regular burrito (190 g) | 190 | 25.2 | 375 | 315 | 865 | FNDDS 2708535 | STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| tandoori-chicken | desinv | lunch,dinner | 🍗 Tandoori chicken (estimate) | 1 thigh, meat only (116 g cooked) + yogurt marinade & 1 tsp oil | 157.85 | 30.3 | 310 | 425 | 180 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| chicken-tikka | desinv | lunch,dinner | 🍢 Chicken tikka (estimate) | 1 cup boneless chunks (140 g cooked breast) + yogurt marinade & 1 tsp oil | 181.85 | 45.1 | 360 | 470 | 160 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| lamb-keema | desinv | lunch,dinner | 🍛 Lamb keema (spiced minced lamb, estimate) | 1 serving: 3 oz (85 g) cooked ground lamb + onion, tomato & 1 tsp oil (≈174 g) | 176.4 | 22.3 | 205 | 500 | 75 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| chicken-keema | desinv | lunch,dinner | 🍛 Chicken keema (spiced minced chicken, estimate) | 1 serving: 3 oz (85 g) cooked ground chicken + onion, tomato & 1 tsp oil (≈174 g) | 176.4 | 21.1 | 235 | 785 | 70 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| egg-biryani | desinv,veg | lunch,dinner | 🍚 Egg biryani (estimate) | 1 plate: 1 cup cooked rice (158 g) + 2 hard-boiled eggs + 1 tsp oil & spices | 283.5 | 17.2 | 250 | 230 | 130 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| masala-omelette | desinv,veg | breakfast,lunch | 🍳 Masala omelette (estimate) | 2-egg omelette with onion, tomato, green chili & 1 tsp oil (≈165 g) | 164.5 | 13.2 | 215 | 270 | 145 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| egg-bhurji | desinv,veg | breakfast,dinner | 🍳 Egg bhurji (spiced scrambled eggs, estimate) | 2 eggs scrambled with onion, tomato, green chili & 1 tsp oil (≈187 g) | 186.5 | 12.9 | 220 | 295 | 180 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| egg-curry | desinv,veg | lunch,dinner | 🍛 Egg curry (anda curry, estimate) | 2 hard-boiled eggs in onion-tomato gravy, 1 serving (≈219 g) | 215.35 | 14.0 | 205 | 375 | 170 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| butter-chicken | desinv | lunch,dinner | 🍛 Butter chicken (murgh makhani, estimate) | 1 cup: ¾ cup (105 g) cooked chicken in tomato-butter-cream gravy (≈254 g) | 257 | 34.7 | 290 | 555 | 135 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| chicken-korma | desinv | lunch,dinner | 🍛 Chicken korma (estimate) | 1 cup: ¾ cup (105 g) cooked chicken in yogurt-onion gravy (≈229 g) | 219 | 35.3 | 315 | 440 | 110 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| chana-masala | desi,veg,desinv | lunch,dinner | 🍛 Chana masala (chickpea curry, estimate) | 1 cup cooked chickpeas + onion-tomato masala & 2 tsp oil (≈269 g) | 279 | 15.9 | 310 | 715 | 20 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| rajma-masala | desi,veg,desinv | lunch,dinner | 🍛 Rajma masala (kidney bean curry, estimate) | 1 cup cooked kidney beans + onion-tomato masala & 2 tsp oil (≈282 g) | 292 | 16.7 | 280 | 955 | 10 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| dal-tadka | desi,veg,desinv | lunch,dinner | 🥣 Dal tadka (estimate) | 1 cup cooked masoor dal + tadka of 1 tsp ghee, onion & spices (≈226 g) | 249 | 18.6 | 375 | 835 | 10 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| matar-paneer | desi,veg,desinv | lunch,dinner | 🧀 Matar paneer (estimate) | 1 cup: paneer + cooked green peas in onion-tomato gravy (≈255 g) | 259 | 18.8 | 535 | 1025 | 165 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| paneer-tikka | desi,veg,desinv | lunch,dinner,snack | 🧀 Paneer tikka (estimate) | 3 oz (85 g) paneer cubes + yogurt marinade & 1 tsp oil (≈120 g) | 122.85 | 14.7 | 450 | 700 | 210 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| besan-chilla | desi,veg,desinv | breakfast,snack | 🥞 Besan chilla (chickpea-flour pancake, estimate) | 2 chillas: ½ cup (46 g) dry besan + onion & 1 tsp oil (≈71 g, plus water) | 75.5 | 10.6 | 155 | 435 | 30 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| lassi-sweet | desi,veg,desinv | snack,lunch | 🥛 Sweet lassi (estimate) | 1 glass: 1 cup (245 g) plain whole-milk yogurt + water & sugar (sugar not counted) | 245 | 8.5 | 235 | 380 | 115 | ESTIMATE (USDA components) | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |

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


## Dec 27 2026: food database expansion, estimated dishes, cooked/uncooked labels, brighter UI + plate congratulations — NEEDS DR D SIGN-OFF

Dr D asked (Dec 27 call) for: 5 estimated Desi dishes (tandoori chicken, chicken tikka, keema, egg biryani, masala omelette); explicit cooked/uncooked labels on every dal; a brighter palette and a plate-completion congratulations moment; and a broad expansion of the food database across all 4 diets. `DRAFT = true` stays on. Nothing merged to `main`. Protein math and profile rates are unchanged.

### Totals

| List | Before (Dec 26) | Now |
|---|---:|---:|
| All foods | 256 | **350** |
| Everyday US | 228 | **295** |
| Vegetarian | 172 | **236** (Dec 27 count; now **226** after the Dec 28 vegetarian audit removed 10 meat/poultry/fish items, see below) |
| Desi vegetarian | 132 | **145** |
| Desi non-veg | 210 | **247** |

New foods: **94** = **77 USDA records** + **17 estimated dishes**. All 256 earlier foods are kept; only display labels changed on the dal/legume/grain entries listed below (grams and nutrients unchanged, checked by script).

Calories below are per serving, for review only. *(Updated Dec 28 2026: since the Day Plan & Results screen was added, the app shows calorie totals for the plate, a calorie allowance and deficit/surplus; estimated dishes also show "Estimated from USDA ingredients · ≈N kcal" on the card.)* Potassium and phosphorus are not tracked or shown.

### New USDA foods (77), verified against `/workspace/pp-db-work/fdc.sqlite`

| ID | Food | FDC ID | USDA description | Serving | g | Protein g | Sodium mg | Calories kcal | Sets |
|---|---|---|---|---|---:|---:|---:|---:|---|
| chicken-thigh-skin | 🍗 Chicken thigh, roasted, with skin | SR 173625 | Chicken, broilers or fryers, thigh, meat and skin, cooked, roasted | 1 thigh with skin, cooked (137 g) | 137 | 31.9 | 140 | 318 | us |
| chicken-breast-fried | 🍗 Chicken breast, fried, meat only (no breading listed) | SR 171078 | Chicken, broilers or fryers, breast, meat only, cooked, fried | 3 oz cooked | 85 | 28.4 | 65 | 159 | us |
| turkey-dark | 🦃 Turkey, dark meat, roasted | SR 171091 | Turkey, whole, dark meat, cooked, roasted | 3 oz cooked | 85 | 23.6 | 90 | 147 | us |
| ground-turkey-93 | 🦃 Ground turkey 93% lean, broiled patty | SR 174492 | Turkey, ground, 93% lean, 7% fat, patties, broiled | 3 oz cooked patty | 85 | 22.0 | 75 | 176 | us |
| ground-beef-85 | 🍔 Ground beef 85% lean, broiled patty | SR 174032 | Beef, ground, 85% lean meat / 15% fat, patty, cooked, broiled | 3 oz cooked patty | 85 | 22.0 | 60 | 212 | us |
| ground-beef-80 | 🍔 Ground beef 80% lean, broiled patty | SR 171797 | Beef, ground, 80% lean meat / 20% fat, patty, cooked, broiled | 3 oz cooked patty | 85 | 21.9 | 65 | 230 | us |
| flank-steak | 🥩 Flank steak, broiled, lean | SR 174774 | Beef, flank, steak, separable lean only, trimmed to 0" fat, all grades, cooked, broiled | 3 oz cooked | 85 | 23.7 | 50 | 158 | us |
| brisket | 🥩 Beef brisket, flat half, braised | SR 170613 | Beef, brisket, flat half, separable lean and fat, trimmed to 0" fat, all grades, cooked, braised | 3 oz cooked | 85 | 28.0 | 45 | 181 | us |
| ribeye | 🥩 Rib eye steak, boneless, broiled | SR 172164 | Beef, rib eye steak, boneless, lip off, separable lean and fat, trimmed to 0" fat, all grades, cooked, grilled | 3 oz cooked | 85 | 21.1 | 50 | 230 | us |
| bacon | 🥓 Bacon, cooked (pan-fried) | SR 168322 | Pork, cured, bacon, pre-sliced, cooked, pan-fried | 3 slices cooked (34.5 g) | 34.5 | 11.7 | 580 | 161 | us |
| italian-sausage | 🌭 Italian pork sausage, cooked | SR 174586 | Sausage, Italian, pork, mild, cooked, pan-fried | 1 link (87 g) | 87 | 16.0 | 695 | 282 | us |
| lamb-ground | 🍖 Ground lamb, broiled | SR 172544 | Lamb, ground, cooked, broiled | 3 oz cooked | 85 | 21.0 | 70 | 241 | desinv |
| lamb-chop | 🍖 Lamb chop (USDA survey) | FNDDS 2705906 | Lamb, chop | 1 chop (90 g) | 90 | 24.6 | 350 | 238 | desinv |
| sockeye-salmon | 🐟 Sockeye salmon, cooked | SR 173692 | Fish, salmon, sockeye, cooked, dry heat | 3 oz cooked | 85 | 22.5 | 80 | 133 | us,desinv |
| sockeye-canned | 🐟 Sockeye salmon, canned, drained | SR 173693 | Fish, salmon, sockeye, canned, drained solids | 3 oz drained | 85 | 20.1 | 345 | 142 | us,desinv |
| chinook-salmon | 🐟 Chinook (king) salmon, cooked | SR 171999 | Fish, salmon, chinook, cooked, dry heat | 3 oz cooked | 85 | 21.9 | 50 | 196 | us,desinv |
| herring | 🐟 Atlantic herring, cooked | SR 175117 | Fish, herring, Atlantic, cooked, dry heat | 3 oz cooked | 85 | 19.6 | 100 | 173 | us,desinv |
| octopus | 🐙 Octopus, cooked | SR 174249 | Mollusks, octopus, common, cooked, moist heat | 3 oz cooked | 85 | 25.3 | 390 | 139 | us,desinv |
| squid-fried | 🦑 Squid (calamari), fried | SR 171982 | Mollusks, squid, mixed species, cooked, fried | 3 oz cooked | 85 | 15.2 | 260 | 149 | us,desinv |
| oysters | 🦪 Pacific oysters, cooked | SR 174250 | Mollusks, oyster, Pacific, cooked, moist heat | 3 oz cooked | 85 | 16.1 | 180 | 139 | us,desinv |
| crayfish | 🦞 Crayfish, cooked | SR 175170 | Crustaceans, crayfish, mixed species, farmed, cooked, moist heat | 3 oz cooked | 85 | 14.9 | 80 | 74 | us,desinv |
| deviled-egg | 🥚 Deviled egg (USDA recipe) | FNDDS 2707181 | Egg, deviled | 2 halves = 1 egg (30 g) | 30 | 3.5 | 130 | 59 | us,veg,desinv |
| egg-salad | 🥚 Egg salad, made with mayonnaise (USDA recipe) | FNDDS 2707182 | Egg salad, made with mayonnaise | ½ cup (111 g) | 111 | 11.4 | 420 | 285 | us,veg,desinv |
| american-cheese | 🧀 American cheese, pasteurized process | SR 170853 | Cheese, pasteurized process, American, fortified with vitamin D | 1 slice (28 g) | 28 | 5.1 | 470 | 102 | us,veg |
| monterey-cheese | 🧀 Monterey Jack cheese | SR 170844 | Cheese, monterey | 1 oz (28 g) | 28 | 6.9 | 170 | 104 | us,veg |
| chocolate-milk | 🥛 Chocolate milk, reduced fat | SR 170880 | Milk, chocolate, fluid, commercial, reduced fat, with added vitamin A and vitamin D | 1 cup (250 g) | 250 | 7.5 | 165 | 190 | us,veg |
| evaporated-milk | 🥛 Evaporated milk, canned | SR 171276 | Milk, canned, evaporated, with added vitamin D and without added vitamin A | ½ cup (126 g) | 126 | 8.6 | 135 | 169 | us,veg |
| milk-powder-nonfat | 🥛 Nonfat dry milk powder | SR 172195 | Milk, dry, nonfat, regular, with added vitamin A and vitamin D | ¼ cup dry (30 g) | 30 | 10.8 | 160 | 109 | us,veg |
| chana-saag | 🥬 Chana saag (chickpeas with greens, USDA recipe) | FNDDS 2709632 | Channa Saag | 1 cup prepared (245 g) | 245 | 10.0 | 660 | 218 | desi,veg,desinv |
| kidney-beans-rice | 🍚 Kidney beans (rajma) and white rice (USDA recipe) | FNDDS 2708993 | Kidney beans and white rice | 1 cup prepared (170 g) | 170 | 10.0 | 390 | 269 | us,veg |
| black-beans-rice | 🍚 Black beans and white rice (USDA recipe) | FNDDS 2708994 | Black beans and white rice | 1 cup prepared (170 g) | 170 | 10.2 | 390 | 272 | us,veg |
| rice-lentils | 🍚 White rice with lentils (USDA recipe) | FNDDS 2709029 | Rice, white, with lentils, NS as to fat | 1 cup prepared (207 g) | 207 | 11.4 | 390 | 310 | desi,veg,desinv |
| lentil-curry-rice | 🍛 Lentil curry with rice (USDA recipe) | FNDDS 2707432 | Lentil curry with rice | 1 cup prepared (200 g) | 200 | 6.6 | 655 | 236 | desi,veg,desinv |
| baked-beans | 🫘 Baked beans, canned, no salt added | SR 168128 | Beans, baked, canned, no salt added | ½ cup (126.5 g) | 126.5 | 6.1 | 0 | 133 | us,veg |
| pecans | 🥜 Pecans | SR 170182 | Nuts, pecans | 1 oz (28 g) | 28 | 2.6 | 0 | 193 | us,veg |
| mixed-nuts | 🥜 Mixed nuts, dry roasted, no salt | SR 170585 | Nuts, mixed nuts, dry roasted, with peanuts, without salt added | 1 oz (28 g) | 28 | 5.5 | 0 | 170 | us,veg |
| macadamias | 🥜 Macadamia nuts, dry roasted, no salt | SR 170179 | Nuts, macadamia nuts, dry roasted, without salt added | 1 oz (28 g) | 28 | 2.2 | 0 | 201 | us,veg |
| almond-butter | 🥜 Almond butter, no salt | SR 168588 | Nuts, almond butter, plain, without salt added | 2 tbsp (32 g) | 32 | 6.7 | 0 | 196 | us,veg |
| pasta | 🍝 Pasta, cooked, no salt | SR 169737 | Pasta, cooked, enriched, without added salt | 1 cup cooked (124 g) | 124 | 7.2 | 0 | 196 | us,veg |
| egg-noodles | 🍜 Egg noodles, cooked | SR 168919 | Noodles, egg, cooked, enriched, with added salt | 1 cup cooked (160 g) | 160 | 7.3 | 265 | 221 | us,veg |
| white-bread | 🍞 White bread | SR 174924 | Bread, white, commercially prepared (includes soft bread crumbs) | 1 slice (29 g) | 29 | 2.6 | 140 | 77 | us,veg |
| rye-bread | 🍞 Rye bread | SR 172684 | Bread, rye | 1 slice (32 g) | 32 | 2.7 | 195 | 83 | us,veg |
| pita | 🫓 Pita bread, white | SR 174915 | Bread, pita, white, enriched | 1 large pita (6½ in / 60 g) | 60 | 5.5 | 320 | 165 | us,veg |
| bagel | 🥯 Bagel, plain | SR 175049 | Bagels, plain, enriched, without calcium propionate (includes onion, poppy, sesame) | 1 medium bagel (105 g) | 105 | 11.0 | 560 | 289 | us,veg |
| english-muffin | 🥯 English muffin, plain | SR 175063 | English muffins, plain, enriched, without calcium propionate(includes sourdough) | 1 muffin (57 g) | 57 | 4.4 | 265 | 134 | us,veg |
| flour-tortilla | 🫓 Flour tortilla | FNDDS 2707824 | Tortilla, flour | 1 medium tortilla (45 g) | 45 | 3.7 | 315 | 138 | us,veg |
| corn-tortilla | 🫓 Corn tortilla | FNDDS 2707823 | Tortilla, corn | 2 medium tortillas (56 g) | 56 | 3.2 | 25 | 122 | us,veg |
| couscous | 🌾 Couscous, cooked | SR 169700 | Couscous, cooked | 1 cup cooked (157 g) | 157 | 6.0 | 10 | 176 | us,veg |
| barley | 🌾 Barley, pearled, cooked | SR 170285 | Barley, pearled, cooked | 1 cup cooked (157 g) | 157 | 3.5 | 0 | 193 | us,veg |
| bulgur | 🌾 Bulgur, cooked | SR 170287 | Bulgur, cooked | 1 cup cooked (182 g) | 182 | 5.6 | 10 | 151 | us,veg |
| wild-rice | 🍚 Wild rice, cooked | SR 168897 | Wild rice, cooked | 1 cup cooked (164 g) | 164 | 6.5 | 0 | 166 | us,veg |
| oats-dry | 🥣 Rolled oats, dry (uncooked) | SR 173904 | Cereals, oats, regular and quick, not fortified, dry | ½ cup dry (40.5 g) | 40.5 | 5.3 | 0 | 153 | us,veg |
| quinoa-dry | 🌾 Quinoa, dry (uncooked) | SR 168874 | Quinoa, uncooked | ¼ cup dry (42.5 g) | 42.5 | 6.0 | 0 | 156 | us,veg |
| puri | 🫓 Puri (USDA recipe) | FNDDS 2707714 | Bread, puri | 2 puris (72 g) | 72 | 4.9 | 120 | 294 | desi,veg,desinv |
| upma | 🥣 Upma (USDA recipe) | FNDDS 2709128 | Upma | 1 cup prepared (170 g) | 170 | 3.4 | 165 | 148 | desi,veg,desinv |
| pancakes | 🥞 Pancakes, plain | FNDDS 2708294 | Pancakes, NFS | 2 medium pancakes (100 g) | 100 | 7.4 | 510 | 282 | us,veg |
| french-toast | 🍞 French toast | FNDDS 2708331 | French toast, NFS | 2 slices (130 g) | 130 | 13.5 | 395 | 355 | us,veg |
| waffle | 🧇 Waffle, plain, frozen | SR 175038 | Waffles, plain, frozen, ready-to-heat | 2 waffles (70 g) | 70 | 4.5 | 445 | 200 | us,veg |
| chicken-curry-rice | 🍛 Chicken curry with rice (USDA recipe) | FNDDS 2706438 | Chicken curry with rice | 1 cup (200 g) | 200 | 9.9 | 650 | 232 | desinv |
| fish-curry-rice | 🍛 Fish curry with rice (USDA recipe) | FNDDS 2706461 | Fish curry with rice | 1 cup (200 g) | 200 | 8.1 | 620 | 214 | desinv |
| beef-curry | 🍛 Beef curry (USDA recipe) | FNDDS 2706388 | Beef curry | 1 cup (240 g) | 240 | 18.2 | 860 | 271 | us |
| veg-biryani | 🍚 Vegetable biryani (USDA recipe) | FNDDS 2708985 | Biryani with vegetables | 1 cup (172 g) | 172 | 3.3 | 305 | 187 | desi,veg,desinv |
| grilled-cheese | 🥪 Grilled cheese sandwich, cheddar, on wheat | FNDDS 2705805 | Grilled cheese sandwich, cheddar cheese, on wheat bread | 1 sandwich (116 g) | 116 | 16.7 | 620 | 425 | us,veg |
| pb-sandwich | 🥪 Peanut butter sandwich, on white bread | FNDDS 2707550 | Peanut butter sandwich, with regular peanut butter, on white bread | 1 sandwich (92 g) | 92 | 12.8 | 405 | 351 | us,veg |
| turkey-sandwich | 🥪 Turkey sandwich on wheat | FNDDS 2706983 | Turkey sandwich on wheat | 1 regular sandwich (115 g) | 115 | 15.0 | 710 | 215 | us |
| tuna-sandwich | 🥪 Tuna salad sandwich on wheat | FNDDS 2707036 | Tuna salad sandwich on wheat | 1 regular sandwich (180 g) | 180 | 18.9 | 765 | 391 | us |
| chicken-salad-sandwich | 🥪 Chicken salad sandwich on wheat | FNDDS 2706991 | Chicken salad sandwich on wheat | 1 regular sandwich (180 g) | 180 | 23.5 | 845 | 441 | us |
| egg-salad-sandwich | 🥪 Egg salad sandwich on wheat | FNDDS 2707281 | Egg salad sandwich on wheat | 1 regular sandwich (180 g) | 180 | 19.2 | 720 | 466 | us,veg |
| mac-cheese | 🧀 Macaroni and cheese, box mix, prepared | SR 169770 | Macaroni and cheese, box mix with cheese sauce, prepared | 1 cup (189 g) | 189 | 12.6 | 870 | 310 | us,veg |
| lasagna-meat | 🍝 Lasagna with meat (USDA recipe) | FNDDS 2708750 | Lasagna with meat | 1 piece (206 g) | 206 | 15.3 | 805 | 286 | us |
| quesadilla-cheese | 🫓 Cheese quesadilla | FNDDS 2708591 | Quesadilla, cheese only | 1 quesadilla (120 g) | 120 | 16.0 | 810 | 379 | us,veg |
| chicken-nuggets | 🍗 Chicken nuggets | FNDDS 2706092 | Chicken nuggets, NFS | 6 nuggets (96 g) | 96 | 15.3 | 570 | 295 | us |
| chicken-tenders | 🍗 Chicken tenders, breaded | FNDDS 2706103 | Chicken tenders or strips, breaded, from other sources | 3 tenders (150 g) | 150 | 26.8 | 1050 | 393 | us |
| beef-stew | 🍲 Beef stew (USDA recipe) | FNDDS 2706592 | Stew, beef | 1 cup (255 g) | 255 | 22.3 | 785 | 273 | us |
| chili-beans | 🌶️ Chili with beans, canned | SR 175207 | Chili with beans, canned | 1 cup (256 g) | 256 | 15.7 | 1075 | 264 | us |
| taco-chicken | 🌮 Chicken taco with cheese, corn tortilla | FNDDS 2708519 | Taco, corn tortilla, chicken, cheese | 1 small/regular taco (105 g) | 105 | 17.0 | 395 | 222 | us |
| burrito-beef-cheese | 🌯 Beef and cheese burrito | FNDDS 2708535 | Burrito, beef, cheese | 1 small/regular burrito (190 g) | 190 | 25.2 | 865 | 507 | us |

Editorial notes for review:
- Bacon (3 slices), Italian sausage, American cheese, bagel, sandwiches, nuggets/tenders, chili, lasagna, mac & cheese and burritos are high in sodium; they are shown with their USDA sodium on CKD/dialysis profiles, as for existing foods.
- Egg noodles are the USDA "cooked, enriched, with added salt" record (USDA lists no unsalted cooked egg-noodle record).
- Dry entries are labeled dry/uncooked: rolled oats dry, quinoa dry, nonfat dry milk powder.
- Diet placement follows the existing rules: egg dishes join Vegetarian but not Desi vegetarian; fish/seafood join Desi non-veg; beef, pork, turkey and US restaurant items stay on Everyday US only. Please confirm.

### ESTIMATED dishes (17), listed separately for sign-off

No generic USDA record exists for these dishes. Each value is the sum of USDA component ingredients × grams, computed by `tools/build_content.py`. Component grams are chosen typical amounts (listed). Cooking losses, salt added at home, and recipe differences are not modeled. In the app each has an **Estimate** badge and the line "Estimated from USDA ingredients".

| # | ID | Dish | Serving | Total g | Est. protein g | Est. kcal | Sodium mg (review) | Sets |
|---:|---|---|---|---:|---:|---:|---:|---|
| 1 | tandoori-chicken | 🍗 Tandoori chicken (estimate) | 1 thigh, meat only (116 g cooked) + yogurt marinade & 1 tsp oil | 157.85 | 30.3 | 279 | 180 | desinv |
| 2 | chicken-tikka | 🍢 Chicken tikka (estimate) | 1 cup boneless chunks (140 g cooked breast) + yogurt marinade & 1 tsp oil | 181.85 | 45.1 | 303 | 160 | desinv |
| 3 | lamb-keema | 🍛 Lamb keema (spiced minced lamb, estimate) | 1 serving: 3 oz (85 g) cooked ground lamb + onion, tomato & 1 tsp oil (≈174 g) | 176.4 | 22.3 | 314 | 75 | desinv |
| 4 | chicken-keema | 🍛 Chicken keema (spiced minced chicken, estimate) | 1 serving: 3 oz (85 g) cooked ground chicken + onion, tomato & 1 tsp oil (≈174 g) | 176.4 | 21.1 | 234 | 70 | desinv |
| 5 | egg-biryani | 🍚 Egg biryani (estimate) | 1 plate: 1 cup cooked rice (158 g) + 2 hard-boiled eggs + 1 tsp oil & spices | 283.5 | 17.2 | 412 | 130 | desinv,veg |
| 6 | masala-omelette | 🍳 Masala omelette (estimate) | 2-egg omelette with onion, tomato, green chili & 1 tsp oil (≈165 g) | 164.5 | 13.2 | 200 | 145 | desinv,veg |
| 7 | egg-bhurji | 🍳 Egg bhurji (spiced scrambled eggs, estimate) | 2 eggs scrambled with onion, tomato, green chili & 1 tsp oil (≈187 g) | 186.5 | 12.9 | 239 | 180 | desinv,veg |
| 8 | egg-curry | 🍛 Egg curry (anda curry, estimate) | 2 hard-boiled eggs in onion-tomato gravy, 1 serving (≈219 g) | 215.35 | 14.0 | 271 | 170 | desinv,veg |
| 9 | butter-chicken | 🍛 Butter chicken (murgh makhani, estimate) | 1 cup: ¾ cup (105 g) cooked chicken in tomato-butter-cream gravy (≈254 g) | 257 | 34.7 | 358 | 135 | desinv |
| 10 | chicken-korma | 🍛 Chicken korma (estimate) | 1 cup: ¾ cup (105 g) cooked chicken in yogurt-onion gravy (≈229 g) | 219 | 35.3 | 311 | 110 | desinv |
| 11 | chana-masala | 🍛 Chana masala (chickpea curry, estimate) | 1 cup cooked chickpeas + onion-tomato masala & 2 tsp oil (≈269 g) | 279 | 15.9 | 385 | 20 | desi,veg,desinv |
| 12 | rajma-masala | 🍛 Rajma masala (kidney bean curry, estimate) | 1 cup cooked kidney beans + onion-tomato masala & 2 tsp oil (≈282 g) | 292 | 16.7 | 341 | 10 | desi,veg,desinv |
| 13 | dal-tadka | 🥣 Dal tadka (estimate) | 1 cup cooked masoor dal + tadka of 1 tsp ghee, onion & spices (≈226 g) | 249 | 18.6 | 311 | 10 | desi,veg,desinv |
| 14 | matar-paneer | 🧀 Matar paneer (estimate) | 1 cup: paneer + cooked green peas in onion-tomato gravy (≈255 g) | 259 | 18.8 | 428 | 165 | desi,veg,desinv |
| 15 | paneer-tikka | 🧀 Paneer tikka (estimate) | 3 oz (85 g) paneer cubes + yogurt marinade & 1 tsp oil (≈120 g) | 122.85 | 14.7 | 318 | 210 | desi,veg,desinv |
| 16 | besan-chilla | 🥞 Besan chilla (chickpea-flour pancake, estimate) | 2 chillas: ½ cup (46 g) dry besan + onion & 1 tsp oil (≈71 g, plus water) | 75.5 | 10.6 | 228 | 30 | desi,veg,desinv |
| 17 | lassi-sweet | 🥛 Sweet lassi (estimate) | 1 glass: 1 cup (245 g) plain whole-milk yogurt + water & sugar (sugar not counted) | 245 | 8.5 | 149 | 115 | desi,veg,desinv |

Components (USDA per 100 g, contribution per serving):

**🍗 Tandoori chicken (estimate)**: Bone-in chicken thigh marinated in spiced yogurt and roasted/grilled in a tandoor.

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| 1 chicken thigh, meat only, roasted (USDA portion 116 g) | SR 172388: Chicken, broilers or fryers, thigh, meat only, cooked, roasted | 116 | 28.72 | 207.6 | 123.0 |
| 2 tbsp plain whole-milk yogurt (marinade) | SR 171284: Yogurt, plain, whole milk | 30 | 1.04 | 18.3 | 13.8 |
| 1 tsp oil | SR 172370: Oil, vegetable, soybean, refined | 4.5 | 0.00 | 39.8 | 0.0 |
| 1 tsp ginger | SR 169231: Ginger root, raw | 2 | 0.04 | 1.6 | 0.3 |
| 1 garlic clove | SR 169230: Garlic, raw | 3 | 0.19 | 4.5 | 0.5 |
| ½ tsp cumin | SR 170923: Spices, cumin seed | 1 | 0.18 | 3.8 | 1.7 |
| ½ tsp chili powder | SR 171319: Spices, chili powder | 1.35 | 0.18 | 3.8 | 38.7 |
| **Total** | | 157.85 | **30.3** (card 30.3) | **279** | 178 (card 180) |

**🍢 Chicken tikka (estimate)**: Boneless chicken chunks marinated in spiced yogurt, grilled or roasted.

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| 1 cup chopped/diced chicken breast, roasted (USDA portion 140 g) | SR 171477: Chicken, broilers or fryers, breast, meat only, cooked, roasted | 140 | 43.43 | 231.0 | 103.6 |
| 2 tbsp plain whole-milk yogurt (marinade) | SR 171284: Yogurt, plain, whole milk | 30 | 1.04 | 18.3 | 13.8 |
| 1 tsp oil | SR 172370: Oil, vegetable, soybean, refined | 4.5 | 0.00 | 39.8 | 0.0 |
| 1 tsp ginger | SR 169231: Ginger root, raw | 2 | 0.04 | 1.6 | 0.3 |
| 1 garlic clove | SR 169230: Garlic, raw | 3 | 0.19 | 4.5 | 0.5 |
| ½ tsp cumin | SR 170923: Spices, cumin seed | 1 | 0.18 | 3.8 | 1.7 |
| ½ tsp chili powder | SR 171319: Spices, chili powder | 1.35 | 0.18 | 3.8 | 38.7 |
| **Total** | | 181.85 | **45.1** (card 45.1) | **303** | 159 (card 160) |

**🍛 Lamb keema (spiced minced lamb, estimate)**: Spiced minced lamb cooked with onion, tomato, ginger, garlic and spices.

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| 3 oz ground lamb, cooked, broiled | SR 172544: Lamb, ground, cooked, broiled | 85 | 21.04 | 240.6 | 68.8 |
| 3 tbsp chopped onion | SR 170000: Onions, raw | 30 | 0.33 | 12.0 | 1.2 |
| about ¼ cup chopped tomato | SR 170457: Tomatoes, red, ripe, raw, year round average | 50 | 0.44 | 9.0 | 2.5 |
| 1 tsp oil | SR 172370: Oil, vegetable, soybean, refined | 4.5 | 0.00 | 39.8 | 0.0 |
| 1 tsp ginger | SR 169231: Ginger root, raw | 2 | 0.04 | 1.6 | 0.3 |
| 1 garlic clove | SR 169230: Garlic, raw | 3 | 0.19 | 4.5 | 0.5 |
| ½ tsp cumin | SR 170923: Spices, cumin seed | 1 | 0.18 | 3.8 | 1.7 |
| ½ tsp coriander seed | SR 170922: Spices, coriander seed | 0.9 | 0.11 | 2.7 | 0.3 |
| **Total** | | 176.4 | **22.3** (card 22.3) | **314** | 75 (card 75) |

**🍛 Chicken keema (spiced minced chicken, estimate)**: Spiced minced chicken cooked with onion, tomato, ginger, garlic and spices.

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| 3 oz ground chicken, cooked, pan-browned | SR 171117: Chicken, ground, crumbles, cooked, pan-browned | 85 | 19.79 | 160.7 | 63.8 |
| 3 tbsp chopped onion | SR 170000: Onions, raw | 30 | 0.33 | 12.0 | 1.2 |
| about ¼ cup chopped tomato | SR 170457: Tomatoes, red, ripe, raw, year round average | 50 | 0.44 | 9.0 | 2.5 |
| 1 tsp oil | SR 172370: Oil, vegetable, soybean, refined | 4.5 | 0.00 | 39.8 | 0.0 |
| 1 tsp ginger | SR 169231: Ginger root, raw | 2 | 0.04 | 1.6 | 0.3 |
| 1 garlic clove | SR 169230: Garlic, raw | 3 | 0.19 | 4.5 | 0.5 |
| ½ tsp cumin | SR 170923: Spices, cumin seed | 1 | 0.18 | 3.8 | 1.7 |
| ½ tsp coriander seed | SR 170922: Spices, coriander seed | 0.9 | 0.11 | 2.7 | 0.3 |
| **Total** | | 176.4 | **21.1** (card 21.1) | **234** | 70 (card 70) |

**🍚 Egg biryani (estimate)**: Spiced basmati-style rice with boiled eggs. USDA has no basmati record, so cooked long-grain white rice is used.

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| 1 cup cooked white long-grain rice | SR 168878: Rice, white, long-grain, regular, enriched, cooked | 158 | 4.25 | 205.4 | 1.6 |
| 2 large hard-boiled eggs | SR 173424: Egg, whole, cooked, hard-boiled | 100 | 12.58 | 155.0 | 124.0 |
| 1 tsp oil | SR 172370: Oil, vegetable, soybean, refined | 4.5 | 0.00 | 39.8 | 0.0 |
| 2 tbsp chopped onion | SR 170000: Onions, raw | 20 | 0.22 | 8.0 | 0.8 |
| ½ tsp cumin | SR 170923: Spices, cumin seed | 1 | 0.18 | 3.8 | 1.7 |
| **Total** | | 283.5 | **17.2** (card 17.2) | **412** | 128 (card 130) |

**🍳 Masala omelette (estimate)**: Masala omelette (estimate)

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| 2 large eggs, raw | SR 171287: Egg, whole, raw, fresh | 100 | 12.56 | 143.0 | 142.0 |
| 2 tbsp chopped onion | SR 170000: Onions, raw | 20 | 0.22 | 8.0 | 0.8 |
| about 3 tbsp chopped tomato | SR 170457: Tomatoes, red, ripe, raw, year round average | 30 | 0.26 | 5.4 | 1.5 |
| chopped green chili | SR 170497: Peppers, hot chili, green, raw | 10 | 0.20 | 4.0 | 0.7 |
| 1 tsp oil | SR 172370: Oil, vegetable, soybean, refined | 4.5 | 0.00 | 39.8 | 0.0 |
| **Total** | | 164.5 | **13.2** (card 13.2) | **200** | 145 (card 145) |

**🍳 Egg bhurji (spiced scrambled eggs, estimate)**: Egg bhurji (spiced scrambled eggs, estimate)

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| 2 large eggs, scrambled (USDA portion 61 g each) | SR 172187: Egg, whole, cooked, scrambled | 122 | 12.19 | 181.8 | 176.9 |
| 2 tbsp chopped onion | SR 170000: Onions, raw | 20 | 0.22 | 8.0 | 0.8 |
| about 3 tbsp chopped tomato | SR 170457: Tomatoes, red, ripe, raw, year round average | 30 | 0.26 | 5.4 | 1.5 |
| chopped green chili | SR 170497: Peppers, hot chili, green, raw | 10 | 0.20 | 4.0 | 0.7 |
| 1 tsp oil | SR 172370: Oil, vegetable, soybean, refined | 4.5 | 0.00 | 39.8 | 0.0 |
| **Total** | | 186.5 | **12.9** (card 12.9) | **239** | 180 (card 180) |

**🍛 Egg curry (anda curry, estimate)**: Egg curry (anda curry, estimate)

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| 2 large hard-boiled eggs | SR 173424: Egg, whole, cooked, hard-boiled | 100 | 12.58 | 155.0 | 124.0 |
| 4 tbsp chopped onion | SR 170000: Onions, raw | 40 | 0.44 | 16.0 | 1.6 |
| about ⅓ cup chopped tomato | SR 170457: Tomatoes, red, ripe, raw, year round average | 60 | 0.53 | 10.8 | 3.0 |
| 2 tsp oil | SR 172370: Oil, vegetable, soybean, refined | 9 | 0.00 | 79.6 | 0.0 |
| 1 tsp ginger | SR 169231: Ginger root, raw | 2 | 0.04 | 1.6 | 0.3 |
| 1 garlic clove | SR 169230: Garlic, raw | 3 | 0.19 | 4.5 | 0.5 |
| ½ tsp chili powder | SR 171319: Spices, chili powder | 1.35 | 0.18 | 3.8 | 38.7 |
| **Total** | | 215.35 | **14.0** (card 14.0) | **271** | 168 (card 170) |

**🍛 Butter chicken (murgh makhani, estimate)**: Butter chicken (murgh makhani, estimate)

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| ¾ cup chopped chicken breast, roasted | SR 171477: Chicken, broilers or fryers, breast, meat only, cooked, roasted | 105 | 32.57 | 173.2 | 77.7 |
| about ½ cup tomato | SR 170457: Tomatoes, red, ripe, raw, year round average | 80 | 0.70 | 14.4 | 4.0 |
| 3 tbsp chopped onion | SR 170000: Onions, raw | 30 | 0.33 | 12.0 | 1.2 |
| ½ tbsp butter | SR 173410: Butter, salted | 7 | 0.06 | 50.2 | 45.0 |
| 2 tbsp heavy cream | SR 170859: Cream, fluid, heavy whipping | 30 | 0.85 | 102.0 | 8.1 |
| 1 tsp ginger | SR 169231: Ginger root, raw | 2 | 0.04 | 1.6 | 0.3 |
| 1 garlic clove | SR 169230: Garlic, raw | 3 | 0.19 | 4.5 | 0.5 |
| **Total** | | 257 | **34.7** (card 34.7) | **358** | 137 (card 135) |

**🍛 Chicken korma (estimate)**: Chicken korma (estimate)

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| ¾ cup chopped chicken breast, roasted | SR 171477: Chicken, broilers or fryers, breast, meat only, cooked, roasted | 105 | 32.57 | 173.2 | 77.7 |
| ¼ cup plain whole-milk yogurt | SR 171284: Yogurt, plain, whole milk | 60 | 2.08 | 36.6 | 27.6 |
| 4 tbsp chopped onion | SR 170000: Onions, raw | 40 | 0.44 | 16.0 | 1.6 |
| 2 tsp oil | SR 172370: Oil, vegetable, soybean, refined | 9 | 0.00 | 79.6 | 0.0 |
| 1 tsp ginger | SR 169231: Ginger root, raw | 2 | 0.04 | 1.6 | 0.3 |
| 1 garlic clove | SR 169230: Garlic, raw | 3 | 0.19 | 4.5 | 0.5 |
| **Total** | | 219 | **35.3** (card 35.3) | **311** | 108 (card 110) |

**🍛 Chana masala (chickpea curry, estimate)**: Chana masala (chickpea curry, estimate)

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| 1 cup chickpeas, cooked, boiled, no salt | SR 173757: Chickpeas (garbanzo beans, bengal gram), mature seeds, cooked, boiled, without salt | 164 | 14.53 | 269.0 | 11.5 |
| 4 tbsp chopped onion | SR 170000: Onions, raw | 40 | 0.44 | 16.0 | 1.6 |
| about ⅓ cup chopped tomato | SR 170457: Tomatoes, red, ripe, raw, year round average | 60 | 0.53 | 10.8 | 3.0 |
| 2 tsp oil | SR 172370: Oil, vegetable, soybean, refined | 9 | 0.00 | 79.6 | 0.0 |
| 1 tsp ginger | SR 169231: Ginger root, raw | 2 | 0.04 | 1.6 | 0.3 |
| 1 garlic clove | SR 169230: Garlic, raw | 3 | 0.19 | 4.5 | 0.5 |
| ½ tsp cumin | SR 170923: Spices, cumin seed | 1 | 0.18 | 3.8 | 1.7 |
| **Total** | | 279 | **15.9** (card 15.9) | **385** | 19 (card 20) |

**🍛 Rajma masala (kidney bean curry, estimate)**: Rajma masala (kidney bean curry, estimate)

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| 1 cup kidney beans, cooked, boiled, no salt | SR 173740: Beans, kidney, all types, mature seeds, cooked, boiled, without salt | 177 | 15.35 | 224.8 | 1.8 |
| 4 tbsp chopped onion | SR 170000: Onions, raw | 40 | 0.44 | 16.0 | 1.6 |
| about ⅓ cup chopped tomato | SR 170457: Tomatoes, red, ripe, raw, year round average | 60 | 0.53 | 10.8 | 3.0 |
| 2 tsp oil | SR 172370: Oil, vegetable, soybean, refined | 9 | 0.00 | 79.6 | 0.0 |
| 1 tsp ginger | SR 169231: Ginger root, raw | 2 | 0.04 | 1.6 | 0.3 |
| 1 garlic clove | SR 169230: Garlic, raw | 3 | 0.19 | 4.5 | 0.5 |
| ½ tsp cumin | SR 170923: Spices, cumin seed | 1 | 0.18 | 3.8 | 1.7 |
| **Total** | | 292 | **16.7** (card 16.7) | **341** | 9 (card 10) |

**🥣 Dal tadka (estimate)**: Dal tadka (estimate)

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| 1 cup masoor dal (lentils), cooked, boiled, no salt | SR 172421: Lentils, mature seeds, cooked, boiled, without salt | 198 | 17.86 | 229.7 | 4.0 |
| ½ tbsp ghee | FNDDS 2710168: Ghee, clarified butter | 7 | 0.02 | 61.3 | 0.1 |
| 2 tbsp chopped onion | SR 170000: Onions, raw | 20 | 0.22 | 8.0 | 0.8 |
| about 2 tbsp chopped tomato | SR 170457: Tomatoes, red, ripe, raw, year round average | 20 | 0.18 | 3.6 | 1.0 |
| 1 garlic clove | SR 169230: Garlic, raw | 3 | 0.19 | 4.5 | 0.5 |
| ½ tsp cumin | SR 170923: Spices, cumin seed | 1 | 0.18 | 3.8 | 1.7 |
| **Total** | | 249 | **18.6** (card 18.6) | **311** | 8 (card 10) |

**🧀 Matar paneer (estimate)**: Matar paneer (estimate)

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| 3 oz paneer | FNDDS 2705740: Cheese, paneer | 85 | 13.48 | 254.2 | 157.2 |
| ½ cup green peas, cooked | SR 170420: Peas, green, cooked, boiled, drained, without salt | 80 | 4.29 | 67.2 | 2.4 |
| 3 tbsp chopped onion | SR 170000: Onions, raw | 30 | 0.33 | 12.0 | 1.2 |
| about ¼ cup chopped tomato | SR 170457: Tomatoes, red, ripe, raw, year round average | 50 | 0.44 | 9.0 | 2.5 |
| 2 tsp oil | SR 172370: Oil, vegetable, soybean, refined | 9 | 0.00 | 79.6 | 0.0 |
| 1 tsp ginger | SR 169231: Ginger root, raw | 2 | 0.04 | 1.6 | 0.3 |
| 1 garlic clove | SR 169230: Garlic, raw | 3 | 0.19 | 4.5 | 0.5 |
| **Total** | | 259 | **18.8** (card 18.8) | **428** | 164 (card 165) |

**🧀 Paneer tikka (estimate)**: Paneer tikka (estimate)

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| 3 oz paneer | FNDDS 2705740: Cheese, paneer | 85 | 13.48 | 254.2 | 157.2 |
| 2 tbsp plain whole-milk yogurt (marinade) | SR 171284: Yogurt, plain, whole milk | 30 | 1.04 | 18.3 | 13.8 |
| 1 tsp oil | SR 172370: Oil, vegetable, soybean, refined | 4.5 | 0.00 | 39.8 | 0.0 |
| 1 tsp ginger | SR 169231: Ginger root, raw | 2 | 0.04 | 1.6 | 0.3 |
| ½ tsp chili powder | SR 171319: Spices, chili powder | 1.35 | 0.18 | 3.8 | 38.7 |
| **Total** | | 122.85 | **14.7** (card 14.7) | **318** | 210 (card 210) |

**🥞 Besan chilla (chickpea-flour pancake, estimate)**: Besan chilla (chickpea-flour pancake, estimate)

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| ½ cup dry besan (chickpea flour) | SR 174288: Chickpea flour (besan) | 46 | 10.30 | 178.0 | 29.4 |
| 2 tbsp chopped onion | SR 170000: Onions, raw | 20 | 0.22 | 8.0 | 0.8 |
| 1 tsp oil | SR 172370: Oil, vegetable, soybean, refined | 4.5 | 0.00 | 39.8 | 0.0 |
| chopped green chili | SR 170497: Peppers, hot chili, green, raw | 5 | 0.10 | 2.0 | 0.3 |
| **Total** | | 75.5 | **10.6** (card 10.6) | **228** | 31 (card 30) |

**🥛 Sweet lassi (estimate)**: Sweet lassi (estimate)

| Component | USDA record | g | Protein g | kcal | Na mg |
|---|---|---:|---:|---:|---:|
| 1 cup plain whole-milk yogurt | SR 171284: Yogurt, plain, whole milk | 245 | 8.50 | 149.4 | 112.7 |
| **Total** | | 245 | **8.5** (card 8.5) | **149** | 113 (card 115) |

Estimate notes for review:
- Tandoori chicken uses roasted thigh meat only (skin not counted); tikka uses roasted breast. Marinade yogurt is counted in full (some drips off in real cooking).
- Keema: lamb keema is the standard; chicken keema is added as a second option. Salt added in cooking is not included, so estimated sodium is low.
- Egg biryani uses cooked long-grain white rice because USDA has no basmati record. It is an egg dish: on Desi non-veg and Vegetarian, not Desi vegetarian (same as Vegetable omelet). Masala omelette, egg bhurji and egg curry are tagged the same way.
- Lassi: sugar/water added to taste are not counted (sugar adds calories, not protein).
- Besan chilla: water used to make the batter adds weight only.

### Cooked / uncooked labels (dal, legumes, grains)

Each underlying USDA record was checked in sqlite. Only names/serving text changed.

| ID | Name now | Serving now | USDA record | USDA description | Label basis |
|---|---|---|---|---|---|
| black-beans | Black beans, cooked (boiled), no salt | ½ cup cooked (86 g) | SR 173735 | Beans, black, mature seeds, cooked, boiled, without salt | cooked |
| lentils | Masoor dal (lentils), cooked (boiled), no salt | ½ cup cooked (99 g) | SR 172421 | Lentils, mature seeds, cooked, boiled, without salt | cooked |
| chickpeas | Chickpeas (chana), cooked (boiled), no salt | ½ cup cooked (82 g) | SR 173757 | Chickpeas (garbanzo beans, bengal gram), mature seeds, cooked, boiled, without salt | cooked |
| kidney-beans | Rajma (kidney beans), cooked (boiled), no salt | ½ cup cooked (89 g) | SR 173740 | Beans, kidney, all types, mature seeds, cooked, boiled, without salt | cooked |
| moong | Moong dal (whole mung beans), cooked (boiled), no salt | ½ cup cooked (101 g) | SR 174257 | Mung beans, mature seeds, cooked, boiled, without salt | cooked |
| moong-sprouts | Moong sprouts, cooked (boiled), no salt | 1 cup cooked (124 g) | SR 169137 | Mung beans, mature seeds, sprouted, cooked, boiled, drained, without salt | cooked |
| toor | Toor / arhar dal (pigeon peas), cooked (boiled), no salt | ½ cup cooked (84 g) | SR 172437 | Pigeon peas (red gram), mature seeds, cooked, boiled, without salt | cooked |
| lobia | Lobia (black-eyed peas), cooked (boiled), no salt | ½ cup cooked (86 g) | SR 173759 | Cowpeas, common (blackeyes, crowder, southern), mature seeds, cooked, boiled, without salt | cooked |
| urad | Urad dal (mungo beans), cooked (boiled), no salt | ½ cup cooked (90 g) | SR 172427 | Mungo beans, mature seeds, cooked, boiled, without salt | cooked |
| navy-beans | Navy beans, cooked (boiled), no salt | ½ cup cooked (91 g) | SR 173746 | Beans, navy, mature seeds, cooked, boiled, without salt | cooked |
| pinto-beans | Pinto beans, cooked (boiled), no salt | ½ cup cooked (86 g) | SR 175200 | Beans, pinto, mature seeds, cooked, boiled, without salt | cooked |
| great-northern | Great northern beans, cooked (boiled), no salt | ½ cup cooked (89 g) | SR 175191 | Beans, great northern, mature seeds, cooked, boiled, without salt | cooked |
| white-beans | White beans, cooked (boiled), no salt | ½ cup cooked (90 g) | SR 175203 | Beans, white, mature seeds, cooked, boiled, without salt | cooked |
| lima-beans | Lima beans, cooked (boiled), no salt | ½ cup cooked (94 g) | SR 174253 | Lima beans, large, mature seeds, cooked, boiled, without salt | cooked |
| split-peas | Split peas (matar dal-style), cooked (boiled), no salt | ½ cup cooked (98 g) | SR 172429 | Peas, split, mature seeds, cooked, boiled, without salt | cooked |
| green-soybeans | Green soybeans, cooked (boiled) | ½ cup cooked (90 g) | SR 169283 | Soybeans, green, cooked, boiled, drained, without salt | cooked |
| green-peas | Green peas, cooked (boiled), no salt | ½ cup cooked (80 g) | SR 170420 | Peas, green, cooked, boiled, drained, without salt | cooked |
| fava-beans | Fava beans (broad beans), cooked (boiled), no salt | ½ cup cooked (85 g) | SR 173753 | Broadbeans (fava beans), mature seeds, cooked, boiled, without salt | cooked |
| moth-beans | Moth beans (matki), cooked (boiled), no salt | ½ cup cooked (88.5 g) | SR 172426 | Mothbeans, mature seeds, cooked, boiled, without salt | cooked |
| adzuki-beans | Adzuki beans, cooked (boiled), no salt | ½ cup cooked (115 g) | SR 173728 | Beans, adzuki, mature seeds, cooked, boiled, without salt | cooked |
| lupins | Lupini beans, cooked (boiled), no salt | ½ cup cooked (83 g) | SR 172424 | Lupins, mature seeds, cooked, boiled, without salt | cooked |
| soybeans-boiled | Soybeans, mature, cooked (boiled), no salt | ½ cup cooked (86 g) | SR 174271 | Soybeans, mature cooked, boiled, without salt | cooked |
| edamame | Edamame, cooked (prepared from frozen) | ½ cup cooked (78 g) | SR 168411 | Edamame, frozen, prepared | cooked |
| natto | Natto (fermented soybeans, ready to eat) | ½ cup (88 g) | SR 172443 | Natto | fermented, ready to eat |
| dal | Dal (cooked lentil dish, USDA recipe) | 1 cup prepared (240 g) | FNDDS 2707427 | Dal | prepared dish (cooked, as served) |
| sambar | Sambar (cooked lentil-vegetable stew, USDA recipe) | 1 cup prepared (248 g) | FNDDS 2707430 | Sambar, vegetable stew | prepared dish (cooked, as served) |
| lentil-curry | Lentil curry (cooked dal curry, USDA recipe) | 1 cup prepared (240 g) | FNDDS 2707431 | Lentil curry | prepared dish (cooked, as served) |
| besan | Besan (chickpea flour), dry / uncooked | ¼ cup dry (23 g) | SR 174288 | Chickpea flour (besan) | dry / uncooked |
| chana-dal-dry | Chana dal (split chickpeas), dry / uncooked (Bob's Red Mill) | ¼ cup dry / uncooked (51 g) | BRAND 2055007 | BOB'S RED MILL, CHANA DAL HERITAGE BEANS | dry / uncooked |
| tvp-dry | Soya chunks / TVP (textured vegetable protein), dry / uncooked | ¼ cup dry (17 g) | FNDDS 2707451 | Textured vegetable protein, dry | dry / uncooked |
| chickpeas-canned-rinsed | Chickpeas (chana), canned (cooked), drained and rinsed | ½ cup canned (76 g) | SR 173801 | Chickpeas (garbanzo beans, bengal gram), mature seeds, canned, drained, rinsed in tap water | canned (cooked beans) |
| kidney-beans-canned-rinsed | Rajma (kidney beans), canned (cooked), drained and rinsed | ½ cup canned (79 g) | SR 175243 | Beans, kidney, red, mature seeds, canned, drained solids, rinsed in tap water | canned (cooked beans) |
| roasted-chickpeas | Roasted chickpeas, barbecue (cooked, crunchy) (Three Farmers) | ⅓ cup (30 g) | BRAND 2428635 | BARBECUE ROASTED CHICKPEAS, BARBECUE | roasted (cooked) |
| soybeans-roasted | Roasted soybeans (soy nuts), no salt | 1 oz (28 g) | SR 174300 | Soybeans, mature seeds, roasted, no salt added | roasted (cooked) |
| quinoa | Quinoa, cooked | 1 cup cooked (185 g) | SR 168917 | Quinoa, cooked | cooked |
| oats | Oatmeal, cooked in water, no salt | 1 cup cooked (234 g) | SR 173905 | Cereals, oats, regular and quick, unenriched, cooked with water (includes boiling and microwaving), without salt | cooked |
| rice | White rice, cooked | 1 cup cooked (158 g) | SR 168878 | Rice, white, long-grain, regular, enriched, cooked | cooked |
| brown-rice | Brown rice, cooked | 1 cup cooked (202 g) | SR 169704 | Rice, brown, long-grain, cooked (Includes foods for USDA's Food Distribution Program) | cooked |

New legume/grain entries added today also say cooked, dry/uncooked, or prepared in the name or serving (e.g. "Pasta, cooked", "Rolled oats, dry (uncooked)", "Chana saag ... 1 cup prepared"). Estimated dals/legume curries say "cooked" in the serving (e.g. "1 cup cooked chickpeas").

### UI changes (no nutrient changes)

- Brighter palette: violet, pink and orange background with sunny yellow highlights; orange-pink primary and + buttons; purple category/diet selection; gold protein badges. Text stays dark on white cards for contrast.
- Plate congratulations card: appears when a meal reaches its protein share, when the daily goal is reached, or when "✓ Done with my plate" is tapped on the Plate tab. Message names the foods on the plate and the protein. Buttons: "See my day plan", "Keep building", and ✕. *(Updated Dec 28 2026: taps on the card body now pass through to the buttons underneath, and the card dismisses on scroll, on a tab change, or after 7 seconds.)* Confetti burst unless the device asks for reduced motion; with reduced motion the card shows without animation.
- Browsing: new "⭐ Popular picks" category with 16 everyday starter foods per diet; search also matches common names (dal, rajma, chana, dahi, keema, anda, tikka, tandoori). Serving text now wraps instead of being cut off with "…".
- Estimate badge + "Estimated from USDA ingredients" line on estimated dishes (browse cards, top picks, Plate list).

- [ ] 77 new USDA foods and servings accepted
- [ ] 17 estimated dishes, components and servings accepted or corrected
- [ ] Cooked/uncooked labels accepted
- [ ] Diet placement of new foods accepted
- [ ] UI copy for congratulations and estimate labels accepted

## Dec 28 2026 update: Vegetarian audit, USDA calories, calorie allowance (DRAFT — NEEDS DR D SIGN-OFF)

### Vegetarian & Desi vegetarian audit

Every food tagged `veg` (Vegetarian: eggs and dairy allowed, no meat/poultry/fish/seafood) and `desi` (Desi vegetarian: lacto-vegetarian, no meat/poultry/fish/seafood **and no eggs**) was checked by name, category and USDA description.

**Removed from the Vegetarian (`veg`) list (10 items).** They stay on Everyday US. None of them was on the Desi vegetarian list.

| ID | Food | Why removed | Sets now |
|---|---|---|---|
| turkey-sandwich | Turkey sandwich on wheat | Contains turkey (poultry) | us |
| tuna-sandwich | Tuna salad sandwich on wheat | Contains tuna (fish) | us |
| chicken-salad-sandwich | Chicken salad sandwich on wheat | Contains chicken (poultry) | us |
| lasagna-meat | Lasagna with meat (USDA recipe) | Contains meat | us |
| chicken-nuggets | Chicken nuggets | Contains chicken (poultry) | us |
| chicken-tenders | Chicken tenders, breaded | Contains chicken (poultry) | us |
| beef-stew | Beef stew (USDA recipe) | Contains beef | us |
| chili-beans | Chili with beans, canned | Canned chili with beans is a meat chili (the label lists cholesterol) | us |
| taco-chicken | Chicken taco with cheese, corn tortilla | Contains chicken (poultry) | us |
| burrito-beef-cheese | Beef and cheese burrito | Contains beef | us |

**Result after the fix:** Vegetarian = 226 foods, Desi vegetarian = 145 foods. No meat, poultry, fish or seafood items remain in `veg` or `desi`, and no egg items are in `desi` (checked by script).
- Egg dishes (eggs, omelets, egg salad, egg biryani, masala omelette, egg bhurji, egg curry, egg noodles, pancakes, French toast, waffles) stay on Vegetarian, which allows eggs; none of them is on Desi vegetarian.
- The build script (`tools/build_content.py`) now excludes these 10 items from `veg`, so a rebuild keeps the fix.

### USDA calories per serving

- Calories were added to the food database on Dec 28 2026 for the Day Plan & Results screen. **No calorie number is typed by hand:** for each USDA food, kcal per serving = USDA energy (kcal per 100 g) × serving grams ÷ 100, rounded to the nearest kcal, from the same USDA record already used for that food's protein.
- Estimated dishes keep the kcal already computed from their USDA ingredients (shown with ≈).
- **No USDA calorie record (3 foods):** Kellogg's Nutri-Grain granola bar, cherry (`bar-nutrigrain-cherry`, BRAND 345442); Kellogg's Special K granola bar, chocolate peanut butter (`bar-specialk-granola-pb`, BRAND 345580); Kellogg's Special K granola bar, almond honey oat (`bar-specialk-almond-honey`, BRAND 348054). Their calories are left blank, never estimated. When one is on the plate, the calorie total leaves it out and the screen names it.
- Coverage: 347 of 350 foods have calories.

| ID | Food | Serving | g | USDA kcal / 100 g | kcal / serving | Source |
|---|---|---|---:|---:|---:|---|
| chicken-breast | 🍗 Chicken breast, roasted | 3 oz cooked (≈½ breast) | 85 | 165 | 140 | SR 171477 |
| chicken-thigh | 🍗 Chicken thigh, roasted, meat only | 3 oz cooked | 85 | 179 | 152 | SR 172388 |
| turkey-breast | 🦃 Turkey breast, roasted | 3 oz cooked | 85 | 147 | 125 | SR 171496 |
| ground-beef-90 | 🥩 Ground beef 90% lean, broiled | 3 oz cooked patty | 85 | 217 | 184 | SR 174031 |
| sirloin | 🥩 Top sirloin steak, broiled, lean | 3 oz cooked | 85 | 188 | 160 | SR 168635 |
| pork-loin | 🐷 Pork loin chop, lean, broiled | 3 oz cooked | 85 | 180 | 153 | SR 168240 |
| pork-tenderloin | 🐷 Pork tenderloin, roasted, lean | 3 oz cooked | 85 | 143 | 122 | SR 168250 |
| ham-deli | 🥓 Deli ham, sliced (96% fat free) | 2 oz (56 g) | 56 | 107 | 60 | SR 173863 |
| salmon | 🐟 Atlantic salmon, farmed, cooked | 3 oz cooked | 85 | 206 | 175 | SR 175168 |
| cod | 🐟 Atlantic cod, cooked | 3 oz cooked | 85 | 105 | 89 | SR 171956 |
| tuna-canned | 🐟 Canned light tuna in water, drained | 3 oz drained | 85 | 86 | 73 | SR 173709 |
| shrimp | 🦐 Shrimp, cooked | 3 oz cooked | 85 | 99 | 84 | SR 175180 |
| tilapia | 🐟 Tilapia, cooked, dry heat | 1 fillet (87 g) | 87 | 128 | 111 | SR 175177 |
| catfish | 🐟 Catfish, farmed, cooked, dry heat | 3 oz cooked | 85 | 144 | 122 | SR 175166 |
| trout | 🐟 Rainbow trout, farmed, cooked, dry heat | 3 oz cooked | 85 | 168 | 143 | SR 173718 |
| tuna-fresh | 🐟 Yellowfin tuna, fresh, cooked, dry heat | 3 oz cooked | 85 | 130 | 110 | SR 172006 |
| sardines-oil | 🐟 Sardines, Atlantic, canned in oil, drained | 1 can drained (~3.2 oz / 92 g) | 92 | 208 | 191 | SR 175139 |
| pollock | 🐟 Alaska pollock, cooked | 3 oz cooked | 85 | 86.6164 | 74 | SR 173726 |
| halibut | 🐟 Halibut, Atlantic & Pacific, cooked, dry heat | 3 oz cooked | 85 | 111 | 94 | SR 174201 |
| mahi | 🐟 Mahi-mahi, cooked, dry heat | 3 oz cooked | 85 | 109 | 93 | SR 171992 |
| egg | 🥚 Hard-boiled egg | 1 large | 50 | 155 | 78 | SR 173424 |
| egg-white | 🥚 Egg white, raw | 3 large whites (≈99 g) | 99 | 52 | 51 | SR 172183 |
| greek-yogurt | 🥛 Greek yogurt, plain, nonfat | 1 container (170 g) | 170 | 59 | 100 | SR 170894 |
| greek-yogurt-lowfat | 🥛 Greek yogurt, plain, lowfat | 1 container (200 g) | 200 | 73 | 146 | SR 170903 |
| greek-yogurt-whole | 🥛 Greek yogurt, plain, whole milk | ¾ cup (170 g) | 170 | 97 | 165 | SR 171304 |
| yogurt-lf | 🥛 Yogurt (dahi-style), plain, low fat | 1 cup (245 g) | 245 | 63 | 154 | SR 170886 |
| yogurt-whole | 🥛 Yogurt (dahi), plain, whole milk | 1 cup (245 g) | 245 | 61 | 149 | SR 171284 |
| cottage | 🧀 Cottage cheese, 2% milkfat | ½ cup (113 g) | 113 | 81 | 92 | SR 172182 |
| cottage-1pct | 🧀 Cottage cheese, 1% milkfat | ½ cup (113 g) | 113 | 72 | 81 | SR 173417 |
| cheddar | 🧀 Cheddar cheese | 1 oz (28 g) | 28 | 410 | 115 | SR 170899 |
| mozzarella | 🧀 Mozzarella, part-skim | 1 oz (28 g) | 28 | 254 | 71 | SR 170847 |
| milk-2pct | 🥛 Milk, 2% reduced fat | 1 cup (244 g) | 244 | 50 | 122 | SR 171267 |
| buttermilk | 🥛 Buttermilk (chaas-style), cultured, reduced fat | 1 cup (245 g) | 245 | 56 | 137 | SR 167697 |
| paneer | 🧀 Paneer | 3 oz (85 g) | 85 | 299 | 254 | FNDDS 2705740 |
| tofu-firm | 🧈 Firm tofu (calcium-set) | ¼ cup (63 g) | 63 | 144 | 91 | SR 172475 |
| tempeh | 🫘 Tempeh | 3 oz (85 g) | 85 | 192 | 163 | SR 174272 |
| edamame | 🫛 Edamame, cooked (prepared from frozen) | ½ cup cooked (78 g) | 78 | 121 | 94 | SR 168411 |
| black-beans | 🫘 Black beans, cooked (boiled), no salt | ½ cup cooked (86 g) | 86 | 132 | 114 | SR 173735 |
| lentils | 🥣 Masoor dal (lentils), cooked (boiled), no salt | ½ cup cooked (99 g) | 99 | 116 | 115 | SR 172421 |
| chickpeas | 🫘 Chickpeas (chana), cooked (boiled), no salt | ½ cup cooked (82 g) | 82 | 164 | 134 | SR 173757 |
| kidney-beans | 🫘 Rajma (kidney beans), cooked (boiled), no salt | ½ cup cooked (89 g) | 89 | 127 | 113 | SR 173740 |
| moong | 🫘 Moong dal (whole mung beans), cooked (boiled), no salt | ½ cup cooked (101 g) | 101 | 105 | 106 | SR 174257 |
| moong-sprouts | 🌱 Moong sprouts, cooked (boiled), no salt | 1 cup cooked (124 g) | 124 | 21 | 26 | SR 169137 |
| toor | 🥣 Toor / arhar dal (pigeon peas), cooked (boiled), no salt | ½ cup cooked (84 g) | 84 | 121 | 102 | SR 172437 |
| lobia | 🫘 Lobia (black-eyed peas), cooked (boiled), no salt | ½ cup cooked (86 g) | 86 | 116 | 100 | SR 173759 |
| urad | 🥣 Urad dal (mungo beans), cooked (boiled), no salt | ½ cup cooked (90 g) | 90 | 105 | 94 | SR 172427 |
| peanut-butter | 🥜 Peanut butter, smooth, no salt | 2 tbsp (32 g) | 32 | 598 | 191 | SR 172470 |
| peanuts | 🥜 Peanuts, dry-roasted, no salt | 1 oz (28 g) | 28 | 587 | 164 | SR 173806 |
| almonds | 🌰 Almonds | 1 oz (28 g) | 28 | 579 | 162 | SR 170567 |
| quinoa | 🍚 Quinoa, cooked | 1 cup cooked (185 g) | 185 | 120 | 222 | SR 168917 |
| soymilk | 🥛 Soymilk, original, unfortified | 1 cup (243 g) | 243 | 54 | 131 | SR 172446 |
| soy-isolate | 🥤 Soy protein isolate (dry) | 1 oz (28 g) | 28 | 335 | 94 | SR 174276 |
| oats | 🥣 Oatmeal, cooked in water, no salt | 1 cup cooked (234 g) | 234 | 71 | 166 | SR 173905 |
| ww-bread | 🍞 Whole-wheat bread | 1 slice (28 g) | 28 | 252 | 71 | SR 172688 |
| rice | 🍚 White rice, cooked | 1 cup cooked (158 g) | 158 | 130 | 205 | SR 168878 |
| potato | 🥔 Potato, boiled in skin, flesh only | 1 medium (167 g) | 167 | 87 | 145 | SR 170438 |
| broccoli | 🥦 Broccoli, boiled, no salt | ½ cup (78 g) | 78 | 35 | 27 | SR 169967 |
| spinach | 🥬 Spinach, boiled, no salt | ½ cup (90 g) | 90 | 23 | 21 | SR 168463 |
| avocado | 🥑 Avocado | ½ fruit (68 g) | 68 | 160 | 109 | SR 171705 |
| banana | 🍌 Banana | 1 medium (118 g) | 118 | 89 | 105 | SR 173944 |
| apple | 🍎 Apple, with skin | 1 medium (182 g) | 182 | 52 | 95 | SR 171688 |
| idli | 🍚 Idli (USDA recipe) | 2 idli (76 g) | 76 | 128 | 97 | FNDDS 2708346 |
| dosa-plain | 🥞 Plain dosa (USDA recipe) | 1 medium (80 g) | 80 | 210 | 168 | FNDDS 2708347 |
| mcdonalds-burger | 🍔 Hamburger (McDonald's style, USDA) | 1 hamburger (100 g) | 100 | 263 | 263 | FNDDS 2706924 |
| cheeseburger-ff | 🍔 Cheeseburger, fast food, small patty | 1 cheeseburger (115 g) | 115 | 299 | 344 | FNDDS 2706889 |
| grilled-chicken-sandwich | 🥪 Grilled chicken sandwich, fast food | 1 regular sandwich (140 g) | 140 | 226 | 316 | FNDDS 2707005 |
| fried-fish-sandwich | 🐟 Fried fish sandwich, fast food | 1 regular sandwich (130 g) | 130 | 235 | 306 | FNDDS 2707020 |
| egg-meat-cheese-sandwich | 🥪 Egg sandwich with meat and cheese | 1 regular (180 g) | 180 | 278 | 500 | FNDDS 2707310 |
| cheese-pizza | 🍕 Cheese pizza, restaurant, thin crust | 1 medium-pizza slice (63 g) | 63 | 266 | 168 | FNDDS 2708615 |
| burrito-beans-cheese | 🌯 Burrito with beans and cheese (and beef) | 1 small/regular (220 g) | 220 | 219 | 482 | FNDDS 2708537 |
| taco-beef-cheese | 🌮 Hard taco, beef and cheese | 1 taco (105 g) | 105 | 249 | 261 | FNDDS 2708515 |
| pad-thai-chicken | 🍜 Pad Thai with chicken (USDA recipe) | 1 cup (200 g) | 200 | 154 | 308 | FNDDS 2708806 |
| beef-veg-stirfry | 🥡 Beef and vegetables, soy-based sauce | 1 cup (217 g) | 217 | 144 | 312 | FNDDS 2706737 |
| california-roll | 🍣 California sushi roll | 6 pieces (180 g) | 180 | 94 | 169 | FNDDS 2708961 |
| protein-shake-rtd | 🥤 High-protein shake, ready-to-drink (NFS) | 1 cup / ~8 fl oz (256 g) | 256 | 61 | 156 | FNDDS 2710726 |
| shake-premier-chocolate | 🥤 Premier Protein shake, chocolate | 1 shake (330 ml ≈ 330 g) | 330 | 48 | 158 | BRAND 2666265 |
| shake-premier-vanilla | 🥤 Premier Protein shake, vanilla | 1 shake (330 ml ≈ 330 g) | 330 | 48 | 158 | BRAND 2622649 |
| shake-orgain-chocolate | 🥤 Orgain grass-fed protein shake, chocolate fudge (16 g) | 1 carton (330 ml ≈ 330 g) | 330 | 76 | 251 | BRAND 2665167 |
| shake-orgain-plant-vanilla | 🥤 Orgain plant protein shake, vanilla bean (16 g) | 1 carton (330 ml ≈ 330 g) | 330 | 70 | 231 | BRAND 2640564 |
| shake-on-vanilla | 🥤 Optimum Nutrition Gold Standard shake, vanilla (24 g) | 1 carton (325 ml ≈ 325 g) | 325 | 40 | 130 | BRAND 2627740 |
| shake-ensure-max-chocolate | 🥤 Ensure Max Protein shake, milk chocolate (30 g) | 1 carton (330 ml ≈ 330 g) | 330 | 45 | 148 | BRAND 2381365 |
| bar-clif-builders-mint | 🍫 Clif Builder's Max protein bar, mint chocolate chip | 1 bar (97 g) | 97 | 392 | 380 | BRAND 498022 |
| bar-kirkland-pb-choc | 🍫 Kirkland Signature protein bar, chocolate peanut butter chunk | 1 bar (60 g) | 60 | 317 | 190 | BRAND 2160566 |
| bar-one-cookie-dough | 🍫 ONE protein bar, chocolate chip cookie dough | 1 bar (60 g) | 60 | 383 | 230 | BRAND 2666696 |
| bar-zoneperfect-cinnamon | 🍫 ZonePerfect bar, cinnamon roll | 1 bar (50 g) | 50 | 440 | 220 | BRAND 1837730 |
| bar-kind-protein-cinnamon | 🍫 KIND Protein bar, white chocolate cinnamon almond | 1 bar (50 g) | 50 | 500 | 250 | BRAND 1949774 |
| bar-luna-nutz-choc | 🍫 Luna whole nutrition bar, Nutz Over Chocolate | 1 bar (48 g) | 48 | 438 | 210 | BRAND 2660113 |
| bar-premier-yogurt-pb | 🍫 Premier Protein bar, yogurt peanut crunch | 1 bar (72 g) | 72 | 403 | 290 | BRAND 2297389 |
| bar-nutrigrain-cherry | 🍪 Kellogg's Nutri-Grain granola bar, cherry | 1 bar (34 g) | 34 | not listed | not listed | BRAND 345442 |
| bar-specialk-granola-pb | 🍪 Kellogg's Special K granola bar, chocolate peanut butter | 1 bar (27 g) | 27 | not listed | not listed | BRAND 345580 |
| bar-specialk-almond-honey | 🍪 Kellogg's Special K granola bar, almond honey oat | 1 bar (27 g) | 27 | not listed | not listed | BRAND 348054 |
| bar-rxbar-choc-sea-salt | 🍫 RXBAR protein bar, chocolate sea salt | 1 bar (52 g) | 52 | 404 | 210 | BRAND 641088 |
| bar-rxbar-peanut-butter | 🍫 RXBAR protein bar, peanut butter | 1 bar (52 g) | 52 | 404 | 210 | BRAND 537419 |
| bar-rxbar-blueberry | 🍫 RXBAR protein bar, blueberry | 1 bar (52 g) | 52 | 404 | 210 | BRAND 641086 |
| bar-perfect-pb | 🍫 Perfect Bar, peanut butter | 1 bar (71 g) | 71 | 479 | 340 | BRAND 2664698 |
| bar-perfect-choc-pb | 🍫 Perfect Bar, dark chocolate chip peanut butter with sea salt | 1 bar (65 g) | 65 | 508 | 330 | BRAND 2664730 |
| bar-kind-protein-plus-awm | 🍫 KIND Protein Plus bar, almond walnut macadamia | 1 bar (40 g) | 40 | 500 | 200 | BRAND 1291127 |
| bar-kind-crunchy-pb | 🍫 KIND protein bar, crunchy peanut butter | 1 bar (50 g) | 50 | 500 | 250 | BRAND 2585614 |
| mushrooms-white | 🍄 White mushrooms, boiled, no salt | ½ cup pieces (78 g) | 78 | 28 | 22 | SR 169252 |
| mushrooms-portabella | 🍄 Portabella mushrooms, grilled | 1 cup sliced (121 g) | 121 | 29 | 35 | SR 169243 |
| mushrooms-shiitake | 🍄 Shiitake mushrooms, cooked, no salt | 4 mushrooms (72 g) | 72 | 56 | 40 | SR 168437 |
| mushrooms-oyster | 🍄 Oyster mushrooms, raw | 1 cup sliced (86 g) | 86 | 33 | 28 | SR 168580 |
| mushrooms-crimini | 🍄 Crimini (brown) mushrooms, raw | 1 cup whole (87 g) | 87 | 22 | 19 | SR 168434 |
| chicken-drumstick | 🍗 Chicken drumstick, roasted, meat only | 1 drumstick (~3.4 oz / 96 g) | 96 | 155 | 149 | SR 172376 |
| chicken-wing | 🍗 Chicken wing, roasted, meat only | 4 wings meat only (≈84 g) | 84 | 203 | 171 | SR 172392 |
| chicken-dark | 🍗 Chicken dark meat, roasted, meat only | 3 oz cooked | 85 | 205 | 174 | SR 171069 |
| chicken-rotisserie-breast | 🍗 Rotisserie chicken breast, BBQ, meat only | 3 oz cooked | 85 | 144 | 122 | SR 171445 |
| ground-turkey | 🦃 Ground turkey, cooked | 3 oz cooked | 85 | 203 | 173 | SR 171506 |
| turkey-deli | 🦃 Turkey breast, deli sliced | 2 oz (≈2 slices / 56 g) | 56 | 106 | 59 | SR 172941 |
| duck-roast | 🦆 Duck, roasted, meat only | 3 oz cooked | 85 | 201 | 171 | SR 172411 |
| ground-beef-93 | 🥩 Ground beef 93% lean, broiled | 3 oz cooked patty | 85 | 193 | 164 | SR 174752 |
| ground-beef-95 | 🥩 Ground beef 95% lean, broiled | 3 oz cooked patty | 85 | 174 | 148 | SR 171791 |
| beef-tenderloin | 🥩 Beef tenderloin steak, broiled, lean | 3 oz cooked | 85 | 198 | 168 | SR 170641 |
| pot-roast | 🥩 Beef pot roast (arm), braised, lean | 3 oz cooked | 85 | 212 | 180 | SR 170615 |
| lamb-leg | 🐑 Lamb leg, roasted, lean | 3 oz cooked | 85 | 191 | 162 | SR 174314 |
| ground-pork | 🐷 Ground pork, cooked | 3 oz cooked | 85 | 297 | 252 | SR 167903 |
| ham-roast | 🥓 Ham, boneless, extra lean, roasted | 3 oz cooked | 85 | 145 | 123 | SR 167871 |
| egg-scrambled | 🍳 Scrambled egg | 1 large | 61 | 149 | 91 | SR 172187 |
| egg-fried | 🍳 Fried egg | 1 large | 46 | 196 | 90 | SR 173423 |
| egg-omelet | 🍳 Omelet (1 large egg) | 1 large | 61 | 154 | 94 | SR 172185 |
| egg-substitute | 🥚 Egg substitute, liquid, fat free | ¼ cup (60 g) | 60 | 48 | 29 | SR 173462 |
| cottage-nonfat | 🧀 Cottage cheese, nonfat (dry curd) | ½ cup (113 g) | 113 | 72 | 81 | SR 172181 |
| cottage-creamed | 🧀 Cottage cheese, creamed | ½ cup (113 g) | 113 | 98 | 111 | SR 172179 |
| ricotta-skim | 🧀 Ricotta cheese, part-skim | ½ cup (124 g) | 124 | 138 | 171 | SR 171248 |
| ricotta-whole | 🧀 Ricotta cheese, whole milk | ½ cup (124 g) | 124 | 150 | 186 | SR 170851 |
| swiss | 🧀 Swiss cheese | 1 oz (28 g) | 28 | 393 | 110 | SR 171251 |
| feta | 🧀 Feta cheese | 1 oz (28 g) | 28 | 265 | 74 | SR 173420 |
| parmesan | 🧀 Parmesan cheese, grated | 2 tbsp (10 g) | 10 | 420 | 42 | SR 171247 |
| provolone | 🧀 Provolone cheese | 1 oz (28 g) | 28 | 351 | 98 | SR 170850 |
| goat-cheese | 🧀 Goat cheese, soft | 1 oz (28 g) | 28 | 364 | 102 | SR 173433 |
| mozzarella-whole | 🧀 Mozzarella, whole milk | 1 oz (28 g) | 28 | 299 | 84 | SR 170845 |
| milk-skim | 🥛 Milk, nonfat (skim) | 1 cup (245 g) | 245 | 34 | 83 | SR 171269 |
| milk-whole | 🥛 Milk, whole (3.25%) | 1 cup (244 g) | 244 | 61 | 149 | SR 171265 |
| yogurt-skim | 🥛 Yogurt, plain, skim milk | 1 cup (245 g) | 245 | 56 | 137 | SR 170887 |
| tuna-oil | 🐟 Canned light tuna in oil, drained | 3 oz drained | 85 | 198 | 168 | SR 173708 |
| mackerel | 🐟 Atlantic mackerel, cooked | 3 oz cooked | 85 | 262 | 223 | SR 175120 |
| anchovies | 🐟 Anchovies, canned in oil, drained | 1 can drained (45 g) | 45 | 210 | 94 | SR 174183 |
| striped-bass | 🐟 Striped bass, cooked | 3 oz cooked | 85 | 124 | 105 | SR 174228 |
| snapper | 🐟 Snapper, cooked | 3 oz cooked | 85 | 128 | 109 | SR 173699 |
| swordfish | 🐟 Swordfish, cooked | 3 oz cooked | 85 | 172 | 146 | SR 173704 |
| haddock | 🐟 Haddock, cooked | 3 oz cooked | 85 | 90 | 76 | SR 174198 |
| grouper | 🐟 Grouper, cooked | 3 oz cooked | 85 | 118 | 100 | SR 171963 |
| perch | 🐟 Perch, cooked | 3 oz cooked | 85 | 117 | 99 | SR 173679 |
| flounder | 🐟 Flounder / sole, cooked | 3 oz cooked | 85 | 86 | 73 | SR 174197 |
| crab | 🦀 Blue crab, cooked | 3 oz cooked | 85 | 83 | 71 | SR 174205 |
| lobster | 🦞 Lobster, cooked | 3 oz cooked | 85 | 89 | 76 | SR 174209 |
| scallops | 🐚 Scallops, steamed | 3 oz cooked | 85 | 111 | 94 | SR 167742 |
| clams | 🐚 Clams, cooked, moist heat | 3 oz cooked | 85 | 148 | 126 | SR 171975 |
| tofu-soft | 🧈 Soft tofu (nigari) | ½ cup cubes (124 g) | 124 | 61 | 76 | SR 172449 |
| tofu-extra-firm | 🧈 Extra-firm tofu (nigari) | ≈⅕ block (91 g) | 91 | 83 | 76 | SR 174290 |
| natto | 🫘 Natto (fermented soybeans, ready to eat) | ½ cup (88 g) | 88 | 211 | 186 | SR 172443 |
| navy-beans | 🫘 Navy beans, cooked (boiled), no salt | ½ cup cooked (91 g) | 91 | 140 | 127 | SR 173746 |
| pinto-beans | 🫘 Pinto beans, cooked (boiled), no salt | ½ cup cooked (86 g) | 86 | 143 | 123 | SR 175200 |
| great-northern | 🫘 Great northern beans, cooked (boiled), no salt | ½ cup cooked (89 g) | 89 | 118 | 105 | SR 175191 |
| white-beans | 🫘 White beans, cooked (boiled), no salt | ½ cup cooked (90 g) | 90 | 139 | 125 | SR 175203 |
| lima-beans | 🫘 Lima beans, cooked (boiled), no salt | ½ cup cooked (94 g) | 94 | 115 | 108 | SR 174253 |
| split-peas | 🥣 Split peas (matar dal-style), cooked (boiled), no salt | ½ cup cooked (98 g) | 98 | 118 | 116 | SR 172429 |
| green-soybeans | 🫛 Green soybeans, cooked (boiled) | ½ cup cooked (90 g) | 90 | 141 | 127 | SR 169283 |
| pumpkin-seeds | 🎃 Pumpkin seeds, roasted, no salt | 1 oz (28 g) | 28 | 574 | 161 | SR 170557 |
| hemp-seeds | 🌱 Hemp seeds, hulled | 3 tbsp (30 g) | 30 | 553 | 166 | SR 170148 |
| sunflower-seeds | 🌻 Sunflower seeds, dry roasted, no salt | 1 oz (28 g) | 28 | 582 | 163 | SR 170563 |
| chia-seeds | 🌱 Chia seeds, dried | 1 oz (28 g) | 28.35 | 486 | 138 | SR 170554 |
| cashews | 🥜 Cashews, dry roasted, no salt | 1 oz (28 g) | 28 | 574 | 161 | SR 170571 |
| pistachios | 🥜 Pistachios, dry roasted, no salt | 1 oz (28 g) | 28 | 572 | 160 | SR 170185 |
| hummus | 🥣 Hummus, commercial | ¼ cup (60 g) | 60 | 237 | 142 | SR 174289 |
| brown-rice | 🍚 Brown rice, cooked | 1 cup cooked (202 g) | 202 | 123 | 248 | SR 169704 |
| dal | 🥣 Dal (cooked lentil dish, USDA recipe) | 1 cup prepared (240 g) | 240 | 145 | 348 | FNDDS 2707427 |
| sambar | 🥣 Sambar (cooked lentil-vegetable stew, USDA recipe) | 1 cup prepared (248 g) | 248 | 86 | 213 | FNDDS 2707430 |
| naan | 🫓 Naan bread (USDA recipe) | 1 piece (¼ of 10″ / 44 g) | 44 | 311 | 137 | FNDDS 2707613 |
| paratha | 🫓 Paratha (USDA recipe) | 1 paratha (70 g) | 70 | 326 | 228 | FNDDS 2707715 |
| palak-paneer | 🧀 Palak paneer (USDA recipe) | 1 cup (200 g) | 200 | 101 | 202 | FNDDS 2709631 |
| veggie-burger | 🍔 Veggie burger patty (no bun) | 1 patty (100 g) | 100 | 177 | 177 | FNDDS 2707473 |
| falafel | 🧆 Falafel patties | 3 small patties (≈51 g) | 51 | 514 | 262 | FNDDS 2707408 |
| shake-fairlife-chocolate | 🥤 fairlife Core Power / Nutrition shake, chocolate (30 g) | 1 bottle (340 ml ≈ 340 g) | 340 | 44 | 150 | BRAND 2482477 |
| shake-fairlife-vanilla | 🥤 fairlife Nutrition shake, vanilla (30 g) | 1 bottle (340 ml ≈ 340 g) | 340 | 44 | 150 | BRAND 2624250 |
| chicken-breast-grilled | 🍗 Chicken breast, grilled, skinless | 3 oz cooked | 85 | 151 | 128 | SR 171534 |
| chicken-rotisserie-thigh | 🍗 Rotisserie chicken thigh, BBQ, meat only | 3 oz cooked | 85 | 193 | 164 | SR 171118 |
| turkey-deli-low-salt | 🦃 Deli turkey breast, low salt | 2 oz (57 g) | 57 | 109 | 62 | SR 174572 |
| bison-ground | 🥩 Ground bison, grass-fed, cooked | 3 oz cooked | 85 | 179 | 152 | SR 173847 |
| salmon-wild | 🐟 Atlantic salmon, wild, cooked | 3 oz cooked | 85 | 182 | 155 | SR 171998 |
| salmon-canned | 🐟 Canned pink salmon, drained, no skin or bones | 3 oz drained | 85 | 136 | 116 | SR 173724 |
| cod-pacific | 🐟 Pacific cod, cooked | 3 oz cooked | 85 | 84 | 71 | SR 175178 |
| tuna-white-canned | 🐟 Canned white (albacore) tuna in water, drained | 3 oz drained | 85 | 128 | 109 | SR 175158 |
| tuna-light-no-salt | 🐟 Canned light tuna in water, no salt added, drained | 3 oz drained | 85 | 116 | 99 | SR 171986 |
| sea-bass | 🐟 Sea bass, cooked | 3 oz cooked | 85 | 124 | 105 | SR 173694 |
| rockfish | 🐟 Pacific rockfish, cooked | 3 oz cooked | 85 | 109 | 93 | SR 175131 |
| orange-roughy | 🐟 Orange roughy, cooked | 3 oz cooked | 85 | 105 | 89 | SR 174251 |
| mussels | 🦪 Mussels, cooked | 3 oz cooked | 85 | 172 | 146 | SR 174217 |
| spiny-lobster | 🦞 Spiny lobster, cooked | 3 oz cooked | 85 | 143 | 122 | SR 172009 |
| egg-poached | 🥚 Poached egg | 1 large | 50 | 143 | 72 | SR 172186 |
| egg-white-liquid | 🥚 Liquid egg whites, pasteurized | 3 tbsp (≈3 oz / 84 g) | 84 | 48 | 40 | SR 172203 |
| kefir-plain | 🥛 Kefir, plain, lowfat | 1 cup (243 g) | 243 | 43 | 104 | SR 170904 |
| milk-1pct | 🥛 Milk, 1% lowfat | 1 cup (244 g) | 244 | 42 | 102 | SR 170872 |
| milk-fairlife | 🥛 fairlife ultra-filtered milk, 2% | 1 cup (240 ml ≈ 240 g) | 240 | 50 | 120 | BRAND 1789480 |
| string-cheese | 🧀 String cheese, reduced fat (Sargento) | 1 stick (21 g) | 21 | 238 | 50 | BRAND 393370 |
| mozzarella-low-moisture | 🧀 Mozzarella, low-moisture, part-skim | 1 oz (28 g) | 28 | 295 | 83 | SR 171244 |
| cheddar-reduced-fat | 🧀 Cheddar cheese, reduced fat | 1 slice (21 g) | 21 | 316 | 66 | SR 171292 |
| cottage-no-salt | 🧀 Cottage cheese, 1% milkfat, no salt added | ½ cup (113 g) | 113 | 72 | 81 | SR 168114 |
| besan | 🥣 Besan (chickpea flour), dry / uncooked | ¼ cup dry (23 g) | 23 | 387 | 89 | SR 174288 |
| chana-dal-dry | 🥣 Chana dal (split chickpeas), dry / uncooked (Bob's Red Mill) | ¼ cup dry / uncooked (51 g) | 51 | 373 | 190 | BRAND 2055007 |
| chickpeas-canned-rinsed | 🫘 Chickpeas (chana), canned (cooked), drained and rinsed | ½ cup canned (76 g) | 76 | 138 | 105 | SR 173801 |
| kidney-beans-canned-rinsed | 🫘 Rajma (kidney beans), canned (cooked), drained and rinsed | ½ cup canned (79 g) | 79 | 121 | 96 | SR 175243 |
| roasted-chickpeas | 🫘 Roasted chickpeas, barbecue (cooked, crunchy) (Three Farmers) | ⅓ cup (30 g) | 30 | 400 | 120 | BRAND 2428635 |
| green-peas | 🟢 Green peas, cooked (boiled), no salt | ½ cup cooked (80 g) | 80 | 84 | 67 | SR 170420 |
| fava-beans | 🫘 Fava beans (broad beans), cooked (boiled), no salt | ½ cup cooked (85 g) | 85 | 110 | 94 | SR 173753 |
| moth-beans | 🫘 Moth beans (matki), cooked (boiled), no salt | ½ cup cooked (88.5 g) | 88.5 | 117 | 104 | SR 172426 |
| adzuki-beans | 🫘 Adzuki beans, cooked (boiled), no salt | ½ cup cooked (115 g) | 115 | 128 | 147 | SR 173728 |
| lupins | 🫘 Lupini beans, cooked (boiled), no salt | ½ cup cooked (83 g) | 83 | 119 | 99 | SR 172424 |
| soybeans-boiled | 🫘 Soybeans, mature, cooked (boiled), no salt | ½ cup cooked (86 g) | 86 | 172 | 148 | SR 174271 |
| soybeans-roasted | 🫘 Roasted soybeans (soy nuts), no salt | 1 oz (28 g) | 28 | 469 | 131 | SR 174300 |
| tofu-silken-extra-firm | 🧈 Silken tofu, extra firm (Mori-Nu) | 1 slice (84 g) | 84 | 55 | 46 | SR 172462 |
| tofu-hard | 🧈 Hard tofu (nigari) | ¼ block (122 g) | 122 | 145 | 177 | SR 174291 |
| tvp-dry | 🫘 Soya chunks / TVP (textured vegetable protein), dry / uncooked | ¼ cup dry (17 g) | 17 | 366 | 62 | FNDDS 2707451 |
| lentil-curry | 🥣 Lentil curry (cooked dal curry, USDA recipe) | 1 cup prepared (240 g) | 240 | 111 | 266 | FNDDS 2707431 |
| flaxseed | 🌱 Flaxseed, ground | 2 tbsp ground (14 g) | 14 | 534 | 75 | SR 169414 |
| walnuts | 🌰 Walnuts | 1 oz (28 g) | 28.35 | 654 | 185 | SR 170187 |
| tahini | 🥣 Tahini (sesame butter) | 2 tbsp (30 g) | 30 | 595 | 178 | SR 170189 |
| sesame-seeds | 🌱 Sesame seeds, roasted | 1 oz (28 g) | 28.35 | 565 | 160 | SR 170151 |
| ezekiel-bread | 🍞 Ezekiel 4:9 sprouted grain bread, sesame | 1 slice (34 g) | 34 | 235 | 80 | BRAND 372404 |
| ezekiel-bread-low-sodium | 🍞 Ezekiel 4:9 sprouted grain bread, low sodium | 1 slice (34 g) | 34 | 235 | 80 | BRAND 372408 |
| sprouted-wheat-bread | 🍞 Sprouted wheat bread | 1 slice (38 g) | 38 | 188 | 71 | SR 171850 |
| roti | 🫓 Chapati / roti (USDA recipe) | 1 medium roti (7" / 40 g) | 40 | 299 | 120 | FNDDS 2707713 |
| dosa-masala | 🥞 Masala dosa (dosa with filling, USDA recipe) | 1 small (113 g) | 113 | 184 | 208 | FNDDS 2709129 |
| samosa | 🥟 Samosa (USDA recipe) | 1 small (25 g) | 25 | 310 | 78 | FNDDS 2708730 |
| pakora | 🧆 Pakora (USDA recipe) | 4 pakoras (48 g) | 48 | 125 | 60 | FNDDS 2710066 |
| powder-whey | 🥤 Whey protein powder (USDA generic) | ⅓ cup (32 g) | 32 | 352 | 113 | SR 173180 |
| powder-whey-isolate | 🥤 Whey protein isolate powder (USDA generic) | 1 scoop (≈30 g) | 30 | 359 | 108 | SR 173177 |
| powder-soy | 🥤 Soy protein powder (USDA generic) | 1 scoop (45 g) | 45 | 388 | 175 | SR 173181 |
| powder-quest-pb | 🥤 Quest protein powder, peanut butter | 1 scoop (30 g) | 30 | 367 | 110 | BRAND 2338652 |
| powder-isopure | 🥤 Isopure whey protein isolate powder | 2 scoops (61 g) | 61 | 344 | 210 | BRAND 2339518 |
| powder-casein | 🥤 Nutricost micellar casein powder, vanilla | ⅓ cup (32 g) | 32 | 344 | 110 | BRAND 2412811 |
| powder-gol-plant | 🥤 Garden of Life organic plant protein powder, coffee | 1 packet (24 g) | 24 | 375 | 90 | BRAND 2340283 |
| powder-orgain-plant | 🥤 Orgain plant-based protein & greens powder, vanilla bean | 2 scoops (49 g) | 49 | 327 | 160 | BRAND 2338335 |
| bar-quest-mixed-berry | 🍫 Quest protein bar, mixed berry bliss | 1 bar (60 g) | 60 | 317 | 190 | BRAND 2669757 |
| bar-built-banana | 🍫 Built Bar puff, banana cream pie | 1 bar (40 g) | 40 | 325 | 130 | BRAND 2272146 |
| powder-ascent-vanilla | 🥤 Ascent whey protein powder, vanilla bean | 1 scoop (31 g) | 31 | 387 | 120 | BRAND 2608632 |
| powder-on-gold-vanilla | 🥤 Optimum Nutrition Gold Standard 100% Whey powder, vanilla ice cream | 1 scoop (31 g) | 31 | 387 | 120 | BRAND 2508555 |
| bar-barebells-caramel-cashew | 🍫 Barebells protein bar, caramel cashew | 1 bar (55 g) | 55 | 364 | 200 | BRAND 2663833 |
| skyr-siggis-plain | 🥛 Siggi's Icelandic skyr, plain nonfat | 1 container (150 g) | 150 | 60 | 90 | BRAND 2744861 |
| skyr-siggis-vanilla | 🥛 Siggi's Icelandic skyr, vanilla nonfat | 1 container (150 g) | 150 | 73.3333 | 110 | BRAND 2756761 |
| seitan-sweet-earth | 🌾 Seitan slices, traditional (Sweet Earth) | 3 oz (85 g) | 85 | 153 | 130 | BRAND 2658596 |
| powder-pea-now | 🥤 NOW pea protein powder | 1 scoop (33 g) | 33 | 364 | 120 | BRAND 2586352 |
| bar-aloha-cookie-dough | 🍫 ALOHA organic protein bar, chocolate chip cookie dough | 1 bar (56 g) | 56 | 429 | 240 | BRAND 2652715 |
| bar-iqbar-choc-sea-salt | 🍫 IQBAR, chocolate sea salt | 1 bar (45 g) | 45 | 400 | 180 | BRAND 2663640 |
| bar-larabar-protein-pb-choc | 🍫 Larabar Protein, peanut butter chocolate | 1 bar (45 g) | 45 | 489 | 220 | BRAND 2772242 |
| bar-gomacro-oatmeal-choc | 🍫 GoMacro MacroBar, oatmeal chocolate chip | 1 bar (65 g) | 65 | 415 | 270 | BRAND 2664498 |
| chicken-curry | 🍛 Chicken curry (USDA recipe) | 1 cup (240 g) | 240 | 107 | 257 | FNDDS 2706437 |
| fish-curry | 🍛 Fish curry (USDA recipe) | 1 cup (240 g) | 240 | 93 | 223 | FNDDS 2706460 |
| chicken-biryani | 🍚 Chicken biryani (USDA recipe) | 1 cup (196 g) | 196 | 104 | 204 | FNDDS 2706538 |
| meat-biryani | 🍚 Meat biryani (USDA recipe) | 1 cup (196 g) | 196 | 145 | 284 | FNDDS 2706490 |
| goat-roasted | 🐐 Goat, roasted | 3 oz cooked | 85 | 143 | 122 | SR 175304 |
| lamb-mutton-gravy | 🍖 Lamb or mutton with gravy (USDA recipe) | 1 cup (244 g) | 244 | 219 | 534 | FNDDS 2706413 |
| chicken-kabob | 🍢 Chicken shish kabob with vegetables (USDA recipe) | 1 shish kabob (202 g) | 202 | 104 | 210 | FNDDS 2706783 |
| lamb-kabob | 🍢 Lamb shish kabob with vegetables (USDA recipe) | 1 shish kabob (202 g) | 202 | 162 | 327 | FNDDS 2706780 |
| shrimp-kabob | 🍢 Shrimp shish kabob with vegetables (USDA recipe) | 1 shish kabob (202 g) | 202 | 83 | 168 | FNDDS 2706855 |
| egg-omelet-veg | 🍳 Vegetable omelet / scrambled eggs with tomato & greens (USDA recipe) | 1 egg portion (75 g) | 75 | 165 | 124 | FNDDS 2707237 |
| chicken-thigh-skin | 🍗 Chicken thigh, roasted, with skin | 1 thigh with skin, cooked (137 g) | 137 | 232 | 318 | SR 173625 |
| chicken-breast-fried | 🍗 Chicken breast, fried, meat only (no breading listed) | 3 oz cooked | 85 | 187 | 159 | SR 171078 |
| turkey-dark | 🦃 Turkey, dark meat, roasted | 3 oz cooked | 85 | 173 | 147 | SR 171091 |
| ground-turkey-93 | 🦃 Ground turkey 93% lean, broiled patty | 3 oz cooked patty | 85 | 207 | 176 | SR 174492 |
| ground-beef-85 | 🍔 Ground beef 85% lean, broiled patty | 3 oz cooked patty | 85 | 250 | 212 | SR 174032 |
| ground-beef-80 | 🍔 Ground beef 80% lean, broiled patty | 3 oz cooked patty | 85 | 270 | 230 | SR 171797 |
| flank-steak | 🥩 Flank steak, broiled, lean | 3 oz cooked | 85 | 186 | 158 | SR 174774 |
| brisket | 🥩 Beef brisket, flat half, braised | 3 oz cooked | 85 | 213 | 181 | SR 170613 |
| ribeye | 🥩 Rib eye steak, boneless, broiled | 3 oz cooked | 85 | 271 | 230 | SR 172164 |
| bacon | 🥓 Bacon, cooked (pan-fried) | 3 slices cooked (34.5 g) | 34.5 | 468 | 161 | SR 168322 |
| italian-sausage | 🌭 Italian pork sausage, cooked | 1 link (87 g) | 87 | 324 | 282 | SR 174586 |
| lamb-ground | 🍖 Ground lamb, broiled | 3 oz cooked | 85 | 283 | 241 | SR 172544 |
| lamb-chop | 🍖 Lamb chop (USDA survey) | 1 chop (90 g) | 90 | 264 | 238 | FNDDS 2705906 |
| sockeye-salmon | 🐟 Sockeye salmon, cooked | 3 oz cooked | 85 | 156 | 133 | SR 173692 |
| sockeye-canned | 🐟 Sockeye salmon, canned, drained | 3 oz drained | 85 | 167 | 142 | SR 173693 |
| chinook-salmon | 🐟 Chinook (king) salmon, cooked | 3 oz cooked | 85 | 231 | 196 | SR 171999 |
| herring | 🐟 Atlantic herring, cooked | 3 oz cooked | 85 | 203 | 173 | SR 175117 |
| octopus | 🐙 Octopus, cooked | 3 oz cooked | 85 | 164 | 139 | SR 174249 |
| squid-fried | 🦑 Squid (calamari), fried | 3 oz cooked | 85 | 175 | 149 | SR 171982 |
| oysters | 🦪 Pacific oysters, cooked | 3 oz cooked | 85 | 163 | 139 | SR 174250 |
| crayfish | 🦞 Crayfish, cooked | 3 oz cooked | 85 | 87 | 74 | SR 175170 |
| deviled-egg | 🥚 Deviled egg (USDA recipe) | 2 halves = 1 egg (30 g) | 30 | 198 | 59 | FNDDS 2707181 |
| egg-salad | 🥚 Egg salad, made with mayonnaise (USDA recipe) | ½ cup (111 g) | 111 | 257 | 285 | FNDDS 2707182 |
| american-cheese | 🧀 American cheese, pasteurized process | 1 slice (28 g) | 28 | 366 | 102 | SR 170853 |
| monterey-cheese | 🧀 Monterey Jack cheese | 1 oz (28 g) | 28 | 373 | 104 | SR 170844 |
| chocolate-milk | 🥛 Chocolate milk, reduced fat | 1 cup (250 g) | 250 | 76 | 190 | SR 170880 |
| evaporated-milk | 🥛 Evaporated milk, canned | ½ cup (126 g) | 126 | 134 | 169 | SR 171276 |
| milk-powder-nonfat | 🥛 Nonfat dry milk powder | ¼ cup dry (30 g) | 30 | 362 | 109 | SR 172195 |
| chana-saag | 🥬 Chana saag (chickpeas with greens, USDA recipe) | 1 cup prepared (245 g) | 245 | 89 | 218 | FNDDS 2709632 |
| kidney-beans-rice | 🍚 Kidney beans (rajma) and white rice (USDA recipe) | 1 cup prepared (170 g) | 170 | 158 | 269 | FNDDS 2708993 |
| black-beans-rice | 🍚 Black beans and white rice (USDA recipe) | 1 cup prepared (170 g) | 170 | 160 | 272 | FNDDS 2708994 |
| rice-lentils | 🍚 White rice with lentils (USDA recipe) | 1 cup prepared (207 g) | 207 | 150 | 310 | FNDDS 2709029 |
| lentil-curry-rice | 🍛 Lentil curry with rice (USDA recipe) | 1 cup prepared (200 g) | 200 | 118 | 236 | FNDDS 2707432 |
| baked-beans | 🫘 Baked beans, canned, no salt added | ½ cup (126.5 g) | 126.5 | 105 | 133 | SR 168128 |
| pecans | 🥜 Pecans | 1 oz (28 g) | 28 | 691 | 193 | SR 170182 |
| mixed-nuts | 🥜 Mixed nuts, dry roasted, no salt | 1 oz (28 g) | 28 | 607 | 170 | SR 170585 |
| macadamias | 🥜 Macadamia nuts, dry roasted, no salt | 1 oz (28 g) | 28 | 718 | 201 | SR 170179 |
| almond-butter | 🥜 Almond butter, no salt | 2 tbsp (32 g) | 32 | 614 | 196 | SR 168588 |
| pasta | 🍝 Pasta, cooked, no salt | 1 cup cooked (124 g) | 124 | 158 | 196 | SR 169737 |
| egg-noodles | 🍜 Egg noodles, cooked | 1 cup cooked (160 g) | 160 | 138 | 221 | SR 168919 |
| white-bread | 🍞 White bread | 1 slice (29 g) | 29 | 266 | 77 | SR 174924 |
| rye-bread | 🍞 Rye bread | 1 slice (32 g) | 32 | 259 | 83 | SR 172684 |
| pita | 🫓 Pita bread, white | 1 large pita (6½ in / 60 g) | 60 | 275 | 165 | SR 174915 |
| bagel | 🥯 Bagel, plain | 1 medium bagel (105 g) | 105 | 275 | 289 | SR 175049 |
| english-muffin | 🥯 English muffin, plain | 1 muffin (57 g) | 57 | 235 | 134 | SR 175063 |
| flour-tortilla | 🫓 Flour tortilla | 1 medium tortilla (45 g) | 45 | 306 | 138 | FNDDS 2707824 |
| corn-tortilla | 🫓 Corn tortilla | 2 medium tortillas (56 g) | 56 | 218 | 122 | FNDDS 2707823 |
| couscous | 🌾 Couscous, cooked | 1 cup cooked (157 g) | 157 | 112 | 176 | SR 169700 |
| barley | 🌾 Barley, pearled, cooked | 1 cup cooked (157 g) | 157 | 123 | 193 | SR 170285 |
| bulgur | 🌾 Bulgur, cooked | 1 cup cooked (182 g) | 182 | 83 | 151 | SR 170287 |
| wild-rice | 🍚 Wild rice, cooked | 1 cup cooked (164 g) | 164 | 101 | 166 | SR 168897 |
| oats-dry | 🥣 Rolled oats, dry (uncooked) | ½ cup dry (40.5 g) | 40.5 | 379 | 153 | SR 173904 |
| quinoa-dry | 🌾 Quinoa, dry (uncooked) | ¼ cup dry (42.5 g) | 42.5 | 368 | 156 | SR 168874 |
| puri | 🫓 Puri (USDA recipe) | 2 puris (72 g) | 72 | 409 | 294 | FNDDS 2707714 |
| upma | 🥣 Upma (USDA recipe) | 1 cup prepared (170 g) | 170 | 87 | 148 | FNDDS 2709128 |
| pancakes | 🥞 Pancakes, plain | 2 medium pancakes (100 g) | 100 | 282 | 282 | FNDDS 2708294 |
| french-toast | 🍞 French toast | 2 slices (130 g) | 130 | 273 | 355 | FNDDS 2708331 |
| waffle | 🧇 Waffle, plain, frozen | 2 waffles (70 g) | 70 | 285 | 200 | SR 175038 |
| chicken-curry-rice | 🍛 Chicken curry with rice (USDA recipe) | 1 cup (200 g) | 200 | 116 | 232 | FNDDS 2706438 |
| fish-curry-rice | 🍛 Fish curry with rice (USDA recipe) | 1 cup (200 g) | 200 | 107 | 214 | FNDDS 2706461 |
| beef-curry | 🍛 Beef curry (USDA recipe) | 1 cup (240 g) | 240 | 113 | 271 | FNDDS 2706388 |
| veg-biryani | 🍚 Vegetable biryani (USDA recipe) | 1 cup (172 g) | 172 | 109 | 187 | FNDDS 2708985 |
| grilled-cheese | 🥪 Grilled cheese sandwich, cheddar, on wheat | 1 sandwich (116 g) | 116 | 366 | 425 | FNDDS 2705805 |
| pb-sandwich | 🥪 Peanut butter sandwich, on white bread | 1 sandwich (92 g) | 92 | 382 | 351 | FNDDS 2707550 |
| turkey-sandwich | 🥪 Turkey sandwich on wheat | 1 regular sandwich (115 g) | 115 | 187 | 215 | FNDDS 2706983 |
| tuna-sandwich | 🥪 Tuna salad sandwich on wheat | 1 regular sandwich (180 g) | 180 | 217 | 391 | FNDDS 2707036 |
| chicken-salad-sandwich | 🥪 Chicken salad sandwich on wheat | 1 regular sandwich (180 g) | 180 | 245 | 441 | FNDDS 2706991 |
| egg-salad-sandwich | 🥪 Egg salad sandwich on wheat | 1 regular sandwich (180 g) | 180 | 259 | 466 | FNDDS 2707281 |
| mac-cheese | 🧀 Macaroni and cheese, box mix, prepared | 1 cup (189 g) | 189 | 164 | 310 | SR 169770 |
| lasagna-meat | 🍝 Lasagna with meat (USDA recipe) | 1 piece (206 g) | 206 | 139 | 286 | FNDDS 2708750 |
| quesadilla-cheese | 🫓 Cheese quesadilla | 1 quesadilla (120 g) | 120 | 316 | 379 | FNDDS 2708591 |
| chicken-nuggets | 🍗 Chicken nuggets | 6 nuggets (96 g) | 96 | 307 | 295 | FNDDS 2706092 |
| chicken-tenders | 🍗 Chicken tenders, breaded | 3 tenders (150 g) | 150 | 262 | 393 | FNDDS 2706103 |
| beef-stew | 🍲 Beef stew (USDA recipe) | 1 cup (255 g) | 255 | 107 | 273 | FNDDS 2706592 |
| chili-beans | 🌶️ Chili with beans, canned | 1 cup (256 g) | 256 | 103 | 264 | SR 175207 |
| taco-chicken | 🌮 Chicken taco with cheese, corn tortilla | 1 small/regular taco (105 g) | 105 | 211 | 222 | FNDDS 2708519 |
| burrito-beef-cheese | 🌯 Beef and cheese burrito | 1 small/regular burrito (190 g) | 190 | 267 | 507 | FNDDS 2708535 |
| tandoori-chicken | 🍗 Tandoori chicken (estimate) | 1 thigh, meat only (116 g cooked) + yogurt marinade & 1 tsp oil | 157.85 | — | ≈279 | Estimate from USDA ingredients |
| chicken-tikka | 🍢 Chicken tikka (estimate) | 1 cup boneless chunks (140 g cooked breast) + yogurt marinade & 1 tsp oil | 181.85 | — | ≈303 | Estimate from USDA ingredients |
| lamb-keema | 🍛 Lamb keema (spiced minced lamb, estimate) | 1 serving: 3 oz (85 g) cooked ground lamb + onion, tomato & 1 tsp oil (≈174 g) | 176.4 | — | ≈314 | Estimate from USDA ingredients |
| chicken-keema | 🍛 Chicken keema (spiced minced chicken, estimate) | 1 serving: 3 oz (85 g) cooked ground chicken + onion, tomato & 1 tsp oil (≈174 g) | 176.4 | — | ≈234 | Estimate from USDA ingredients |
| egg-biryani | 🍚 Egg biryani (estimate) | 1 plate: 1 cup cooked rice (158 g) + 2 hard-boiled eggs + 1 tsp oil & spices | 283.5 | — | ≈412 | Estimate from USDA ingredients |
| masala-omelette | 🍳 Masala omelette (estimate) | 2-egg omelette with onion, tomato, green chili & 1 tsp oil (≈165 g) | 164.5 | — | ≈200 | Estimate from USDA ingredients |
| egg-bhurji | 🍳 Egg bhurji (spiced scrambled eggs, estimate) | 2 eggs scrambled with onion, tomato, green chili & 1 tsp oil (≈187 g) | 186.5 | — | ≈239 | Estimate from USDA ingredients |
| egg-curry | 🍛 Egg curry (anda curry, estimate) | 2 hard-boiled eggs in onion-tomato gravy, 1 serving (≈219 g) | 215.35 | — | ≈271 | Estimate from USDA ingredients |
| butter-chicken | 🍛 Butter chicken (murgh makhani, estimate) | 1 cup: ¾ cup (105 g) cooked chicken in tomato-butter-cream gravy (≈254 g) | 257 | — | ≈358 | Estimate from USDA ingredients |
| chicken-korma | 🍛 Chicken korma (estimate) | 1 cup: ¾ cup (105 g) cooked chicken in yogurt-onion gravy (≈229 g) | 219 | — | ≈311 | Estimate from USDA ingredients |
| chana-masala | 🍛 Chana masala (chickpea curry, estimate) | 1 cup cooked chickpeas + onion-tomato masala & 2 tsp oil (≈269 g) | 279 | — | ≈385 | Estimate from USDA ingredients |
| rajma-masala | 🍛 Rajma masala (kidney bean curry, estimate) | 1 cup cooked kidney beans + onion-tomato masala & 2 tsp oil (≈282 g) | 292 | — | ≈341 | Estimate from USDA ingredients |
| dal-tadka | 🥣 Dal tadka (estimate) | 1 cup cooked masoor dal + tadka of 1 tsp ghee, onion & spices (≈226 g) | 249 | — | ≈311 | Estimate from USDA ingredients |
| matar-paneer | 🧀 Matar paneer (estimate) | 1 cup: paneer + cooked green peas in onion-tomato gravy (≈255 g) | 259 | — | ≈428 | Estimate from USDA ingredients |
| paneer-tikka | 🧀 Paneer tikka (estimate) | 3 oz (85 g) paneer cubes + yogurt marinade & 1 tsp oil (≈120 g) | 122.85 | — | ≈318 | Estimate from USDA ingredients |
| besan-chilla | 🥞 Besan chilla (chickpea-flour pancake, estimate) | 2 chillas: ½ cup (46 g) dry besan + onion & 1 tsp oil (≈71 g, plus water) | 75.5 | — | ≈228 | Estimate from USDA ingredients |
| lassi-sweet | 🥛 Sweet lassi (estimate) | 1 glass: 1 cup (245 g) plain whole-milk yogurt + water & sugar (sugar not counted) | 245 | — | ≈149 | Estimate from USDA ingredients |

### Calorie allowance & deficit / surplus (Results screen)

Formula: **daily calorie allowance = body weight (kg) × kcal/kg/day for the profile**, rounded to the nearest kcal. The weight is the same entered body weight used for the protein target. Users can enter their own allowance (for example one given by their doctor or dietitian); it is saved on the device only and can be reset to the weight estimate.

| Profile | Default kcal/kg/day | Basis | Status |
|---|---:|---|---|
| CKD, not on dialysis | 30 | Midpoint of KDOQI 2020 energy intake 25–35 kcal/kg/day | **NEEDS VERIFICATION** |
| Dialysis (HD / PD) | 30 | Midpoint of KDOQI 2020 energy intake 25–35 kcal/kg/day | **NEEDS VERIFICATION** |
| General adult | 30 | Educational default (no single guideline value); user can override | **NEEDS VERIFICATION** |
| Older adult (65+) | 30 | Educational default; user can override | **NEEDS VERIFICATION** |
| Active / athlete | 35 | Educational default within common athlete energy ranges; user can override | **NEEDS VERIFICATION** |
| My own goal (custom) | 30 | Educational default; user can override | **NEEDS VERIFICATION** |

- **Balance = allowance − day's total calories.** More than 50 kcal under the allowance → “N kcal deficit (below allowance)”; more than 50 kcal over → “N kcal surplus (above allowance)”; within ±50 kcal → “On target”. Marked ≈ when estimated dishes are on the plate.
- Note shown for CKD / dialysis: “KDOQI 2020 recommends 25–35 kcal/kg/day for adults with kidney disease. Check with your nephrologist or renal dietitian before running a large calorie deficit, to avoid muscle loss.”
- Note shown for other profiles: “If weight loss is your goal, a steady deficit of about 300–500 kcal a day is typical for gradual weight loss. Check with your doctor or dietitian about what's right for you.”
- The allowance does not account for age, sex, height or activity level (except the athlete default). Please decide whether that is acceptable for an educational app.

- [ ] Vegetarian audit removals accepted
- [ ] USDA calorie values accepted
- [ ] Calorie allowance defaults (kcal/kg/day) and deficit/surplus wording accepted

### 1-month estimated weight change (Results screen, added Dec 28 2026)

Shown inside the “Calories: allowance & deficit / surplus” card, and repeated in Copy Plan Text and the 1-page Print/PDF.

- **Formula:** monthly energy balance = (day's total calories − daily calorie allowance) × 30 days. Estimated weight change = |monthly energy balance| ÷ **3,500 kcal per lb**, and ÷ **7,700 kcal per kg** (the common “3,500 kcal ≈ 1 lb” rule of thumb). Shown to 1 decimal place, in the user's selected weight unit first, e.g. “≈4.3 lb (≈2.0 kg) loss over 30 days” (lb selected) or “≈2.0 kg (≈4.3 lb) loss over 30 days” (kg selected).
- Below the allowance → “loss”; above the allowance → “gain”. Within ±50 kcal/day of the allowance (same band as “On target”) → “Roughly weight-neutral over 30 days”.
- Updates live when foods are added or trimmed (Close the Gap) and when a custom calorie allowance is entered or reset.
- If any of the 3 granola bars with no USDA calorie value are on the plate, the estimate notes that those foods are left out of the calorie total.
- **Disclaimer (all profiles):** “Rough educational estimate (3,500 kcal/lb · 7,700 kcal/kg over 30 days). Actual weight change varies with metabolism, activity, hydration, and lean vs. fat mass — not medical advice.”
- **Extra sentence for CKD / dialysis profiles:** “In kidney disease, fluid balance can shift scale weight, so review any intentional weight-loss goal with your nephrologist or renal dietitian.”
- Caveat for review: the 3,500 kcal/lb rule assumes a constant deficit and overestimates long-term change because energy needs fall as weight changes; the 30-day window limits this, but please decide whether the wording is acceptable.

- [ ] 1-month weight-change projection (3,500 kcal/lb · 7,700 kcal/kg) and disclaimer wording accepted

## Dec 28 2026 update: App Critic fixes and Dr D's decisions (DRAFT — NEEDS DR D SIGN-OFF)

Dr D approved (Dec 28 2026) applying all 10 UX and bug fixes from the App Critic re-review of e4c9500, and made four medical decisions. All changes are on expand-food-database only; main is untouched and DRAFT = true stays on. Protein math and profile rates are unchanged.

### Dr D's medical decisions (Dec 28 2026)

1. **No 1-month weight-change projection for CKD or dialysis.** On CKD and dialysis profiles the 30-day weight projection is hidden in the Results calorie card, in Copy Plan Text, and in the 1-page Print/PDF. Those profiles still see total calories, the calorie allowance (KDOQI 2020 25–35 kcal/kg/day; default 30 kcal/kg/day) and the deficit/surplus, plus this prominent caution: “Weight-loss caution: In kidney disease, intentional weight loss or large calorie deficits can risk muscle loss and protein-energy wasting. Fluid balance affects scale weight. Review any weight-loss goal with your nephrologist or renal dietitian.”
2. **Custom calorie allowance floor raised from 500 to 1,200 kcal/day.** Valid range is now 1,200–6,000 kcal/day. Values outside it are rejected with “Enter a daily calorie allowance between 1,200 and 6,000 kcal.” A previously saved custom value below 1,200 is ignored and the weight estimate is used.
3. **No trim nudges for dialysis when over target.** When a dialysis plate is over or slightly over the protein target, the coaching acknowledges it positively (“Nice work meeting your protein goal. People on dialysis usually need plenty of protein.” / “People on dialysis usually need more protein, not less…”) and the 1-tap trim list is not shown. CKD keeps its gentle over-target coaching and trim options.
4. **3,500 kcal/lb caveat and citations.** On non-CKD profiles the disclaimer under the projection now reads: “Weight-loss disclaimer: This is an educational rough estimate only. The static 3,500 kcal/lb (7,700 kcal/kg) rule of thumb tends to overestimate real weight change over time as metabolism adapts. Real weight change varies with metabolism, activity, hydration, and lean vs. fat mass. This is not medical advice — check with a clinician or dietitian before starting a weight-loss plan.” It is shown prominently (highlighted box) right under the projection in the Results card, and repeated in Copy Plan Text and Print/PDF. Sources are shown in the calorie card and under More → About & sources: KDOQI 2020 Clinical Practice Guideline for Nutrition in CKD (energy 25–35 kcal/kg/day); Wishnofsky M, Am J Clin Nutr, 1958 (3,500 kcal/lb rule); Hall KD et al., Lancet, 2011 (limits of the static rule). The general, older adult, athlete and custom defaults are labeled “educational default” in the app.

### UX and bug fixes

1. **Congratulations card:** taps on the card body pass through to the buttons underneath; only the card's own buttons take taps. It dismisses on scroll, on switching tabs, or after 7 seconds. (Note: after a meal is complete, the + buttons on the Build list are disabled until the next meal is chosen; this is the existing meal-complete behavior, not the card.)
2. **Partial plates (non-CKD profiles):** the 30-day weight projection is shown only when at least 2 different meals have food and either at least 600 kcal or at least 50% of the protein target is on the plate. Otherwise the card, Copy Plan Text and Print/PDF say “Add the rest of your day's meals to see a 30-day weight estimate.” The weight-loss disclaimer is still shown.
3. **Primary button contrast:** the orange-pink gradient (#f97316 → #ec4899) is now burnt orange → berry (#c2410c → #be185d), so white text is at least 4.5:1 across the button.
4. **Prep notes:** “Peanuts, dry-roasted”, other dry-roasted nuts and seeds, and “cooked, dry heat” fish no longer get “Dry / uncooked: cook or prepare before eating”. Dry/uncooked ingredients (oats, quinoa, besan, chana dal, soya chunks) keep the note.
5. **Saved days:** Delete now asks “Delete this saved day?” with Delete / Keep. Saving a plate identical to an already saved day is skipped with “This day is already saved as …”. The card notes “Saves up to 30 days on this device”, and when the 31st save drops the oldest day the message says so. Loading a saved day from a different diet list asks first, e.g. “This saved day uses Desi non-veg and will switch your current … diet list.”
6. **Small labels:** “Top picks for this meal”, the selected diet and “All” counts, inactive tabs, the header target button, meal chip labels and “Food list” were darkened to at least 4.5:1; the Estimate badge is now 12 px.
7. **Close the gap:** whole foods are suggested first. At most one protein powder or shake is offered, placed after the whole-food suggestions, and a powder sold as 2 scoops is suggested at 1 scoop.
8. **Wording and units:** the Results title says “Your day so far” when under 70% of the protein target and “Keep building your day” when under target but at least 70%. Empty-meal notes use commas and “and” (“Lunch, Dinner, and Snack 1 are empty”). When kg is selected, kg is shown first in the Results summary line, Copy Plan Text and Print/PDF.
9. **Search:** “roti” now matches only the whole word roti, so it no longer returns rotisserie chicken; “rotis…” still finds rotisserie. Grocery search names: baked beans → “baked beans”, hard tofu → “hard tofu”.
10. **This file:** stale Dec 27 text corrected (Vegetarian count; “the app does not track calories”), and Dr D's Dec 28 decisions recorded above.

Still open for Dr D (not changed): weight basis (actual vs ideal/adjusted), CKD with diabetes 0.6–0.8 g/kg, dry ingredients shown as foods, “Egg white, raw” as a top pick, the even meal split, the 3 granola bars without USDA kcal, and sweet lassi sugar not counted.

- [ ] Dec 28 App Critic fixes accepted
- [ ] CKD/dialysis: no weight projection; kidney weight-loss caution wording accepted
- [ ] Custom calorie floor 1,200 kcal/day accepted
- [ ] Dialysis over-target: no trim nudges, positive wording accepted
- [ ] Weight-loss disclaimer with 3,500 kcal/lb caveat and citations accepted

## Dec 28 2026 update: calorie-food expansion (approved list + rasgulla estimate) (DRAFT — NEEDS DR D SIGN-OFF)

Dr D reviewed the proposed calorie-food list (`PROPOSED-CALORIE-FOODS.md`, 125 items) and its draft disclaimer on Dec 28 2026 and replied "looks good". On the same day he asked that foods with no USDA record be estimated: "If you don't have a USDA, make a rough estimate." Rasgulla, which the list left without numbers, is therefore added as a rough ESTIMATE built from USDA ingredients. All changes are on `expand-food-database` only; `main` is untouched and `DRAFT = true` stays on. Protein math and profile rates are unchanged. The app still does not track potassium or phosphorus; no K/phosphorus fields were added.

### Totals

| List | Before (344796c) | Now |
|---|---:|---:|
| All foods | 350 | **476** |
| Everyday US | 295 | **389** |
| Vegetarian | 226 | **352** |
| Desi vegetarian | 145 | **233** |
| Desi non-veg | 247 | **335** |
| Estimated dishes (labeled Estimate) | 17 | **42** |

Added: **126** foods = **101** from USDA records (SR Legacy / FNDDS 2021-2023) + **24** recipe-based ESTIMATES from the approved list + **1** rasgulla ESTIMATE. Skipped as duplicates of foods already in the app: **none**. Each approved row was checked against the existing 350 foods by name and by FDC ID; bagel, breads, roti, rice, pasta, boiled potato, peas, samosa, pakora and sweet lassi were already excluded from the approved list itself. "Rice pudding (closest USDA record to kheer)" and "Kheer (rice pudding, Indian) (estimate)" are both on the approved list and are both added, as two separate entries.

Values: every approved item shows exactly the kcal, protein, sodium and gram values from the approved list. `tools/build_content.py` still computes each value from USDA (record × grams, or the sum of USDA components) and stops if it differs from the approved value by more than rounding. Sodium on the new items is the approved whole-mg value (existing foods keep their sodium rounded to 5 mg).

Diet lists (editorial, please confirm): Desi staples, dishes and sweets follow the existing Desi placement (Desi vegetarian, Vegetarian, Desi non-veg), except rice pudding, which is on all four lists. Everyday items that are common in both cuisines (vegetables, fruit, oils, ghee, butter, sugar, honey, juices, cola, coffee, tea, chocolate, ice cream, popcorn, chips, baked potato, etc.) are on all four lists so they can be logged for calories on any diet. US-style items (buns, rolls, breakfast cereals, fries, crackers, cookies, doughnuts, cake, pie, dressings, mayonnaise, sweet tea, etc.) are on Everyday US and Vegetarian only, like the existing bagel. No new item contains meat, fish or egg.

Labeling: every estimated item has "(estimate)" in its name, `estimate: true` in `content.js`, the "Estimate" badge and "Estimated from USDA ingredients" note on its card, and the [Estimate] mark in Print, the same as the Dec 27 estimated dishes.

### Disclaimer added (approved wording)

> **Estimated nutrition values.** Where a food had no matching USDA record, its calorie, protein, and sodium values were estimated to the best of our ability from typical recipes and USDA ingredient data. Your actual food may be prepared differently (for example, with more or less oil, ghee, sugar, or salt), so the values you eat may differ from these estimates. This app is for general education and is not a substitute for advice from your doctor or dietitian.

Shown in More → About & sources ("Estimated nutrition values"), and included in Copy Plan Text, the older plan copy/share text, and the Print/PDF plan.

### USDA foods added (101)

| # | ID | Food | Serving | g | kcal | Protein g | Sodium mg | Source | Sets |
|---:|---|---|---|---:|---:|---:|---:|---|---|
| 1 | hamburger-bun | 🍔 Hamburger bun, white | 1 bun (52 g) | 52 | 139 | 4.9 | 234 | 2707657 (FNDDS): Roll, white, hamburger bun | us, veg |
| 2 | hot-dog-bun | 🌭 Hot dog bun, white | 1 bun (45 g) | 45 | 120 | 4.2 | 202 | 2707656 (FNDDS): Roll, white, hot dog bun | us, veg |
| 3 | dinner-roll | 🍞 Dinner roll, white, soft | 1 medium roll (43 g) | 43 | 120 | 4.2 | 212 | 2707654 (FNDDS): Roll, white, soft | us, veg |
| 4 | kaiser-roll | 🍞 Kaiser / hard roll, white | 1 medium roll (56 g) | 56 | 164 | 5.5 | 305 | 2707655 (FNDDS): Roll, white, hard | us, veg |
| 5 | hoagie-roll | 🥖 Hoagie / sub roll, white | 1 medium (8") roll (106 g) | 106 | 296 | 10.4 | 524 | 2707663 (FNDDS): Roll, white, hoagie, submarine | us, veg |
| 6 | croissant | 🥐 Croissant, butter | 1 medium croissant (57 g) | 57 | 231 | 4.7 | 171 | 2707678 (FNDDS): Croissant | us, veg |
| 7 | biscuit | 🍞 Biscuit | 1 biscuit (45 g) | 45 | 166 | 3.2 | 441 | 2707801 (FNDDS): Biscuit, NFS | us, veg |
| 8 | cornbread | 🍞 Cornbread, from mix | 1 piece (60 g) | 60 | 198 | 4.0 | 359 | 2707810 (FNDDS): Cornbread, prepared from mix | us, veg |
| 9 | garlic-bread | 🥖 Garlic bread | 1 medium slice (79 g) | 79 | 276 | 6.6 | 490 | 2707626 (FNDDS): Garlic bread, NFS | us, veg |
| 10 | muffin | 🧁 Muffin (plain/bakery style) | 1 medium muffin (130 g) | 130 | 488 | 5.8 | 437 | 2707829 (FNDDS): Muffin, NFS | us, veg |
| 11 | corn-flakes | 🥣 Corn flakes | 1 cup (30 g) | 30 | 110 | 1.9 | 211 | 2708453 (FNDDS): Cereal, corn flakes, plain | us, veg |
| 12 | cereal-os | 🥣 O's cereal, plain (Cheerios-type) | 1 cup (30 g) | 30 | 112 | 3.7 | 152 | 2708448 (FNDDS): Cereal, O's, plain | us, veg |
| 13 | cereal-os-honey-nut | 🥣 Honey nut O's cereal | 1 cup (40 g) | 40 | 154 | 3.4 | 232 | 2708464 (FNDDS): Cereal, O's, honey nut | us, veg |
| 14 | bran-flakes | 🥣 Bran flakes | 1 cup (50 g) | 50 | 180 | 4.8 | 292 | 2708456 (FNDDS): Cereal, bran flakes, plain | us, veg |
| 15 | shredded-wheat | 🥣 Shredded wheat | 1 cup (45 g) | 45 | 161 | 5.3 | 1 | 2708479 (FNDDS): Cereal, shredded wheat, plain | us, veg |
| 16 | cereal-rice-crisp | 🥣 Rice Krispies-type cereal, plain | 1 cup (25 g) | 25 | 90 | 1.7 | 126 | 2708455 (FNDDS): Cereal, rice crispy, plain | us, veg |
| 17 | granola-cereal | 🥣 Granola cereal | ½ cup (USDA 1 cup = 110 g) (55 g) | 55 | 231 | 5.4 | 89 | 2708461 (FNDDS): Cereal, granola | us, veg |
| 18 | grits | 🥣 Grits, cooked | 1 cup cooked (240 g) | 240 | 170 | 2.9 | 194 | 2708363 (FNDDS): Grits, NFS | us, veg |
| 19 | cream-of-wheat | 🥣 Cream of wheat / farina, cooked | 1 cup cooked (240 g) | 240 | 122 | 3.5 | 173 | 2708434 (FNDDS): Cream of wheat, regular or quick, made with water, no added fat | us, veg, desi, desinv |
| 20 | sweet-potato-baked | 🍠 Sweet potato, baked, no added fat | 1 medium (150 g) | 150 | 123 | 2.5 | 231 | 2709699 (FNDDS): Sweet potato, baked, no added fat | us, veg, desi, desinv |
| 21 | corn-cooked | 🌽 Corn, cooked, no added fat | 1 ear (105 g) | 105 | 90 | 3.4 | 138 | 2709910 (FNDDS): Corn, fresh, cooked, no added fat | us, veg, desi, desinv |
| 22 | carrots-cooked | 🥕 Carrots, cooked, no added fat | ½ cup (78 g) | 78 | 39 | 0.8 | 165 | 2709664 (FNDDS): Carrots, fresh, cooked, no added fat | us, veg, desi, desinv |
| 23 | potato-baked | 🥔 Potato, baked | 1 medium (285 g) | 285 | 265 | 5.6 | 516 | 2709383 (FNDDS): Potato, baked, NFS | us, veg, desi, desinv |
| 24 | mashed-potatoes | 🥔 Mashed potatoes, made with milk | ½ cup (125 g) | 125 | 142 | 2.7 | 262 | 2709496 (FNDDS): Potato, mashed, from fresh, made with milk | us, veg, desi, desinv |
| 25 | french-fries | 🍟 French fries | medium serving (USDA 110 g) | 110 | 218 | 2.1 | 155 | 2709458 (FNDDS): Potato, french fries, from fresh, fried | us, veg |
| 26 | hash-browns | 🥔 Hash browns | 1 patty (55 g) | 55 | 119 | 1.4 | 219 | 2709477 (FNDDS): Potato, hash brown, NFS | us, veg |
| 27 | beets-cooked | 🟣 Beets, cooked, no added fat | ½ cup (85 g) | 85 | 38 | 1.4 | 172 | 2709872 (FNDDS): Beets, fresh, cooked, no added fat | us, veg, desi, desinv |
| 28 | salad-greens | 🥗 Mixed salad greens | 2 cups (70 g) | 70 | 15 | 0.9 | 29 | 2709792 (FNDDS): Mixed salad greens, raw | us, veg, desi, desinv |
| 29 | lettuce | 🥬 Lettuce, raw | 1 cup (35 g) | 35 | 7 | 0.3 | 8 | 2709789 (FNDDS): Lettuce, raw | us, veg, desi, desinv |
| 30 | tomato | 🍅 Tomato, raw | 1 medium (125 g) | 125 | 25 | 1.0 | 5 | 2709719 (FNDDS): Tomatoes, raw | us, veg, desi, desinv |
| 31 | cucumber | 🥒 Cucumber, raw | ½ cup sliced (60 g) | 60 | 10 | 0.4 | 1 | 2709784 (FNDDS): Cucumber, raw | us, veg, desi, desinv |
| 32 | onion | 🧅 Onion, raw | ¼ cup chopped (40 g) | 40 | 15 | 0.3 | 0 | 2709795 (FNDDS): Onions, raw | us, veg, desi, desinv |
| 33 | cabbage | 🥬 Cabbage, raw | 1 cup shredded (90 g) | 90 | 28 | 0.9 | 14 | 2709773 (FNDDS): Cabbage, green, raw | us, veg, desi, desinv |
| 34 | cauliflower-cooked | 🥦 Cauliflower, cooked, no added fat | 1 cup (155 g) | 155 | 40 | 3.1 | 236 | 2709897 (FNDDS): Cauliflower, fresh, cooked, no added fat | us, veg, desi, desinv |
| 35 | green-beans-cooked | 🫛 Green beans, cooked, no added fat | 1 cup (140 g) | 140 | 59 | 2.9 | 169 | 2709852 (FNDDS): Green beans, fresh, cooked, no added fat | us, veg, desi, desinv |
| 36 | bell-pepper-green | 🫑 Green bell pepper, raw | ½ cup chopped (75 g) | 75 | 17 | 0.5 | 0 | 2709800 (FNDDS): Peppers, sweet, green, raw | us, veg, desi, desinv |
| 37 | celery | 🥬 Celery, raw | 1 stalk (40 g) | 40 | 7 | 0.2 | 39 | 2709778 (FNDDS): Celery, raw | us, veg, desi, desinv |
| 38 | eggplant-cooked | 🍆 Eggplant, cooked, no added fat | 1 cup (95 g) | 95 | 26 | 1.0 | 121 | 2709929 (FNDDS): Eggplant, cooked, no added fat | us, veg, desi, desinv |
| 39 | okra-cooked | 🌿 Okra, cooked, no added fat | ½ cup (80 g) | 80 | 28 | 1.7 | 106 | 2709944 (FNDDS): Okra, fresh, cooked, no added fat | us, veg, desi, desinv |
| 40 | coleslaw | 🥗 Coleslaw | ½ cup (110 g) | 110 | 50 | 0.9 | 296 | 2709816 (FNDDS): Cabbage salad, NFS | us, veg |
| 41 | orange | 🍊 Orange | 1 medium (154 g) | 154 | 77 | 1.4 | 6 | 2709171 (FNDDS): Orange, raw | us, veg, desi, desinv |
| 42 | grapes | 🍇 Grapes | 1 cup (150 g) | 150 | 124 | 1.4 | 8 | 2709237 (FNDDS): Grapes, raw | us, veg, desi, desinv |
| 43 | strawberries | 🍓 Strawberries | 1 cup (150 g) | 150 | 54 | 1.0 | 0 | 2709283 (FNDDS): Strawberries, raw | us, veg, desi, desinv |
| 44 | blueberries | 🫐 Blueberries | 1 cup (150 g) | 150 | 96 | 1.0 | 0 | 2709275 (FNDDS): Blueberries, raw | us, veg, desi, desinv |
| 45 | mango | 🥭 Mango | 1 cup sliced (165 g) | 165 | 99 | 1.4 | 2 | 2709242 (FNDDS): Mango, raw | us, veg, desi, desinv |
| 46 | watermelon | 🍉 Watermelon | 1 cup diced (155 g) | 155 | 46 | 0.9 | 2 | 2709270 (FNDDS): Watermelon, raw | us, veg, desi, desinv |
| 47 | cantaloupe | 🍈 Cantaloupe | 1 cup cubed (155 g) | 155 | 59 | 1.3 | 46 | 2709226 (FNDDS): Cantaloupe, raw | us, veg, desi, desinv |
| 48 | pear | 🍐 Pear | 1 medium (180 g) | 180 | 106 | 0.7 | 5 | 2709254 (FNDDS): Pear, raw | us, veg, desi, desinv |
| 49 | peach | 🍑 Peach | 1 medium (150 g) | 150 | 69 | 1.4 | 20 | 2709249 (FNDDS): Peach, raw | us, veg, desi, desinv |
| 50 | pineapple | 🍍 Pineapple, raw | 1 cup chunks (165 g) | 165 | 99 | 0.8 | 0 | 2709260 (FNDDS): Pineapple, raw | us, veg, desi, desinv |
| 51 | raisins | 🍇 Raisins | small box (1.5 oz) (43 g) | 43 | 129 | 1.4 | 11 | 2709212 (FNDDS): Raisins | us, veg, desi, desinv |
| 52 | guava | 🍈 Guava | 1 fruit (55 g) | 55 | 37 | 1.4 | 1 | 2709238 (FNDDS): Guava, raw | us, veg, desi, desinv |
| 53 | vegetable-oil | 🫗 Vegetable oil | 1 tbsp (14 g) | 14 | 126 | 0.0 | 0 | 2710180 (FNDDS): Vegetable oil, NFS | us, veg, desi, desinv |
| 54 | olive-oil | 🫒 Olive oil | 1 tbsp (14 g) | 14 | 126 | 0.0 | 0 | 2710186 (FNDDS): Olive oil | us, veg, desi, desinv |
| 55 | canola-oil | 🫗 Canola oil | 1 tbsp (14 g) | 14 | 126 | 0.0 | 0 | 2710188 (FNDDS): Canola oil | us, veg, desi, desinv |
| 56 | ghee | 🧈 Ghee | 1 tbsp (14 g) | 14 | 123 | 0.0 | 0 | 2710168 (FNDDS): Ghee, clarified butter | us, veg, desi, desinv |
| 57 | butter | 🧈 Butter | 1 tbsp (14 g) | 14 | 104 | 0.1 | 73 | 2710154 (FNDDS): Butter, NFS | us, veg, desi, desinv |
| 58 | margarine | 🧈 Margarine, stick | 1 tbsp (14 g) | 14 | 100 | 0.0 | 105 | 2710159 (FNDDS): Margarine, stick | us, veg, desi, desinv |
| 59 | mayonnaise | 🥚 Mayonnaise, regular | 1 tbsp (13.8 g) | 13.8 | 94 | 0.1 | 88 | 2710204 (FNDDS): Mayonnaise, regular | us, veg |
| 60 | cream-cheese | 🧀 Cream cheese | 2 tbsp (30 g) | 30 | 103 | 1.7 | 110 | 2705760 (FNDDS): Cream cheese, regular, plain | us, veg |
| 61 | sour-cream | 🥛 Sour cream | 2 tbsp (30 g) | 30 | 59 | 0.9 | 15 | 2705614 (FNDDS): Sour cream, regular | us, veg |
| 62 | ranch-dressing | 🥗 Ranch / salad dressing | 2 tbsp (30 g) | 30 | 129 | 0.4 | 243 | 2710212 (FNDDS): Ranch dressing | us, veg |
| 63 | half-and-half | 🥛 Half and half (coffee) | 2 tbsp (30 g) | 30 | 39 | 0.9 | 18 | 2705594 (FNDDS): Cream, half and half | us, veg, desi, desinv |
| 64 | sugar-white | 🍬 Sugar, white granulated | 1 tsp (4.2 g) | 4.2 | 17 | 0.0 | 0 | 2710258 (FNDDS): Sugar, white, granulated or lump | us, veg, desi, desinv |
| 65 | sugar-brown | 🍬 Sugar, brown | 1 tsp (4.6 g) | 4.6 | 17 | 0.0 | 1 | 2710260 (FNDDS): Sugar, brown | us, veg, desi, desinv |
| 66 | honey | 🍯 Honey | 1 tbsp (20 g) | 20 | 61 | 0.1 | 1 | 2710281 (FNDDS): Honey | us, veg, desi, desinv |
| 67 | jam | 🍓 Jam or jelly | 1 tbsp (20 g) | 20 | 52 | 0.0 | 5 | 2710299 (FNDDS): Jam or jelly, NFS | us, veg, desi, desinv |
| 68 | pancake-syrup | 🥞 Pancake syrup | 2 tbsp (40 g) | 40 | 106 | 0.0 | 24 | 2710273 (FNDDS): Pancake syrup | us, veg |
| 69 | ketchup | 🍅 Ketchup | 1 tbsp (17 g) | 17 | 19 | 0.2 | 158 | 2709733 (FNDDS): Ketchup | us, veg |
| 70 | orange-juice | 🧃 Orange juice, 100% | 1 cup (8 fl oz) (248 g) | 248 | 117 | 1.9 | 5 | 2709186 (FNDDS): Orange juice, 100%, NFS | us, veg, desi, desinv |
| 71 | apple-juice | 🧃 Apple juice, 100% | 1 cup (8 fl oz) (248 g) | 248 | 119 | 0.2 | 12 | 2709320 (FNDDS): Apple juice, 100% | us, veg, desi, desinv |
| 72 | cola | 🥤 Cola / regular soda | 1 can (12 fl oz) (372 g) | 372 | 156 | 0.0 | 11 | 2710541 (FNDDS): Soft drink, cola | us, veg, desi, desinv |
| 73 | sweet-tea | 🧋 Sweet tea (iced tea sweetened with sugar) | 12 fl oz (372 g) | 372 | 119 | 0.0 | 11 | 2710515 (FNDDS): Tea, iced, brewed, black, pre-sweetened with sugar | us, veg |
| 74 | lemonade | 🍋 Lemonade | 1 cup (8 fl oz) (248 g) | 248 | 114 | 0.0 | 15 | 2710570 (FNDDS): Lemonade, fruit juice drink | us, veg, desi, desinv |
| 75 | sports-drink | 🥤 Sports drink | 1 bottle (20 fl oz) (620 g) | 620 | 161 | 0.0 | 242 | 2710771 (FNDDS): Sports drink, NFS | us, veg, desi, desinv |
| 76 | tea-milk | 🍵 Tea with milk, hot (unsweetened) | 1 cup (240 g) | 240 | 122 | 3.8 | 48 | 2710506 (FNDDS): Tea, hot, with milk | us, veg, desi, desinv |
| 77 | coffee-black | ☕ Coffee, brewed, black | 1 cup (8 fl oz) (240 g) | 240 | 2 | 0.3 | 5 | 2710375 (FNDDS): Coffee, brewed | us, veg, desi, desinv |
| 78 | chocolate-milk-whole | 🥛 Chocolate milk, whole | 1 cup (248 g) | 248 | 206 | 7.9 | 149 | 2705467 (FNDDS): Chocolate milk, whole | us, veg, desi, desinv |
| 79 | potato-chips | 🥔 Potato chips, plain | 1 small bag (1 oz) (28 g) | 28 | 149 | 1.8 | 148 | 2709422 (FNDDS): Potato chips, plain | us, veg, desi, desinv |
| 80 | tortilla-chips | 🌽 Tortilla chips, plain | 1 oz (USDA 30 g) | 30 | 142 | 2.1 | 98 | 2708202 (FNDDS): Tortilla chips, plain | us, veg |
| 81 | saltines | 🍘 Saltine crackers | 6 crackers (18 g) | 18 | 75 | 1.7 | 169 | 2708167 (FNDDS): Crackers, saltine | us, veg |
| 82 | buttery-crackers | 🍘 Buttery round crackers (Ritz-type) | 6 crackers (18 g) | 18 | 92 | 1.2 | 131 | 2708146 (FNDDS): Crackers, butter, plain | us, veg |
| 83 | cookie-choc-chip | 🍪 Cookie, chocolate chip | 2 medium cookies (60 g) | 60 | 303 | 3.5 | 157 | 2707910 (FNDDS): Cookie, chocolate chip, made from home recipe or purchased at a bakery | us, veg |
| 84 | cookies-assorted | 🍪 Cookies, assorted (NFS) | 2 medium cookies (60 g) | 60 | 295 | 3.1 | 187 | 2707899 (FNDDS): Cookie, NFS | us, veg |
| 85 | ice-cream-vanilla | 🍨 Ice cream, vanilla | ½ cup (67.5 g) | 67.5 | 140 | 2.4 | 54 | 2705630 (FNDDS): Ice cream, vanilla | us, veg, desi, desinv |
| 86 | milk-chocolate | 🍫 Milk chocolate candy | 1 regular bar (1.6 oz) (45 g) | 45 | 241 | 3.4 | 36 | 2710328 (FNDDS): Chocolate candy | us, veg, desi, desinv |
| 87 | popcorn | 🍿 Popcorn | 3 cups popped (42 g) | 42 | 218 | 3.8 | 321 | 2708216 (FNDDS): Popcorn, NFS | us, veg, desi, desinv |
| 88 | pretzels | 🥨 Pretzels, hard, salted | 1 oz (28 g) | 28 | 108 | 2.8 | 314 | 2708249 (FNDDS): Pretzels, hard, plain, salted | us, veg |
| 89 | doughnut | 🍩 Doughnut | 1 doughnut (75 g) | 75 | 320 | 4.1 | 284 | 2708062 (FNDDS): Doughnut, NFS | us, veg |
| 90 | chocolate-cake | 🍰 Chocolate cake with chocolate icing | 1 slice (115 g) | 115 | 397 | 3.8 | 339 | 2707866 (FNDDS): Cake or cupcake, chocolate with chocolate icing, bakery | us, veg |
| 91 | apple-pie | 🥧 Apple pie | 1 slice (150 g) | 150 | 444 | 4.1 | 326 | 2707995 (FNDDS): Pie, apple | us, veg |
| 92 | cinnamon-roll | 🍥 Cinnamon roll, frosted | 1 medium (90 g) | 90 | 407 | 4.0 | 274 | 2707668 (FNDDS): Roll, sweet, cinnamon bun, frosted | us, veg |
| 93 | pav | 🍞 Pav (Indian bread roll) | 1 pav (43 g) | 43 | 133 | 4.7 | 201 | 172793 (SR Legacy): Rolls, dinner, plain, commercially prepared (includes brown-and-serve) | desi, veg, desinv |
| 94 | medu-vada | 🍩 Medu vada | 2 vadas (60 g) | 60 | 160 | 7.6 | 189 | 2709130 (FNDDS): Vada | desi, veg, desinv |
| 95 | papad | 🫓 Papad, grilled or broiled | 1 papad (9 g) | 9 | 33 | 2.3 | 157 | 2707429 (FNDDS): Papad, grilled or broiled | desi, veg, desinv |
| 96 | vegetable-curry | 🍛 Vegetable curry (mixed sabzi-style) | 1 cup (240 g) | 240 | 206 | 3.8 | 931 | 2710067 (FNDDS): Vegetable curry | desi, veg, desinv |
| 97 | millet-cooked | 🥣 Cooked millet (bajra) | 1 cup cooked (170 g) | 170 | 201 | 6.0 | 286 | 2708377 (FNDDS): Millet | desi, veg, desinv |
| 98 | barfi | 🍬 Barfi / burfi | 1 piece (45 g) | 45 | 128 | 2.4 | 32 | 2705700 (FNDDS): Barfi or Burfi, Indian dessert | desi, veg, desinv |
| 99 | ladoo | 🍬 Ladoo | 1 piece (60 g) | 60 | 247 | 4.2 | 84 | 2710351 (FNDDS): Ladoo, round ball | desi, veg, desinv |
| 100 | firni | 🍮 Firni (Indian milk pudding) | ½ cup (130 g) | 130 | 187 | 4.7 | 39 | 2705686 (FNDDS): Firni, Indian pudding | desi, veg, desinv |
| 101 | rice-pudding | 🍮 Rice pudding (closest USDA record to kheer) | ½ cup (130 g) | 130 | 140 | 4.2 | 126 | 2705685 (FNDDS): Pudding, rice | us, veg, desi, desinv |

### ESTIMATED foods added (25), listed separately for sign-off

| # | ID | Food | Serving | g | Est. kcal | Est. protein g | Est. sodium mg | Sets |
|---:|---|---|---|---:|---:|---:|---:|---|
| 1 | masala-chai | ☕ Masala chai with milk and sugar (estimate) | 1 cup (240 ml, 248 g) | 248 | 107 | 3.8 | 55 | us, veg, desi, desinv |
| 2 | dhokla | 🟨 Dhokla (khaman) (estimate) | 2 pieces (77 g) | 77 | 153 | 6.2 | 449 | desi, veg, desinv |
| 3 | thepla | 🫓 Thepla (estimate) | 1 thepla (41 g) | 41 | 102 | 2.9 | 132 | desi, veg, desinv |
| 4 | khakhra | 🫓 Khakhra (estimate) | 2 khakhra (25 g) | 25 | 62 | 2.0 | 97 | desi, veg, desinv |
| 5 | handvo | 🥧 Handvo (estimate) | 1 piece (about 1/6 of batch) (93 g) | 93 | 158 | 4.5 | 325 | desi, veg, desinv |
| 6 | khandvi | 🟨 Khandvi (estimate) | 6 rolls (89 g) | 89 | 139 | 6.7 | 339 | desi, veg, desinv |
| 7 | fafda | 🥨 Fafda (estimate) | 3–4 strips (34 g) | 34 | 174 | 5.6 | 210 | desi, veg, desinv |
| 8 | sev | 🥨 Sev / gathiya (estimate) | 30 g (small handful) | 30 | 152 | 4.9 | 184 | desi, veg, desinv |
| 9 | poha | 🍚 Poha (estimate) | 1 cup (132 g) | 132 | 288 | 5.6 | 393 | desi, veg, desinv |
| 10 | sabudana-khichdi | 🍚 Sabudana khichdi (estimate) | 1 cup (176 g) | 176 | 374 | 4.4 | 392 | desi, veg, desinv |
| 11 | vegetable-khichdi | 🍚 Vegetable khichdi (estimate) | 1 cup (279 g) | 279 | 257 | 8.7 | 404 | desi, veg, desinv |
| 12 | bhakri | 🫓 Bhakri, whole wheat (estimate) | 1 bhakri (50 g) | 50 | 113 | 4.0 | 146 | desi, veg, desinv |
| 13 | bajra-rotla | 🫓 Bajra rotla / bajra roti (estimate) | 1 rotla (54 g) | 54 | 115 | 3.2 | 130 | desi, veg, desinv |
| 14 | jowar-bhakri | 🫓 Jowar bhakri / jowar roti (estimate) | 1 bhakri (54 g) | 54 | 108 | 2.5 | 130 | desi, veg, desinv |
| 15 | aloo-paratha | 🫓 Aloo paratha (estimate) | 1 paratha (76 g) | 76 | 155 | 3.8 | 196 | desi, veg, desinv |
| 16 | pav-bhaji | 🍛 Pav bhaji (estimate) | 1 cup bhaji + 2 pav (238 g) | 238 | 307 | 6.7 | 774 | desi, veg, desinv |
| 17 | vada-pav | 🍔 Vada pav (estimate) | 1 vada pav (118 g) | 118 | 323 | 8.9 | 407 | desi, veg, desinv |
| 18 | kachori | 🥟 Kachori (estimate) | 1 kachori (36 g) | 36 | 178 | 3.9 | 196 | desi, veg, desinv |
| 19 | uttapam | 🥞 Uttapam (estimate) | 1 uttapam (94 g) | 94 | 156 | 3.9 | 199 | desi, veg, desinv |
| 20 | gulab-jamun | 🟤 Gulab jamun (estimate) | 2 pieces (45 g) | 45 | 233 | 4.7 | 62 | desi, veg, desinv |
| 21 | jalebi | 🥨 Jalebi (estimate) | 2 pieces (about 50 g) | 50 | 204 | 2.0 | 2 | desi, veg, desinv |
| 22 | sooji-halwa | 🍮 Sooji halwa / sheera (estimate) | ½ cup (132 g) | 132 | 277 | 3.2 | 1 | desi, veg, desinv |
| 23 | kheer | 🍚 Kheer (rice pudding, Indian) (estimate) | ½ cup (100 g) | 100 | 175 | 5.1 | 55 | desi, veg, desinv |
| 24 | shrikhand | 🍮 Shrikhand (estimate) | ½ cup (125 g) | 125 | 158 | 3.5 | 46 | desi, veg, desinv |
| 25 | rasgulla | ⚪ Rasgulla (estimate) | 2 pieces (about 80 g with syrup) | 80 | 238 | 6.3 | 85 | desi, veg, desinv |

Recipe basis and assumptions for each estimate:

- **Masala chai with milk and sugar (estimate)** (`masala-chai`): ESTIMATE. Basis: 120 g brewed black tea (about ½ cup) [FNDDS 2710488] + ½ cup whole milk [SR Legacy 171265] + 2 tsp sugar [SR Legacy 169655]; serving = 1 of batch. Assumes roughly half milk, half tea, 2 tsp sugar; milk and sugar vary widely.
- **Dhokla (khaman) (estimate)** (`dhokla`): ESTIMATE. Basis: 100 g besan [SR Legacy 174288] + 50 g whole-milk yogurt [SR Legacy 171284] + 15 g oil (batter + tempering) [SR Legacy 172370] + 10 g sugar [SR Legacy 169655] + 3 g salt [SR Legacy 173468] + 2 g baking soda / fruit salt [SR Legacy 175040] + 5 g lemon juice [SR Legacy 167747] + 3 g sesame seeds [SR Legacy 170150] + 1 g mustard seeds [SR Legacy 170929]; serving = 0.25 of batch. Assumes the batch makes 8 pieces and batter water adds about 120 g (no nutrients). No USDA record for prepared dhokla (only branded dry mixes, not allowed).
- **Thepla (estimate)** (`thepla`): ESTIMATE. Basis: 120 g whole-wheat flour [SR Legacy 168893] + 30 g yogurt [SR Legacy 171284] + 20 g oil [SR Legacy 172370] + 2 g salt [SR Legacy 173468] + 2 g fenugreek seeds [SR Legacy 171324] + 1 g turmeric [SR Legacy 172231]; serving = 0.167 of batch. Assumes 6 theplas per batch; water about 70 g.
- **Khakhra (estimate)** (`khakhra`): ESTIMATE. Basis: 60 g whole-wheat flour [SR Legacy 168893] + 5 g oil [SR Legacy 172370] + 1 g salt [SR Legacy 173468]; serving = 0.25 of batch. Assumes 8 khakhra per batch; water about 35 g.
- **Handvo (estimate)** (`handvo`): ESTIMATE. Basis: 100 g rice [SR Legacy 168877] + 30 g toor dal [SR Legacy 172436] + 20 g moong [SR Legacy 174256] + 20 g urad [SR Legacy 174259] + 150 g bottle gourd (calabash) [SR Legacy 169353] + 50 g yogurt [SR Legacy 171284] + 30 g oil [SR Legacy 172370] + 4 g salt [SR Legacy 173468] + 5 g sesame [SR Legacy 170150]; serving = 0.167 of batch. Vegetable and dal mix varies; water about 150 g.
- **Khandvi (estimate)** (`khandvi`): ESTIMATE. Basis: 50 g besan [SR Legacy 174288] + 200 g buttermilk [SR Legacy 167697] + 10 g oil (tempering) [SR Legacy 172370] + 3 g sesame [SR Legacy 170150] + 1 g mustard seeds [SR Legacy 170929] + 2 g salt [SR Legacy 173468] + 0.5 g turmeric [SR Legacy 172231]; serving = 0.333 of batch. Assumes batch makes about 18 rolls.
- **Fafda (estimate)** (`fafda`): ESTIMATE. Basis: 100 g besan [SR Legacy 174288] + 30 g oil absorbed in frying (assumed) [SR Legacy 171410] + 5 g oil in dough [SR Legacy 172370] + 2 g salt [SR Legacy 173468]; serving = 0.25 of batch. Frying oil absorption assumed at about 30% of besan weight; real absorption varies.
- **Sev / gathiya (estimate)** (`sev`): ESTIMATE. Basis: 100 g besan [SR Legacy 174288] + 35 g oil absorbed in frying (assumed) [SR Legacy 171410] + 2 g salt [SR Legacy 173468]; serving = 0.219 of batch. Oil absorption assumed; serving is 30 g of the 137 g batch.
- **Poha (estimate)** (`poha`): ESTIMATE. Basis: 80 g flattened rice, proxied by raw white rice [SR Legacy 168877] + 40 g onion [SR Legacy 170000] + 50 g boiled potato [SR Legacy 170440] + 15 g peanuts [SR Legacy 172430] + 15 g oil [SR Legacy 172370] + 2 g salt [SR Legacy 173468] + 1 g mustard seeds [SR Legacy 170929] + 0.5 g turmeric [SR Legacy 172231]; serving = 0.5 of batch. USDA has no flattened-rice (poha) record in SR/FNDDS; raw white rice used as proxy. Branded 'Thick Poha' exists but branded records are not allowed.
- **Sabudana khichdi (estimate)** (`sabudana-khichdi`): ESTIMATE. Basis: 100 g dry tapioca pearls (sabudana) [SR Legacy 169717] + 30 g peanuts [SR Legacy 172430] + 50 g boiled potato [SR Legacy 170440] + 20 g oil [SR Legacy 172370] + 2 g salt [SR Legacy 173468]; serving = 0.5 of batch. Peanut and oil amounts vary.
- **Vegetable khichdi (estimate)** (`vegetable-khichdi`): ESTIMATE. Basis: 60 g rice [SR Legacy 168877] + 30 g moong [SR Legacy 174256] + 15 g lentils [SR Legacy 172420] + 30 g carrot [SR Legacy 170393] + 30 g green peas [SR Legacy 170419] + 30 g onion [SR Legacy 170000] + 10 g ghee [FNDDS 2710168] + 2 g salt [SR Legacy 173468] + 0.5 g turmeric [SR Legacy 172231]; serving = 0.5 of batch. Water about 350 g; serving assumes half the cooked batch.
- **Bhakri, whole wheat (estimate)** (`bhakri`): ESTIMATE. Basis: 120 g whole-wheat flour [SR Legacy 168893] + 5 g oil [SR Legacy 172370] + 1.5 g salt [SR Legacy 173468]; serving = 0.25 of batch. Assumes 4 bhakri per batch; water about 75 g. For bajra/jowar bhakri see those rows.
- **Bajra rotla / bajra roti (estimate)** (`bajra-rotla`): ESTIMATE. Basis: 90 g millet (bajra) flour [SR Legacy 172023] + 1 g salt [SR Legacy 173468]; serving = 0.333 of batch. Assumes 3 rotla per batch; water about 70 g. Traditionally no oil.
- **Jowar bhakri / jowar roti (estimate)** (`jowar-bhakri`): ESTIMATE. Basis: 90 g whole-grain sorghum (jowar) flour [SR Legacy 168943] + 1 g salt [SR Legacy 173468]; serving = 0.333 of batch. Assumes 3 per batch; water about 70 g.
- **Aloo paratha (estimate)** (`aloo-paratha`): ESTIMATE. Basis: 100 g whole-wheat flour [SR Legacy 168893] + 120 g boiled potato [SR Legacy 170440] + 20 g ghee [FNDDS 2710168] + 2 g salt [SR Legacy 173468]; serving = 0.25 of batch. Assumes 4 parathas; ghee amount varies a lot.
- **Pav bhaji (estimate)** (`pav-bhaji`): ESTIMATE. Basis: 300 g boiled potato [SR Legacy 170440] + 50 g peas [SR Legacy 170419] + 80 g onion [SR Legacy 170000] + 100 g tomato [SR Legacy 170457] + 50 g capsicum [SR Legacy 170427] + 40 g butter [SR Legacy 173410] + 4 g salt [SR Legacy 173468] + 3 g pav bhaji masala, proxied by chili powder [SR Legacy 171319] + 2 pav (2 × 43 g dinner roll) [SR Legacy 172793]; serving = 0.333 of batch. Assumes batch serves 3. Pav = USDA dinner roll (SR 172793). High K (578 mg)
- **Vada pav (estimate)** (`vada-pav`): ESTIMATE. Basis: 1 pav (43 g dinner roll) [SR Legacy 172793] + 50 g boiled potato [SR Legacy 170440] + 15 g besan batter [SR Legacy 174288] + 10 g oil absorbed in frying (assumed) [SR Legacy 171410] + 0.5 g salt [SR Legacy 173468]; serving = 1 of batch. Chutneys not included.
- **Kachori (estimate)** (`kachori`): ESTIMATE. Basis: 60 g all-purpose flour [SR Legacy 168894] + 15 g oil in dough [SR Legacy 172370] + 40 g moong dal filling [SR Legacy 174256] + 25 g oil absorbed in frying (assumed) [SR Legacy 171410] + 2 g salt [SR Legacy 173468]; serving = 0.25 of batch. Assumes 4 kachori per batch.
- **Uttapam (estimate)** (`uttapam`): ESTIMATE. Basis: 100 g rice [SR Legacy 168877] + 30 g urad dal [SR Legacy 174259] + 40 g onion [SR Legacy 170000] + 40 g tomato [SR Legacy 170457] + 15 g oil [SR Legacy 172370] + 2 g salt [SR Legacy 173468]; serving = 0.25 of batch. Assumes 4 uttapam; batter water about 150 g.
- **Gulab jamun (estimate)** (`gulab-jamun`): ESTIMATE. Basis: 100 g whole milk powder [SR Legacy 170876] + 20 g all-purpose flour [SR Legacy 168894] + 10 g ghee [FNDDS 2710168] + 40 g oil absorbed in frying (assumed) [SR Legacy 171410] + 100 g sugar absorbed from syrup (assumed; half of a 200 g sugar syrup) [SR Legacy 169655] + 0.5 g cardamom [SR Legacy 170919]; serving = 0.167 of batch. Assumes 12 pieces; assumes about half the syrup sugar is absorbed (100 g of the 200 g). Syrup absorption is the biggest uncertainty.
- **Jalebi (estimate)** (`jalebi`): ESTIMATE. Basis: 100 g all-purpose flour [SR Legacy 168894] + 20 g yogurt [SR Legacy 171284] + 30 g oil absorbed in frying (assumed) [SR Legacy 171410] + 130 g sugar absorbed from syrup (assumed) [SR Legacy 169655]; serving = 0.179 of batch. Syrup and oil absorption assumed.
- **Sooji halwa / sheera (estimate)** (`sooji-halwa`): ESTIMATE. Basis: 100 g semolina (sooji) [SR Legacy 169715] + 50 g ghee [FNDDS 2710168] + 80 g sugar [SR Legacy 169655]; serving = 0.25 of batch. Water about 300 g; assumes batch serves 4.
- **Kheer (rice pudding, Indian) (estimate)** (`kheer`): ESTIMATE. Basis: 500 g whole milk [SR Legacy 171265] + 40 g rice [SR Legacy 168877] + 50 g sugar [SR Legacy 169655] + 10 g cashews [SR Legacy 170162]; serving = 0.25 of batch. Alternative to the USDA rice-pudding proxy row; serving weight assumes about 200 g lost as steam from the batch.
- **Shrikhand (estimate)** (`shrikhand`): ESTIMATE. Basis: 400 g whole-milk yogurt, strained (whey loss not modeled) [SR Legacy 171284] + 100 g sugar [SR Legacy 169655] + 0.5 g cardamom [SR Legacy 170919]; serving = 0.25 of batch. Straining removes water only; nutrients assumed retained.
- **Rasgulla (estimate)** (`rasgulla`), new rough estimate: chenna from 200 g whole milk (1/5 of 1,000 g milk; all milk nutrients assumed retained) [SR 171265] + 30 g sugar absorbed from syrup (assumed; 1/5 of 150 g) [SR 169655]; total 230 g; estimated 6.3 g protein, 238 kcal. Assumptions: 1,000 g whole milk is curdled and drained to about 180 g chenna (about 18% yield); all of the milk's protein, calories and sodium are assumed to stay in the chenna (whey losses not modeled, the same simplification used for the approved shrikhand estimate), so protein and sodium may be overestimated; about 150 g sugar is assumed to be absorbed from the syrup; the batch is assumed to make 10 rasgullas; 2 pieces are assumed to weigh about 80 g with syrup. Serving = 2 pieces = 1/5 of the batch: 200 g whole milk + 30 g sugar. Sodium is rounded to 5 mg like the other app values (computed 86.3 mg).

### Checks

See the build report: existing check suite plus new checks for food count, estimate labels, the estimated-values disclaimer, and missing/NaN kcal values.

- [ ] Dec 28 calorie-food additions (101 USDA + 24 estimates) accepted
- [ ] Rasgulla rough estimate and its assumptions accepted
- [ ] Estimated-values disclaimer wording accepted
- [ ] Diet-list placement of the new foods accepted

## Dec 28 2026 update: ramen, rasam, upma and sausages (DRAFT — NEEDS DR D SIGN-OFF)

On Dec 28 2026 Dr D asked: "Ramen is not there? Sambar? Rasam?", then "Add upma", and later asked for sausages. Sambar is already in the app ("Sambar (cooked lentil-vegetable stew, USDA recipe)", FNDDS 2707430). All changes are on `expand-food-database` only; `main` is untouched and `DRAFT = true` stays on. Protein math and profile rates are unchanged. No potassium or phosphorus fields were added to the app, and no Yuka ratings are used.

### Totals

| List | Before (17686cb) | Now |
|---|---:|---:|
| All foods | 476 | **487** |
| Everyday US | 389 | **399** |
| Vegetarian | 352 | **356** |
| Desi vegetarian | 233 | **234** |
| Desi non-veg | 335 | **337** |
| Estimated dishes (labeled Estimate) | 42 | **43** |

Added: **11** foods = 3 USDA ramen records + 1 rasam ESTIMATE + 7 USDA sausage / hot dog records. No existing food changed.

### Duplicate check

- **Upma: not added.** "Upma (USDA recipe)" (FNDDS 2709128, 1 cup prepared 170 g: 148 kcal, 3.4 g protein, 165 mg sodium; Desi vegetarian, Vegetarian, Desi non-veg) is already in the app, so a second "Upma (estimate)" would be a duplicate. Search synonyms were added to the existing upma: uppittu, uppuma, rava upma, sooji upma. Please confirm this is the upma Dr D meant.
- **Sausages:** the app already had "Italian pork sausage, cooked" (SR, 1 link 87 g). The 7 new records are different USDA foods.
- Ramen and rasam were not in the app before.

### Foods added

| ID | Food | Serving | g | kcal | Protein g | Sodium mg | Source | Sets |
|---|---|---|---:|---:|---:|---:|---|---|
| ramen-instant | 🍜 Instant ramen noodles, prepared with water | 1 individual container, prepared (440 g) | 440 | 290 | 6.7 | 1250 | FNDDS 2709152: Soup, ramen noodles, water added | us, veg |
| ramen-bowl-vegetarian | 🍜 Ramen bowl, vegetarian | 1 cup / small bowl (245 g) | 245 | 265 | 9.8 | 845 | FNDDS 2709157: Ramen bowl, vegetarian | us, veg |
| ramen-bowl-chicken | 🍜 Ramen bowl with chicken | 1 cup / small bowl (245 g) | 245 | 309 | 17.2 | 865 | FNDDS 2709155: Ramen bowl with chicken | us |
| rasam | 🥣 Rasam (estimate) | 1 cup (about 240 g with water) | 65.5 (ingredients; water not counted) | 103 | 2.4 | 5 | ESTIMATE from USDA ingredients (below) | desi, veg, desinv |
| hot-dog-meat-poultry | 🌭 Hot dog, meat and poultry, grilled (frankfurter) | 1 hot dog (48 g) | 48 | 145 | 5.1 | 520 | SR 171634: Frankfurter, meat and poultry, cooked, grilled | us |
| hot-dog-chicken | 🌭 Chicken hot dog (chicken frankfurter) | 1 link (45 g) | 45 | 100 | 7.0 | 460 | SR 171624: Frankfurter, chicken | us, desinv |
| hot-dog-turkey | 🌭 Turkey hot dog (turkey frankfurter) | 1 hot dog (45 g) | 45 | 100 | 5.5 | 410 | SR 171625: Frankfurter, turkey | us |
| sausage-turkey-pork | 🌭 Turkey and pork breakfast sausage, cooked | 1 cooked patty (25 g) | 25 | 77 | 5.7 | 220 | SR 167694: Sausage, turkey and pork, fresh, bulk, patty or link, cooked | us |
| pork-sausage-reduced-fat | 🌭 Pork sausage, reduced fat, pan-fried | 3 oz cooked (85 g) | 85 | 227 | 17.8 | 595 | SR 171636: Pork sausage, link/patty, reduced fat, cooked, pan-fried | us |
| beef-sausage-smoked | 🌭 Beef sausage, smoked (kielbasa-style) | 1 sausage (43 g) | 43 | 134 | 6.1 | 485 | SR 170606: Sausage, beef, cured, cooked, smoked | us |
| hot-dog-meatless | 🌭 Veggie hot dog (meatless frankfurter) | 1 veggie hot dog (70 g) | 70 | 163 | 13.7 | 330 | SR 169887: Frankfurter, meatless | us, veg |

Servings come from the USDA portion table: instant ramen "1 individual container" 440 g; ramen bowls "1 cup" 245 g (USDA lists no "bowl" portion); hot dogs "1 frankfurter" / "1 link"; breakfast sausage "1 patty, cooked" 25 g; reduced-fat pork sausage has no link or patty portion, so "3 oz" 85 g is used; beef sausage "1 sausage" 43 g; meatless frankfurter "1 frankfurter" 70 g. Sodium is rounded to the nearest 5 mg (nearest 25 mg above 1,000 mg), as for the other foods.

### Rasam estimate: recipe base and assumptions

No USDA record exists for rasam, so it is a rough ESTIMATE built from USDA ingredient records, following Dr D's Dec 28 instruction ("If you don't have a USDA, make a rough estimate").

Per 1 cup: 10 g tamarind [SR Legacy 167763, Tamarinds, raw] + 25 g cooked toor dal [SR Legacy 172437, boiled, without salt] + 25 g tomato [SR Legacy 170457] + 1 tsp (4.5 g) oil for tempering [SR Legacy 172370] + 0.5 g mustard seeds [SR Legacy 170929] + 0.5 g cumin seeds [SR Legacy 170923].

- Water, the bulk of rasam, adds weight but no nutrients, so it is not a component. The ingredient total is 65.5 g; the serving text says about 240 g with water.
- The USDA raw-tamarind record includes seeds and fiber that are usually strained out, so calories may be slightly overestimated.
- Other spices, curry leaves, chili and coriander are treated as negligible.
- **Salt:** no added salt is counted, the same as the dal tadka estimate (which uses no-salt-added dal) and shrikhand. The Dec 28 savory estimates (poha, khichdi, dhokla, etc.) did count recipe salt. So the 5 mg sodium shown is far below a normally salted rasam: each 1 g of salt (about 1/6 tsp, USDA SR 173468 salt at 38,758 mg sodium per 100 g) would add about 388 mg sodium. For comparison, USDA sambar (FNDDS 2707430) has 207 mg sodium per 100 g, about 515 mg per cup. **Dr D: please decide whether rasam should count added salt.**
- Labeling matches the other estimates: "(estimate)" in the name, `estimate: true`, the Estimate badge and "Estimated from USDA ingredients" on the card, and [Estimate] in Print.

### Diet lists (editorial, please confirm)

- Instant ramen and vegetarian ramen bowl: Everyday US and Vegetarian, like egg noodles and pasta. Not on the Desi lists.
- Ramen bowl with chicken: Everyday US only, like Pad Thai with chicken. Not on Desi non-veg, because US-style chicken dishes are not on that list.
- Rasam: Desi vegetarian, Vegetarian and Desi non-veg, like sambar.
- Meat hot dogs and sausages: Everyday US only. Turkey items already in the app (turkey breast, ground turkey, turkey deli) are Everyday US only, and the Desi non-veg rule excludes pork, beef and turkey. **Exception: the chicken hot dog is also on Desi non-veg**, because Desi non-veg includes chicken. Dr D can remove it if processed chicken sausage should stay off.
- Veggie hot dog: Everyday US and Vegetarian.

### Search synonyms and grocery names

- ramen: ramen, instant noodles, instant noodle soup, cup noodles, vegetarian ramen, chicken ramen. "Maggi" was not added, because Maggi is a brand and its masala noodles differ from the USDA records.
- rasam: saaru, chaaru, rasam soup.
- upma (existing): uppittu, uppuma, rava upma, sooji upma.
- sausages: sausage, hot dog, frank, frankfurter, wiener, link, patty, kielbasa (beef sausage), breakfast sausage, veggie dog, where apt.
- Grocery names: instant ramen noodles, vegetarian ramen bowl, chicken ramen bowl, rasam, hot dogs, chicken hot dogs, turkey hot dogs, turkey breakfast sausage, pork sausage, beef sausage, veggie hot dogs.

### Sign-off

- [ ] Ramen foods, servings and values accepted
- [ ] Rasam rough estimate and its recipe assumptions accepted
- [ ] Rasam salt handling decided (no added salt counted, as for dal tadka)
- [ ] Upma: existing "Upma (USDA recipe)" accepted instead of a new estimate
- [ ] Sausage / hot dog foods, servings and values accepted
- [ ] Diet-list placement of these foods accepted (including chicken hot dog on Desi non-veg)

## Meal completion: confirm instead of cap (Dr D, Dec 28 2026: "don't cap off each meal until user confirms")

UX change only. No food data, protein math or targets changed. DRAFT stays on.

- Reaching a meal's protein share (90% of the per-meal target, same rule as before) no longer locks the meal. Add buttons stay enabled, top picks keep showing, and the meal chip shows "target reached" instead of a checkmark.
- Each meal shows a "Done with this meal ✓" button. It can be tapped before or after the target is reached. Only after that tap does the meal count as done: the chip shows ✓, the meal celebration and the "plate" badge follow, and "Next" moves to the next meal not yet marked done.
- A meal marked done can be reopened with "Reopen meal" (tap the meal chip first if it is not the active meal). Foods can still be added to a meal marked done; they count, and the meal stays marked done.
- The day counts as complete ("You finished today's plan" card) only when every meal is marked done. The card now appears above the food list instead of replacing it, so foods can still be added.
- The daily protein goal (95% of the daily target) still drives the "goal" badge, the day-goal toast and the "✓ Finish & See My Plan" wording on the plate, as before.
- Meals marked done are saved on the device with the plan. They are cleared by Clear, by Start over, and when a saved day is loaded. Removing a meal slot clears that slot's mark.

### Sign-off

- [ ] Meal confirm behavior and wording accepted

## Custom foods and on-device Nutrition Facts label scanning (Dr D, Dec 28 2026: "Can we put an option for scanning in nutrition facts for custom foods")

New patient-entered custom food feature and on-device Nutrition Facts label scanner. No built-in food data, protein math, or clinical targets changed. DRAFT stays on.

- **Entry points:** "Can't find it? Add your own food or scan a label." (+ Add your own food) inside Browse/Search (including empty search results, prefilled with the search term), and "My custom foods" in the More tab.
- **Fields & validation:** Food name (required, ≤80 chars), serving description (required, ≤80 chars), serving weight in grams (optional, 1–2,000 g), protein per serving (required, 0–100 g), calories per serving (optional, 0–2,000 kcal), sodium per serving (optional, 0–5,000 mg).
- **Device-only storage:** Saved to `localStorage` (`protein-planner-custom-foods-v1`) on this device only. Custom foods appear in search and browse on every diet list with a "Your food" badge (and a "Your foods" category pill when at least one exists), can be added to meals and the grocery list, and can be edited or deleted. Built-in protein quiz/duel games exclude custom foods.
- **Output labels:** Results (Meal by meal), copied/shared plan text, and printed plans label custom foods as `(your food)` and note: "Your foods: items marked (your food) were entered by you on this device and are not reviewed."
- **On-device label scanning:** Uses `<input type="file" accept="image/*" capture="environment">` and bundled, locally cached `tesseract.js` (worker, LSTM WASM core, and English traineddata in `./ocr/`, lazy-loaded only when "Scan label" is tapped; no CDN, no network calls, no upload). Photos are processed in an offscreen canvas and discarded immediately after parsing. Prefills serving size, serving grams, calories, protein, and sodium, highlights scanned fields, and displays: "Check these numbers against the label before tapping Save. Nothing is saved automatically." If parsing fails, displays a friendly prompt to retry or type values manually.
- **More → About & sources wording:** "Your custom foods & label scanning: Custom foods and scanned label values are entered by you on this device and are not reviewed. Nutrition Facts label scanning runs entirely on your phone — photos are never uploaded, sent, or saved after scanning."

### Sign-off

- [ ] Custom food fields, validation ranges (protein 0–100 g, calories 0–2,000 kcal, sodium 0–5,000 mg, grams 1–2,000 g), and "Your food" / "(your food)" labels accepted
- [ ] On-device label scanning review warning ("Check these numbers against the label before tapping Save. Nothing is saved automatically.") accepted
- [ ] More → About & sources wording for custom foods and label scanning accepted

## Easy food removal: Undo after adding, and "In this meal" on the Add screen (Dr D, Dec 28 2026: "Yes make it easy")

UX change only. No food data, protein math or targets changed. DRAFT stays on.

- **Undo after adding:** After a food is added (Browse list, top picks, Quick-add, the Play games, or a Results "close the gap" add), a small message appears at the bottom for about 5 seconds: "Added to Breakfast" with the food name and an **Undo** button. Undo reverses exactly that one addition: it removes the serving that was just added, or removes the food if it was new to that meal. Works for custom foods too. Undo is not saved; after about 5 seconds, or after a reload, the message goes away and the food stays.
- **Meal status after Undo:** Meal chips update from the plan, so if Undo brings a meal back under its protein target, the chip stops saying "target reached". A meal the user marked done stays marked done (only "Reopen meal" changes that). A badge that was unlocked only because of that addition, and whose condition no longer holds (for example the daily-goal badge), is taken back; badges earned earlier are kept.
- **"In this meal" list:** On the Add screen, under the progress card and meal buttons, a compact list shows the foods in the meal being built, with servings and protein. Each row has **−** (half a serving less) and **✕** (remove). It is hidden when the meal is empty, shows 3 foods and "+N more" when there are more, and follows the meal buttons when switching meals.
- **Food cards:** A food already in the meal being built shows a small "×N in meal" label.
- **Plate tab:** The Plate tab's −, + and Remove keep working as before.

### Sign-off

- [ ] Undo message wording and timing (about 5 seconds) accepted
- [ ] "In this meal" list, − and ✕ buttons, and "×N in meal" label accepted

## Dec 29 2026 update: Clif Bars, Clif Builder's protein bars and David protein bars (DRAFT — NEEDS DR D SIGN-OFF)

On Dec 29 2026 Dr D asked: "Add David and cliff protein bars and cliff bars". All changes are on `expand-food-database` only; `main` is untouched and `DRAFT = true` stays on. Protein math and profile rates are unchanged. No existing food changed.

### Totals

| List | Before (2a75b96) | Now |
|---|---:|---:|
| All foods | 487 | **505** |
| Everyday US | 399 | **417** |
| Vegetarian | 356 | **366** |
| Desi vegetarian | 234 | **234** |
| Desi non-veg | 337 | **337** |

Added: **18** bars = 7 regular Clif Bar energy bars (USDA) + 3 Clif Builder's protein bars (USDA) + 8 David protein bars (manufacturer label, not in USDA).

### Bars added

| ID | Bar | Serving | kcal | Protein g | Sodium mg | Source | Sets |
|---|---|---|---:|---:|---:|---|---|
| bar-clif-chocolate-chip | Clif Bar energy bar, chocolate chip | 1 bar (68 g) | 250 | 10.0 | 130 | USDA Branded FDC 2666988 (available 2023-11-16): CHOCOLATE CHIP ENERGY BARS, CHOCOLATE CHIP | us, veg |
| bar-clif-crunchy-pb | Clif Bar energy bar, crunchy peanut butter | 1 bar (68 g) | 260 | 11.0 | 230 | USDA Branded FDC 2670754 (2023-11-16): CRUNCHY PEANUT BUTTER ENERGY BARS, CRUNCHY PEANUT BUTTER | us, veg |
| bar-clif-choc-brownie | Clif Bar energy bar, chocolate brownie | 1 bar (68 g) | 250 | 10.0 | 180 | USDA Branded FDC 2660006 (2023-10-26): CHOCOLATE BROWNIE ENERGY BARS, CHOCOLATE BROWNIE | us, veg |
| bar-clif-coconut-choc-chip | Clif Bar energy bar, coconut chocolate chip | 1 bar (68 g) | 260 | 10.0 | 180 | USDA Branded FDC 2660092 (2023-10-26): COCONUT CHOCOLATE CHIP ENERGY BAR, COCONUT CHOCOLATE CHIP | us, veg |
| bar-clif-blueberry-crisp | Clif Bar energy bar, blueberry almond crisp | 1 bar (68 g) | 250 | 11.0 | 180 | USDA Branded FDC 2660116 (2023-10-26): BLUEBERRY ALMOND CRISP ENERGY BARS, BLUEBERRY ALMOND CRISP | us, veg |
| bar-clif-peanut-toffee-buzz | Clif Bar energy bar, peanut toffee buzz | 1 bar (68 g) | 250 | 10.0 | 190 | USDA Branded FDC 2627509 (2023-08-31): ENERGY BARS, PEANUT TOFFEE BUZZ | us, veg |
| bar-clif-cool-mint-choc | Clif Bar energy bar, cool mint chocolate | 1 bar (68 g) | 250 | 10.0 | 140 | USDA Branded FDC 2660111 (2023-10-26): COOL MINT CHOCOLATE ENERGY BAR, COOL MINT CHOCOLATE | us, veg |
| bar-clif-builders-chocolate | Clif Builder's protein bar, chocolate | 1 bar (68 g) | 280 | 20.0 | 210 | USDA Branded FDC 2666951 (2023-11-16): CHOCOLATE PROTEIN BARS, CHOCOLATE | us, veg |
| bar-clif-builders-choc-pb | Clif Builder's protein bar, chocolate peanut butter | 1 bar (68 g) | 290 | 20.0 | 330 | USDA Branded FDC 2659938 (2023-10-26): CHOCOLATE PEANUT BUTTER PROTEIN BARS, CHOCOLATE PEANUT BUTTER | us, veg |
| bar-clif-builders-vanilla-almond | Clif Builder's protein bar, vanilla almond | 1 bar (68 g) | 280 | 20.0 | 240 | USDA Branded FDC 2679558 (2023-11-16): VANILLA ALMOND PROTEIN BAR, VANILLA; ALMOND | us, veg |
| bar-david-choc-chip-cookie-dough | David protein bar, chocolate chip cookie dough | 1 bar | 150 | 28 | 280 | Manufacturer label: https://davidprotein.com/products/chocolate-chip-cookie-dough (Nutrition Facts image https://davidprotein.com/cdn/shop/files/chocolate-chip-cookie-dough-nfp-v432303.png) | us |
| bar-david-fudge-brownie | David protein bar, fudge brownie | 1 bar (62 g) | 150 | 28 | 170 | Manufacturer label: https://davidprotein.com/products/fudge-brownie (Nutrition Facts image https://davidprotein.com/cdn/shop/files/FBNutrition.png) | us |
| bar-david-pb-choc-chunk | David protein bar, peanut butter chocolate chunk | 1 bar (62 g) | 150 | 28 | 200 | Manufacturer label: https://davidprotein.com/products/peanut-butter-chocolate-chunk (Nutrition Facts image https://davidprotein.com/cdn/shop/files/PBCCNutrition.png) | us |
| bar-david-salted-pb | David protein bar, salted peanut butter | 1 bar (62 g) | 150 | 28 | 200 | Manufacturer label: https://davidprotein.com/products/salted-peanut-butter (Nutrition Facts image https://davidprotein.com/cdn/shop/files/SPBNutrition.png) | us |
| bar-david-blueberry-pie | David protein bar, blueberry pie | 1 bar (62 g) | 150 | 28 | 110 | Manufacturer label: https://davidprotein.com/products/blueberry-pie (Nutrition Facts image https://davidprotein.com/cdn/shop/files/BBNutrition.png) | us |
| bar-david-cake-batter | David protein bar, cake batter | 1 bar | 150 | 28 | 200 | Manufacturer label: https://davidprotein.com/products/cake-batter (Nutrition Facts image https://davidprotein.com/cdn/shop/files/cake-batter-nfp-v430203.png) | us |
| bar-david-red-velvet | David protein bar, red velvet | 1 bar (62 g) | 150 | 28 | 110 | Manufacturer label: https://davidprotein.com/products/red-velvet (Nutrition Facts image https://davidprotein.com/cdn/shop/files/RVNutrition.png) | us |
| bar-david-cinnamon-roll | David protein bar, cinnamon roll | 1 bar (62 g) | 150 | 28 | 125 | Manufacturer label: https://davidprotein.com/products/cinnamon-roll (Nutrition Facts image https://davidprotein.com/cdn/shop/files/CRNutrition.png) | us |

USDA values are per 100 g × 68 g, rounded as for the other foods (protein 0.1 g, sodium nearest 5 mg, kcal nearest 1). David values are copied exactly as the label states them (label sodium values are already multiples of 5 mg, except cinnamon roll 125 mg, kept as labeled). David potassium from the label is stored in the reference field only; the app does not track potassium or phosphorus. Missing phosphorus did not exclude any bar.

### Notes for review

- **Newest USDA row per flavor.** The candidate rows 377103, 557810, 494676, 498037 and 377102 are 2019 rows; newer rows exist for each flavor and were used instead.
- **Blueberry Crisp** is now listed by USDA as **Blueberry Almond Crisp** (newest rows). The older "Blueberry Crisp" rows (for example 494676, 2019) differ slightly (10.0 g protein per bar). The newest Blueberry Almond Crisp row is used.
- **Clif Builder's:** the app already had "Clif Builder's Max protein bar, mint chocolate chip" (FDC 498022, 97 g, 30 g protein). USDA has no newer row with "Builder's" in the name. The current Builder's bar is the 68 g, 20 g plant-protein bar; USDA lists these as "PROTEIN BARS" from Clif Bar and Company. They were identified by the 68 g serving, 20 g protein and ingredient list, which matches the Builder's Chocolate Peanut Butter ingredient list published by Clif (clifbar.ca: 68 g, 20 g plant protein). Chocolate, Chocolate Peanut Butter and Vanilla Almond were added. Other current flavors in USDA (Chocolate Mint, Chocolate Chip Cookie Dough, Cinnamon Nut Swirl) were not added.
- **David bars are not in USDA.** Values come from the Nutrition Facts shown on each davidprotein.com product page (accessed Dec 29 2026). For Chocolate Chip Cookie Dough and Cake Batter the page shows the Nutrition Facts as a table without the serving weight, so their serving reads "1 bar". The other six labels say 1 bar (62 g).
  - One older table image on the Peanut Butter Chocolate Chunk page shows 20 g protein and 140 mg sodium; the Nutrition Facts panel image on the same page (used here) shows 28 g protein and 200 mg sodium, matching the "28g Protein" on the wrapper.
  - Each David card shows a small **Label** badge and the note "From the manufacturer's label (not in USDA)", in the same style as the Estimate badge and note. Source type: manufacturer label. Card source line: "Values from the David label (davidprotein.com, accessed Dec 29 2026); not in USDA".
- **David ingredients (diet lists):** every David flavor on the site lists **collagen** in its protein system, and most also list egg white (Chocolate Chip Cookie Dough and Cake Batter say "May contain: Egg"). Collagen is animal-derived, so, like the existing Built and Barebells bars (collagen), the David bars are on **Everyday US only**, not Vegetarian, Desi vegetarian or Desi non-veg. Blueberry Pie and Red Velvet also list carmine (for color). **Dr D: please confirm this placement.**
- **Clif ingredients:** the USDA ingredient lists for the 7 Clif Bars and 3 Builder's bars contain no gelatin, collagen, egg or milk (soy protein; Builder's bars are plant-based). They are on Everyday US and Vegetarian, the same as the existing Clif Builder's mint bar. No bar already in the app from Clif is on a Desi list, so none were added to Desi lists.
- **Search synonyms:** Clif Bars: clif, cliff, clif bar, cliff bar, energy bar, granola bar, protein bar. Builder's (including the existing mint): clif, cliff, builders, builder's, clif builders, protein bar. David: david, david bar, david protein bar, protein bar.

### Sign-off

- [ ] Clif Bar energy bars (7 flavors), servings and USDA values accepted
- [ ] Blueberry Almond Crisp accepted as the current Blueberry Crisp
- [ ] Clif Builder's protein bars (chocolate, chocolate peanut butter, vanilla almond) accepted as Builder's
- [ ] David protein bars (8 flavors) and their manufacturer-label values accepted
- [ ] David bars on Everyday US only (collagen) accepted, or placement changed
- [ ] Clif Bars and Builder's on Everyday US and Vegetarian accepted
