# Sapna Mandi — GitHub Pages + Google Sheets Setup Guide

## Step 1: Google Sheet Setup (100% Free)
1. Ek nayi Google Sheet banayein aur usme 2 tabs rakhein:
   - `Today_Live`: Row 1 = `ProductID | ProductName | YesterdayRate | TodayRate`, aur Cell `F1` = `MANDI_CLOSE`, Cell `F2` = Checkbox (`Insert -> Checkbox`).
   - `History_Archive`: Row 1 = `Date | disa_icai | delhi_aloo | shri_ganna | faridabad_aloo | ghaziabadi_aloo | gal_daal`.
2. `Extensions -> Apps Script` kholein aur `apps_script.gs` ka code paste karein.
3. `ADMIN_PIN` badal kar apna PIN set karein.
4. `Deploy -> New deployment -> Web app -> Who has access: Anyone` karke URL copy karein.
5. `Triggers` me jaakar `dailyMidnightReset` ko **Time-driven -> Day timer -> Midnight to 1am** par set karein.

## Step 2: Purana Excel Data Convert Karein
1. Apni saari month-by-month `.xlsx` files ko `excel_files/` folder me rakhein.
2. Run karein: `python3 excel_to_json.py excel_files data`
3. Ye `data/2014.json` se `data/2026.json` tak files bana dega.

## Step 3: GitHub Pages + Custom Domain
1. Ek GitHub repository banayein aur `index.html`, `config.js`, aur `data/` folder upload karein.
2. `Settings -> Pages -> Deploy from branch (main)` on karein.
3. Custom Domain field me client ka domain daalein aur domain registrar me GitHub Pages ke 4 `A` records + `CNAME` add karein (HTTPS auto-enable ho jayega).
