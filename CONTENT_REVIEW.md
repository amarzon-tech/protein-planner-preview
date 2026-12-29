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
| General adult (no kidney disease) | **1.2** | 0.8–1.6 | Dietary Guidelines for Americans, 2025–2030: protein goal of 1.2–1.6 g/kg/day, adjusted for calorie needs (https://cdn.realfood.gov/DGA.pdf). The adult RDA of 0.8 g protein/kg/day (Institute of Medicine / National Academies Dietary Reference Intakes, 2002/2005) is the minimum you can set in the app. | **NEEDS VERIFICATION** |
| Older adult (65+) | **1.2** | 0.8–1.6 | Dietary Guidelines for Americans, 2025–2030: protein goal of 1.2–1.6 g/kg/day, adjusted for calorie needs (https://cdn.realfood.gov/DGA.pdf). The adult RDA of 0.8 g protein/kg/day (Institute of Medicine / National Academies Dietary Reference Intakes, 2002/2005) is the minimum you can set in the app. | **NEEDS VERIFICATION** |
| Active / athlete | **1.6** | 1.2–2.0 | ACSM/Academy/Dietitians of Canada Joint Position Statement, Nutrition and Athletic Performance (Thomas, Erdman, Burke, Med Sci Sports Exerc. 2016): 1.2–2.0 g protein/kg/day. ISSN Position Stand: protein and exercise (Jäger et al., J Int Soc Sports Nutr. 2017): typically 1.4–2.0 g/kg/day for exercising individuals. App default 1.6 g/kg is mid-range; strength-focused training is often toward the higher end. | **NEEDS VERIFICATION** |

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
- Citation: Dietary Guidelines for Americans, 2025–2030: protein goal of 1.2–1.6 g/kg/day, adjusted for calorie needs (https://cdn.realfood.gov/DGA.pdf). The adult RDA of 0.8 g protein/kg/day (Institute of Medicine / National Academies Dietary Reference Intakes, 2002/2005) is the minimum you can set in the app.
- URL: https://cdn.realfood.gov/DGA.pdf
- Dr D approved 1.2 g/kg as the default, citing the 2025–2030 Dietary Guidelines for Americans (1.2–1.6 g/kg, adjusted for calorie needs).
- The adult RDA of 0.8 g/kg (National Academies, 2002/2005) is the adjustable minimum, not the default.
- Athletes, pregnancy, and illness may use higher targets — see the Active / athlete profile.
- People with kidney disease should follow their care team's goal, not this profile.

### Older adult (65+)
- Everyday protein goal for adults 65 and older without kidney disease. Default 1.2 g/kg/day from the 2025–2030 Dietary Guidelines for Americans (goal 1.2–1.6 g/kg/day, adjusted for calorie needs). The adult RDA of 0.8 g/kg is the minimum you can set.
- Citation: Dietary Guidelines for Americans, 2025–2030: protein goal of 1.2–1.6 g/kg/day, adjusted for calorie needs (https://cdn.realfood.gov/DGA.pdf). The adult RDA of 0.8 g protein/kg/day (Institute of Medicine / National Academies Dietary Reference Intakes, 2002/2005) is the minimum you can set in the app.
- URL: https://cdn.realfood.gov/DGA.pdf
- Same default and adjustable range as the General adult profile (1.2 default; 0.8–1.6). Reached when the person says they do not have kidney disease, are 65 or older, and have an everyday activity level.
- People with kidney disease should follow their care team's goal, not this profile.

### Active / athlete
- A training-oriented protein goal for people who work out regularly or compete. Default 1.6 g/kg/day, adjustable 1.2–2.0 g/kg/day.
- Citation: ACSM/Academy/Dietitians of Canada Joint Position Statement, Nutrition and Athletic Performance (Thomas, Erdman, Burke, Med Sci Sports Exerc. 2016): 1.2–2.0 g protein/kg/day. ISSN Position Stand: protein and exercise (Jäger et al., J Int Soc Sports Nutr. 2017): typically 1.4–2.0 g/kg/day for exercising individuals. App default 1.6 g/kg is mid-range; strength-focused training is often toward the higher end.
- URL: https://doi.org/10.1249/MSS.0000000000000852
- ISSN 2017 typically cites 1.4–2.0 g/kg; ACSM 2016 cites 1.2–2.0 g/kg. The app adjustable range is 1.2–2.0 so both fit; default 1.6 sits in both ranges.
- ISSN 2017 URL: https://doi.org/10.1186/s12970-017-0177-8
- This is educational, not a training or body-composition prescription.
- People with kidney disease should follow their care team's goal, not this profile.

## Food sets

- **Everyday US (`us`)**: groceries + common US restaurant items + branded shakes/bars.
- **I'm a vegetarian (`veg`)**: no meat or fish; eggs and dairy included. Meaty restaurant items and gelatin bars excluded.
- **Desi vegetarian (`desi`)**: lacto-vegetarian (dairy ok). No meat, fish, or eggs. Split moong dal is not a separate USDA cooked record — whole cooked moong is used.
- Counts: us=417, veg=366, desi=234, total=505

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

Total foods: **505**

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
| powder-ascent-vanilla | us,veg,desinv | snack | 🥤 Ascent whey protein powder, vanilla bean | 1 scoop (31 g) | 31 | 25.0 | None | 160 | 40 | BRAND 2608632 | See nv; NEEDS VERIFICATION |
| powder-on-gold-vanilla | us,veg,desinv | snack | 🥤 Optimum Nutrition Gold Standard 100% Whey powder, vanilla ice cream | 1 scoop (31 g) | 31 | 24.0 | None | 150 | 105 | BRAND 2508555 | See nv; NEEDS VERIFICATION |
| bar-barebells-caramel-cashew | us | snack,breakfast | 🍫 Barebells protein bar, caramel cashew | 1 bar (55 g) | 55 | 20.0 | None | None | 50 | BRAND 2663833 | See nv; NEEDS VERIFICATION |
| skyr-siggis-plain | us,desi,veg,desinv | breakfast,lunch,snack | 🥛 Siggi's Icelandic skyr, plain nonfat | 1 container (150 g) | 150 | 16.0 | None | 190 | 55 | BRAND 2744861 | See nv; NEEDS VERIFICATION |
| skyr-siggis-vanilla | us,desi,veg,desinv | breakfast,lunch,snack | 🥛 Siggi's Icelandic skyr, vanilla nonfat | 1 container (150 g) | 150 | 15.0 | None | None | 55 | BRAND 2756761 | See nv; NEEDS VERIFICATION |
| seitan-sweet-earth | us,desi,veg,desinv | lunch,dinner | 🌾 Seitan slices, traditional (Sweet Earth) | 3 oz (85 g) | 85 | 22.0 | None | 100 | 340 | BRAND 2658596 | See nv; NEEDS VERIFICATION |
| powder-pea-now | us,desi,veg,desinv | snack | 🥤 NOW pea protein powder | 1 scoop (33 g) | 33 | 24.0 | None | 85 | 320 | BRAND 2586352 | See nv; NEEDS VERIFICATION |
| bar-aloha-cookie-dough | us,desi,veg,desinv | snack,breakfast | 🍫 ALOHA organic protein bar, chocolate chip cookie dough | 1 bar (56 g) | 56 | 14.0 | None | 110 | 105 | BRAND 2652715 | See nv; NEEDS VERIFICATION |
| bar-iqbar-choc-sea-salt | us,desi,veg,desinv | snack,breakfast | 🍫 IQBAR, chocolate sea salt | 1 bar (45 g) | 45 | 12.0 | None | 140 | 140 | BRAND 2663640 | See nv; NEEDS VERIFICATION |
| bar-larabar-protein-pb-choc | us,desi,veg,desinv | snack,breakfast | 🍫 Larabar Protein, peanut butter chocolate | 1 bar (45 g) | 45 | 12.0 | None | 200 | 180 | BRAND 2772242 | See nv; NEEDS VERIFICATION |
| bar-gomacro-oatmeal-choc | us,desi,veg,desinv | snack,breakfast | 🍫 GoMacro MacroBar, oatmeal chocolate chip | 1 bar (65 g) | 65 | 12.0 | None | 155 | 60 | BRAND 2664498 | See nv; NEEDS VERIFICATION |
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
| tandoori-chicken | desinv | lunch,dinner | 🍗 Tandoori chicken (estimate) | 1 thigh, meat only (116 g cooked) + yogurt marinade & 1 tsp oil | 157.85 | 30.3 | 310 | 425 | 180 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| chicken-tikka | desinv | lunch,dinner | 🍢 Chicken tikka (estimate) | 1 cup boneless chunks (140 g cooked breast) + yogurt marinade & 1 tsp oil | 181.85 | 45.1 | 360 | 470 | 160 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| lamb-keema | desinv | lunch,dinner | 🍛 Lamb keema (spiced minced lamb, estimate) | 1 serving: 3 oz (85 g) cooked ground lamb + onion, tomato & 1 tsp oil (≈174 g) | 176.4 | 22.3 | 205 | 500 | 75 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| chicken-keema | desinv | lunch,dinner | 🍛 Chicken keema (spiced minced chicken, estimate) | 1 serving: 3 oz (85 g) cooked ground chicken + onion, tomato & 1 tsp oil (≈174 g) | 176.4 | 21.1 | 235 | 785 | 70 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| egg-biryani | desinv,veg | lunch,dinner | 🍚 Egg biryani (estimate) | 1 plate: 1 cup cooked rice (158 g) + 2 hard-boiled eggs + 1 tsp oil & spices | 283.5 | 17.2 | 250 | 230 | 130 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| masala-omelette | desinv,veg | breakfast,lunch | 🍳 Masala omelette (estimate) | 2-egg omelette with onion, tomato, green chili & 1 tsp oil (≈165 g) | 164.5 | 13.2 | 215 | 270 | 145 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| egg-bhurji | desinv,veg | breakfast,dinner | 🍳 Egg bhurji (spiced scrambled eggs, estimate) | 2 eggs scrambled with onion, tomato, green chili & 1 tsp oil (≈187 g) | 186.5 | 12.9 | 220 | 295 | 180 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| egg-curry | desinv,veg | lunch,dinner | 🍛 Egg curry (anda curry, estimate) | 2 hard-boiled eggs in onion-tomato gravy, 1 serving (≈219 g) | 215.35 | 14.0 | 205 | 375 | 170 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| butter-chicken | desinv | lunch,dinner | 🍛 Butter chicken (murgh makhani, estimate) | 1 cup: ¾ cup (105 g) cooked chicken in tomato-butter-cream gravy (≈254 g) | 257 | 34.7 | 290 | 555 | 135 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| chicken-korma | desinv | lunch,dinner | 🍛 Chicken korma (estimate) | 1 cup: ¾ cup (105 g) cooked chicken in yogurt-onion gravy (≈229 g) | 219 | 35.3 | 315 | 440 | 110 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| chana-masala | desi,veg,desinv | lunch,dinner | 🍛 Chana masala (chickpea curry, estimate) | 1 cup cooked chickpeas + onion-tomato masala & 2 tsp oil (≈269 g) | 279 | 15.9 | 310 | 715 | 20 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| rajma-masala | desi,veg,desinv | lunch,dinner | 🍛 Rajma masala (kidney bean curry, estimate) | 1 cup cooked kidney beans + onion-tomato masala & 2 tsp oil (≈282 g) | 292 | 16.7 | 280 | 955 | 10 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| dal-tadka | desi,veg,desinv | lunch,dinner | 🥣 Dal tadka (estimate) | 1 cup cooked masoor dal + tadka of 1 tsp ghee, onion & spices (≈226 g) | 249 | 18.6 | 375 | 835 | 10 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| matar-paneer | desi,veg,desinv | lunch,dinner | 🧀 Matar paneer (estimate) | 1 cup: paneer + cooked green peas in onion-tomato gravy (≈255 g) | 259 | 18.8 | 535 | 1025 | 165 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| paneer-tikka | desi,veg,desinv | lunch,dinner,snack | 🧀 Paneer tikka (estimate) | 3 oz (85 g) paneer cubes + yogurt marinade & 1 tsp oil (≈120 g) | 122.85 | 14.7 | 450 | 700 | 210 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| besan-chilla | desi,veg,desinv | breakfast,snack | 🥞 Besan chilla (chickpea-flour pancake, estimate) | 2 chillas: ½ cup (46 g) dry besan + onion & 1 tsp oil (≈71 g, plus water) | 75.5 | 10.6 | 155 | 435 | 30 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| lassi-sweet | desi,veg,desinv | snack,lunch | 🥛 Sweet lassi (estimate) | 1 glass: 1 cup (245 g) plain whole-milk yogurt + water & sugar (sugar not counted) | 245 | 8.5 | 235 | 380 | 115 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| hamburger-bun | us,veg | breakfast,lunch,dinner | 🍔 Hamburger bun, white | 1 bun (52 g) | 52 | 4.9 | 60 | 60 | 234 | FNDDS 2707657 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| hot-dog-bun | us,veg | breakfast,lunch,dinner | 🌭 Hot dog bun, white | 1 bun (45 g) | 45 | 4.2 | 50 | 55 | 202 | FNDDS 2707656 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| dinner-roll | us,veg | lunch,dinner | 🍞 Dinner roll, white, soft | 1 medium roll (43 g) | 43 | 4.2 | 45 | 50 | 212 | FNDDS 2707654 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| kaiser-roll | us,veg | lunch,dinner | 🍞 Kaiser / hard roll, white | 1 medium roll (56 g) | 56 | 5.5 | 55 | 60 | 305 | FNDDS 2707655 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| hoagie-roll | us,veg | lunch,dinner | 🥖 Hoagie / sub roll, white | 1 medium (8") roll (106 g) | 106 | 10.4 | 105 | 130 | 524 | FNDDS 2707663 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| croissant | us,veg | breakfast,snack | 🥐 Croissant, butter | 1 medium croissant (57 g) | 57 | 4.7 | 60 | 65 | 171 | FNDDS 2707678 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| biscuit | us,veg | breakfast,lunch,dinner | 🍞 Biscuit | 1 biscuit (45 g) | 45 | 3.2 | 215 | 60 | 441 | FNDDS 2707801 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| cornbread | us,veg | lunch,dinner | 🍞 Cornbread, from mix | 1 piece (60 g) | 60 | 4.0 | 235 | 80 | 359 | FNDDS 2707810 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| garlic-bread | us,veg | lunch,dinner | 🥖 Garlic bread | 1 medium slice (79 g) | 79 | 6.6 | 70 | 80 | 490 | FNDDS 2707626 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| muffin | us,veg | breakfast,snack | 🧁 Muffin (plain/bakery style) | 1 medium muffin (130 g) | 130 | 5.8 | 190 | 155 | 437 | FNDDS 2707829 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| corn-flakes | us,veg | breakfast | 🥣 Corn flakes | 1 cup (30 g) | 30 | 1.9 | 25 | 40 | 211 | FNDDS 2708453 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| cereal-os | us,veg | breakfast | 🥣 O's cereal, plain (Cheerios-type) | 1 cup (30 g) | 30 | 3.7 | 115 | 105 | 152 | FNDDS 2708448 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| cereal-os-honey-nut | us,veg | breakfast | 🥣 Honey nut O's cereal | 1 cup (40 g) | 40 | 3.4 | 110 | 95 | 232 | FNDDS 2708464 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| bran-flakes | us,veg | breakfast | 🥣 Bran flakes | 1 cup (50 g) | 50 | 4.8 | 55 | 60 | 292 | FNDDS 2708456 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| shredded-wheat | us,veg | breakfast | 🥣 Shredded wheat | 1 cup (45 g) | 45 | 5.3 | 60 | 65 | 1 | FNDDS 2708479 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| cereal-rice-crisp | us,veg | breakfast | 🥣 Rice Krispies-type cereal, plain | 1 cup (25 g) | 25 | 1.7 | 20 | 15 | 126 | FNDDS 2708455 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| granola-cereal | us,veg | breakfast,snack | 🥣 Granola cereal | ½ cup (USDA 1 cup = 110 g) (55 g) | 55 | 5.4 | 165 | 170 | 89 | FNDDS 2708461 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| grits | us,veg | breakfast | 🥣 Grits, cooked | 1 cup cooked (240 g) | 240 | 2.9 | 40 | 50 | 194 | FNDDS 2708363 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| cream-of-wheat | us,veg,desi,desinv | breakfast | 🥣 Cream of wheat / farina, cooked | 1 cup cooked (240 g) | 240 | 3.5 | 35 | 40 | 173 | FNDDS 2708434 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| sweet-potato-baked | us,veg,desi,desinv | lunch,dinner | 🍠 Sweet potato, baked, no added fat | 1 medium (150 g) | 150 | 2.5 | 55 | 755 | 231 | FNDDS 2709699 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| corn-cooked | us,veg,desi,desinv | lunch,dinner | 🌽 Corn, cooked, no added fat | 1 ear (105 g) | 105 | 3.4 | 95 | 280 | 138 | FNDDS 2709910 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| carrots-cooked | us,veg,desi,desinv | lunch,dinner | 🥕 Carrots, cooked, no added fat | ½ cup (78 g) | 78 | 0.8 | 35 | 225 | 165 | FNDDS 2709664 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| potato-baked | us,veg,desi,desinv | lunch,dinner | 🥔 Potato, baked | 1 medium (285 g) | 285 | 5.6 | 140 | 1100 | 516 | FNDDS 2709383 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| mashed-potatoes | us,veg,desi,desinv | lunch,dinner | 🥔 Mashed potatoes, made with milk | ½ cup (125 g) | 125 | 2.7 | 70 | 410 | 262 | FNDDS 2709496 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| french-fries | us,veg | lunch,dinner | 🍟 French fries | medium serving (USDA 110 g) | 110 | 2.1 | 55 | 440 | 155 | FNDDS 2709458 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| hash-browns | us,veg | breakfast | 🥔 Hash browns | 1 patty (55 g) | 55 | 1.4 | 45 | 270 | 219 | FNDDS 2709477 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| beets-cooked | us,veg,desi,desinv | lunch,dinner | 🟣 Beets, cooked, no added fat | ½ cup (85 g) | 85 | 1.4 | 35 | 285 | 172 | FNDDS 2709872 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| salad-greens | us,veg,desi,desinv | lunch,dinner | 🥗 Mixed salad greens | 2 cups (70 g) | 70 | 0.9 | 20 | 220 | 29 | FNDDS 2709792 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| lettuce | us,veg,desi,desinv | lunch,dinner | 🥬 Lettuce, raw | 1 cup (35 g) | 35 | 0.3 | 10 | 85 | 8 | FNDDS 2709789 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| tomato | us,veg,desi,desinv | lunch,dinner | 🍅 Tomato, raw | 1 medium (125 g) | 125 | 1.0 | 30 | 280 | 5 | FNDDS 2709719 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| cucumber | us,veg,desi,desinv | lunch,dinner | 🥒 Cucumber, raw | ½ cup sliced (60 g) | 60 | 0.4 | 15 | 100 | 1 | FNDDS 2709784 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| onion | us,veg,desi,desinv | lunch,dinner | 🧅 Onion, raw | ¼ cup chopped (40 g) | 40 | 0.3 | 15 | 70 | 0 | FNDDS 2709795 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| cabbage | us,veg,desi,desinv | lunch,dinner | 🥬 Cabbage, raw | 1 cup shredded (90 g) | 90 | 0.9 | 25 | 185 | 14 | FNDDS 2709773 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| cauliflower-cooked | us,veg,desi,desinv | lunch,dinner | 🥦 Cauliflower, cooked, no added fat | 1 cup (155 g) | 155 | 3.1 | 70 | 480 | 236 | FNDDS 2709897 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| green-beans-cooked | us,veg,desi,desinv | lunch,dinner | 🫛 Green beans, cooked, no added fat | 1 cup (140 g) | 140 | 2.9 | 60 | 420 | 169 | FNDDS 2709852 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| bell-pepper-green | us,veg,desi,desinv | lunch,dinner | 🫑 Green bell pepper, raw | ½ cup chopped (75 g) | 75 | 0.5 | 15 | 120 | 0 | FNDDS 2709800 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| celery | us,veg,desi,desinv | snack | 🥬 Celery, raw | 1 stalk (40 g) | 40 | 0.2 | 10 | 105 | 39 | FNDDS 2709778 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| eggplant-cooked | us,veg,desi,desinv | lunch,dinner | 🍆 Eggplant, cooked, no added fat | 1 cup (95 g) | 95 | 1.0 | 25 | 235 | 121 | FNDDS 2709929 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| okra-cooked | us,veg,desi,desinv | lunch,dinner | 🌿 Okra, cooked, no added fat | ½ cup (80 g) | 80 | 1.7 | 50 | 255 | 106 | FNDDS 2709944 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| coleslaw | us,veg | lunch,dinner | 🥗 Coleslaw | ½ cup (110 g) | 110 | 0.9 | 25 | 190 | 296 | FNDDS 2709816 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| orange | us,veg,desi,desinv | breakfast,snack | 🍊 Orange | 1 medium (154 g) | 154 | 1.4 | 30 | 270 | 6 | FNDDS 2709171 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| grapes | us,veg,desi,desinv | snack | 🍇 Grapes | 1 cup (150 g) | 150 | 1.4 | 35 | 335 | 8 | FNDDS 2709237 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| strawberries | us,veg,desi,desinv | breakfast,snack | 🍓 Strawberries | 1 cup (150 g) | 150 | 1.0 | 35 | 240 | 0 | FNDDS 2709283 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| blueberries | us,veg,desi,desinv | breakfast,snack | 🫐 Blueberries | 1 cup (150 g) | 150 | 1.0 | 20 | 130 | 0 | FNDDS 2709275 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| mango | us,veg,desi,desinv | snack | 🥭 Mango | 1 cup sliced (165 g) | 165 | 1.4 | 25 | 275 | 2 | FNDDS 2709242 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| watermelon | us,veg,desi,desinv | snack | 🍉 Watermelon | 1 cup diced (155 g) | 155 | 0.9 | 15 | 175 | 2 | FNDDS 2709270 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| cantaloupe | us,veg,desi,desinv | breakfast,snack | 🍈 Cantaloupe | 1 cup cubed (155 g) | 155 | 1.3 | 25 | 245 | 46 | FNDDS 2709226 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| pear | us,veg,desi,desinv | snack | 🍐 Pear | 1 medium (180 g) | 180 | 0.7 | 20 | 185 | 5 | FNDDS 2709254 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| peach | us,veg,desi,desinv | snack | 🍑 Peach | 1 medium (150 g) | 150 | 1.4 | 35 | 185 | 20 | FNDDS 2709249 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| pineapple | us,veg,desi,desinv | snack | 🍍 Pineapple, raw | 1 cup chunks (165 g) | 165 | 0.8 | 10 | 225 | 0 | FNDDS 2709260 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| raisins | us,veg,desi,desinv | snack | 🍇 Raisins | small box (1.5 oz) (43 g) | 43 | 1.4 | 40 | 320 | 11 | FNDDS 2709212 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| guava | us,veg,desi,desinv | snack | 🍈 Guava | 1 fruit (55 g) | 55 | 1.4 | 20 | 230 | 1 | FNDDS 2709238 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| vegetable-oil | us,veg,desi,desinv | breakfast,lunch,dinner,snack | 🫗 Vegetable oil | 1 tbsp (14 g) | 14 | 0.0 | 0 | 0 | 0 | FNDDS 2710180 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| olive-oil | us,veg,desi,desinv | breakfast,lunch,dinner,snack | 🫒 Olive oil | 1 tbsp (14 g) | 14 | 0.0 | 0 | 0 | 0 | FNDDS 2710186 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| canola-oil | us,veg,desi,desinv | breakfast,lunch,dinner,snack | 🫗 Canola oil | 1 tbsp (14 g) | 14 | 0.0 | 0 | 0 | 0 | FNDDS 2710188 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| ghee | us,veg,desi,desinv | breakfast,lunch,dinner,snack | 🧈 Ghee | 1 tbsp (14 g) | 14 | 0.0 | 0 | 0 | 0 | FNDDS 2710168 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| butter | us,veg,desi,desinv | breakfast,lunch,dinner,snack | 🧈 Butter | 1 tbsp (14 g) | 14 | 0.1 | 0 | 0 | 73 | FNDDS 2710154 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| margarine | us,veg,desi,desinv | breakfast,lunch,dinner,snack | 🧈 Margarine, stick | 1 tbsp (14 g) | 14 | 0.0 | 0 | 0 | 105 | FNDDS 2710159 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| mayonnaise | us,veg | lunch,dinner | 🥚 Mayonnaise, regular | 1 tbsp (13.8 g) | 13.8 | 0.1 | 0 | 0 | 88 | FNDDS 2710204 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| cream-cheese | us,veg | breakfast,snack | 🧀 Cream cheese | 2 tbsp (30 g) | 30 | 1.7 | 30 | 40 | 110 | FNDDS 2705760 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| sour-cream | us,veg | lunch,dinner | 🥛 Sour cream | 2 tbsp (30 g) | 30 | 0.9 | 30 | 45 | 15 | FNDDS 2705614 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| ranch-dressing | us,veg | lunch,dinner | 🥗 Ranch / salad dressing | 2 tbsp (30 g) | 30 | 0.4 | 55 | 20 | 243 | FNDDS 2710212 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| half-and-half | us,veg,desi,desinv | breakfast,snack | 🥛 Half and half (coffee) | 2 tbsp (30 g) | 30 | 0.9 | 30 | 40 | 18 | FNDDS 2705594 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| sugar-white | us,veg,desi,desinv | breakfast,lunch,dinner,snack | 🍬 Sugar, white granulated | 1 tsp (4.2 g) | 4.2 | 0.0 | 0 | 0 | 0 | FNDDS 2710258 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| sugar-brown | us,veg,desi,desinv | breakfast,lunch,dinner,snack | 🍬 Sugar, brown | 1 tsp (4.6 g) | 4.6 | 0.0 | 0 | 5 | 1 | FNDDS 2710260 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| honey | us,veg,desi,desinv | breakfast,snack | 🍯 Honey | 1 tbsp (20 g) | 20 | 0.1 | 0 | 10 | 1 | FNDDS 2710281 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| jam | us,veg,desi,desinv | breakfast | 🍓 Jam or jelly | 1 tbsp (20 g) | 20 | 0.0 | 0 | 10 | 5 | FNDDS 2710299 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| pancake-syrup | us,veg | breakfast | 🥞 Pancake syrup | 2 tbsp (40 g) | 40 | 0.0 | 0 | 0 | 24 | FNDDS 2710273 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| ketchup | us,veg | lunch,dinner | 🍅 Ketchup | 1 tbsp (17 g) | 17 | 0.2 | 0 | 45 | 158 | FNDDS 2709733 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| orange-juice | us,veg,desi,desinv | breakfast | 🧃 Orange juice, 100% | 1 cup (8 fl oz) (248 g) | 248 | 1.9 | 45 | 450 | 5 | FNDDS 2709186 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| apple-juice | us,veg,desi,desinv | breakfast,snack | 🧃 Apple juice, 100% | 1 cup (8 fl oz) (248 g) | 248 | 0.2 | 15 | 240 | 12 | FNDDS 2709320 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| cola | us,veg,desi,desinv | lunch,dinner,snack | 🥤 Cola / regular soda | 1 can (12 fl oz) (372 g) | 372 | 0.0 | 35 | 20 | 11 | FNDDS 2710541 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| sweet-tea | us,veg | lunch,dinner,snack | 🧋 Sweet tea (iced tea sweetened with sugar) | 12 fl oz (372 g) | 372 | 0.0 | 0 | 125 | 11 | FNDDS 2710515 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| lemonade | us,veg,desi,desinv | lunch,dinner,snack | 🍋 Lemonade | 1 cup (8 fl oz) (248 g) | 248 | 0.0 | 0 | 25 | 15 | FNDDS 2710570 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| sports-drink | us,veg,desi,desinv | snack | 🥤 Sports drink | 1 bottle (20 fl oz) (620 g) | 620 | 0.0 | 60 | 95 | 242 | FNDDS 2710771 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| tea-milk | us,veg,desi,desinv | breakfast,snack | 🍵 Tea with milk, hot (unsweetened) | 1 cup (240 g) | 240 | 3.8 | 120 | 220 | 48 | FNDDS 2710506 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| coffee-black | us,veg,desi,desinv | breakfast | ☕ Coffee, brewed, black | 1 cup (8 fl oz) (240 g) | 240 | 0.3 | 5 | 120 | 5 | FNDDS 2710375 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| chocolate-milk-whole | us,veg,desi,desinv | breakfast,snack | 🥛 Chocolate milk, whole | 1 cup (248 g) | 248 | 7.9 | 250 | 415 | 149 | FNDDS 2705467 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| potato-chips | us,veg,desi,desinv | snack | 🥔 Potato chips, plain | 1 small bag (1 oz) (28 g) | 28 | 1.8 | 45 | 335 | 148 | FNDDS 2709422 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| tortilla-chips | us,veg | snack | 🌽 Tortilla chips, plain | 1 oz (USDA 30 g) | 30 | 2.1 | 70 | 55 | 98 | FNDDS 2708202 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| saltines | us,veg | snack | 🍘 Saltine crackers | 6 crackers (18 g) | 18 | 1.7 | 20 | 25 | 169 | FNDDS 2708167 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| buttery-crackers | us,veg | snack | 🍘 Buttery round crackers (Ritz-type) | 6 crackers (18 g) | 18 | 1.2 | 45 | 20 | 131 | FNDDS 2708146 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| cookie-choc-chip | us,veg | snack | 🍪 Cookie, chocolate chip | 2 medium cookies (60 g) | 60 | 3.5 | 65 | 115 | 157 | FNDDS 2707910 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| cookies-assorted | us,veg | snack | 🍪 Cookies, assorted (NFS) | 2 medium cookies (60 g) | 60 | 3.1 | 65 | 105 | 187 | FNDDS 2707899 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| ice-cream-vanilla | us,veg,desi,desinv | snack | 🍨 Ice cream, vanilla | ½ cup (67.5 g) | 67.5 | 2.4 | 70 | 135 | 54 | FNDDS 2705630 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| milk-chocolate | us,veg,desi,desinv | snack | 🍫 Milk chocolate candy | 1 regular bar (1.6 oz) (45 g) | 45 | 3.4 | 95 | 165 | 36 | FNDDS 2710328 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| popcorn | us,veg,desi,desinv | snack | 🍿 Popcorn | 3 cups popped (42 g) | 42 | 3.8 | 105 | 95 | 321 | FNDDS 2708216 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| pretzels | us,veg | snack | 🥨 Pretzels, hard, salted | 1 oz (28 g) | 28 | 2.8 | 35 | 60 | 314 | FNDDS 2708249 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| doughnut | us,veg | breakfast,snack | 🍩 Doughnut | 1 doughnut (75 g) | 75 | 4.1 | 135 | 85 | 284 | FNDDS 2708062 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| chocolate-cake | us,veg | snack | 🍰 Chocolate cake with chocolate icing | 1 slice (115 g) | 115 | 3.8 | 180 | 175 | 339 | FNDDS 2707866 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| apple-pie | us,veg | snack | 🥧 Apple pie | 1 slice (150 g) | 150 | 4.1 | 55 | 120 | 326 | FNDDS 2707995 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| cinnamon-roll | us,veg | breakfast,snack | 🍥 Cinnamon roll, frosted | 1 medium (90 g) | 90 | 4.0 | 120 | 90 | 274 | FNDDS 2707668 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| pav | desi,veg,desinv | lunch,dinner,snack | 🍞 Pav (Indian bread roll) | 1 pav (43 g) | 43 | 4.7 | 50 | 60 | 201 | SR 172793 | CHOSEN SERVING; See note; NEEDS VERIFICATION |
| medu-vada | desi,veg,desinv | breakfast,snack | 🍩 Medu vada | 2 vadas (60 g) | 60 | 7.6 | 90 | 225 | 189 | FNDDS 2709130 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| papad | desi,veg,desinv | lunch,dinner | 🫓 Papad, grilled or broiled | 1 papad (9 g) | 9 | 2.3 | 35 | 90 | 157 | FNDDS 2707429 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| vegetable-curry | desi,veg,desinv | lunch,dinner | 🍛 Vegetable curry (mixed sabzi-style) | 1 cup (240 g) | 240 | 3.8 | 100 | 685 | 931 | FNDDS 2710067 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| millet-cooked | desi,veg,desinv | lunch,dinner | 🥣 Cooked millet (bajra) | 1 cup cooked (170 g) | 170 | 6.0 | 170 | 105 | 286 | FNDDS 2708377 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| barfi | desi,veg,desinv | snack | 🍬 Barfi / burfi | 1 piece (45 g) | 45 | 2.4 | 55 | 85 | 32 | FNDDS 2705700 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| ladoo | desi,veg,desinv | snack | 🍬 Ladoo | 1 piece (60 g) | 60 | 4.2 | 50 | 120 | 84 | FNDDS 2710351 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| firni | desi,veg,desinv | snack | 🍮 Firni (Indian milk pudding) | ½ cup (130 g) | 130 | 4.7 | 125 | 175 | 39 | FNDDS 2705686 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| rice-pudding | us,veg,desi,desinv | snack | 🍮 Rice pudding (closest USDA record to kheer) | ½ cup (130 g) | 130 | 4.2 | 105 | 160 | 126 | FNDDS 2705685 | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See note; NEEDS VERIFICATION |
| masala-chai | us,veg,desi,desinv | breakfast,snack | ☕ Masala chai with milk and sugar (estimate) | 1 cup (240 ml, 248 g) | 248 | 3.8 | 100 | 205 | 55 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| dhokla | desi,veg,desinv | breakfast,snack | 🟨 Dhokla (khaman) (estimate) | 2 pieces (77 g) | 77 | 6.2 | 100 | 240 | 449 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| thepla | desi,veg,desinv | breakfast,lunch,dinner | 🫓 Thepla (estimate) | 1 thepla (41 g) | 41 | 2.9 | 80 | 85 | 132 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| khakhra | desi,veg,desinv | snack | 🫓 Khakhra (estimate) | 2 khakhra (25 g) | 25 | 2.0 | 55 | 55 | 97 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| handvo | desi,veg,desinv | breakfast,lunch,dinner | 🥧 Handvo (estimate) | 1 piece (about 1/6 of batch) (93 g) | 93 | 4.5 | 80 | 220 | 325 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| khandvi | desi,veg,desinv | snack | 🟨 Khandvi (estimate) | 6 rolls (89 g) | 89 | 6.7 | 115 | 270 | 339 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| fafda | desi,veg,desinv | breakfast,snack | 🥨 Fafda (estimate) | 3–4 strips (34 g) | 34 | 5.6 | 80 | 210 | 210 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| sev | desi,veg,desinv | snack | 🥨 Sev / gathiya (estimate) | 30 g (small handful) | 30 | 4.9 | 70 | 185 | 184 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| poha | desi,veg,desinv | breakfast | 🍚 Poha (estimate) | 1 cup (132 g) | 132 | 5.6 | 95 | 220 | 393 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| sabudana-khichdi | desi,veg,desinv | breakfast,snack | 🍚 Sabudana khichdi (estimate) | 1 cup (176 g) | 176 | 4.4 | 70 | 195 | 392 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| vegetable-khichdi | desi,veg,desinv | lunch,dinner | 🍚 Vegetable khichdi (estimate) | 1 cup (279 g) | 279 | 8.7 | 135 | 385 | 404 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| bhakri | desi,veg,desinv | lunch,dinner | 🫓 Bhakri, whole wheat (estimate) | 1 bhakri (50 g) | 50 | 4.0 | 105 | 110 | 146 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| bajra-rotla | desi,veg,desinv | lunch,dinner | 🫓 Bajra rotla / bajra roti (estimate) | 1 rotla (54 g) | 54 | 3.2 | 85 | 65 | 130 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| jowar-bhakri | desi,veg,desinv | lunch,dinner | 🫓 Jowar bhakri / jowar roti (estimate) | 1 bhakri (54 g) | 54 | 2.5 | 85 | 95 | 130 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| aloo-paratha | desi,veg,desinv | breakfast,lunch,dinner | 🫓 Aloo paratha (estimate) | 1 paratha (76 g) | 76 | 3.8 | 100 | 190 | 196 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| pav-bhaji | desi,veg,desinv | lunch,dinner,snack | 🍛 Pav bhaji (estimate) | 1 cup bhaji + 2 pav (238 g) | 238 | 6.7 | 120 | 580 | 774 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| vada-pav | desi,veg,desinv | snack | 🍔 Vada pav (estimate) | 1 vada pav (118 g) | 118 | 8.9 | 120 | 350 | 407 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| kachori | desi,veg,desinv | snack | 🥟 Kachori (estimate) | 1 kachori (36 g) | 36 | 3.9 | 55 | 140 | 196 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| uttapam | desi,veg,desinv | breakfast,snack | 🥞 Uttapam (estimate) | 1 uttapam (94 g) | 94 | 3.9 | 60 | 140 | 199 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| gulab-jamun | desi,veg,desinv | snack | 🟤 Gulab jamun (estimate) | 2 pieces (45 g) | 45 | 4.7 | 135 | 225 | 62 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| jalebi | desi,veg,desinv | snack | 🥨 Jalebi (estimate) | 2 pieces (about 50 g) | 50 | 2.0 | 25 | 25 | 2 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| sooji-halwa | desi,veg,desinv | breakfast,snack | 🍮 Sooji halwa / sheera (estimate) | ½ cup (132 g) | 132 | 3.2 | 35 | 50 | 1 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| kheer | desi,veg,desinv | snack | 🍚 Kheer (rice pudding, Indian) (estimate) | ½ cup (100 g) | 100 | 5.1 | 130 | 195 | 55 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| shrikhand | desi,veg,desinv | snack | 🍮 Shrikhand (estimate) | ½ cup (125 g) | 125 | 3.5 | 95 | 155 | 46 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| rasgulla | desi,veg,desinv | snack | ⚪ Rasgulla (estimate) | 2 pieces (about 80 g with syrup) | 80 | 6.3 | 170 | 265 | 85 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| ramen-instant | us,veg | lunch,dinner,snack | 🍜 Instant ramen noodles, prepared with water | 1 individual container, prepared (440 g) | 440 | 6.7 | 75 | 120 | 1250 | FNDDS 2709152 | STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| ramen-bowl-vegetarian | us,veg | lunch,dinner | 🍜 Ramen bowl, vegetarian | 1 cup / small bowl (245 g) | 245 | 9.8 | 110 | 155 | 845 | FNDDS 2709157 | STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| ramen-bowl-chicken | us | lunch,dinner | 🍜 Ramen bowl with chicken | 1 cup / small bowl (245 g) | 245 | 17.2 | 160 | 225 | 865 | FNDDS 2709155 | STANDARD RECIPE / NOT MEASURED RESTAURANT; NEEDS VERIFICATION |
| rasam | desi,veg,desinv | lunch,dinner | 🥣 Rasam (estimate) | 1 cup (about 240 g) | 240 | 2.4 | 55 | 230 | 590 | EST None | CHOSEN SERVING; STANDARD RECIPE / NOT MEASURED RESTAURANT; See nv; NEEDS VERIFICATION |
| hot-dog-meat-poultry | us | lunch,dinner,snack | 🌭 Hot dog, meat and poultry, grilled (frankfurter) | 1 hot dog (48 g) | 48 | 5.1 | 90 | 185 | 520 | SR 171634 | NEEDS VERIFICATION |
| hot-dog-chicken | us,desinv | lunch,dinner,snack | 🌭 Chicken hot dog (chicken frankfurter) | 1 link (45 g) | 45 | 7.0 | 75 | 90 | 460 | SR 171624 | NEEDS VERIFICATION |
| hot-dog-turkey | us | lunch,dinner,snack | 🌭 Turkey hot dog (turkey frankfurter) | 1 hot dog (45 g) | 45 | 5.5 | 75 | 175 | 410 | SR 171625 | NEEDS VERIFICATION |
| sausage-turkey-pork | us | breakfast | 🌭 Turkey and pork breakfast sausage, cooked | 1 cooked patty (25 g) | 25 | 5.7 | 50 | 85 | 220 | SR 167694 | NEEDS VERIFICATION |
| pork-sausage-reduced-fat | us | breakfast,lunch,dinner | 🌭 Pork sausage, reduced fat, pan-fried | 3 oz cooked (85 g) | 85 | 17.8 | 155 | 280 | 595 | SR 171636 | NEEDS VERIFICATION |
| beef-sausage-smoked | us | lunch,dinner | 🌭 Beef sausage, smoked (kielbasa-style) | 1 sausage (43 g) | 43 | 6.1 | 45 | 75 | 485 | SR 170606 | NEEDS VERIFICATION |
| hot-dog-meatless | us,veg | lunch,dinner,snack | 🌭 Veggie hot dog (meatless frankfurter) | 1 veggie hot dog (70 g) | 70 | 13.7 | 240 | 70 | 330 | SR 169887 | NEEDS VERIFICATION |
| bar-clif-chocolate-chip | us,veg | snack,breakfast | 🍫 Clif Bar energy bar, chocolate chip | 1 bar (68 g) | 68 | 10.0 | 150 | 260 | 130 | BRAND 2666988 | See nv; NEEDS VERIFICATION |
| bar-clif-crunchy-pb | us,veg | snack,breakfast | 🍫 Clif Bar energy bar, crunchy peanut butter | 1 bar (68 g) | 68 | 11.0 | 150 | 255 | 230 | BRAND 2670754 | See nv; NEEDS VERIFICATION |
| bar-clif-choc-brownie | us,veg | snack,breakfast | 🍫 Clif Bar energy bar, chocolate brownie | 1 bar (68 g) | 68 | 10.0 | 150 | 270 | 180 | BRAND 2660006 | See nv; NEEDS VERIFICATION |
| bar-clif-coconut-choc-chip | us,veg | snack,breakfast | 🍫 Clif Bar energy bar, coconut chocolate chip | 1 bar (68 g) | 68 | 10.0 | 150 | 285 | 180 | BRAND 2660092 | See nv; NEEDS VERIFICATION |
| bar-clif-blueberry-crisp | us,veg | snack,breakfast | 🍫 Clif Bar energy bar, blueberry almond crisp | 1 bar (68 g) | 68 | 11.0 | 150 | 290 | 180 | BRAND 2660116 | See nv; NEEDS VERIFICATION |
| bar-clif-peanut-toffee-buzz | us,veg | snack,breakfast | 🍫 Clif Bar energy bar, peanut toffee buzz | 1 bar (68 g) | 68 | 10.0 | 250 | 210 | 190 | BRAND 2627509 | See nv; NEEDS VERIFICATION |
| bar-clif-cool-mint-choc | us,veg | snack,breakfast | 🍫 Clif Bar energy bar, cool mint chocolate | 1 bar (68 g) | 68 | 10.0 | 150 | 265 | 140 | BRAND 2660111 | See nv; NEEDS VERIFICATION |
| bar-clif-builders-chocolate | us,veg | snack,breakfast | 🍫 Clif Builder's protein bar, chocolate | 1 bar (68 g) | 68 | 20.0 | 150 | 235 | 210 | BRAND 2666951 | See nv; NEEDS VERIFICATION |
| bar-clif-builders-choc-pb | us,veg | snack,breakfast | 🍫 Clif Builder's protein bar, chocolate peanut butter | 1 bar (68 g) | 68 | 20.0 | 150 | 215 | 330 | BRAND 2659938 | See nv; NEEDS VERIFICATION |
| bar-clif-builders-vanilla-almond | us,veg | snack,breakfast | 🍫 Clif Builder's protein bar, vanilla almond | 1 bar (68 g) | 68 | 20.0 | 150 | 155 | 240 | BRAND 2679558 | See nv; NEEDS VERIFICATION |
| bar-david-choc-chip-cookie-dough | us | snack,breakfast | 🍫 David protein bar, chocolate chip cookie dough | 1 bar |  | 28 | None | 50 | 280 | LABEL None | See nv; NEEDS VERIFICATION |
| bar-david-fudge-brownie | us | snack,breakfast | 🍫 David protein bar, fudge brownie | 1 bar (62 g) | 62 | 28 | None | 130 | 170 | LABEL None | See nv; NEEDS VERIFICATION |
| bar-david-pb-choc-chunk | us | snack,breakfast | 🍫 David protein bar, peanut butter chocolate chunk | 1 bar (62 g) | 62 | 28 | None | 120 | 200 | LABEL None | See nv; NEEDS VERIFICATION |
| bar-david-salted-pb | us | snack,breakfast | 🍫 David protein bar, salted peanut butter | 1 bar (62 g) | 62 | 28 | None | 90 | 200 | LABEL None | See nv; NEEDS VERIFICATION |
| bar-david-blueberry-pie | us | snack,breakfast | 🍫 David protein bar, blueberry pie | 1 bar (62 g) | 62 | 28 | None | 90 | 110 | LABEL None | See nv; NEEDS VERIFICATION |
| bar-david-cake-batter | us | snack,breakfast | 🍫 David protein bar, cake batter | 1 bar |  | 28 | None | 20 | 200 | LABEL None | See nv; NEEDS VERIFICATION |
| bar-david-red-velvet | us | snack,breakfast | 🍫 David protein bar, red velvet | 1 bar (62 g) | 62 | 28 | None | 120 | 110 | LABEL None | See nv; NEEDS VERIFICATION |
| bar-david-cinnamon-roll | us | snack,breakfast | 🍫 David protein bar, cinnamon roll | 1 bar (62 g) | 62 | 28 | None | 80 | 125 | LABEL None | See nv; NEEDS VERIFICATION |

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
- Per 100 g: protein 80.65 g; P None mg; K 510.0 mg; Na 129.0 mg
- Card source line: USDA FoodData Central, Branded Foods (ASCENT), FDC 2608632: VANILLA BEAN FLAVORED WHEY PROTEIN POWDER BLEND, VANILLA BEAN; 80.65 g protein / P not listed / 510 mg K / 129 mg Na per 100 g; serving label serving 31 GRM
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed. Dry powder.

### 🥤 Optimum Nutrition Gold Standard 100% Whey powder, vanilla ice cream (`powder-on-gold-vanilla`)
- USDA description: GOLD STANDARD 100% WHEY PROTEIN 24 G POWDER DRINK MIX, VANILLA ICE CREAM, VANILLA ICE CREAM
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 77.42 g; P None mg; K 484.0 mg; Na 339.0 mg
- Card source line: USDA FoodData Central, Branded Foods (OPTIMUM NUTRITION), FDC 2508555: GOLD STANDARD 100% WHEY PROTEIN 24 G POWDER DRINK MIX, VANILLA ICE CR…; 77.42 g protein / P not listed / 484 mg K / 339 mg Na per 100 g; serving label serving 31 GRM
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed. Dry powder.

### 🍫 Barebells protein bar, caramel cashew (`bar-barebells-caramel-cashew`)
- USDA description: CARAMEL-CASHEW PROTEIN BAR, CARAMEL-CASHEW
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 36.36 g; P None mg; K None mg; Na 95.0 mg
- Card source line: USDA FoodData Central, Branded Foods (BAREBELLS), FDC 2663833: CARAMEL-CASHEW PROTEIN BAR, CARAMEL-CASHEW; 36.36 g protein / P not listed / K not listed / 95 mg Na per 100 g; serving label serving 55 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus or potassium for this product. Contains collagen — not vegetarian.

### 🥛 Siggi's Icelandic skyr, plain nonfat (`skyr-siggis-plain`)
- USDA description: siggis Icelandic Skyr Nonfat Yogurt, Plain, 5.3 oz
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 10.67 g; P None mg; K 125.0 mg; Na 37.0 mg
- Card source line: USDA FoodData Central, Branded Foods (siggi's), FDC 2744861: siggis Icelandic Skyr Nonfat Yogurt, Plain, 5.3 oz; 10.67 g protein / P not listed / 125 mg K / 37 mg Na per 100 g; serving label serving 150 GRM
- Meal roles (editorial): breakfast, lunch, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed.

### 🥛 Siggi's Icelandic skyr, vanilla nonfat (`skyr-siggis-vanilla`)
- USDA description: Siggi's 0% Milkfat Strained Non- Fat Vanilla Yogurt
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 10.0 g; P None mg; K None mg; Na 36.6667 mg
- Card source line: USDA FoodData Central, Branded Foods (Siggi's), FDC 2756761: Siggi's 0% Milkfat Strained Non- Fat Vanilla Yogurt; 10 g protein / P not listed / K not listed / 36.6667 mg Na per 100 g; serving label serving 150 g
- Meal roles (editorial): breakfast, lunch, snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus or potassium for this product.

### 🌾 Seitan slices, traditional (Sweet Earth) (`seitan-sweet-earth`)
- USDA description: TRADITIONAL SEITAN SLICES, TRADITIONAL
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 25.88 g; P None mg; K 118.0 mg; Na 400.0 mg
- Card source line: USDA FoodData Central, Branded Foods (SWEET EARTH), FDC 2658596: TRADITIONAL SEITAN SLICES, TRADITIONAL; 25.88 g protein / P not listed / 118 mg K / 400 mg Na per 100 g; serving label serving 85 GRM
- Meal roles (editorial): lunch, dinner
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed. Prepared, ready to eat. Contains wheat and soy.

### 🥤 NOW pea protein powder (`powder-pea-now`)
- USDA description: PEA PROTEIN 24 G PROTEIN POWDER
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 72.73 g; P None mg; K 252.0 mg; Na 970.0 mg
- Card source line: USDA FoodData Central, Branded Foods (NOW), FDC 2586352: PEA PROTEIN 24 G PROTEIN POWDER; 72.73 g protein / P not listed / 252 mg K / 970 mg Na per 100 g; serving label serving 33 GRM
- Meal roles (editorial): snack
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed. Dry powder. Label sodium is high.

### 🍫 ALOHA organic protein bar, chocolate chip cookie dough (`bar-aloha-cookie-dough`)
- USDA description: CHOCOLATE CHIP COOKIE DOUGH ORGANIC PROTEIN BARS, CHOCOLATE CHIP COOKIE DOUGH
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 25.0 g; P None mg; K 198.0 mg; Na 188.0 mg
- Card source line: USDA FoodData Central, Branded Foods (ALOHA), FDC 2652715: CHOCOLATE CHIP COOKIE DOUGH ORGANIC PROTEIN BARS, CHOCOLATE CHIP COOK…; 25 g protein / P not listed / 198 mg K / 188 mg Na per 100 g; serving label serving 56 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed.

### 🍫 IQBAR, chocolate sea salt (`bar-iqbar-choc-sea-salt`)
- USDA description: CHOCOLATE SEA SALT BAR, CHOCOLATE SEA SALT
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 26.67 g; P None mg; K 311.0 mg; Na 311.0 mg
- Card source line: USDA FoodData Central, Branded Foods (IQBAR), FDC 2663640: CHOCOLATE SEA SALT BAR, CHOCOLATE SEA SALT; 26.67 g protein / P not listed / 311 mg K / 311 mg Na per 100 g; serving label serving 45 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed.

### 🍫 Larabar Protein, peanut butter chocolate (`bar-larabar-protein-pb-choc`)
- USDA description: Larabar Protein Peanut Butter Chocolate Bars 5 Count
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 26.67 g; P None mg; K 444.0 mg; Na 400.0 mg
- Card source line: USDA FoodData Central, Branded Foods (Larabar), FDC 2772242: Larabar Protein Peanut Butter Chocolate Bars 5 Count; 26.67 g protein / P not listed / 444 mg K / 400 mg Na per 100 g; serving label serving 45 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Formulations change — NEEDS VERIFICATION. Liquid serving ml treated as ≈ g for nutrient math (density ~1). USDA lists no phosphorus for this product; potassium is listed.

### 🍫 GoMacro MacroBar, oatmeal chocolate chip (`bar-gomacro-oatmeal-choc`)
- USDA description: OATMEAL CHOCOLATE CHIP MACROBAR, OATMEAL CHOCOLATE CHIP
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 18.46 g; P None mg; K 237.0 mg; Na 92.0 mg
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
- Per 100 g: protein 19.23 g; P 196.1 mg; K 268.0 mg; Na 112.7 mg
- Card source line: ESTIMATE from USDA ingredients: 1 chicken thigh, meat only, roasted (USDA portion 116 g) [SR 172388] + 2 tbsp plain whole-milk yogurt (marinade) [SR 171284] + 1 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230] + ½ tsp cumin [SR 170923] + ½ tsp chili powder [SR 171319]; total 157.85 g; estimated 30.3 g protein, 279 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍢 Chicken tikka (estimate) (`chicken-tikka`)
- USDA description: Estimate: Boneless chicken chunks marinated in spiced yogurt, grilled or roasted.
- Release: Computed from USDA component records
- Per 100 g: protein 24.78 g; P 199.1 mg; K 258.1 mg; Na 87.2 mg
- Card source line: ESTIMATE from USDA ingredients: 1 cup chopped/diced chicken breast, roasted (USDA portion 140 g) [SR 171477] + 2 tbsp plain whole-milk yogurt (marinade) [SR 171284] + 1 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230] + ½ tsp cumin [SR 170923] + ½ tsp chili powder [SR 171319]; total 181.85 g; estimated 45.1 g protein, 303 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍛 Lamb keema (spiced minced lamb, estimate) (`lamb-keema`)
- USDA description: Estimate: Spiced minced lamb cooked with onion, tomato, ginger, garlic and spices.
- Release: Computed from USDA component records
- Per 100 g: protein 12.66 g; P 116.5 mg; K 283.5 mg; Na 42.7 mg
- Card source line: ESTIMATE from USDA ingredients: 3 oz ground lamb, cooked, broiled [SR 172544] + 3 tbsp chopped onion [SR 170000] + about ¼ cup chopped tomato [SR 170457] + 1 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230] + ½ tsp cumin [SR 170923] + ½ tsp coriander seed [SR 170922]; total 176.4 g; estimated 22.3 g protein, 314 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍛 Chicken keema (spiced minced chicken, estimate) (`chicken-keema`)
- USDA description: Estimate: Spiced minced chicken cooked with onion, tomato, ginger, garlic and spices.
- Release: Computed from USDA component records
- Per 100 g: protein 11.95 g; P 132.4 mg; K 446.4 mg; Na 39.8 mg
- Card source line: ESTIMATE from USDA ingredients: 3 oz ground chicken, cooked, pan-browned [SR 171117] + 3 tbsp chopped onion [SR 170000] + about ¼ cup chopped tomato [SR 170457] + 1 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230] + ½ tsp cumin [SR 170923] + ½ tsp coriander seed [SR 170922]; total 176.4 g; estimated 21.1 g protein, 234 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍚 Egg biryani (estimate) (`egg-biryani`)
- USDA description: Estimate: Spiced basmati-style rice with boiled eggs. USDA has no basmati record, so cooked long-grain white rice is used.
- Release: Computed from USDA component records
- Per 100 g: protein 6.08 g; P 88.4 mg; K 80.6 mg; Na 45.2 mg
- Card source line: ESTIMATE from USDA ingredients: 1 cup cooked white long-grain rice [SR 168878] + 2 large hard-boiled eggs [SR 173424] + 1 tsp oil [SR 172370] + 2 tbsp chopped onion [SR 170000] + ½ tsp cumin [SR 170923]; total 283.5 g; estimated 17.2 g protein, 412 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍳 Masala omelette (estimate) (`masala-omelette`)
- USDA description: Estimate: Masala omelette (estimate)
- Release: Computed from USDA component records
- Per 100 g: protein 8.05 g; P 131.1 mg; K 165.5 mg; Na 88.1 mg
- Card source line: ESTIMATE from USDA ingredients: 2 large eggs, raw [SR 171287] + 2 tbsp chopped onion [SR 170000] + about 3 tbsp chopped tomato [SR 170457] + chopped green chili [SR 170497] + 1 tsp oil [SR 172370]; total 164.5 g; estimated 13.2 g protein, 200 kcal
- Meal roles (editorial): breakfast, lunch
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍳 Egg bhurji (spiced scrambled eggs, estimate) (`egg-bhurji`)
- USDA description: Estimate: Egg bhurji (spiced scrambled eggs, estimate)
- Release: Computed from USDA component records
- Per 100 g: protein 6.9 g; P 117.4 mg; K 158.4 mg; Na 96.5 mg
- Card source line: ESTIMATE from USDA ingredients: 2 large eggs, scrambled (USDA portion 61 g each) [SR 172187] + 2 tbsp chopped onion [SR 170000] + about 3 tbsp chopped tomato [SR 170457] + chopped green chili [SR 170497] + 1 tsp oil [SR 172370]; total 186.5 g; estimated 12.9 g protein, 239 kcal
- Meal roles (editorial): breakfast, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍛 Egg curry (anda curry, estimate) (`egg-curry`)
- USDA description: Estimate: Egg curry (anda curry, estimate)
- Release: Computed from USDA component records
- Per 100 g: protein 6.48 g; P 96.3 mg; K 173.3 mg; Na 78.0 mg
- Card source line: ESTIMATE from USDA ingredients: 2 large hard-boiled eggs [SR 173424] + 4 tbsp chopped onion [SR 170000] + about ⅓ cup chopped tomato [SR 170457] + 2 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230] + ½ tsp chili powder [SR 171319]; total 215.35 g; estimated 14.0 g protein, 271 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍛 Butter chicken (murgh makhani, estimate) (`butter-chicken`)
- USDA description: Estimate: Butter chicken (murgh makhani, estimate)
- Release: Computed from USDA component records
- Per 100 g: protein 13.52 g; P 113.5 mg; K 215.1 mg; Na 53.2 mg
- Card source line: ESTIMATE from USDA ingredients: ¾ cup chopped chicken breast, roasted [SR 171477] + about ½ cup tomato [SR 170457] + 3 tbsp chopped onion [SR 170000] + ½ tbsp butter [SR 173410] + 2 tbsp heavy cream [SR 170859] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230]; total 257 g; estimated 34.7 g protein, 358 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍛 Chicken korma (estimate) (`chicken-korma`)
- USDA description: Estimate: Chicken korma (estimate)
- Release: Computed from USDA component records
- Per 100 g: protein 16.13 g; P 143.0 mg; K 201.2 mg; Na 49.2 mg
- Card source line: ESTIMATE from USDA ingredients: ¾ cup chopped chicken breast, roasted [SR 171477] + ¼ cup plain whole-milk yogurt [SR 171284] + 4 tbsp chopped onion [SR 170000] + 2 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230]; total 219 g; estimated 35.3 g protein, 311 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍛 Chana masala (chickpea curry, estimate) (`chana-masala`)
- USDA description: Estimate: Chana masala (chickpea curry, estimate)
- Release: Computed from USDA component records
- Per 100 g: protein 5.7 g; P 111.7 mg; K 256.6 mg; Na 6.6 mg
- Card source line: ESTIMATE from USDA ingredients: 1 cup chickpeas, cooked, boiled, no salt [SR 173757] + 4 tbsp chopped onion [SR 170000] + about ⅓ cup chopped tomato [SR 170457] + 2 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230] + ½ tsp cumin [SR 170923]; total 279 g; estimated 15.9 g protein, 385 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍛 Rajma masala (kidney bean curry, estimate) (`rajma-masala`)
- USDA description: Estimate: Rajma masala (kidney bean curry, estimate)
- Release: Computed from USDA component records
- Per 100 g: protein 5.73 g; P 96.1 mg; K 327.3 mg; Na 3.0 mg
- Card source line: ESTIMATE from USDA ingredients: 1 cup kidney beans, cooked, boiled, no salt [SR 173740] + 4 tbsp chopped onion [SR 170000] + about ⅓ cup chopped tomato [SR 170457] + 2 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230] + ½ tsp cumin [SR 170923]; total 292 g; estimated 16.7 g protein, 341 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🥣 Dal tadka (estimate) (`dal-tadka`)
- USDA description: Estimate: Dal tadka (estimate)
- Release: Computed from USDA component records
- Per 100 g: protein 7.49 g; P 151.3 mg; K 336.3 mg; Na 3.2 mg
- Card source line: ESTIMATE from USDA ingredients: 1 cup masoor dal (lentils), cooked, boiled, no salt [SR 172421] + ½ tbsp ghee [FNDDS 2710168] + 2 tbsp chopped onion [SR 170000] + about 2 tbsp chopped tomato [SR 170457] + 1 garlic clove [SR 169230] + ½ tsp cumin [SR 170923]; total 249 g; estimated 18.6 g protein, 311 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🧀 Matar paneer (estimate) (`matar-paneer`)
- USDA description: Estimate: Matar paneer (estimate)
- Release: Computed from USDA component records
- Per 100 g: protein 7.25 g; P 207.0 mg; K 393.1 mg; Na 63.4 mg
- Card source line: ESTIMATE from USDA ingredients: 3 oz paneer [FNDDS 2705740] + ½ cup green peas, cooked [SR 170420] + 3 tbsp chopped onion [SR 170000] + about ¼ cup chopped tomato [SR 170457] + 2 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + 1 garlic clove [SR 169230]; total 259 g; estimated 18.8 g protein, 428 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🧀 Paneer tikka (estimate) (`paneer-tikka`)
- USDA description: Estimate: Paneer tikka (estimate)
- Release: Computed from USDA component records
- Per 100 g: protein 12.0 g; P 366.1 mg; K 569.7 mg; Na 171.0 mg
- Card source line: ESTIMATE from USDA ingredients: 3 oz paneer [FNDDS 2705740] + 2 tbsp plain whole-milk yogurt (marinade) [SR 171284] + 1 tsp oil [SR 172370] + 1 tsp ginger [SR 169231] + ½ tsp chili powder [SR 171319]; total 122.85 g; estimated 14.7 g protein, 318 kcal
- Meal roles (editorial): lunch, dinner, snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🥞 Besan chilla (chickpea-flour pancake, estimate) (`besan-chilla`)
- USDA description: Estimate: Besan chilla (chickpea-flour pancake, estimate)
- Release: Computed from USDA component records
- Per 100 g: protein 14.07 g; P 204.5 mg; K 576.6 mg; Na 40.5 mg
- Card source line: ESTIMATE from USDA ingredients: ½ cup dry besan (chickpea flour) [SR 174288] + 2 tbsp chopped onion [SR 170000] + 1 tsp oil [SR 172370] + chopped green chili [SR 170497]; total 75.5 g; estimated 10.6 g protein, 228 kcal
- Meal roles (editorial): breakfast, snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🥛 Sweet lassi (estimate) (`lassi-sweet`)
- USDA description: Estimate: Sweet lassi (estimate)
- Release: Computed from USDA component records
- Per 100 g: protein 3.47 g; P 95.0 mg; K 155.0 mg; Na 46.0 mg
- Card source line: ESTIMATE from USDA ingredients: 1 cup plain whole-milk yogurt [SR 171284]; total 245 g; estimated 8.5 g protein, 149 kcal
- Meal roles (editorial): snack, lunch
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil and salt.

