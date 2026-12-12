# AkınTech — Software & E-Commerce Agency Platform with Browser LocalDB & Admin Panel

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

> Multi-page software & digital agency showcase featuring a zero-backend **LocalStorage database engine (`js/db.js`)**, full **CRUD Admin Dashboard**, **interactive budget calculator**, **client quote inbox**, and **ROI case study views**.

---

## Highlights

- **Browser LocalDB Engine (`js/db.js`)** — Persistent client-side storage managing portfolio projects, incoming contact inquiries, and JSON backup/restore.
- **Full CRUD Admin Dashboard (`admin.html`)** — Add, edit, and delete portfolio projects (syncing immediately with `projeler.html` and `proje-detay.html`), track quote statuses (`Yeni` -> `İnceleniyor` -> `Teklif İletildi`), and export/import JSON snapshots.
- **Dynamic Case Study Page (`proje-detay.html`)** — Query-parameter driven (`?id=...`) breakdown with challenge, engineering solution, tech stack tags, and KPI results.
- **Interactive Pricing & Budget Calculator (`fiyatlandirma.html`)** — Transparent package comparison and real-time project estimate calculator.

## Pages

- `index.html` — Agency landing page & interactive estimator
- `hizmetler.html` — Web, e-commerce & mobile service pillars
- `fiyatlandirma.html` — Package tiers & budget calculator
- `projeler.html` — Filterable dynamic portfolio showcase
- `proje-detay.html` — Detailed case study view
- `iletisim.html` — Quote request form connected to Admin Inbox
- `admin.html` — Portfolio & inquiry management panel

---

## Run Locally

Open `index.html` with **VS Code Live Server** or any static web server (no build step required).

## Author

**Fatih Akın** · [GitHub](https://github.com/FatihAkin759)
