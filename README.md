# Jesse Achiles Sanguir — Portfolio

A responsive personal portfolio built with plain HTML, CSS, and JavaScript.

## Structure

```
index.html        Page markup
style.css          Base styles, layout, and the tech-logo marquee
responsive.css     Breakpoints for tablet / phone / small phone
script.js          Mobile nav, scroll-fade-in, active-link highlight, back-to-top, loader
assets/
  icons/           Favicon, logo, misc icons
  images/          Profile photo and project screenshots
```

## Running locally

No build step needed — it's static HTML/CSS/JS. Open `index.html` directly in
a browser, or serve it locally:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Deploying to Vercel

1. Push this folder to a GitHub repo.
2. Import the repo in Vercel.
3. Framework preset: **Other** (static site). No build command needed —
   Vercel will serve the files as-is.

## To-do before publishing

- `assets/images/library-system.png` and `student-system.png` are currently
  empty placeholder files — replace them with real screenshots (the site
  will show a "Add a screenshot" placeholder card until you do).
- The `GitHub` / `Live Demo` links on the project cards are still `#` —
  point them at your actual repos/deployed links.
