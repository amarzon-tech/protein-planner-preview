# Protein Planner (DRAFT)

Patient-education web app: set a daily protein target from a profile + body weight (or a clinician-given number), then pick everyday US grocery and restaurant foods to reach it.

**Status: DRAFT.** Nothing is live. `DRAFT = true` stays on until Dr Amar Damodar signs off `CONTENT_REVIEW.md`.

## What it does

- Profiles: CKD (not on dialysis), Dialysis (HD/PD), General health / fitness
- Suggests g/day from weight × a published g/kg rate (KDOQI 2020 / IOM RDA) — all flagged for verification
- Or type a clinician-given target
- Food picker with USDA FoodData Central protein (and for CKD/dialysis: a small sodium badge; potassium and phosphorus are not tracked)
- Offline PWA-style app: no login, no ads, no data collection; plan saved in local storage only

## Preview locally

```bash
cd protein-planner
python3 -m http.server 8767
# open http://localhost:8767/
```

Do **not** enable GitHub Pages or deploy until content is signed off.

## Rebuild nutrient content

USDA CSV downloads (same layout as Salt Whisperer Desi):

```bash
python3 tools/extract_sources.py \
  --sr /path/to/FoodData_Central_sr_legacy_food_csv_2018-04 \
  --fndds /path/to/FoodData_Central_survey_food_csv_2024-10-31
python3 tools/build_content.py
```

Build fails if any food is missing protein, P, K, or Na.

## Smoke test

```bash
python3 tools/smoke_test.py
```

## Privacy

See `privacy.html`. Device-only local storage; nothing leaves the device.
