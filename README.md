# Saraswati Puja @ IIT Bombay — website

React + Vite site for সরস্বতী পূজা @IITB. Design language: **Basanti & Lal-paar** — basanti yellow,
a red saree-border band, white alpana, and hand-drawn hansa, white lotus, palash and doyat-kolom motifs.

## Run it

```bash
npm install
npm run dev          # local dev server at http://localhost:5173
npm run build        # production build in dist/ — upload this folder to any static host
npm run build:single # one self-contained index.html in dist-single/ (handy for sharing a preview)
```

Needs Node 18 or newer.

## Updating content

Almost everything lives in **`src/data/site.js`**: dates, countdown target, announcements, schedule,
magazine editions, team lists, gallery years, form links, UPI ID, contacts. Edit that file and rebuild;
the pages pick the changes up automatically.

- **Announcements** — add an object to `announcements`. `status` is `open`, `soon` or `past`;
  open items with a `link` also power the hero button and header "Register" button.
- **Schedule** — fill in `time` for each item in `schedule.days` once timings are fixed.
- **Gallery photos** — put images in `public/photos/2026/…` and list them:
  `photos: [{ src: './photos/2026/anjali.jpg', alt: 'Pushpanjali on puja morning' }]`.
  A year with photos shows a grid with a lightbox; a year without shows its shared-folder link.
- **Team** — edit `currentTeam`; move this year's team into `pastTeams` next year.

## Logo

The committee seal is `src/assets/logo-mask.png`, a transparent mask. On the site it is drawn with
the `<Logo color="…" />` component, so it can take any colour: red in the header, white in the footer
and on the Teams page, red inside the white circle at the centre of the hero alpana. To change the logo,
replace that file with a transparent PNG of the new one. Ready-made red, white and ink PNGs of the seal,
for posters and social media, are in `brand/`.

## Pages

Home · Schedule · Magazine · Gallery · Announcements · Teams · Alumni Connect · Venue.
Pages use hash addresses (`/#schedule`, `/#gallery`), so the build works on GitHub Pages, Netlify,
Vercel or IITB web space with no server configuration. There is no login.

## Deploying

- **Netlify / Vercel**: build command `npm run build`, publish directory `dist`.
- **GitHub Pages**: run `npm run build` and publish `dist/` (for example with the `gh-pages` branch).
- **Custom domain**: point `saraswatipujaiitb.com` at the host you choose.

## Files

```
src/
  data/site.js          all content
  styles.css            design tokens (light + dark), layout
  assets/*.svg          alpana, hansa, lotus, palash, lal-paar border, doyat-kolom
  assets/logo-mask.png  committee seal (transparent mask)
  components/           Header, Footer, shared blocks (announcement rows, UPI box, venue sketch)
  pages/                one file per page
```
