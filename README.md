# Sajid Khan — DevOps & Cloud Engineer Portfolio

A single-page, dark "terminal/CI-CD pipeline" themed portfolio. Pure HTML/CSS/JS —
no build step, no dependencies. Works anywhere static files are served.

## Files
```
index.html   → structure
style.css    → design system (all colors/fonts as CSS variables at the top)
script.js    → terminal typing animation, project/skills data, scroll-spy nav
assets/Sajid_Khan_Resume.pdf → downloadable résumé (linked from the site)
```

## Preview locally
Open `index.html` directly in any browser — double-click it, or run:
```bash
python3 -m http.server 8080
```
then visit `http://localhost:8080`.

## Deploy to GitHub Pages (free hosting)
1. Create a new repo on GitHub, e.g. `sajidkhan-DevOps.github.io`
   (naming it exactly `<username>.github.io` makes it live at the root URL).
2. Push these files to the repo's `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Add portfolio site"
   git branch -M main
   git remote add origin https://github.com/sajidkhan-DevOps/sajidkhan-DevOps.github.io.git
   git push -u origin main
   ```
3. On GitHub: Settings → Pages → Source → select `main` branch, `/root` folder → Save.
4. Site goes live in ~1 minute at `https://sajidkhan-DevOps.github.io`.

If you'd rather keep it as a regular repo (e.g. `portfolio`), the URL will instead be
`https://sajidkhan-DevOps.github.io/portfolio/`.

## Editing content
All text content — projects, skills, experience — lives as data objects at the top of
`script.js`. Update the arrays there; the page re-renders from that data automatically.
