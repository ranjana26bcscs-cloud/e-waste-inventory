# GreenCycle E-Waste Inventory

A beginner-friendly React and Vite dashboard for tracking collected electronics, their storage locations, quantities, condition, purchase date, and disposal status. Inventory is saved in the current browser with `localStorage`; no account or backend is needed.

## Run locally

Install Node.js, then run these commands from this folder:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build, run:

```bash
npm run build
```

## Project structure

```text
src/
  components/  Shared interface pieces
  pages/       Overview, inventory, collections, and reports views
  styles/      App stylesheet
  utils/       Inventory data and helper functions
  App.jsx      State and page composition
  main.jsx     React entry point
```

## Using the app

- Add devices with their category, condition, purchase date, disposal status (Pending, Scheduled, or Recycled), quantity, and location.
- Search instantly by device name, category, or location; combine condition and disposal status filters, or clear all filters.
- Update a device's details, condition, or disposal status; delete devices after confirming the action.
- Review the dashboard's separate list of devices marked Pending for disposal.
- Review total devices, condition breakdowns, and disposal statistics on the Reports page.
- Review category totals, recent updates, collections, and impact summaries.

The dashboard uses sample inventory the first time it is opened. Changes are stored in that browser only.
Existing “Pending disposal” and “Not disposed” records are migrated to “Pending” and “Scheduled,” respectively.
