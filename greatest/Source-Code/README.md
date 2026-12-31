# GreenCycle E-Waste Inventory

A beginner-friendly React and Vite dashboard for tracking collected electronics, their storage locations, quantities, and recycling status. Inventory is saved in the current browser with `localStorage`; no account or backend is needed.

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

## Using the app

- Add e-waste with its category, quantity, location, and status.
- Search by item, category, or location and filter by recycling status.
- Change an item's status in the inventory table.
- Review category totals, recent updates, collections, and impact summaries.

The dashboard uses sample inventory the first time it is opened. Changes are stored in that browser only.
