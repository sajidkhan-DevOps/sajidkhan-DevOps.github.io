# sajidkhan-devops.github.io

[![site-check](https://github.com/sajidkhan-DevOps/sajidkhan-DevOps.github.io/actions/workflows/site-check.yml/badge.svg)](https://github.com/sajidkhan-DevOps/sajidkhan-DevOps.github.io/actions/workflows/site-check.yml)

My portfolio: **https://sajidkhan-devops.github.io**

![Preview](og.png)

## What's on it

- **Hero terminal** that replays a real HungryKart release (`git pull` → `docker compose up -d --build` → firewall check)
- **Animated CI/CD pipeline** showing the commit → test → security scan → build → approval → deploy flow my repos use
- **Projects** with **live GitHub Actions badges**, so a visitor can see the pipelines pass
- **Live GitHub feed** loaded from the GitHub API on each visit
- Experience timeline styled as `git log`, stack, and contact

## How it's built

| | |
|---|---|
| Stack | Plain HTML, CSS and JavaScript. No framework, no build step |
| Hosting | GitHub Pages from `main` |
| Animation | Canvas network background, IntersectionObserver reveals, CSS keyframes |
| Accessibility | Respects `prefers-reduced-motion`, keyboard focus styles, skip link, semantic landmarks |
| SEO | Open Graph image, JSON-LD `Person` schema, canonical URL, custom 404 |
| CI | `site-check` workflow: HTML validation, JS syntax check, broken local link check on every push |

## Edit content

All projects, skills and experience are data arrays at the top of [`script.js`](script.js). Change them and the page re-renders.

```bash
python3 -m http.server 8080   # preview at http://localhost:8080
```

---
**Sajid Khan** · DevOps & Cloud Engineer · [LinkedIn](https://www.linkedin.com/in/sajid-khan-524542396) · [GitHub](https://github.com/sajidkhan-DevOps)
