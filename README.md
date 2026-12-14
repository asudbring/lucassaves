# Lucas Saves! — Official Website

Modern, desktop- and mobile-friendly website for **Lucas Frey (`#95`)**, built from `www.lucassaves.com` using **Option 3 (The Crease — Modern Varsity Bento)** at the repository root.

## Repository Layout

- `index.html`, `style.css`, `app.js` — Production website (Option 3: The Crease)
- `data/site-data.js` — Single source of truth for all site content (stats, 33-game schedule, awards, 9-team history, goalie gear guide, bio, DAWG Nation charity info, and contact details)
- `assets/images/` — Locally hosted photos and team logos
- `docs/LucasSaves-Runbook.pdf` (source: `docs/runbook.html`) — Step-by-step Owner Setup & Maintenance Runbook for forking this repo, keeping the live website/domain/email at Wix, replacing the old Wix site using the GitHub fork, and updating content going forward
- `docs/wix-custom-code-snippet.html` — Ready-to-copy Wix Custom Code snippet for Method A
- `archive/` — Archived design concepts (`option-1`, `option-2`, and the original `showcase` selector)

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Quick Content Updates

Routine updates (stats, schedule games, awards, teams, bio, gear, links) can be made either by asking **Google Antigravity** (`https://antigravity.google/download`) in plain English on your cloned fork, or by editing **`data/site-data.js`** directly on GitHub using the pencil (**Edit this file**) button. See **`docs/LucasSaves-Runbook.pdf`** for full step-by-step setup, Antigravity + GitHub connection instructions, and copy-paste templates.
