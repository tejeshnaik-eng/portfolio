# Tirumala Shrinivas Naik — Portfolio

Personal portfolio and owner admin dashboard for **Tirumala Shrinivas Naik**, 2nd-year ECE student at UVCE Bengaluru.

Live site: [tirumala-portfolio.vercel.app](https://tirumala-portfolio.vercel.app/)

## Pages

- `index.html` — Public portfolio (renders from `js/portfolio-data.js` and local edits)
- `admin.html` (`/admin`) — Passcode-protected Owner Admin Dashboard

## Local Preview

```powershell
python -m http.server 8000
```

Open `http://localhost:8000` (or `http://localhost:8000/admin`).

## Structure

```text
index.html              Public portfolio
admin.html              Owner Admin Dashboard
css/                    Stylesheets (style.css, admin.css)
js/                     Portfolio data, store, renderer, and admin controller
assets/                 Fonts, icons, images, resume, and certificate PDFs
vercel.json             Vercel routing and cache headers
```