### 🍔 Hamburger bun, white (`hamburger-bun`)
- USDA description: Roll, white, hamburger bun
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 9.43 g; P 113.0 mg; K 117.0 mg; Na 450.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707657: Roll, white, hamburger bun; 9.43 g protein / 113 mg P / 117 mg K / 450 mg Na per 100 g; serving 52 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch, dinner

### 🌭 Hot dog bun, white (`hot-dog-bun`)
- USDA description: Roll, white, hot dog bun
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 9.43 g; P 113.0 mg; K 117.0 mg; Na 450.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707656: Roll, white, hot dog bun; 9.43 g protein / 113 mg P / 117 mg K / 450 mg Na per 100 g; serving 45 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch, dinner

### 🍞 Dinner roll, white, soft (`dinner-roll`)
- USDA description: Roll, white, soft
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 9.77 g; P 101.0 mg; K 122.0 mg; Na 494.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707654: Roll, white, soft; 9.77 g protein / 101 mg P / 122 mg K / 494 mg Na per 100 g; serving 43 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🍞 Kaiser / hard roll, white (`kaiser-roll`)
- USDA description: Roll, white, hard
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 9.9 g; P 100.0 mg; K 108.0 mg; Na 544.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707655: Roll, white, hard; 9.9 g protein / 100 mg P / 108 mg K / 544 mg Na per 100 g; serving 56 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🥖 Hoagie / sub roll, white (`hoagie-roll`)
- USDA description: Roll, white, hoagie, submarine
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 9.77 g; P 101.0 mg; K 122.0 mg; Na 494.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707663: Roll, white, hoagie, submarine; 9.77 g protein / 101 mg P / 122 mg K / 494 mg Na per 100 g; serving 106 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🥐 Croissant, butter (`croissant`)
- USDA description: Croissant
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 8.2 g; P 105.0 mg; K 118.0 mg; Na 300.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707678: Croissant; 8.2 g protein / 105 mg P / 118 mg K / 300 mg Na per 100 g; serving 57 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack

