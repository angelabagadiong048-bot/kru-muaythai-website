# Kru Muay Thai — Website

Static website for Kru Muay Thai Gym, 21/5 Soi Ta-iad, Chalong, Mueang Phuket 83130, Thailand.

Plain HTML and CSS. No build step, no framework, no dependencies.

---

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `krus.html` | The Krus |
| `training.html` | Classes, schedule, prices |
| `fight-camps.html` | Fight pathway, fight camps, team camps |
| `reviews.html` | Reviews |
| `story.html` | Our story |
| `contact.html` | Contact, address, hours, FAQ |

---

## How editing works

The working copy lives in Google Drive:

```
.../Clients/Kru Muay Thai Gym/05 Build/
```

`assets/css/style.css` and `assets/js/main.js` are the **single source of truth**. Each page has that CSS and JS stamped inline between `<!--CSS_START-->` / `<!--CSS_END-->` markers, so every page renders on its own without a server.

After editing the CSS or JS, run `./build.sh` in the Drive folder. It re-stamps every page and syncs to the local preview mirror. Then copy the result here and commit.

**Do not hand-edit the `<style>` or `<script>` blocks inside the HTML files.** They are generated and will be overwritten.

---

## Local preview

```bash
cd ~/Sites/kru-muay-thai
python3 -m http.server 8899
```

Then open http://127.0.0.1:8899

Add `?static` to any URL (e.g. `index.html?static`) to disable scroll animations and show all content immediately. Useful for screenshots and reviewing full pages.

---

## Deployment

Pushed to GitHub, deployed by Vercel. Every push to `main` redeploys automatically.

No build command and no output directory — Vercel serves the repo root as static files.

---

## Design system

- **Colours** — ink `#1D1D1E`, deep red `#620A1A`, strike red `#A31E21`, gold `#C6953F`, greige `#C4B8AB`, cream `#E9E3D6`, paper `#F9F7F5`
- **Type** — Anton (display), Fraunces (story), Inter (interface), Noto Sans Thai
- **Gold is ceremonial only.** It marks Kru names, the Rajadamnern title, the history section and Thai script. Nothing else. If gold spreads, it stops meaning anything.
- **The site is light, not dark.** Cream is the main background. Dark sections are used deliberately, as chapters.

---

## Copy rules

Written for readers whose first language is not English, and to translate cleanly into Thai.

No metaphors, similes or idioms. Short sentences. One idea per sentence. Plain words.

Full rules: `02 Positioning/voice-rules.md` in the Drive folder.

---

## Still to do

- [ ] Replace image placeholders — every slot is labelled with an ID (`IMG-01`, `KRU-01`) and a description. Full list in `IMAGES.md` in the Drive folder.
- [ ] Kru bios for Yai, Lai, Jack, Van and Fino (currently lorem ipsum)
- [ ] Fill the 12 review slots on `reviews.html`
- [ ] Real Google rating and review count on `reviews.html`
- [ ] Fight camp and team camp prices
- [ ] LINE ID in the footer of every page
- [ ] Convert the two `.MOV` clips to `.mp4` for the homepage hero video
- [ ] Favicon
- [ ] Thai translation (the site is structured for it)
