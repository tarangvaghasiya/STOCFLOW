# StockFlow ERP — Refactored Frontend

## Run the app
1. Extract this folder.
2. Open `index.html` in a browser, or use VS Code Live Server for reliable local navigation.
3. Internet access is required for the Tailwind CDN and Google Fonts used by the existing UI.

## Folder structure
- `index.html` — main dashboard
- `WORKSPACE/` — products, categories, customers, suppliers, warehouses
- `OPERATIONS/` — purchase and sales workflows
- `FINANCE/` — invoices, payments, reports
- `PRESONAL SPACE/` — tasks, calendar, reminders
- `SETTINGS/` — one-page settings screen
- `assets/css/` — one stylesheet per page, grouped by module
- `assets/js/` — one JavaScript file per page, plus shared Tailwind configuration

## Code organization
HTML contains page structure, CSS is stored separately, and page behaviour is stored in its matching JavaScript file. The existing module folder names and page names have been retained. The `WORKSPACE/addcategories` file was renamed to `WORKSPACE/addcategories.html` because it is an HTML page.

## Notes
This is a frontend refactor of the supplied project. Existing sample data, embedded media, visual layout, and external CDN dependencies are retained. This does not add a backend or convert demo data into a live database.
