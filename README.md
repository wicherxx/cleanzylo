# Zylo Facility Solutions — Website

Premium, Apple-style static website for **Zylo Facility Solutions**, a ZyloGlobal (Pvt) Ltd company.

## Structure
```
zyloweb/
├── index.html          Home page (hero, services, why-us, stats, testimonial, CTA)
├── about.html           About page (story, values, timeline, gallery)
├── contact.html         Contact page (contact cards, map, quote form)
├── assets/
│   ├── css/style.css    Full design system (navy/gold brand tokens)
│   ├── js/main.js       Nav toggle, scroll header, reveal animations, form UX
│   └── images/          Logo + brand photography
└── README.md
```

## Brand
- **Colours:** Deep navy (`#0a1a30`) + gold (`#c9982e` / `#dcb54f`) on warm off-white (`#fbfaf7`).
- **Type:** Manrope (display/headlines) + Inter (body/UI).
- **Signature motif:** the zig-zag "Z" divider echoing the Zylo logo mark.

## Contact details used on the site
- Phone: 076 979 3594 / 077 802 3594
- Email: zyloglobal.com@gmail.com
- Facebook: https://www.facebook.com/share/1EiZ2YLwmR/?mibextid=wwXIfr

## How to use
Open `index.html` in any browser — no build step required. To deploy, upload the whole `zyloweb` folder to any static host (Netlify, Vercel, GitHub Pages, or your own server) and point your domain (e.g. zyloglobal.com) at it.

To use this as a real GitHub repository:
```bash
cd zyloweb
git init
git add .
git commit -m "Initial Zylo Facility Solutions website"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
