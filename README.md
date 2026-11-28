# pairher.com

The PairHer website: a plain static site (no build step), hosted on Cloudflare Pages.
Every push to `main` goes live automatically.

- `index.html` — home page; `privacy.html`, `terms.html` — policies; `404.html`
- `assets/` — styles, script, self-hosted fonts (SIL Open Font License), images
- `config.js` — Supabase URL and **publishable** key for the waitlist form (public by design)
- `_headers` — security headers for Cloudflare Pages

App screenshots in `assets/img/screen-*.webp` are taken from the real app with example members.
The waitlist is saved in the PairHer database (`public.waitlist`, migration 0048 in the app repo).
