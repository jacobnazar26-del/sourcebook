# Sourcebook

**Every brand’s content. Everywhere it’s used. Always current.**

Sourcebook is one place where brands share approved photos, videos, logos and specs with
every store, showroom, real estate marketer and creator that promotes them. Businesses
request access in one click, organize files into Project Kits, and stay synced: when a brand
changes its packaging, colors or logo, everyone’s files update and they get a checklist of
old posts to fix.

Built for *Innovation for Urban Real Estate* (Urban Solutions Studio, Group 2).

## What’s here

| Path | What it is |
|---|---|
| `index.html` | Landing website: problem, how it works, every feature, pricing, urban impact |
| `app/` | The clickable prototype (Pro view and Brand view) |
| `css/magicui.css`, `js/magicui.js` | Vanilla ports of Magic UI components (Marquee, Border Beam, Shimmer Button, Dot Pattern, Animated Beam, Bento Grid layout), the same components listed on 21st.dev |
| `components/magicui/` | The original React/TSX sources, kept for reference, with their MIT license |

Plain HTML, CSS and JavaScript. No build step.

## Prototype screens

Open any of these directly: `app/#discover`, `app/#updates`, `app/#kits`, `app/#requests`,
`app/#following` (Pro view) and `app/#inbox`, `app/#library`, `app/#push`, `app/#insights`
(Brand view). Brands and numbers are sample data; downloads and approvals are simulated.

## Run locally

```bash
npx serve .
```

## Deploy

`.github/workflows/pages.yml` publishes the repository to GitHub Pages on every push to `main`.
One-time setup: make the repository public, then **Settings → Pages → Source: GitHub Actions**.

## Credits

UI components ported from [Magic UI](https://magicui.design) (MIT License).
