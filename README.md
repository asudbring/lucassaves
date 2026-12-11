# Lucas Saves! — Modern Website Redesign Concepts

Three modern, desktop- and mobile-friendly website redesign options built from the live content of `https://www.lucassaves.com` for Lucas Frey (`#95`).

## Structure

- `index.html` — Concept selector landing page linking to all 3 options
- `option-1/` — **Arena Night** (Dark mode, NHL broadcast scoreboard & tabbed gear locker)
- `option-2/` — **Fresh Ice** (Crisp light editorial recruiting dossier + sticky mobile bottom tab bar)
- `option-3/` — **The Crease** (Warm varsity bento-grid dashboard + trading-card honors + modal gear bag)
- `data/site-data.js` — Shared player bio, stats, awards, 33-game schedule, 9-team history, gear guide, DAWG Nation charity info, and `.ics` calendar export utility
- `assets/images/` — Locally hosted images from `www.lucassaves.com`

## Local Preview

Run a static web server from the repository root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/` on desktop or mobile.

## Promoting the Chosen Option to Root

Once Corey & Lucas choose their favorite option (`option-1`, `option-2`, or `option-3`):

1. Copy the chosen folder's `index.html`, `style.css`, and `app.js` to the repository root (replacing the concept selector `index.html`).
2. Update relative `../assets/` and `../data/` references in the promoted `index.html` and `data/site-data.js` to `./assets/` and `./data/`.
3. Point the `www.lucassaves.com` custom domain in **GitHub Repository Settings → Pages → Custom domain**.