### 🍞 Biscuit (`biscuit`)
- USDA description: Biscuit, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 7.08 g; P 474.0 mg; K 131.0 mg; Na 979.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707801: Biscuit, NFS; 7.08 g protein / 474 mg P / 131 mg K / 979 mg Na per 100 g; serving 45 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch, dinner

### 🍞 Cornbread, from mix (`cornbread`)
- USDA description: Cornbread, prepared from mix
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 6.59 g; P 391.0 mg; K 133.0 mg; Na 599.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707810: Cornbread, prepared from mix; 6.59 g protein / 391 mg P / 133 mg K / 599 mg Na per 100 g; serving 60 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🥖 Garlic bread (`garlic-bread`)
- USDA description: Garlic bread, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 8.34 g; P 87.0 mg; K 103.0 mg; Na 620.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707626: Garlic bread, NFS; 8.34 g protein / 87 mg P / 103 mg K / 620 mg Na per 100 g; serving 79 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🧁 Muffin (plain/bakery style) (`muffin`)
- USDA description: Muffin, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 4.49 g; P 146.0 mg; K 121.0 mg; Na 336.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707829: Muffin, NFS; 4.49 g protein / 146 mg P / 121 mg K / 336 mg Na per 100 g; serving 130 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack

### 🥣 Corn flakes (`corn-flakes`)
- USDA description: Cereal, corn flakes, plain
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 6.4 g; P 89.0 mg; K 128.0 mg; Na 703.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708453: Cereal, corn flakes, plain; 6.4 g protein / 89 mg P / 128 mg K / 703 mg Na per 100 g; serving 30 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast

