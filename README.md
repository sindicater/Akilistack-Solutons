# Akilistack Solutions — Company Website

**Smart Thinking, Secure Solutions.**

A static company website for Akilistack Solutions — a solution builder for software, networks, cybersecurity and workflow systems in Nairobi, Kenya.

- **Frontend:** Svelte + Vite, styled with Tailwind CSS and Font Awesome.
- **Contact:** The contact form opens the visitor's email app with a prepared message. No application server is required.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

## Build for production

```bash
cd frontend
npm run build
npm run preview
```

`npm run build` also trims Font Awesome to the icons in use, draws every page into its HTML (so it shows at once and search engines can read it), and writes the security headers, sitemap and `404.html`.

## Put it online (Cloudflare Pages)

```bash
cd frontend
npm run deploy
```

If the site moves to its own domain, build with `SITE_URL=https://your-domain npm run deploy` so link previews and the sitemap use it.

## Presenting

- **Ctrl K** (⌘K on a Mac) jumps to any page, section or contact option.
- On service pages: **→** next card, **←** back, **S** shuffle, **P** play by itself, **1–5** pick a deck, **M** sound.

## Branding

- Navy `#0B2545` · Teal `#13A89E` · Slate `#5B6B7F`
- Logos: `frontend/public/logo.png` and `logo-white.png`
- Font: Inter (Google Fonts)
