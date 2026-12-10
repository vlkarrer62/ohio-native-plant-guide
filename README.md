# ohio-native-plant-guide
    Ohio native plant guide and QR code garden project

## Checking the data

`data/plants.json`, `data/wildlife.json` and `data/habitats.json` must agree with the pages in `plants/`, `wildlife/` and `habitats/`. Run this before committing:

```
python3 scripts/validate-data.py
```

The same check runs automatically on every pull request and every push to `main` (`.github/workflows/validate-data.yml`). A red check means a link points at a page that doesn't exist or a page is missing its data entry; the log lists each one.