### 🥣 O's cereal, plain (Cheerios-type) (`cereal-os`)
- USDA description: Cereal, O's, plain
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 12.42 g; P 387.0 mg; K 342.0 mg; Na 506.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708448: Cereal, O's, plain; 12.42 g protein / 387 mg P / 342 mg K / 506 mg Na per 100 g; serving 30 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast

### 🥣 Honey nut O's cereal (`cereal-os-honey-nut`)
- USDA description: Cereal, O's, honey nut
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 8.62 g; P 269.0 mg; K 238.0 mg; Na 580.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708464: Cereal, O's, honey nut; 8.62 g protein / 269 mg P / 238 mg K / 580 mg Na per 100 g; serving 40 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast

### 🥣 Bran flakes (`bran-flakes`)
- USDA description: Cereal, bran flakes, plain
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 9.65 g; P 108.0 mg; K 121.0 mg; Na 585.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708456: Cereal, bran flakes, plain; 9.65 g protein / 108 mg P / 121 mg K / 585 mg Na per 100 g; serving 50 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast

### 🥣 Shredded wheat (`shredded-wheat`)
- USDA description: Cereal, shredded wheat, plain
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 11.88 g; P 133.0 mg; K 148.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708479: Cereal, shredded wheat, plain; 11.88 g protein / 133 mg P / 148 mg K / 2 mg Na per 100 g; serving 45 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast

### 🥣 Rice Krispies-type cereal, plain (`cereal-rice-crisp`)
- USDA description: Cereal, rice crispy, plain
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 6.96 g; P 90.0 mg; K 67.0 mg; Na 505.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708455: Cereal, rice crispy, plain; 6.96 g protein / 90 mg P / 67 mg K / 505 mg Na per 100 g; serving 25 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast

### 🥣 Granola cereal (`granola-cereal`)
- USDA description: Cereal, granola
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 9.82 g; P 297.0 mg; K 310.0 mg; Na 161.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708461: Cereal, granola; 9.82 g protein / 297 mg P / 310 mg K / 161 mg Na per 100 g; serving 55 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack
- Note: Serving is half of the USDA 1-cup portion.

### 🥣 Grits, cooked (`grits`)
- USDA description: Grits, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.19 g; P 17.0 mg; K 21.0 mg; Na 81.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708363: Grits, NFS; 1.19 g protein / 17 mg P / 21 mg K / 81 mg Na per 100 g; serving 240 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast

### 🥣 Cream of wheat / farina, cooked (`cream-of-wheat`)
- USDA description: Cream of wheat, regular or quick, made with water, no added fat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.45 g; P 15.0 mg; K 16.0 mg; Na 72.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708434: Cream of wheat, regular or quick, made with water, no added fat; 1.45 g protein / 15 mg P / 16 mg K / 72 mg Na per 100 g; serving 240 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast
- Note: Sooji/rava is the same grain (semolina); cooked upma is already in the app.

### 🍠 Sweet potato, baked, no added fat (`sweet-potato-baked`)
- USDA description: Sweet potato, baked, no added fat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.64 g; P 38.0 mg; K 504.0 mg; Na 154.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709699: Sweet potato, baked, no added fat; 1.64 g protein / 38 mg P / 504 mg K / 154 mg Na per 100 g; serving 150 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- Note: High K (756 mg)

### 🌽 Corn, cooked, no added fat (`corn-cooked`)
- USDA description: Corn, fresh, cooked, no added fat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 3.26 g; P 89.0 mg; K 269.0 mg; Na 131.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709910: Corn, fresh, cooked, no added fat; 3.26 g protein / 89 mg P / 269 mg K / 131 mg Na per 100 g; serving 105 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🥕 Carrots, cooked, no added fat (`carrots-cooked`)
- USDA description: Carrots, fresh, cooked, no added fat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.98 g; P 42.0 mg; K 291.0 mg; Na 211.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709664: Carrots, fresh, cooked, no added fat; 0.98 g protein / 42 mg P / 291 mg K / 211 mg Na per 100 g; serving 78 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- Note: Serving is the USDA 'quantity not specified' portion (78 g).

### 🥔 Potato, baked (`potato-baked`)
- USDA description: Potato, baked, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.95 g; P 50.0 mg; K 389.0 mg; Na 181.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709383: Potato, baked, NFS; 1.95 g protein / 50 mg P / 389 mg K / 181 mg Na per 100 g; serving 285 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- Note: App already has boiled potato.; High K (1109 mg)

### 🥔 Mashed potatoes, made with milk (`mashed-potatoes`)
- USDA description: Potato, mashed, from fresh, made with milk
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 2.15 g; P 58.0 mg; K 330.0 mg; Na 210.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709496: Potato, mashed, from fresh, made with milk; 2.15 g protein / 58 mg P / 330 mg K / 210 mg Na per 100 g; serving 125 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- Note: High K (412 mg)

### 🍟 French fries (`french-fries`)
- USDA description: Potato, french fries, from fresh, fried
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.93 g; P 52.0 mg; K 401.0 mg; Na 141.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709458: Potato, french fries, from fresh, fried; 1.93 g protein / 52 mg P / 401 mg K / 141 mg Na per 100 g; serving 110 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- Note: High K (441 mg)

### 🥔 Hash browns (`hash-browns`)
- USDA description: Potato, hash brown, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 2.62 g; P 78.0 mg; K 491.0 mg; Na 398.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709477: Potato, hash brown, NFS; 2.62 g protein / 78 mg P / 491 mg K / 398 mg Na per 100 g; serving 55 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast

### 🟣 Beets, cooked, no added fat (`beets-cooked`)
- USDA description: Beets, fresh, cooked, no added fat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.67 g; P 42.0 mg; K 338.0 mg; Na 202.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709872: Beets, fresh, cooked, no added fat; 1.67 g protein / 42 mg P / 338 mg K / 202 mg Na per 100 g; serving 85 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🥗 Mixed salad greens (`salad-greens`)
- USDA description: Mixed salad greens, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.31 g; P 26.0 mg; K 316.0 mg; Na 41.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709792: Mixed salad greens, raw; 1.31 g protein / 26 mg P / 316 mg K / 41 mg Na per 100 g; serving 70 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- Note: Serving is the USDA 'guideline amount in salad' (70 g).

### 🥬 Lettuce, raw (`lettuce`)
- USDA description: Lettuce, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.92 g; P 23.0 mg; K 249.0 mg; Na 23.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709789: Lettuce, raw; 0.92 g protein / 23 mg P / 249 mg K / 23 mg Na per 100 g; serving 35 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🍅 Tomato, raw (`tomato`)
- USDA description: Tomatoes, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.82 g; P 23.0 mg; K 226.0 mg; Na 4.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709719: Tomatoes, raw; 0.82 g protein / 23 mg P / 226 mg K / 4 mg Na per 100 g; serving 125 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🥒 Cucumber, raw (`cucumber`)
- USDA description: Cucumber, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.62 g; P 23.0 mg; K 170.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709784: Cucumber, raw; 0.62 g protein / 23 mg P / 170 mg K / 2 mg Na per 100 g; serving 60 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🧅 Onion, raw (`onion`)
- USDA description: Onions, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.86 g; P 33.0 mg; K 171.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709795: Onions, raw; 0.86 g protein / 33 mg P / 171 mg K / 1 mg Na per 100 g; serving 40 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🥬 Cabbage, raw (`cabbage`)
- USDA description: Cabbage, green, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.96 g; P 27.0 mg; K 207.0 mg; Na 16.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709773: Cabbage, green, raw; 0.96 g protein / 27 mg P / 207 mg K / 16 mg Na per 100 g; serving 90 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🥦 Cauliflower, cooked, no added fat (`cauliflower-cooked`)
- USDA description: Cauliflower, fresh, cooked, no added fat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.99 g; P 46.0 mg; K 311.0 mg; Na 152.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709897: Cauliflower, fresh, cooked, no added fat; 1.99 g protein / 46 mg P / 311 mg K / 152 mg Na per 100 g; serving 155 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- Note: High K (482 mg)

### 🫛 Green beans, cooked, no added fat (`green-beans-cooked`)
- USDA description: Green beans, fresh, cooked, no added fat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 2.05 g; P 43.0 mg; K 301.0 mg; Na 121.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709852: Green beans, fresh, cooked, no added fat; 2.05 g protein / 43 mg P / 301 mg K / 121 mg Na per 100 g; serving 140 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- Note: High K (421 mg)

### 🫑 Green bell pepper, raw (`bell-pepper-green`)
- USDA description: Peppers, sweet, green, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.72 g; P 17.0 mg; K 163.0 mg; Na 0.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709800: Peppers, sweet, green, raw; 0.72 g protein / 17 mg P / 163 mg K / 0 mg Na per 100 g; serving 75 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🥬 Celery, raw (`celery`)
- USDA description: Celery, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.49 g; P 22.0 mg; K 265.0 mg; Na 97.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709778: Celery, raw; 0.49 g protein / 22 mg P / 265 mg K / 97 mg Na per 100 g; serving 40 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍆 Eggplant, cooked, no added fat (`eggplant-cooked`)
- USDA description: Eggplant, cooked, no added fat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.05 g; P 26.0 mg; K 246.0 mg; Na 127.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709929: Eggplant, cooked, no added fat; 1.05 g protein / 26 mg P / 246 mg K / 127 mg Na per 100 g; serving 95 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🌿 Okra, cooked, no added fat (`okra-cooked`)
- USDA description: Okra, fresh, cooked, no added fat
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 2.07 g; P 65.0 mg; K 321.0 mg; Na 132.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709944: Okra, fresh, cooked, no added fat; 2.07 g protein / 65 mg P / 321 mg K / 132 mg Na per 100 g; serving 80 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🥗 Coleslaw (`coleslaw`)
- USDA description: Cabbage salad, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.79 g; P 23.0 mg; K 174.0 mg; Na 269.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709816: Cabbage salad, NFS; 0.79 g protein / 23 mg P / 174 mg K / 269 mg Na per 100 g; serving 110 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🍊 Orange (`orange`)
- USDA description: Orange, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.92 g; P 18.0 mg; K 174.0 mg; Na 4.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709171: Orange, raw; 0.92 g protein / 18 mg P / 174 mg K / 4 mg Na per 100 g; serving 154 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack

### 🍇 Grapes (`grapes`)
- USDA description: Grapes, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.9 g; P 24.0 mg; K 224.0 mg; Na 5.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709237: Grapes, raw; 0.9 g protein / 24 mg P / 224 mg K / 5 mg Na per 100 g; serving 150 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍓 Strawberries (`strawberries`)
- USDA description: Strawberries, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.64 g; P 23.0 mg; K 161.0 mg; Na 0.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709283: Strawberries, raw; 0.64 g protein / 23 mg P / 161 mg K / 0 mg Na per 100 g; serving 150 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack

### 🫐 Blueberries (`blueberries`)
- USDA description: Blueberries, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.7 g; P 13.0 mg; K 86.0 mg; Na 0.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709275: Blueberries, raw; 0.7 g protein / 13 mg P / 86 mg K / 0 mg Na per 100 g; serving 150 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack

### 🥭 Mango (`mango`)
- USDA description: Mango, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.82 g; P 14.0 mg; K 168.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709242: Mango, raw; 0.82 g protein / 14 mg P / 168 mg K / 1 mg Na per 100 g; serving 165 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍉 Watermelon (`watermelon`)
- USDA description: Watermelon, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.61 g; P 11.0 mg; K 112.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709270: Watermelon, raw; 0.61 g protein / 11 mg P / 112 mg K / 1 mg Na per 100 g; serving 155 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍈 Cantaloupe (`cantaloupe`)
- USDA description: Cantaloupe, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.82 g; P 17.0 mg; K 157.0 mg; Na 30.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709226: Cantaloupe, raw; 0.82 g protein / 17 mg P / 157 mg K / 30 mg Na per 100 g; serving 155 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack

