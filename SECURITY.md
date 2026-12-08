# Security policy & hardening notes

This is a personal static website hosted on GitHub Pages. It has no
server-side code, no database, no accounts, and no secrets — which is the
strongest starting point a website can have.

## How the site is hardened

1. **Static-only architecture**
   - GitHub Pages serves plain files over HTTPS. There is no backend to
     breach, no database to dump, and no server code executing user input.
   - The contact form deliberately does **not** POST anywhere. It validates
     input in the browser and opens the visitor's own mail app (`mailto:`).
     No message content is stored by this site.

2. **Content Security Policy (CSP)**
   - `index.html` and `404.html` send a strict CSP meta tag:
     `default-src 'self'` with scripts, styles, fonts, and connections limited
     to the same origin, `object-src 'none'`, and `base-uri 'self'`.
   - There are **no inline `<script>` or `style` blocks/handlers**, so the CSP
     needs no `'unsafe-inline'` exceptions. Even if text were injected into the
     page, it could not execute as script.

3. **Zero third-party dependencies**
   - No CDNs, no webfonts, no analytics, no trackers, no npm packages.
   - Nothing is loaded from anyone else's server, so there is no supply-chain
     attack surface and no third-party script can change under us.

4. **Safe DOM handling**
   - All user-generated text (form fields, captions) is inserted with
     `textContent`, never `innerHTML` — preventing XSS through the form or
     gallery captions.

5. **Browser hardening headers (meta-delivered)**
   - `X-Content-Type-Options: nosniff` — stops MIME-sniffing of uploaded files.
   - `Referrer-Policy: strict-origin-when-cross-origin` — limits referrer leakage.
   - Note: GitHub Pages does not allow custom response headers, so any header
     that cannot be expressed in a `<meta>` tag (e.g. HSTS) is provided
     automatically by GitHub's HTTPS front-end instead.

6. **Repository hygiene**
   - `.gitignore` excludes local/editor/OS files and any future env files.
   - **Never commit secrets** (passwords, API keys, tokens) to this repo — it is
     public. If a backend is added later, keys must live in the host's secret
     manager, never in source.

7. **HTTPS everywhere**
   - GitHub Pages enforces HTTPS for `*.github.io` sites.

## If you outgrow static hosting

Upgrade paths that keep this security posture (add only what you need):
- Contact-form storage / newsletter → a forms service or serverless endpoint with spam checks (honeypot + rate limits).
- Logins / comments / database → a managed backend such as Supabase or Firebase, with server-side validation and row-level security. Always validate on the server — browser checks are UX, not security.

## Reporting an issue

This is a personal site. If you spot a security problem, please open an issue
on the repository (without posting exploit details publicly) or contact the
site owner directly.
