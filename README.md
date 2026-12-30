# Tirumala Shrinivas Naik — Portfolio & Owner Admin

Personal engineering portfolio and integrated **Owner Admin Dashboard** for **Tirumala Shrinivas Naik** (2nd-year ECE student at UVCE Bengaluru).

## Live Links

- **Public Portfolio:** [tirumala-portfolio.vercel.app](https://tirumala-portfolio.vercel.app/)
- **Owner Admin Dashboard:** [tirumala-portfolio.vercel.app/admin](https://tirumala-portfolio.vercel.app/admin) (also linked as **Owner Admin** in the footer)
- **GitHub Repository:** [github.com/tejeshnaik-eng/portfolio](https://github.com/tejeshnaik-eng/portfolio)

## Features & Dynamic Content Management

- **Dynamic Rendering (`index.html` + `js/main.js`):** Renders profile, hero, skills bento, builds, certificates, academics, roadmap, contact, and custom widgets from `PortfolioStore`.
- **Passcode-Protected Admin (`admin.html` + `js/admin.js`):** Prompts for the owner passcode on every visit/refresh and supports editing all sections, toggling section visibility, and creating custom HTML/CSS/JS widgets.
- **Real-Time Sync & Live Preview:** Edits update the built-in side-by-side preview immediately via `postMessage` and persist to `localStorage` across tabs via **Save changes**.
- **Publishing (`js/store.js`):** Export an updated `js/portfolio-data.js` or commit directly to GitHub from **Publish & Security** to trigger a Vercel redeploy.

## Local Preview

```powershell
python -m http.server 8000
```

Open `http://localhost:8000` for the portfolio or `http://localhost:8000/admin.html` for the admin dashboard.

## Structure

```text
index.html              Public portfolio
admin.html              Owner Admin Dashboard
css/                    Stylesheets (style.css, admin.css)
js/                     Portfolio data, store, glass renderer, and admin controller
assets/                 Fonts, icons, images, resume, and certificate PDFs
screenshots/            Submission screenshots (admin CMS & live updates)
vercel.json             Vercel routing and cache headers
```