### 🍐 Pear (`pear`)
- USDA description: Pear, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.37 g; P 11.0 mg; K 104.0 mg; Na 3.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709254: Pear, raw; 0.37 g protein / 11 mg P / 104 mg K / 3 mg Na per 100 g; serving 180 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍑 Peach (`peach`)
- USDA description: Peach, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.91 g; P 22.0 mg; K 122.0 mg; Na 13.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709249: Peach, raw; 0.91 g protein / 22 mg P / 122 mg K / 13 mg Na per 100 g; serving 150 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍍 Pineapple, raw (`pineapple`)
- USDA description: Pineapple, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.46 g; P 5.0 mg; K 137.0 mg; Na 0.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709260: Pineapple, raw; 0.46 g protein / 5 mg P / 137 mg K / 0 mg Na per 100 g; serving 165 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍇 Raisins (`raisins`)
- USDA description: Raisins
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 3.3 g; P 98.0 mg; K 744.0 mg; Na 26.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709212: Raisins; 3.3 g protein / 98 mg P / 744 mg K / 26 mg Na per 100 g; serving 43 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍈 Guava (`guava`)
- USDA description: Guava, raw
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 2.55 g; P 40.0 mg; K 417.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709238: Guava, raw; 2.55 g protein / 40 mg P / 417 mg K / 2 mg Na per 100 g; serving 55 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🫗 Vegetable oil (`vegetable-oil`)
- USDA description: Vegetable oil, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.0 g; P 0.0 mg; K 0.0 mg; Na 0.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710180: Vegetable oil, NFS; 0 g protein / 0 mg P / 0 mg K / 0 mg Na per 100 g; serving 14 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch, dinner, snack
- Note: Used in cooking; easy to miss when logging.

### 🫒 Olive oil (`olive-oil`)
- USDA description: Olive oil
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.0 g; P 0.0 mg; K 1.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710186: Olive oil; 0 g protein / 0 mg P / 1 mg K / 2 mg Na per 100 g; serving 14 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch, dinner, snack

### 🫗 Canola oil (`canola-oil`)
- USDA description: Canola oil
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.0 g; P 0.0 mg; K 0.0 mg; Na 0.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710188: Canola oil; 0 g protein / 0 mg P / 0 mg K / 0 mg Na per 100 g; serving 14 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch, dinner, snack

### 🧈 Ghee (`ghee`)
- USDA description: Ghee, clarified butter
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.28 g; P 3.0 mg; K 5.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710168: Ghee, clarified butter; 0.28 g protein / 3 mg P / 5 mg K / 2 mg Na per 100 g; serving 14 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch, dinner, snack
- Note: Used in the earlier Desi estimates.

### 🧈 Butter (`butter`)
- USDA description: Butter, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.85 g; P 22.0 mg; K 23.0 mg; Na 524.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710154: Butter, NFS; 0.85 g protein / 22 mg P / 23 mg K / 524 mg Na per 100 g; serving 14 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch, dinner, snack

### 🧈 Margarine, stick (`margarine`)
- USDA description: Margarine, stick
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.16 g; P 5.0 mg; K 18.0 mg; Na 751.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710159: Margarine, stick; 0.16 g protein / 5 mg P / 18 mg K / 751 mg Na per 100 g; serving 14 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch, dinner, snack

### 🥚 Mayonnaise, regular (`mayonnaise`)
- USDA description: Mayonnaise, regular
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.96 g; P 21.0 mg; K 20.0 mg; Na 635.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710204: Mayonnaise, regular; 0.96 g protein / 21 mg P / 20 mg K / 635 mg Na per 100 g; serving 13.8 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- Note: Mayo appears only inside the egg-salad item now.

### 🧀 Cream cheese (`cream-cheese`)
- USDA description: Cream cheese, regular, plain
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 5.79 g; P 108.0 mg; K 125.0 mg; Na 368.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2705760: Cream cheese, regular, plain; 5.79 g protein / 108 mg P / 125 mg K / 368 mg Na per 100 g; serving 30 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack

### 🥛 Sour cream (`sour-cream`)
- USDA description: Sour cream, regular
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 3.07 g; P 102.0 mg; K 154.0 mg; Na 50.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2705614: Sour cream, regular; 3.07 g protein / 102 mg P / 154 mg K / 50 mg Na per 100 g; serving 30 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🥗 Ranch / salad dressing (`ranch-dressing`)
- USDA description: Ranch dressing
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.32 g; P 186.0 mg; K 64.0 mg; Na 810.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710212: Ranch dressing; 1.32 g protein / 186 mg P / 64 mg K / 810 mg Na per 100 g; serving 30 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🥛 Half and half (coffee) (`half-and-half`)
- USDA description: Cream, half and half
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 3.13 g; P 95.0 mg; K 132.0 mg; Na 61.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2705594: Cream, half and half; 3.13 g protein / 95 mg P / 132 mg K / 61 mg Na per 100 g; serving 30 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack

### 🍬 Sugar, white granulated (`sugar-white`)
- USDA description: Sugar, white, granulated or lump
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.0 g; P 0.0 mg; K 2.0 mg; Na 1.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710258: Sugar, white, granulated or lump; 0 g protein / 0 mg P / 2 mg K / 1 mg Na per 100 g; serving 4.2 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch, dinner, snack

### 🍬 Sugar, brown (`sugar-brown`)
- USDA description: Sugar, brown
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.12 g; P 4.0 mg; K 133.0 mg; Na 28.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710260: Sugar, brown; 0.12 g protein / 4 mg P / 133 mg K / 28 mg Na per 100 g; serving 4.6 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, lunch, dinner, snack

### 🍯 Honey (`honey`)
- USDA description: Honey
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.3 g; P 4.0 mg; K 52.0 mg; Na 4.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710281: Honey; 0.3 g protein / 4 mg P / 52 mg K / 4 mg Na per 100 g; serving 20 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack

### 🍓 Jam or jelly (`jam`)
- USDA description: Jam or jelly, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.18 g; P 9.0 mg; K 61.0 mg; Na 26.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710299: Jam or jelly, NFS; 0.18 g protein / 9 mg P / 61 mg K / 26 mg Na per 100 g; serving 20 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast

### 🥞 Pancake syrup (`pancake-syrup`)
- USDA description: Pancake syrup
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.0 g; P 10.0 mg; K 6.0 mg; Na 61.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710273: Pancake syrup; 0 g protein / 10 mg P / 6 mg K / 61 mg Na per 100 g; serving 40 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast

### 🍅 Ketchup (`ketchup`)
- USDA description: Ketchup
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.08 g; P 26.0 mg; K 265.0 mg; Na 928.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709733: Ketchup; 1.08 g protein / 26 mg P / 265 mg K / 928 mg Na per 100 g; serving 17 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🧃 Orange juice, 100% (`orange-juice`)
- USDA description: Orange juice, 100%, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.77 g; P 18.0 mg; K 181.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709186: Orange juice, 100%, NFS; 0.77 g protein / 18 mg P / 181 mg K / 2 mg Na per 100 g; serving 248 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast
- Note: High K (449 mg)

### 🧃 Apple juice, 100% (`apple-juice`)
- USDA description: Apple juice, 100%
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.09 g; P 6.0 mg; K 97.0 mg; Na 5.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709320: Apple juice, 100%; 0.09 g protein / 6 mg P / 97 mg K / 5 mg Na per 100 g; serving 248 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack

### 🥤 Cola / regular soda (`cola`)
- USDA description: Soft drink, cola
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.0 g; P 9.0 mg; K 5.0 mg; Na 3.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710541: Soft drink, cola; 0 g protein / 9 mg P / 5 mg K / 3 mg Na per 100 g; serving 372 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner, snack

### 🧋 Sweet tea (iced tea sweetened with sugar) (`sweet-tea`)
- USDA description: Tea, iced, brewed, black, pre-sweetened with sugar
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.0 g; P 1.0 mg; K 34.0 mg; Na 3.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710515: Tea, iced, brewed, black, pre-sweetened with sugar; 0 g protein / 1 mg P / 34 mg K / 3 mg Na per 100 g; serving 372 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner, snack
- Note: USDA 'quantity not specified' portion is 372 g.

### 🍋 Lemonade (`lemonade`)
- USDA description: Lemonade, fruit juice drink
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.0 g; P 1.0 mg; K 10.0 mg; Na 6.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710570: Lemonade, fruit juice drink; 0 g protein / 1 mg P / 10 mg K / 6 mg Na per 100 g; serving 248 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner, snack

### 🥤 Sports drink (`sports-drink`)
- USDA description: Sports drink, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.0 g; P 10.0 mg; K 15.0 mg; Na 39.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710771: Sports drink, NFS; 0 g protein / 10 mg P / 15 mg K / 39 mg Na per 100 g; serving 620 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍵 Tea with milk, hot (unsweetened) (`tea-milk`)
- USDA description: Tea, hot, with milk
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.58 g; P 49.0 mg; K 91.0 mg; Na 20.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710506: Tea, hot, with milk; 1.58 g protein / 49 mg P / 91 mg K / 20 mg Na per 100 g; serving 240 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack
- Note: No sugar in this record; sweet chai is estimated in the Desi group.

### ☕ Coffee, brewed, black (`coffee-black`)
- USDA description: Coffee, brewed
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 0.12 g; P 3.0 mg; K 49.0 mg; Na 2.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710375: Coffee, brewed; 0.12 g protein / 3 mg P / 49 mg K / 2 mg Na per 100 g; serving 240 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast

### 🥛 Chocolate milk, whole (`chocolate-milk-whole`)
- USDA description: Chocolate milk, whole
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 3.17 g; P 101.0 mg; K 167.0 mg; Na 60.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2705467: Chocolate milk, whole; 3.17 g protein / 101 mg P / 167 mg K / 60 mg Na per 100 g; serving 248 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack
- Note: App has reduced-fat chocolate milk.; High K (414 mg), High P (250 mg)

### 🥔 Potato chips, plain (`potato-chips`)
- USDA description: Potato chips, plain
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 6.39 g; P 153.0 mg; K 1196.0 mg; Na 527.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709422: Potato chips, plain; 6.39 g protein / 153 mg P / 1196 mg K / 527 mg Na per 100 g; serving 28 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🌽 Tortilla chips, plain (`tortilla-chips`)
- USDA description: Tortilla chips, plain
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 7.1 g; P 225.0 mg; K 182.0 mg; Na 328.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708202: Tortilla chips, plain; 7.1 g protein / 225 mg P / 182 mg K / 328 mg Na per 100 g; serving 30 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍘 Saltine crackers (`saltines`)
- USDA description: Crackers, saltine
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 9.46 g; P 102.0 mg; K 152.0 mg; Na 941.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708167: Crackers, saltine; 9.46 g protein / 102 mg P / 152 mg K / 941 mg Na per 100 g; serving 18 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍘 Buttery round crackers (Ritz-type) (`buttery-crackers`)
- USDA description: Crackers, butter, plain
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 6.64 g; P 248.0 mg; K 118.0 mg; Na 726.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708146: Crackers, butter, plain; 6.64 g protein / 248 mg P / 118 mg K / 726 mg Na per 100 g; serving 18 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍪 Cookie, chocolate chip (`cookie-choc-chip`)
- USDA description: Cookie, chocolate chip, made from home recipe or purchased at a bakery
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 5.83 g; P 112.0 mg; K 194.0 mg; Na 261.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707910: Cookie, chocolate chip, made from home recipe or purchased at a bakery; 5.83 g protein / 112 mg P / 194 mg K / 261 mg Na per 100 g; serving 60 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍪 Cookies, assorted (NFS) (`cookies-assorted`)
- USDA description: Cookie, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 5.1 g; P 109.0 mg; K 171.0 mg; Na 311.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707899: Cookie, NFS; 5.1 g protein / 109 mg P / 171 mg K / 311 mg Na per 100 g; serving 60 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍨 Ice cream, vanilla (`ice-cream-vanilla`)
- USDA description: Ice cream, vanilla
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 3.5 g; P 105.0 mg; K 199.0 mg; Na 80.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2705630: Ice cream, vanilla; 3.5 g protein / 105 mg P / 199 mg K / 80 mg Na per 100 g; serving 67.5 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍫 Milk chocolate candy (`milk-chocolate`)
- USDA description: Chocolate candy
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 7.65 g; P 208.0 mg; K 372.0 mg; Na 79.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710328: Chocolate candy; 7.65 g protein / 208 mg P / 372 mg K / 79 mg Na per 100 g; serving 45 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍿 Popcorn (`popcorn`)
- USDA description: Popcorn, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 9.13 g; P 253.0 mg; K 232.0 mg; Na 764.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708216: Popcorn, NFS; 9.13 g protein / 253 mg P / 232 mg K / 764 mg Na per 100 g; serving 42 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🥨 Pretzels, hard, salted (`pretzels`)
- USDA description: Pretzels, hard, plain, salted
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 10.04 g; P 128.0 mg; K 223.0 mg; Na 1120.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708249: Pretzels, hard, plain, salted; 10.04 g protein / 128 mg P / 223 mg K / 1120 mg Na per 100 g; serving 28 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍩 Doughnut (`doughnut`)
- USDA description: Doughnut, NFS
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 5.52 g; P 178.0 mg; K 113.0 mg; Na 378.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708062: Doughnut, NFS; 5.52 g protein / 178 mg P / 113 mg K / 378 mg Na per 100 g; serving 75 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack

### 🍰 Chocolate cake with chocolate icing (`chocolate-cake`)
- USDA description: Cake or cupcake, chocolate with chocolate icing, bakery
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 3.29 g; P 157.0 mg; K 153.0 mg; Na 295.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707866: Cake or cupcake, chocolate with chocolate icing, bakery; 3.29 g protein / 157 mg P / 153 mg K / 295 mg Na per 100 g; serving 115 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack
- Note: Slice = USDA 'regular or small piece/slice, 1 layer cake'.

### 🥧 Apple pie (`apple-pie`)
- USDA description: Pie, apple
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 2.7 g; P 36.0 mg; K 80.0 mg; Na 217.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707995: Pie, apple; 2.7 g protein / 36 mg P / 80 mg K / 217 mg Na per 100 g; serving 150 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍥 Cinnamon roll, frosted (`cinnamon-roll`)
- USDA description: Roll, sweet, cinnamon bun, frosted
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 4.45 g; P 131.0 mg; K 102.0 mg; Na 305.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707668: Roll, sweet, cinnamon bun, frosted; 4.45 g protein / 131 mg P / 102 mg K / 305 mg Na per 100 g; serving 90 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack

### 🍞 Pav (Indian bread roll) (`pav`)
- USDA description: Rolls, dinner, plain, commercially prepared (includes brown-and-serve)
- Release: SR Legacy (April 2018)
- Per 100 g: protein 10.86 g; P 122.0 mg; K 139.0 mg; Na 467.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 172793: Rolls, dinner, plain, commercially prepared (includes brown-and-serve); 10.86 g protein / 122 mg P / 139 mg K / 467 mg Na per 100 g; serving 43 g (chosen serving)
- Meal roles (editorial): lunch, dinner, snack
- Note: Closest USDA record: plain dinner roll. Pav is usually a soft white roll; confirm.

### 🍩 Medu vada (`medu-vada`)
- USDA description: Vada
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 12.75 g; P 147.0 mg; K 373.0 mg; Na 315.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709130: Vada; 12.75 g protein / 147 mg P / 373 mg K / 315 mg Na per 100 g; serving 60 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): breakfast, snack
- Note: USDA 'Vada', 1 item = 30 g.

### 🫓 Papad, grilled or broiled (`papad`)
- USDA description: Papad, grilled or broiled
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 25.56 g; P 385.0 mg; K 1000.0 mg; Na 1745.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2707429: Papad, grilled or broiled; 25.56 g protein / 385 mg P / 1000 mg K / 1745 mg Na per 100 g; serving 9 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🍛 Vegetable curry (mixed sabzi-style) (`vegetable-curry`)
- USDA description: Vegetable curry
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.6 g; P 41.0 mg; K 286.0 mg; Na 388.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710067: Vegetable curry; 1.6 g protein / 41 mg P / 286 mg K / 388 mg Na per 100 g; serving 240 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- Note: High K (686 mg)

### 🥣 Cooked millet (bajra) (`millet-cooked`)
- USDA description: Millet
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 3.5 g; P 100.0 mg; K 62.0 mg; Na 168.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2708377: Millet; 3.5 g protein / 100 mg P / 62 mg K / 168 mg Na per 100 g; serving 170 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner
- Note: Millet grain, not a roti.

### 🍬 Barfi / burfi (`barfi`)
- USDA description: Barfi or Burfi, Indian dessert
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 5.42 g; P 127.0 mg; K 185.0 mg; Na 71.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2705700: Barfi or Burfi, Indian dessert; 5.42 g protein / 127 mg P / 185 mg K / 71 mg Na per 100 g; serving 45 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍬 Ladoo (`ladoo`)
- USDA description: Ladoo, round ball
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 6.92 g; P 84.0 mg; K 196.0 mg; Na 140.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2710351: Ladoo, round ball; 6.92 g protein / 84 mg P / 196 mg K / 140 mg Na per 100 g; serving 60 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍮 Firni (Indian milk pudding) (`firni`)
- USDA description: Firni, Indian pudding
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 3.58 g; P 95.0 mg; K 136.0 mg; Na 30.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2705686: Firni, Indian pudding; 3.58 g protein / 95 mg P / 136 mg K / 30 mg Na per 100 g; serving 130 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack

### 🍮 Rice pudding (closest USDA record to kheer) (`rice-pudding`)
- USDA description: Pudding, rice
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 3.23 g; P 82.0 mg; K 125.0 mg; Na 97.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2705685: Pudding, rice; 3.23 g protein / 82 mg P / 125 mg K / 97 mg Na per 100 g; serving 130 g (chosen serving) [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): snack
- Note: Proxy only: USDA rice pudding may differ from kheer (milk, sugar, nuts). Could instead be estimated from a kheer recipe.

