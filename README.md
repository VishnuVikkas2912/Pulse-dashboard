# Pulse Dashboard

A clean, live-updating analytics dashboard built with vanilla HTML, CSS, and JavaScript.

## Features

- **KPI cards** with animated number counters on load
- **Weekly bar chart** that live-updates every 4 seconds
- **Donut chart** for traffic source breakdown (canvas-drawn, no libraries)
- **Activity feed** that auto-refreshes every 6 seconds
- Sticky nav, responsive layout, dark theme

## Project Structure

```
dashboard/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── vercel.json
└── README.md
```

## Deploy to Vercel

### Option A — Vercel CLI (recommended)

```bash
npm i -g vercel
cd dashboard
vercel
```

Follow the prompts. Your site will be live in ~30 seconds.

### Option B — Vercel Dashboard (drag & drop)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Drag the `dashboard/` folder into the upload area
3. Click **Deploy**

### Option C — GitHub

1. Push this folder to a GitHub repo
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects it as a static site — hit **Deploy**

## Local Development

No build step needed:

```bash
# Using Python
python3 -m http.server 3000

# Using Node
npx serve .
```

Then open [http://localhost:3000](http://localhost:3000).
