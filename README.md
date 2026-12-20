# Sutra.ai · React prototype

A working React version of the **Sutra.ai MVP**, an AI personal style curator I designed as freelance product designer (Jan–Sep 2025). It recreates the main screens from my designs in code, so the flow can be clicked through on a phone or a laptop.

**Designed and built by Lalitha Akshaya Sankar** · [Portfolio case study](https://lalithaakshaya-portfolio.netlify.app/#sutra)

## What you can do

| Screen | Interactions |
|---|---|
| Splash | Moves on by itself, or tap to skip |
| Sign in | Email and password checks with inline errors · Remember me · Google and Apple sign-in |
| Home | Curated "Spring Essentials" collection · search by occasion or style · occasion chips filter the collections |
| Collection | Save pieces with the heart · add to bag (the bag count updates in the top bar) |
| Creators | Featured creator, the 10% commission offer, and an apply button |
| Saved | Your saved pieces; remove one with the heart, or add it to your bag |
| Profile | Edit your details (Save is enabled only after a change) · menu · sign out |

## Design decisions in the code

- **Outfit-first, not SKU-first.** Home leads with a curated collection and occasions (Wedding Guest, Office, Brunch, Date Night), because research showed people shop for moments, not single pieces.
- **One calm, editorial look.** Cream and brown, Playfair Display for headings and Inter for text, with generous spacing instead of dense product grids.
- **Clear feedback.** Every action (save, add to bag, save changes) confirms itself with a short message, and buttons only become active when they can do something.
- **Accessible by default.** Real buttons and form labels, visible focus outlines, `aria-pressed` on toggles, and reduced motion respected.

## Run it locally

```bash
npm install
npm run dev
```

Build for production with `npm run build`; the output goes to `dist/`.

## Publish on GitHub Pages

This repo includes `.github/workflows/deploy.yml`. In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. Every push to `main` then builds and publishes the site.

## Project structure

```
src/
  App.jsx              screen flow and app state (saved items, bag, profile)
  data.js              products, occasions and the featured collection
  components/          phone frame, top bar, tab bar, product card, icons, toast
  screens/             Splash, SignIn, Home, Collection, Creators, Saved, Profile
public/img/            product photos and logo
```

## Notes

- This is a design prototype: products, prices and the creator are the ones shown in the MVP designs; nothing is sold and no data leaves the browser.
- Product photos are low-resolution crops from the design mockups. Swap in the originals in `public/img/` for sharper images.
- Icons are adapted from [Lucide](https://lucide.dev) (ISC licence).