### ☕ Masala chai with milk and sugar (estimate) (`masala-chai`)
- USDA description: Estimate: ESTIMATE. Basis: 120 g brewed black tea (about ½ cup) [FNDDS 2710488] + ½ cup whole milk [SR Legacy 171265] + 2 tsp sugar [SR Legacy 169655]; serving = 1 of batch. Assumes roughly half milk, half tea, 2 tsp sugar; milk and sugar vary widely.
- Release: Computed from USDA component records
- Per 100 g: protein 1.52 g; P 41.1 mg; K 81.7 mg; Na 22.3 mg
- Card source line: ESTIMATE from USDA ingredients: 120 g brewed black tea (about ½ cup) [FNDDS 2710488] + ½ cup whole milk [SR 171265] + 2 tsp sugar [SR 169655]; total 248.4 g; estimated 3.8 g protein, 107 kcal
- Meal roles (editorial): breakfast, snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🟨 Dhokla (khaman) (estimate) (`dhokla`)
- USDA description: Estimate: ESTIMATE. Basis: 100 g besan [SR Legacy 174288] + 50 g whole-milk yogurt [SR Legacy 171284] + 15 g oil (batter + tempering) [SR Legacy 172370] + 10 g sugar [SR Legacy 169655] + 3 g salt [SR Legacy 173468] + 2 g baking soda / fruit salt [SR Legacy 175040] + 5 g lemon juice [SR Legacy 167747] + 3 g sesame seeds [SR Legacy 170150] + 1 g mustard seeds [SR Legacy 170929]; serving = 0.25 of batch. Assumes the batch makes 8 pieces and batter water adds about 120 g (no nutrients). No USDA record for prepared dhokla (only branded dry mixes, not allowed).
- Release: Computed from USDA component records
- Per 100 g: protein 13.19 g; P 208.0 mg; K 502.9 mg; Na 951.1 mg
- Card source line: ESTIMATE from USDA ingredients: 100 g besan (batch; serving = 0.250 of batch) [SR 174288] + 50 g whole-milk yogurt (batch; serving = 0.250 of batch) [SR 171284] + 15 g oil (batter + tempering) (batch; serving = 0.250 of batch) [SR 172370] + 10 g sugar (batch; serving = 0.250 of batch) [SR 169655] + 3 g salt (batch; serving = 0.250 of batch) [SR 173468] + 2 g baking soda / fruit salt (batch; serving = 0.250 of batch) [SR 175040] + 5 g lemon juice (batch; serving = 0.250 of batch) [SR 167747] + 3 g sesame seeds (batch; serving = 0.250 of batch) [SR 170150] + 1 g mustard seeds (batch; serving = 0.250 of batch) [SR 170929]; total 47.25 g; estimated 6.2 g protein, 153 kcal
- Meal roles (editorial): breakfast, snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🫓 Thepla (estimate) (`thepla`)
- USDA description: Estimate: ESTIMATE. Basis: 120 g whole-wheat flour [SR Legacy 168893] + 30 g yogurt [SR Legacy 171284] + 20 g oil [SR Legacy 172370] + 2 g salt [SR Legacy 173468] + 2 g fenugreek seeds [SR Legacy 171324] + 1 g turmeric [SR Legacy 172231]; serving = 0.167 of batch. Assumes 6 theplas per batch; water about 70 g.
- Release: Computed from USDA component records
- Per 100 g: protein 9.97 g; P 266.2 mg; K 296.3 mg; Na 453.1 mg
- Card source line: ESTIMATE from USDA ingredients: 120 g whole-wheat flour (batch; serving = 0.167 of batch) [SR 168893] + 30 g yogurt (batch; serving = 0.167 of batch) [SR 171284] + 20 g oil (batch; serving = 0.167 of batch) [SR 172370] + 2 g salt (batch; serving = 0.167 of batch) [SR 173468] + 2 g fenugreek seeds (batch; serving = 0.167 of batch) [SR 171324] + 1 g turmeric (batch; serving = 0.167 of batch) [SR 172231]; total 29.1666 g; estimated 2.9 g protein, 102 kcal
- Meal roles (editorial): breakfast, lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🫓 Khakhra (estimate) (`khakhra`)
- USDA description: Estimate: ESTIMATE. Basis: 60 g whole-wheat flour [SR Legacy 168893] + 5 g oil [SR Legacy 172370] + 1 g salt [SR Legacy 173468]; serving = 0.25 of batch. Assumes 8 khakhra per batch; water about 35 g.
- Release: Computed from USDA component records
- Per 100 g: protein 12.01 g; P 324.5 mg; K 330.1 mg; Na 589.1 mg
- Card source line: ESTIMATE from USDA ingredients: 60 g whole-wheat flour (batch; serving = 0.250 of batch) [SR 168893] + 5 g oil (batch; serving = 0.250 of batch) [SR 172370] + 1 g salt (batch; serving = 0.250 of batch) [SR 173468]; total 16.5 g; estimated 2.0 g protein, 62 kcal
- Meal roles (editorial): snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🥧 Handvo (estimate) (`handvo`)
- USDA description: Estimate: ESTIMATE. Basis: 100 g rice [SR Legacy 168877] + 30 g toor dal [SR Legacy 172436] + 20 g moong [SR Legacy 174256] + 20 g urad [SR Legacy 174259] + 150 g bottle gourd (calabash) [SR Legacy 169353] + 50 g yogurt [SR Legacy 171284] + 30 g oil [SR Legacy 172370] + 4 g salt [SR Legacy 173468] + 5 g sesame [SR Legacy 170150]; serving = 0.167 of batch. Vegetable and dal mix varies; water about 150 g.
- Release: Computed from USDA component records
- Per 100 g: protein 6.6 g; P 115.6 mg; K 326.3 mg; Na 477.2 mg
- Card source line: ESTIMATE from USDA ingredients: 100 g rice (batch; serving = 0.167 of batch) [SR 168877] + 30 g toor dal (batch; serving = 0.167 of batch) [SR 172436] + 20 g moong (batch; serving = 0.167 of batch) [SR 174256] + 20 g urad (batch; serving = 0.167 of batch) [SR 174259] + 150 g bottle gourd (calabash) (batch; serving = 0.167 of batch) [SR 169353] + 50 g yogurt (batch; serving = 0.167 of batch) [SR 171284] + 30 g oil (batch; serving = 0.167 of batch) [SR 172370] + 4 g salt (batch; serving = 0.167 of batch) [SR 173468] + 5 g sesame (batch; serving = 0.167 of batch) [SR 170150]; total 68.1666 g; estimated 4.5 g protein, 158 kcal
- Meal roles (editorial): breakfast, lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🟨 Khandvi (estimate) (`khandvi`)
- USDA description: Estimate: ESTIMATE. Basis: 50 g besan [SR Legacy 174288] + 200 g buttermilk [SR Legacy 167697] + 10 g oil (tempering) [SR Legacy 172370] + 3 g sesame [SR Legacy 170150] + 1 g mustard seeds [SR Legacy 170929] + 2 g salt [SR Legacy 173468] + 0.5 g turmeric [SR Legacy 172231]; serving = 0.333 of batch. Assumes batch makes about 18 rolls.
- Release: Computed from USDA component records
- Per 100 g: protein 7.59 g; P 131.9 mg; K 305.8 mg; Na 381.9 mg
- Card source line: ESTIMATE from USDA ingredients: 50 g besan (batch; serving = 0.333 of batch) [SR 174288] + 200 g buttermilk (batch; serving = 0.333 of batch) [SR 167697] + 10 g oil (tempering) (batch; serving = 0.333 of batch) [SR 172370] + 3 g sesame (batch; serving = 0.333 of batch) [SR 170150] + 1 g mustard seeds (batch; serving = 0.333 of batch) [SR 170929] + 2 g salt (batch; serving = 0.333 of batch) [SR 173468] + 0.5 g turmeric (batch; serving = 0.333 of batch) [SR 172231]; total 88.8334 g; estimated 6.7 g protein, 139 kcal
- Meal roles (editorial): snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🥨 Fafda (estimate) (`fafda`)
- USDA description: Estimate: ESTIMATE. Basis: 100 g besan [SR Legacy 174288] + 30 g oil absorbed in frying (assumed) [SR Legacy 171410] + 5 g oil in dough [SR Legacy 172370] + 2 g salt [SR Legacy 173468]; serving = 0.25 of batch. Frying oil absorption assumed at about 30% of besan weight; real absorption varies.
- Release: Computed from USDA component records
- Per 100 g: protein 16.34 g; P 232.1 mg; K 617.6 mg; Na 612.5 mg
- Card source line: ESTIMATE from USDA ingredients: 100 g besan (batch; serving = 0.250 of batch) [SR 174288] + 30 g oil absorbed in frying (assumed) (batch; serving = 0.250 of batch) [SR 171410] + 5 g oil in dough (batch; serving = 0.250 of batch) [SR 172370] + 2 g salt (batch; serving = 0.250 of batch) [SR 173468]; total 34.25 g; estimated 5.6 g protein, 174 kcal
- Meal roles (editorial): breakfast, snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🥨 Sev / gathiya (estimate) (`sev`)
- USDA description: Estimate: ESTIMATE. Basis: 100 g besan [SR Legacy 174288] + 35 g oil absorbed in frying (assumed) [SR Legacy 171410] + 2 g salt [SR Legacy 173468]; serving = 0.219 of batch. Oil absorption assumed; serving is 30 g of the 137 g batch.
- Release: Computed from USDA component records
- Per 100 g: protein 16.34 g; P 232.1 mg; K 617.6 mg; Na 612.6 mg
- Card source line: ESTIMATE from USDA ingredients: 100 g besan (batch; serving = 0.219 of batch) [SR 174288] + 35 g oil absorbed in frying (assumed) (batch; serving = 0.219 of batch) [SR 171410] + 2 g salt (batch; serving = 0.219 of batch) [SR 173468]; total 30 g; estimated 4.9 g protein, 152 kcal
- Meal roles (editorial): snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🍚 Poha (estimate) (`poha`)
- USDA description: Estimate: ESTIMATE. Basis: 80 g flattened rice, proxied by raw white rice [SR Legacy 168877] + 40 g onion [SR Legacy 170000] + 50 g boiled potato [SR Legacy 170440] + 15 g peanuts [SR Legacy 172430] + 15 g oil [SR Legacy 172370] + 2 g salt [SR Legacy 173468] + 1 g mustard seeds [SR Legacy 170929] + 0.5 g turmeric [SR Legacy 172231]; serving = 0.5 of batch. USDA has no flattened-rice (poha) record in SR/FNDDS; raw white rice used as proxy. Branded 'Thick Poha' exists but branded records are not allowed.
- Release: Computed from USDA component records
- Per 100 g: protein 5.49 g; P 93.3 mg; K 215.3 mg; Na 386.4 mg
- Card source line: ESTIMATE from USDA ingredients: 80 g flattened rice, proxied by raw white rice (batch; serving = 0.500 of batch) [SR 168877] + 40 g onion (batch; serving = 0.500 of batch) [SR 170000] + 50 g boiled potato (batch; serving = 0.500 of batch) [SR 170440] + 15 g peanuts (batch; serving = 0.500 of batch) [SR 172430] + 15 g oil (batch; serving = 0.500 of batch) [SR 172370] + 2 g salt (batch; serving = 0.500 of batch) [SR 173468] + 1 g mustard seeds (batch; serving = 0.500 of batch) [SR 170929] + 0.5 g turmeric (batch; serving = 0.500 of batch) [SR 172231]; total 101.75 g; estimated 5.6 g protein, 288 kcal
- Meal roles (editorial): breakfast
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🍚 Sabudana khichdi (estimate) (`sabudana-khichdi`)
- USDA description: Estimate: ESTIMATE. Basis: 100 g dry tapioca pearls (sabudana) [SR Legacy 169717] + 30 g peanuts [SR Legacy 172430] + 50 g boiled potato [SR Legacy 170440] + 20 g oil [SR Legacy 172370] + 2 g salt [SR Legacy 173468]; serving = 0.5 of batch. Peanut and oil amounts vary.
- Release: Computed from USDA component records
- Per 100 g: protein 4.35 g; P 69.2 mg; K 191.4 mg; Na 388.1 mg
- Card source line: ESTIMATE from USDA ingredients: 100 g dry tapioca pearls (sabudana) (batch; serving = 0.500 of batch) [SR 169717] + 30 g peanuts (batch; serving = 0.500 of batch) [SR 172430] + 50 g boiled potato (batch; serving = 0.500 of batch) [SR 170440] + 20 g oil (batch; serving = 0.500 of batch) [SR 172370] + 2 g salt (batch; serving = 0.500 of batch) [SR 173468]; total 101 g; estimated 4.4 g protein, 374 kcal
- Meal roles (editorial): breakfast, snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🍚 Vegetable khichdi (estimate) (`vegetable-khichdi`)
- USDA description: Estimate: ESTIMATE. Basis: 60 g rice [SR Legacy 168877] + 30 g moong [SR Legacy 174256] + 15 g lentils [SR Legacy 172420] + 30 g carrot [SR Legacy 170393] + 30 g green peas [SR Legacy 170419] + 30 g onion [SR Legacy 170000] + 10 g ghee [FNDDS 2710168] + 2 g salt [SR Legacy 173468] + 0.5 g turmeric [SR Legacy 172231]; serving = 0.5 of batch. Water about 350 g; serving assumes half the cooked batch.
- Release: Computed from USDA component records
- Per 100 g: protein 8.41 g; P 132.4 mg; K 370.3 mg; Na 389.1 mg
- Card source line: ESTIMATE from USDA ingredients: 60 g rice (batch; serving = 0.500 of batch) [SR 168877] + 30 g moong (batch; serving = 0.500 of batch) [SR 174256] + 15 g lentils (batch; serving = 0.500 of batch) [SR 172420] + 30 g carrot (batch; serving = 0.500 of batch) [SR 170393] + 30 g green peas (batch; serving = 0.500 of batch) [SR 170419] + 30 g onion (batch; serving = 0.500 of batch) [SR 170000] + 10 g ghee (batch; serving = 0.500 of batch) [FNDDS 2710168] + 2 g salt (batch; serving = 0.500 of batch) [SR 173468] + 0.5 g turmeric (batch; serving = 0.500 of batch) [SR 172231]; total 103.75 g; estimated 8.7 g protein, 257 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🫓 Bhakri, whole wheat (estimate) (`bhakri`)
- USDA description: Estimate: ESTIMATE. Basis: 120 g whole-wheat flour [SR Legacy 168893] + 5 g oil [SR Legacy 172370] + 1.5 g salt [SR Legacy 173468]; serving = 0.25 of batch. Assumes 4 bhakri per batch; water about 75 g. For bajra/jowar bhakri see those rows.
- Release: Computed from USDA component records
- Per 100 g: protein 12.53 g; P 338.7 mg; K 344.4 mg; Na 461.5 mg
- Card source line: ESTIMATE from USDA ingredients: 120 g whole-wheat flour (batch; serving = 0.250 of batch) [SR 168893] + 5 g oil (batch; serving = 0.250 of batch) [SR 172370] + 1.5 g salt (batch; serving = 0.250 of batch) [SR 173468]; total 31.625 g; estimated 4.0 g protein, 113 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🫓 Bajra rotla / bajra roti (estimate) (`bajra-rotla`)
- USDA description: Estimate: ESTIMATE. Basis: 90 g millet (bajra) flour [SR Legacy 172023] + 1 g salt [SR Legacy 173468]; serving = 0.333 of batch. Assumes 3 rotla per batch; water about 70 g. Traditionally no oil.
- Release: Computed from USDA component records
- Per 100 g: protein 10.63 g; P 281.9 mg; K 221.6 mg; Na 429.8 mg
- Card source line: ESTIMATE from USDA ingredients: 90 g millet (bajra) flour (batch; serving = 0.333 of batch) [SR 172023] + 1 g salt (batch; serving = 0.333 of batch) [SR 173468]; total 30.3333 g; estimated 3.2 g protein, 115 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🫓 Jowar bhakri / jowar roti (estimate) (`jowar-bhakri`)
- USDA description: Estimate: ESTIMATE. Basis: 90 g whole-grain sorghum (jowar) flour [SR Legacy 168943] + 1 g salt [SR Legacy 173468]; serving = 0.333 of batch. Assumes 3 per batch; water about 70 g.
- Release: Computed from USDA component records
- Per 100 g: protein 8.34 g; P 274.9 mg; K 320.5 mg; Na 428.8 mg
- Card source line: ESTIMATE from USDA ingredients: 90 g whole-grain sorghum (jowar) flour (batch; serving = 0.333 of batch) [SR 168943] + 1 g salt (batch; serving = 0.333 of batch) [SR 173468]; total 30.3333 g; estimated 2.5 g protein, 108 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🫓 Aloo paratha (estimate) (`aloo-paratha`)
- USDA description: Estimate: ESTIMATE. Basis: 100 g whole-wheat flour [SR Legacy 168893] + 120 g boiled potato [SR Legacy 170440] + 20 g ghee [FNDDS 2710168] + 2 g salt [SR Legacy 173468]; serving = 0.25 of batch. Assumes 4 parathas; ghee amount varies a lot.
- Release: Computed from USDA component records
- Per 100 g: protein 6.33 g; P 167.6 mg; K 313.1 mg; Na 323.8 mg
- Card source line: ESTIMATE from USDA ingredients: 100 g whole-wheat flour (batch; serving = 0.250 of batch) [SR 168893] + 120 g boiled potato (batch; serving = 0.250 of batch) [SR 170440] + 20 g ghee (batch; serving = 0.250 of batch) [FNDDS 2710168] + 2 g salt (batch; serving = 0.250 of batch) [SR 173468]; total 60.5 g; estimated 3.8 g protein, 155 kcal
- Meal roles (editorial): breakfast, lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🍛 Pav bhaji (estimate) (`pav-bhaji`)
- USDA description: Estimate: ESTIMATE. Basis: 300 g boiled potato [SR Legacy 170440] + 50 g peas [SR Legacy 170419] + 80 g onion [SR Legacy 170000] + 100 g tomato [SR Legacy 170457] + 50 g capsicum [SR Legacy 170427] + 40 g butter [SR Legacy 173410] + 4 g salt [SR Legacy 173468] + 3 g pav bhaji masala, proxied by chili powder [SR Legacy 171319] + 2 pav (2 × 43 g dinner roll) [SR Legacy 172793]; serving = 0.333 of batch. Assumes batch serves 3. Pav = USDA dinner roll (SR 172793). High K (578 mg)
- Release: Computed from USDA component records
- Per 100 g: protein 2.82 g; P 49.8 mg; K 243.4 mg; Na 325.7 mg
- Card source line: ESTIMATE from USDA ingredients: 300 g boiled potato (batch; serving = 0.333 of batch) [SR 170440] + 50 g peas (batch; serving = 0.333 of batch) [SR 170419] + 80 g onion (batch; serving = 0.333 of batch) [SR 170000] + 100 g tomato (batch; serving = 0.333 of batch) [SR 170457] + 50 g capsicum (batch; serving = 0.333 of batch) [SR 170427] + 40 g butter (batch; serving = 0.333 of batch) [SR 173410] + 4 g salt (batch; serving = 0.333 of batch) [SR 173468] + 3 g pav bhaji masala, proxied by chili powder (batch; serving = 0.333 of batch) [SR 171319] + 2 pav (2 × 43 g dinner roll) (batch; serving = 0.333 of batch) [SR 172793]; total 237.667 g; estimated 6.7 g protein, 307 kcal
- Meal roles (editorial): lunch, dinner, snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🍔 Vada pav (estimate) (`vada-pav`)
- USDA description: Estimate: ESTIMATE. Basis: 1 pav (43 g dinner roll) [SR Legacy 172793] + 50 g boiled potato [SR Legacy 170440] + 15 g besan batter [SR Legacy 174288] + 10 g oil absorbed in frying (assumed) [SR Legacy 171410] + 0.5 g salt [SR Legacy 173468]; serving = 1 of batch. Chutneys not included.
- Release: Computed from USDA component records
- Per 100 g: protein 7.5 g; P 101.4 mg; K 296.0 mg; Na 343.2 mg
- Card source line: ESTIMATE from USDA ingredients: 1 pav (43 g dinner roll) [SR 172793] + 50 g boiled potato [SR 170440] + 15 g besan batter [SR 174288] + 10 g oil absorbed in frying (assumed) [SR 171410] + 0.5 g salt [SR 173468]; total 118.5 g; estimated 8.9 g protein, 323 kcal
- Meal roles (editorial): snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🥟 Kachori (estimate) (`kachori`)
- USDA description: Estimate: ESTIMATE. Basis: 60 g all-purpose flour [SR Legacy 168894] + 15 g oil in dough [SR Legacy 172370] + 40 g moong dal filling [SR Legacy 174256] + 25 g oil absorbed in frying (assumed) [SR Legacy 171410] + 2 g salt [SR Legacy 173468]; serving = 0.25 of batch. Assumes 4 kachori per batch.
- Release: Computed from USDA component records
- Per 100 g: protein 11.09 g; P 149.0 mg; K 396.3 mg; Na 551.0 mg
- Card source line: ESTIMATE from USDA ingredients: 60 g all-purpose flour (batch; serving = 0.250 of batch) [SR 168894] + 15 g oil in dough (batch; serving = 0.250 of batch) [SR 172370] + 40 g moong dal filling (batch; serving = 0.250 of batch) [SR 174256] + 25 g oil absorbed in frying (assumed) (batch; serving = 0.250 of batch) [SR 171410] + 2 g salt (batch; serving = 0.250 of batch) [SR 173468]; total 35.5 g; estimated 3.9 g protein, 178 kcal
- Meal roles (editorial): snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🥞 Uttapam (estimate) (`uttapam`)
- USDA description: Estimate: ESTIMATE. Basis: 100 g rice [SR Legacy 168877] + 30 g urad dal [SR Legacy 174259] + 40 g onion [SR Legacy 170000] + 40 g tomato [SR Legacy 170457] + 15 g oil [SR Legacy 172370] + 2 g salt [SR Legacy 173468]; serving = 0.25 of batch. Assumes 4 uttapam; batter water about 150 g.
- Release: Computed from USDA component records
- Per 100 g: protein 6.82 g; P 110.1 mg; K 248.1 mg; Na 350.3 mg
- Card source line: ESTIMATE from USDA ingredients: 100 g rice (batch; serving = 0.250 of batch) [SR 168877] + 30 g urad dal (batch; serving = 0.250 of batch) [SR 174259] + 40 g onion (batch; serving = 0.250 of batch) [SR 170000] + 40 g tomato (batch; serving = 0.250 of batch) [SR 170457] + 15 g oil (batch; serving = 0.250 of batch) [SR 172370] + 2 g salt (batch; serving = 0.250 of batch) [SR 173468]; total 56.75 g; estimated 3.9 g protein, 156 kcal
- Meal roles (editorial): breakfast, snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🟤 Gulab jamun (estimate) (`gulab-jamun`)
- USDA description: Estimate: ESTIMATE. Basis: 100 g whole milk powder [SR Legacy 170876] + 20 g all-purpose flour [SR Legacy 168894] + 10 g ghee [FNDDS 2710168] + 40 g oil absorbed in frying (assumed) [SR Legacy 171410] + 100 g sugar absorbed from syrup (assumed; half of a 200 g sugar syrup) [SR Legacy 169655] + 0.5 g cardamom [SR Legacy 170919]; serving = 0.167 of batch. Assumes 12 pieces; assumes about half the syrup sugar is absorbed (100 g of the 200 g). Syrup absorption is the biggest uncertainty.
- Release: Computed from USDA component records
- Per 100 g: protein 10.52 g; P 295.3 mg; K 502.6 mg; Na 137.8 mg
- Card source line: ESTIMATE from USDA ingredients: 100 g whole milk powder (batch; serving = 0.167 of batch) [SR 170876] + 20 g all-purpose flour (batch; serving = 0.167 of batch) [SR 168894] + 10 g ghee (batch; serving = 0.167 of batch) [FNDDS 2710168] + 40 g oil absorbed in frying (assumed) (batch; serving = 0.167 of batch) [SR 171410] + 100 g sugar absorbed from syrup (assumed; half of a 200 g sugar syrup) (batch; serving = 0.167 of batch) [SR 169655] + 0.5 g cardamom (batch; serving = 0.167 of batch) [SR 170919]; total 45.0834 g; estimated 4.7 g protein, 233 kcal
- Meal roles (editorial): snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🥨 Jalebi (estimate) (`jalebi`)
- USDA description: Estimate: ESTIMATE. Basis: 100 g all-purpose flour [SR Legacy 168894] + 20 g yogurt [SR Legacy 171284] + 30 g oil absorbed in frying (assumed) [SR Legacy 171410] + 130 g sugar absorbed from syrup (assumed) [SR Legacy 169655]; serving = 0.179 of batch. Syrup and oil absorption assumed.
- Release: Computed from USDA component records
- Per 100 g: protein 3.94 g; P 45.4 mg; K 50.2 mg; Na 4.5 mg
- Card source line: ESTIMATE from USDA ingredients: 100 g all-purpose flour (batch; serving = 0.179 of batch) [SR 168894] + 20 g yogurt (batch; serving = 0.179 of batch) [SR 171284] + 30 g oil absorbed in frying (assumed) (batch; serving = 0.179 of batch) [SR 171410] + 130 g sugar absorbed from syrup (assumed) (batch; serving = 0.179 of batch) [SR 169655]; total 49.9999 g; estimated 2.0 g protein, 204 kcal
- Meal roles (editorial): snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🍮 Sooji halwa / sheera (estimate) (`sooji-halwa`)
- USDA description: Estimate: ESTIMATE. Basis: 100 g semolina (sooji) [SR Legacy 169715] + 50 g ghee [FNDDS 2710168] + 80 g sugar [SR Legacy 169655]; serving = 0.25 of batch. Water about 300 g; assumes batch serves 4.
- Release: Computed from USDA component records
- Per 100 g: protein 5.57 g; P 59.8 mg; K 82.7 mg; Na 1.2 mg
- Card source line: ESTIMATE from USDA ingredients: 100 g semolina (sooji) (batch; serving = 0.250 of batch) [SR 169715] + 50 g ghee (batch; serving = 0.250 of batch) [FNDDS 2710168] + 80 g sugar (batch; serving = 0.250 of batch) [SR 169655]; total 57.5 g; estimated 3.2 g protein, 277 kcal
- Meal roles (editorial): breakfast, snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🍚 Kheer (rice pudding, Indian) (estimate) (`kheer`)
- USDA description: Estimate: ESTIMATE. Basis: 500 g whole milk [SR Legacy 171265] + 40 g rice [SR Legacy 168877] + 50 g sugar [SR Legacy 169655] + 10 g cashews [SR Legacy 170162]; serving = 0.25 of batch. Alternative to the USDA rice-pudding proxy row; serving weight assumes about 200 g lost as steam from the batch.
- Release: Computed from USDA component records
- Per 100 g: protein 3.4 g; P 87.5 mg; K 128.8 mg; Na 36.5 mg
- Card source line: ESTIMATE from USDA ingredients: 500 g whole milk (batch; serving = 0.250 of batch) [SR 171265] + 40 g rice (batch; serving = 0.250 of batch) [SR 168877] + 50 g sugar (batch; serving = 0.250 of batch) [SR 169655] + 10 g cashews (batch; serving = 0.250 of batch) [SR 170162]; total 150 g; estimated 5.1 g protein, 175 kcal
- Meal roles (editorial): snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🍮 Shrikhand (estimate) (`shrikhand`)
- USDA description: Estimate: ESTIMATE. Basis: 400 g whole-milk yogurt, strained (whey loss not modeled) [SR Legacy 171284] + 100 g sugar [SR Legacy 169655] + 0.5 g cardamom [SR Legacy 170919]; serving = 0.25 of batch. Straining removes water only; nutrients assumed retained.
- Release: Computed from USDA component records
- Per 100 g: protein 2.78 g; P 76.1 mg; K 125.4 mg; Na 37.0 mg
- Card source line: ESTIMATE from USDA ingredients: 400 g whole-milk yogurt, strained (whey loss not modeled) (batch; serving = 0.250 of batch) [SR 171284] + 100 g sugar (batch; serving = 0.250 of batch) [SR 169655] + 0.5 g cardamom (batch; serving = 0.250 of batch) [SR 170919]; total 125.125 g; estimated 3.5 g protein, 158 kcal
- Meal roles (editorial): snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### ⚪ Rasgulla (estimate) (`rasgulla`)
- USDA description: Estimate: ESTIMATE. Basis: chenna from 1,000 g whole milk [SR Legacy 171265] + 150 g sugar absorbed from syrup (assumed) [SR Legacy 169655]; serving = 0.2 of batch. Assumptions: 1,000 g whole milk yields about 180 g drained chenna (about 18%); all of the milk's protein, calories and sodium are assumed to stay in the chenna (whey losses not modeled, as for the shrikhand estimate), so protein and sodium may be overestimated; about 150 g sugar assumed absorbed from the syrup; batch assumed to make 10 rasgullas; 2 pieces assumed to weigh about 80 g with syrup.
- Release: Computed from USDA component records
- Per 100 g: protein 2.74 g; P 73.0 mg; K 115.0 mg; Na 37.5 mg
- Card source line: ESTIMATE from USDA ingredients: chenna from 200 g whole milk (1/5 of 1,000 g milk; all milk nutrients assumed retained) [SR 171265] + 30 g sugar absorbed from syrup (assumed; 1/5 of 150 g) [SR 169655]; total 230 g; estimated 6.3 g protein, 238 kcal
- Meal roles (editorial): snack
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🍜 Instant ramen noodles, prepared with water (`ramen-instant`)
- USDA description: Soup, ramen noodles, water added
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 1.53 g; P 17.0 mg; K 27.0 mg; Na 282.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709152: Soup, ramen noodles, water added; 1.53 g protein / 17 mg P / 27 mg K / 282 mg Na per 100 g; serving 1 × 440 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner, snack

