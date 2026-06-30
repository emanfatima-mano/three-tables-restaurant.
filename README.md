# Three Tables — Restaurant Portfolio Site

A single-page restaurant showcase with three country-themed menus (Pakistan, China, Italy), built with plain HTML, CSS, and JavaScript — no build step required.

## How to run (VS Code + Live Server)

1. Open this folder (`restaurant-site`) in VS Code.
2. Install the **Live Server** extension (Ritwick Dey) if you don't have it.
3. Right-click `index.html` → **Open with Live Server**.
4. The site opens at `http://127.0.0.1:5500/index.html` (port may vary).

No npm install, no Node server needed — it's static HTML/CSS/JS, exactly what Live Server is for.

## Files

- `index.html` — page structure: header, hero, country tabs, menu panels, dish modal, footer
- `style.css` — design tokens (colors/type/layout) and all styling, including the per-country color theme that swaps via `data-country` on `<body>`
- `dishes.js` — all dish data (name, native name, description, price, spice level, image) for the three menus — **edit this file to change menu content**
- `script.js` — tab switching, dish card rendering, modal interactions

## Customizing

- **Swap images**: replace the `img` URL for any dish in `dishes.js` with your own food photography (works with any direct image URL or a local path like `images/biryani.jpg`).
- **Edit prices/descriptions**: change the relevant fields in `dishes.js`.
- **Change colors**: edit the `--accent` / `--accent2` variables per country in `style.css` under `body[data-country="..."]`.
- **Add a 4th cuisine**: duplicate one country's block in `dishes.js`, `index.html` (tab button + panel), and `style.css` (a new `body[data-country="..."]` color set).
