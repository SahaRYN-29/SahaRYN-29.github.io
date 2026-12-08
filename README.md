# Daffa Alfarizy — Personal Website

A vibrant, playful, interactive personal website built with plain HTML, CSS, and JavaScript — and hosted **free** on GitHub Pages.

## ✦ Features

- **Interactive landing animation** — animated gradient hero, floating shapes with mouse/touch parallax, a confetti burst when you click/tap the banner, and a typing effect. Respects `prefers-reduced-motion`.
- **Photos gallery** — click any photo for a full lightbox (keyboard: ← → Esc). Placeholders live in `photos/` ready to be replaced with real photos.
- **Interactive sections** — mobile menu, scroll-reveal animations, animated skill bars, animated counters, project category filtering, validated contact form, toast notifications.
- **Security-hardened for a static site** — see [SECURITY.md](SECURITY.md).

## 🚀 Hosting (free): GitHub Pages

This site is a static site, served by GitHub Pages from a public repository: `https://<username>.github.io/` — free for public repos, with automatic HTTPS.

> Note: GitHub Pages hosts static files only (HTML/CSS/JS/images). It cannot run a server database or login backend. If Daffa later needs accounts, comments, or a stored database, the upgrade path is a small backend (e.g. Supabase/Firebase/Vercel functions) while keeping this same frontend.

## 📁 Project structure

```
.
├── index.html          # Main page (EDIT ME comments mark customisable spots)
├── 404.html            # Friendly not-found page
├── favicon.svg
├── css/
│   └── styles.css      # All styles (no external fonts/CDNs)
├── js/
│   ├── hero-animation.js  # Parallax + confetti burst landing animation
│   └── main.js            # Nav, typing, reveals, filters, lightbox, form
├── photos/
│   ├── photo-1.svg … photo-4.svg   # Placeholder photos — replace with yours
│   └── README.md
├── SECURITY.md
└── README.md
```

## 🛠️ Run locally

Option A — just open `index.html` in a browser.

Option B — local dev server:

```bash
# Python
python -m http.server 8000
# then visit http://localhost:8000

# or Node
npx serve .
```

## ✏️ Make it yours (checklist before publishing)

1. **Photos:** drop real photos into `photos/` (see `photos/README.md`).
2. **Contact email:** set `CONTACT_EMAIL` at the top of `js/main.js`.
3. **Social links:** replace the `href="#"` values in `index.html` with real GitHub / Instagram / LinkedIn URLs.
4. **Bio, skills, projects:** edit the `EDIT ME` sections in `index.html`.

## 📤 Publish to GitHub Pages

```bash
gh auth login                                   # one-time: sign in to GitHub
gh repo create <username>.github.io --public --source=. --push
# then enable Pages: repo Settings → Pages → Deploy from branch → main / (root)
# or via CLI after creation:
gh api repos/<username>/<username>.github.io/pages -X POST -f "build_type=legacy" -f "source[branch]=main" -f "source[path]=/"
```

Your site then lives at `https://<username>.github.io/`.