### 🍜 Ramen bowl, vegetarian (`ramen-bowl-vegetarian`)
- USDA description: Ramen bowl, vegetarian
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 4.01 g; P 45.0 mg; K 64.0 mg; Na 344.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709157: Ramen bowl, vegetarian; 4.01 g protein / 45 mg P / 64 mg K / 344 mg Na per 100 g; serving 1 × 245 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🍜 Ramen bowl with chicken (`ramen-bowl-chicken`)
- USDA description: Ramen bowl with chicken
- Release: FNDDS 2021-2023 (FDC survey download, Oct 2024)
- Per 100 g: protein 7.04 g; P 65.0 mg; K 91.0 mg; Na 354.0 mg
- Card source line: USDA FoodData Central, FNDDS 2021-2023, FDC 2709155: Ramen bowl with chicken; 7.04 g protein / 65 mg P / 91 mg K / 354 mg Na per 100 g; serving 1 × 245 g [standard recipe / survey value, not a measured restaurant dish]
- Meal roles (editorial): lunch, dinner

### 🥣 Rasam (estimate) (`rasam`)
- USDA description: Estimate: ESTIMATE. Basis for 1 cup (about 240 g prepared with water): 10 g tamarind [SR Legacy 167763] + 25 g cooked toor dal [SR Legacy 172437] + 25 g tomato [SR Legacy 170457] + 1 tsp (4.5 g) oil for tempering [SR Legacy 172370] + 0.5 g mustard seeds [SR Legacy 170929] + 0.5 g cumin seeds [SR Legacy 170923] + 1/4 tsp (1.5 g) table salt [SR Legacy 173468] + ~173 g water (0 nutrients). Assumptions: rough home-style recipe; per Dr D (Dec 29 2026), includes typical recipe salt of 1/4 tsp (1.5 g) per 1-cup serving (USDA SR Legacy 173468 salt, table: 38,758 mg Na/100 g, 1 tsp = 6 g -> 1.5 g = 581.4 mg Na; total ~588 mg, rounded to 590 mg; comparable to USDA sambar FNDDS 2707430 at ~515 mg/cup). Tamarind is the USDA raw-tamarind record, which includes seeds and fiber that are usually strained out, so calories may be slightly overestimated; other spices, curry leaves, chili and coriander are treated as negligible.
- Release: Computed from USDA component records
- Per 100 g: protein 1.0 g; P 22.4 mg; K 96.2 mg; Na 244.8 mg
- Card source line: ESTIMATE from USDA ingredients: 10 g tamarind [SR 167763] + 25 g toor dal, cooked, boiled, no salt [SR 172437] + 25 g tomato [SR 170457] + 1 tsp oil (tempering) [SR 172370] + 0.5 g mustard seeds [SR 170929] + 0.5 g cumin seeds [SR 170923] + 1/4 tsp (1.5 g) table salt [SR 173468]; prepared 240 g (ingredients 67 g + water); estimated 2.4 g protein, 103 kcal
- Meal roles (editorial): lunch, dinner
- NV: ESTIMATE: no generic USDA record for this dish. Computed from USDA component ingredients (listed). Real dishes vary with recipe, oil, ghee, sugar and salt.

### 🌭 Hot dog, meat and poultry, grilled (frankfurter) (`hot-dog-meat-poultry`)
- USDA description: Frankfurter, meat and poultry, cooked, grilled
- Release: SR Legacy (April 2018)
- Per 100 g: protein 10.67 g; P 192.0 mg; K 387.0 mg; Na 1079.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171634: Frankfurter, meat and poultry, cooked, grilled; 10.67 g protein / 192 mg P / 387 mg K / 1079 mg Na per 100 g; serving 1 × 48 g
- Meal roles (editorial): lunch, dinner, snack

### 🌭 Chicken hot dog (chicken frankfurter) (`hot-dog-chicken`)
- USDA description: Frankfurter, chicken
- Release: SR Legacy (April 2018)
- Per 100 g: protein 15.51 g; P 162.0 mg; K 202.0 mg; Na 1027.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171624: Frankfurter, chicken; 15.51 g protein / 162 mg P / 202 mg K / 1027 mg Na per 100 g; serving 1 × 45 g
- Meal roles (editorial): lunch, dinner, snack

### 🌭 Turkey hot dog (turkey frankfurter) (`hot-dog-turkey`)
- USDA description: Frankfurter, turkey
- Release: SR Legacy (April 2018)
- Per 100 g: protein 12.23 g; P 172.0 mg; K 392.0 mg; Na 911.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171625: Frankfurter, turkey; 12.23 g protein / 172 mg P / 392 mg K / 911 mg Na per 100 g; serving 1 × 45 g
- Meal roles (editorial): lunch, dinner, snack

### 🌭 Turkey and pork breakfast sausage, cooked (`sausage-turkey-pork`)
- USDA description: Sausage, turkey and pork, fresh, bulk, patty or link, cooked
- Release: SR Legacy (April 2018)
- Per 100 g: protein 22.7 g; P 191.0 mg; K 337.0 mg; Na 878.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 167694: Sausage, turkey and pork, fresh, bulk, patty or link, cooked; 22.7 g protein / 191 mg P / 337 mg K / 878 mg Na per 100 g; serving 1 × 25 g
- Meal roles (editorial): breakfast

### 🌭 Pork sausage, reduced fat, pan-fried (`pork-sausage-reduced-fat`)
- USDA description: Pork sausage, link/patty, reduced fat, cooked, pan-fried
- Release: SR Legacy (April 2018)
- Per 100 g: protein 20.94 g; P 185.0 mg; K 328.0 mg; Na 698.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 171636: Pork sausage, link/patty, reduced fat, cooked, pan-fried; 20.94 g protein / 185 mg P / 328 mg K / 698 mg Na per 100 g; serving 1 × 85 g
- Meal roles (editorial): breakfast, lunch, dinner

### 🌭 Beef sausage, smoked (kielbasa-style) (`beef-sausage-smoked`)
- USDA description: Sausage, beef, cured, cooked, smoked
- Release: SR Legacy (April 2018)
- Per 100 g: protein 14.11 g; P 105.0 mg; K 176.0 mg; Na 1131.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 170606: Sausage, beef, cured, cooked, smoked; 14.11 g protein / 105 mg P / 176 mg K / 1131 mg Na per 100 g; serving 1 × 43 g
- Meal roles (editorial): lunch, dinner

### 🌭 Veggie hot dog (meatless frankfurter) (`hot-dog-meatless`)
- USDA description: Frankfurter, meatless
- Release: SR Legacy (April 2018)
- Per 100 g: protein 19.61 g; P 344.0 mg; K 98.0 mg; Na 471.0 mg
- Card source line: USDA FoodData Central, SR Legacy, FDC 169887: Frankfurter, meatless; 19.61 g protein / 344 mg P / 98 mg K / 471 mg Na per 100 g; serving 1 × 70 g
- Meal roles (editorial): lunch, dinner, snack

### 🍫 Clif Bar energy bar, chocolate chip (`bar-clif-chocolate-chip`)
- USDA description: CHOCOLATE CHIP ENERGY BARS, CHOCOLATE CHIP
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 14.71 g; P 221.0 mg; K 379.0 mg; Na 191.0 mg
- Card source line: USDA FoodData Central, Branded Foods (CLIF BAR), FDC 2666988: CHOCOLATE CHIP ENERGY BARS, CHOCOLATE CHIP; 14.71 g protein / 221 mg P / 379 mg K / 191 mg Na per 100 g; serving label serving 68 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Bar formulations change — NEEDS VERIFICATION.

### 🍫 Clif Bar energy bar, crunchy peanut butter (`bar-clif-crunchy-pb`)
- USDA description: CRUNCHY PEANUT BUTTER ENERGY BARS, CRUNCHY PEANUT BUTTER
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 16.18 g; P 221.0 mg; K 372.0 mg; Na 338.0 mg
- Card source line: USDA FoodData Central, Branded Foods (CLIF BAR), FDC 2670754: CRUNCHY PEANUT BUTTER ENERGY BARS, CRUNCHY PEANUT BUTTER; 16.18 g protein / 221 mg P / 372 mg K / 338 mg Na per 100 g; serving label serving 68 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Bar formulations change — NEEDS VERIFICATION.

### 🍫 Clif Bar energy bar, chocolate brownie (`bar-clif-choc-brownie`)
- USDA description: CHOCOLATE BROWNIE ENERGY BARS, CHOCOLATE BROWNIE
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 14.71 g; P 221.0 mg; K 394.0 mg; Na 265.0 mg
- Card source line: USDA FoodData Central, Branded Foods (CLIF BAR), FDC 2660006: CHOCOLATE BROWNIE ENERGY BARS, CHOCOLATE BROWNIE; 14.71 g protein / 221 mg P / 394 mg K / 265 mg Na per 100 g; serving label serving 68 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Bar formulations change — NEEDS VERIFICATION.

### 🍫 Clif Bar energy bar, coconut chocolate chip (`bar-clif-coconut-choc-chip`)
- USDA description: COCONUT CHOCOLATE CHIP ENERGY BAR, COCONUT CHOCOLATE CHIP
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 14.71 g; P 221.0 mg; K 419.0 mg; Na 265.0 mg
- Card source line: USDA FoodData Central, Branded Foods (CLIF), FDC 2660092: COCONUT CHOCOLATE CHIP ENERGY BAR, COCONUT CHOCOLATE CHIP; 14.71 g protein / 221 mg P / 419 mg K / 265 mg Na per 100 g; serving label serving 68 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Bar formulations change — NEEDS VERIFICATION.

### 🍫 Clif Bar energy bar, blueberry almond crisp (`bar-clif-blueberry-crisp`)
- USDA description: BLUEBERRY ALMOND CRISP ENERGY BARS, BLUEBERRY ALMOND CRISP
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 16.18 g; P 221.0 mg; K 428.0 mg; Na 265.0 mg
- Card source line: USDA FoodData Central, Branded Foods (CLIF BAR), FDC 2660116: BLUEBERRY ALMOND CRISP ENERGY BARS, BLUEBERRY ALMOND CRISP; 16.18 g protein / 221 mg P / 428 mg K / 265 mg Na per 100 g; serving label serving 68 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Bar formulations change — NEEDS VERIFICATION. USDA's newest Blueberry Crisp row is named "Blueberry Almond Crisp".

### 🍫 Clif Bar energy bar, peanut toffee buzz (`bar-clif-peanut-toffee-buzz`)
- USDA description: ENERGY BARS, PEANUT TOFFEE BUZZ
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 14.71 g; P 368.0 mg; K 309.0 mg; Na 279.0 mg
- Card source line: USDA FoodData Central, Branded Foods (CLIF BAR), FDC 2627509: ENERGY BARS, PEANUT TOFFEE BUZZ; 14.71 g protein / 368 mg P / 309 mg K / 279 mg Na per 100 g; serving label serving 68 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Bar formulations change — NEEDS VERIFICATION. Contains green tea extract (caffeine).

### 🍫 Clif Bar energy bar, cool mint chocolate (`bar-clif-cool-mint-choc`)
- USDA description: COOL MINT CHOCOLATE ENERGY BAR, COOL MINT CHOCOLATE
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 14.71 g; P 221.0 mg; K 390.0 mg; Na 206.0 mg
- Card source line: USDA FoodData Central, Branded Foods (CLIF BAR), FDC 2660111: COOL MINT CHOCOLATE ENERGY BAR, COOL MINT CHOCOLATE; 14.71 g protein / 221 mg P / 390 mg K / 206 mg Na per 100 g; serving label serving 68 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Bar formulations change — NEEDS VERIFICATION. Contains green tea extract (caffeine).

### 🍫 Clif Builder's protein bar, chocolate (`bar-clif-builders-chocolate`)
- USDA description: CHOCOLATE PROTEIN BARS, CHOCOLATE
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 29.41 g; P 221.0 mg; K 344.0 mg; Na 309.0 mg
- Card source line: USDA FoodData Central, Branded Foods (CLIF), FDC 2666951: CHOCOLATE PROTEIN BARS, CHOCOLATE; 29.41 g protein / 221 mg P / 344 mg K / 309 mg Na per 100 g; serving label serving 68 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Bar formulations change — NEEDS VERIFICATION. USDA description: CHOCOLATE PROTEIN BARS, CHOCOLATE (Clif Bar and Company).

