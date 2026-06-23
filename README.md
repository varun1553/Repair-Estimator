# Spark Homes Repair Estimator

Mobile-first static repair cost estimator for Spark Homes acquisition walks.

## Run locally

Serve the folder with any static server:

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173`.

## What is included

- Offline-capable PWA shell with local CSS and JavaScript.
- Repair pricing from `data/pricing-list.csv`.
- Saved projects in browser local storage.
- Multi-bathroom estimating.
- CSV pricing overrides from Settings.
- Estimate export to CSV and project backup export to JSON.
- Photo capture support for serial/photo-required system items.