### 🍫 Clif Builder's protein bar, chocolate peanut butter (`bar-clif-builders-choc-pb`)
- USDA description: CHOCOLATE PEANUT BUTTER PROTEIN BARS, CHOCOLATE PEANUT BUTTER
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 29.41 g; P 221.0 mg; K 313.0 mg; Na 485.0 mg
- Card source line: USDA FoodData Central, Branded Foods (CLIF), FDC 2659938: CHOCOLATE PEANUT BUTTER PROTEIN BARS, CHOCOLATE PEANUT BUTTER; 29.41 g protein / 221 mg P / 313 mg K / 485 mg Na per 100 g; serving label serving 68 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Bar formulations change — NEEDS VERIFICATION. USDA description: CHOCOLATE PEANUT BUTTER PROTEIN BARS, CHOCOLATE PEANUT BUTTER (Clif Bar and Company).

### 🍫 Clif Builder's protein bar, vanilla almond (`bar-clif-builders-vanilla-almond`)
- USDA description: VANILLA ALMOND PROTEIN BAR, VANILLA; ALMOND
- Release: Branded Foods (Oct 2026 release)
- Per 100 g: protein 29.41 g; P 221.0 mg; K 229.0 mg; Na 353.0 mg
- Card source line: USDA FoodData Central, Branded Foods (CLIF), FDC 2679558: VANILLA ALMOND PROTEIN BAR, VANILLA; ALMOND; 29.41 g protein / 221 mg P / 229 mg K / 353 mg Na per 100 g; serving label serving 68 GRM
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label via USDA Branded Foods. Bar formulations change — NEEDS VERIFICATION. USDA description: VANILLA ALMOND PROTEIN BAR, VANILLA; ALMOND (Clif Bar and Company).

### 🍫 David protein bar, chocolate chip cookie dough (`bar-david-choc-chip-cookie-dough`)
- USDA description: Manufacturer label: David protein bar, chocolate chip cookie dough
- Release: Manufacturer label, accessed Dec 29 2026
- Per 100 g: protein None g; P None mg; K None mg; Na None mg
- Card source line: Values from the David label (davidprotein.com, accessed Dec 29 2026); not in USDA. Label: https://davidprotein.com/products/chocolate-chip-cookie-dough (Nutrition Facts image: https://davidprotein.com/cdn/shop/files/chocolate-chip-cookie-dough-nfp-v432303.png); per 1 bar: 150 kcal, 28 g protein, 280 mg sodium
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label (davidprotein.com Nutrition Facts, accessed Dec 29 2026); not in USDA. Ingredients list collagen, so not vegetarian — Everyday US only. Formulations change — NEEDS VERIFICATION. Protein system: milk protein isolate, collagen, sodium caseinate, whey protein concentrate, calcium caseinate. Contains: milk. May contain egg.

### 🍫 David protein bar, fudge brownie (`bar-david-fudge-brownie`)
- USDA description: Manufacturer label: David protein bar, fudge brownie
- Release: Manufacturer label, accessed Dec 29 2026
- Per 100 g: protein None g; P None mg; K None mg; Na None mg
- Card source line: Values from the David label (davidprotein.com, accessed Dec 29 2026); not in USDA. Label: https://davidprotein.com/products/fudge-brownie (Nutrition Facts image: https://davidprotein.com/cdn/shop/files/FBNutrition.png); per 1 bar (62 g): 150 kcal, 28 g protein, 170 mg sodium
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label (davidprotein.com Nutrition Facts, accessed Dec 29 2026); not in USDA. Ingredients list collagen, so not vegetarian — Everyday US only. Formulations change — NEEDS VERIFICATION. Protein system: milk protein isolate, collagen, whey protein concentrate, egg white. Contains: milk, egg, soy.

### 🍫 David protein bar, peanut butter chocolate chunk (`bar-david-pb-choc-chunk`)
- USDA description: Manufacturer label: David protein bar, peanut butter chocolate chunk
- Release: Manufacturer label, accessed Dec 29 2026
- Per 100 g: protein None g; P None mg; K None mg; Na None mg
- Card source line: Values from the David label (davidprotein.com, accessed Dec 29 2026); not in USDA. Label: https://davidprotein.com/products/peanut-butter-chocolate-chunk (Nutrition Facts image: https://davidprotein.com/cdn/shop/files/PBCCNutrition.png); per 1 bar (62 g): 150 kcal, 28 g protein, 200 mg sodium
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label (davidprotein.com Nutrition Facts, accessed Dec 29 2026); not in USDA. Ingredients list collagen, so not vegetarian — Everyday US only. Formulations change — NEEDS VERIFICATION. Protein system: milk protein isolate, collagen, whey protein concentrate, egg white. Contains: peanut, milk, egg, soy.

### 🍫 David protein bar, salted peanut butter (`bar-david-salted-pb`)
- USDA description: Manufacturer label: David protein bar, salted peanut butter
- Release: Manufacturer label, accessed Dec 29 2026
- Per 100 g: protein None g; P None mg; K None mg; Na None mg
- Card source line: Values from the David label (davidprotein.com, accessed Dec 29 2026); not in USDA. Label: https://davidprotein.com/products/salted-peanut-butter (Nutrition Facts image: https://davidprotein.com/cdn/shop/files/SPBNutrition.png); per 1 bar (62 g): 150 kcal, 28 g protein, 200 mg sodium
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label (davidprotein.com Nutrition Facts, accessed Dec 29 2026); not in USDA. Ingredients list collagen, so not vegetarian — Everyday US only. Formulations change — NEEDS VERIFICATION. Protein system: milk protein isolate, collagen, whey protein concentrate, egg white. Contains: peanut, milk, egg.

### 🍫 David protein bar, blueberry pie (`bar-david-blueberry-pie`)
- USDA description: Manufacturer label: David protein bar, blueberry pie
- Release: Manufacturer label, accessed Dec 29 2026
- Per 100 g: protein None g; P None mg; K None mg; Na None mg
- Card source line: Values from the David label (davidprotein.com, accessed Dec 29 2026); not in USDA. Label: https://davidprotein.com/products/blueberry-pie (Nutrition Facts image: https://davidprotein.com/cdn/shop/files/BBNutrition.png); per 1 bar (62 g): 150 kcal, 28 g protein, 110 mg sodium
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label (davidprotein.com Nutrition Facts, accessed Dec 29 2026); not in USDA. Ingredients list collagen, so not vegetarian — Everyday US only. Formulations change — NEEDS VERIFICATION. Protein system: milk protein isolate, collagen, whey protein concentrate, egg white. Contains: milk, egg, soy. Color includes carmine.

### 🍫 David protein bar, cake batter (`bar-david-cake-batter`)
- USDA description: Manufacturer label: David protein bar, cake batter
- Release: Manufacturer label, accessed Dec 29 2026
- Per 100 g: protein None g; P None mg; K None mg; Na None mg
- Card source line: Values from the David label (davidprotein.com, accessed Dec 29 2026); not in USDA. Label: https://davidprotein.com/products/cake-batter (Nutrition Facts image: https://davidprotein.com/cdn/shop/files/cake-batter-nfp-v430203.png); per 1 bar: 150 kcal, 28 g protein, 200 mg sodium
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label (davidprotein.com Nutrition Facts, accessed Dec 29 2026); not in USDA. Ingredients list collagen, so not vegetarian — Everyday US only. Formulations change — NEEDS VERIFICATION. Protein system: milk protein isolate, collagen, sodium caseinate, whey protein concentrate, calcium caseinate. Contains: milk. May contain egg.

### 🍫 David protein bar, red velvet (`bar-david-red-velvet`)
- USDA description: Manufacturer label: David protein bar, red velvet
- Release: Manufacturer label, accessed Dec 29 2026
- Per 100 g: protein None g; P None mg; K None mg; Na None mg
- Card source line: Values from the David label (davidprotein.com, accessed Dec 29 2026); not in USDA. Label: https://davidprotein.com/products/red-velvet (Nutrition Facts image: https://davidprotein.com/cdn/shop/files/RVNutrition.png); per 1 bar (62 g): 150 kcal, 28 g protein, 110 mg sodium
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label (davidprotein.com Nutrition Facts, accessed Dec 29 2026); not in USDA. Ingredients list collagen, so not vegetarian — Everyday US only. Formulations change — NEEDS VERIFICATION. Protein system: milk protein isolate, collagen, whey protein concentrate, egg white. Contains: milk, egg, soy. Color includes carmine.

### 🍫 David protein bar, cinnamon roll (`bar-david-cinnamon-roll`)
- USDA description: Manufacturer label: David protein bar, cinnamon roll
- Release: Manufacturer label, accessed Dec 29 2026
- Per 100 g: protein None g; P None mg; K None mg; Na None mg
- Card source line: Values from the David label (davidprotein.com, accessed Dec 29 2026); not in USDA. Label: https://davidprotein.com/products/cinnamon-roll (Nutrition Facts image: https://davidprotein.com/cdn/shop/files/CRNutrition.png); per 1 bar (62 g): 150 kcal, 28 g protein, 125 mg sodium
- Meal roles (editorial): snack, breakfast
- NV: Manufacturer label (davidprotein.com Nutrition Facts, accessed Dec 29 2026); not in USDA. Ingredients list collagen, so not vegetarian — Everyday US only. Formulations change — NEEDS VERIFICATION. Protein system: milk protein isolate, collagen, whey protein concentrate, egg white. Contains: milk, egg, soy.

## Dec 29 2026: Critic round 3 medical & privacy updates (NEEDS SIGN-OFF)

### B1. Rasam typical recipe salt & 240 g prepared serving weight
- **Rasam (estimate)** (`rasam`): serving `1 cup (about 240 g)`, stored `grams = 240` (1 cup prepared with water; ingredients 67 g + ~173 g water).
- Added **1/4 tsp (1.5 g) table salt** [USDA SR Legacy 173468: 38,758 mg Na/100 g, 1 tsp = 6 g -> 581.4 mg Na from salt].
- Updated per-serving values: **103 kcal**, **2.4 g protein**, **590 mg sodium** (previously 5 mg with no salt). Keeps `(estimate)` label.
- **Follow-up candidates (unchanged — savory estimates that currently count no added salt):** `tandoori-chicken` (180 mg Na), `chicken-tikka` (160 mg Na), `lamb-keema` (75 mg Na), `chicken-keema` (70 mg Na), `egg-biryani` (130 mg Na), `masala-omelette` (145 mg Na), `egg-bhurji` (180 mg Na), `egg-curry` (170 mg Na), `butter-chicken` (135 mg Na), `chicken-korma` (110 mg Na), `chana-masala` (20 mg Na), `rajma-masala` (10 mg Na), `dal-tadka` (10 mg Na), `matar-paneer` (165 mg Na), `paneer-tikka` (210 mg Na), `besan-chilla` (30 mg Na). Left unchanged pending Dr D's decision.

### B2. USDA 'as prepared' foods marked 'may include salt' (51 foods)
- Shown on the food card, plate, copy text, and print sheet. Systematic rule: USDA SR/FNDDS records stating 'with salt' / 'with added salt', FNDDS 'as prepared' vegetables with >=100 mg Na, FNDDS cooked grains (millet, grits, cream of wheat), FNDDS USDA-recipe cooked dishes, and pav bhaji (estimate).
- Flagged foods: Idli (USDA recipe) (`idli`, 190 mg Na), Plain dosa (USDA recipe) (`dosa-plain`, 245 mg Na), Dal (cooked lentil dish, USDA recipe) (`dal`, 740 mg Na), Sambar (cooked lentil-vegetable stew, USDA recipe) (`sambar`, 515 mg Na), Naan bread (USDA recipe) (`naan`, 225 mg Na), Paratha (USDA recipe) (`paratha`, 315 mg Na), Veggie burger patty (no bun) (`veggie-burger`, 570 mg Na), Falafel patties (`falafel`, 255 mg Na), Lentil curry (cooked dal curry, USDA recipe) (`lentil-curry`, 920 mg Na), Chapati / roti (USDA recipe) (`roti`, 120 mg Na), Masala dosa (dosa with filling, USDA recipe) (`dosa-masala`, 375 mg Na), Samosa (USDA recipe) (`samosa`, 95 mg Na), Pakora (USDA recipe) (`pakora`, 180 mg Na), Chicken curry (USDA recipe) (`chicken-curry`, 900 mg Na), Fish curry (USDA recipe) (`fish-curry`, 840 mg Na), Chicken biryani (USDA recipe) (`chicken-biryani`, 315 mg Na), Meat biryani (USDA recipe) (`meat-biryani`, 190 mg Na), Chana saag (chickpeas with greens, USDA recipe) (`chana-saag`, 660 mg Na), Kidney beans (rajma) and white rice (USDA recipe) (`kidney-beans-rice`, 390 mg Na), Black beans and white rice (USDA recipe) (`black-beans-rice`, 390 mg Na), White rice with lentils (USDA recipe) (`rice-lentils`, 390 mg Na), Lentil curry with rice (USDA recipe) (`lentil-curry-rice`, 655 mg Na), Egg noodles, cooked (`egg-noodles`, 265 mg Na), Puri (USDA recipe) (`puri`, 120 mg Na), Upma (USDA recipe) (`upma`, 165 mg Na), Chicken curry with rice (USDA recipe) (`chicken-curry-rice`, 650 mg Na), Fish curry with rice (USDA recipe) (`fish-curry-rice`, 620 mg Na), Beef curry (USDA recipe) (`beef-curry`, 860 mg Na), Vegetable biryani (USDA recipe) (`veg-biryani`, 305 mg Na), Grits, cooked (`grits`, 194 mg Na), Cream of wheat / farina, cooked (`cream-of-wheat`, 173 mg Na), Sweet potato, baked, no added fat (`sweet-potato-baked`, 231 mg Na), Corn, cooked, no added fat (`corn-cooked`, 138 mg Na), Carrots, cooked, no added fat (`carrots-cooked`, 165 mg Na), Potato, baked (`potato-baked`, 516 mg Na), Mashed potatoes, made with milk (`mashed-potatoes`, 262 mg Na), French fries (`french-fries`, 155 mg Na), Hash browns (`hash-browns`, 219 mg Na), Beets, cooked, no added fat (`beets-cooked`, 172 mg Na), Cauliflower, cooked, no added fat (`cauliflower-cooked`, 236 mg Na), Green beans, cooked, no added fat (`green-beans-cooked`, 169 mg Na), Eggplant, cooked, no added fat (`eggplant-cooked`, 121 mg Na), Okra, cooked, no added fat (`okra-cooked`, 106 mg Na), Coleslaw (`coleslaw`, 296 mg Na), Medu vada (`medu-vada`, 189 mg Na), Vegetable curry (mixed sabzi-style) (`vegetable-curry`, 931 mg Na), Cooked millet (bajra) (`millet-cooked`, 286 mg Na), Pav bhaji (estimate) (`pav-bhaji`, 774 mg Na), Instant ramen noodles, prepared with water (`ramen-instant`, 1250 mg Na), Ramen bowl, vegetarian (`ramen-bowl-vegetarian`, 845 mg Na), Ramen bowl with chicken (`ramen-bowl-chicken`, 865 mg Na).

### B3. 'High sodium' marker (>= 600 mg per serving; 38 catalog foods + applies to custom foods)
- Calm amber 'High sodium' badge shown on the food card, plate, print sheet, and copy text for any food (including custom foods) with >= 600 mg sodium per serving.
- Catalog foods >= 600 mg Na/serving: Anchovies, canned in oil, drained (`anchovies`, 1650 mg), Instant ramen noodles, prepared with water (`ramen-instant`, 1250 mg), Burrito with beans and cheese (and beef) (`burrito-beans-cheese`, 1075 mg), Chili with beans, canned (`chili-beans`, 1075 mg), Chicken tenders, breaded (`chicken-tenders`, 1050 mg), Ham, boneless, extra lean, roasted (`ham-roast`, 1025 mg), Clams, cooked, moist heat (`clams`, 1025 mg), Vegetable curry (mixed sabzi-style) (`vegetable-curry`, 931 mg), Egg sandwich with meat and cheese (`egg-meat-cheese-sandwich`, 920 mg), Lentil curry (cooked dal curry, USDA recipe) (`lentil-curry`, 920 mg), Chicken curry (USDA recipe) (`chicken-curry`, 900 mg), Lamb or mutton with gravy (USDA recipe) (`lamb-mutton-gravy`, 875 mg), Macaroni and cheese, box mix, prepared (`mac-cheese`, 870 mg), Beef and cheese burrito (`burrito-beef-cheese`, 865 mg), Ramen bowl with chicken (`ramen-bowl-chicken`, 865 mg), Beef curry (USDA recipe) (`beef-curry`, 860 mg), Chicken salad sandwich on wheat (`chicken-salad-sandwich`, 845 mg), Ramen bowl, vegetarian (`ramen-bowl-vegetarian`, 845 mg), Fish curry (USDA recipe) (`fish-curry`, 840 mg), Cheese quesadilla (`quesadilla-cheese`, 810 mg), Lasagna with meat (USDA recipe) (`lasagna-meat`, 805 mg), Beef stew (USDA recipe) (`beef-stew`, 785 mg), Pav bhaji (estimate) (`pav-bhaji`, 774 mg), Pad Thai with chicken (USDA recipe) (`pad-thai-chicken`, 770 mg), California sushi roll (`california-roll`, 770 mg), Tuna salad sandwich on wheat (`tuna-sandwich`, 765 mg), Dal (cooked lentil dish, USDA recipe) (`dal`, 740 mg), Egg salad sandwich on wheat (`egg-salad-sandwich`, 720 mg), Turkey sandwich on wheat (`turkey-sandwich`, 710 mg), Chicken shish kabob with vegetables (USDA recipe) (`chicken-kabob`, 700 mg), Italian pork sausage, cooked (`italian-sausage`, 695 mg), Chana saag (chickpeas with greens, USDA recipe) (`chana-saag`, 660 mg), Lentil curry with rice (USDA recipe) (`lentil-curry-rice`, 655 mg), Chicken curry with rice (USDA recipe) (`chicken-curry-rice`, 650 mg), Fish curry with rice (USDA recipe) (`fish-curry-rice`, 620 mg), Grilled cheese sandwich, cheddar, on wheat (`grilled-cheese`, 620 mg), Grilled chicken sandwich, fast food (`grilled-chicken-sandwich`, 600 mg), Fried fish sandwich, fast food (`fried-fish-sandwich`, 600 mg).

### B4. Calorie deficit & 30-day weight projection gated on all meals marked done
- Until every meal slot is marked done ('Done with this meal'), the Results screen, copy text, and print sheet hide the calorie deficit / 'below allowance' figure and show a neutral prompt: 'Finish and mark all meals done to see your calorie balance.'
- The 1-month weight projection likewise requires every meal to be marked done (in addition to remaining hidden for CKD and dialysis profiles).

### Privacy Policy update (Dec 29, 2026)
- Updated `privacy.html` (Last updated: December 29, 2026) to document custom foods, saved days, and calorie allowance (stored only in device local storage) and on-device Nutrition Facts label scanning (OCR runs locally on-device; photos are never uploaded, sent, or saved).

## Sign-off

- [ ] B1: Rasam 1/4 tsp (1.5 g) table salt assumption (~585 mg Na) and 240 g prepared serving weight accepted
- [ ] B2: 'May include salt' list and wording accepted
- [ ] B3: 'High sodium' (>= 600 mg/serving) marker and style accepted
- [ ] B4: Hiding calorie deficit and weight projection until all meals are marked done accepted
- [ ] Privacy policy (Dec 29, 2026) wording accepted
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

Reviewer: ______________________  Date: __________  (generated 2026-12-29)

