# The Developer’s Gazette — Chirag Raut

A responsive personal portfolio showcasing AI/ML research, backend engineering, mobile apps, education and experience. Built with HTML5, CSS3 and modular vanilla JavaScript, with no framework, package installation or build step.

## Project structure

```text
Chirag_Portfolio/
├── index.html
├── 404.html
├── assets/
│   ├── css/
│   │   ├── variables.css
│   │   ├── base.css
│   │   ├── background.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   ├── animations.css
│   │   ├── responsive.css
│   │   ├── editorial.css
│   │   └── 404.css
│   ├── js/
│   │   ├── main.js
│   │   ├── projects.js
│   │   ├── theme.js
│   │   ├── animations.js
│   │   ├── navigation.js
│   │   ├── modal.js
│   │   ├── command-palette.js
│   │   ├── github.js
│   │   ├── contact.js
│   │   └── date.js
│   ├── data/
│   │   └── projects.json
│   └── images/
│       ├── favicon.svg
│       └── chirag.jpg            # Move your existing image here
├── .gitignore
├── .nojekyll
├── robots.txt
├── sitemap.xml
└── README.md
```

## Run locally

Start a static server from inside the project directory:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). VS Code Live Server is also suitable.

The site uses ES modules and fetches a local JSON file, so use a local HTTP server rather than opening `index.html` directly through `file://`.

## Features

- Newspaper-inspired Gazette layout and responsive presentation.
- Persistent light/dark theme, animated introduction, progress indicators and scroll effects.
- Featured projects loaded from JSON, category filters and detailed architecture dialogs.
- Live demos, repository links and Maskify APK release download.
- Searchable command palette (Ctrl/Cmd+K or /).
- Dynamic list of public GitHub repositories, with a fallback if the API is unavailable.
- India Standard Time edition date and contact-email copy button.

## Maintain the portfolio

| Change | Edit |
| --- | --- |
| Featured projects, metrics, pipeline, repository and live links | `assets/data/projects.json` |
| Project markup and filters | `assets/js/projects.js` |
| Skills, education, experience, resume links and social links | `index.html` |
| Gazette layout, colors and typography overrides | `assets/css/editorial.css` |
| Base theme tokens | `assets/css/variables.css` |
| Mobile breakpoints | `assets/css/responsive.css` (baseline) and `editorial.css` (Gazette overrides) |
| Theme switching | `assets/js/theme.js` |
| GitHub feed | `assets/js/github.js` |
| Dialog and launcher | `assets/js/modal.js` and `command-palette.js` |

Project data uses `cat: "ml"` or `cat: "be"` for filters. Each record includes a title, subtitle, badge, repository, bullets, tags and an `arch` object containing an overview, pipeline steps, highlights and modules. Optional `live`, `apk` and `metrics` fields enable links and metric cards. Use valid JSON and copy an existing record as a starting point.

CSS links in `index.html` are ordered deliberately. Keep `editorial.css` last so the original Gazette overrides continue to take precedence.

## Migrating the existing GitHub Pages repository

1. Clone or open the existing `Chirag_Portfolio` repository.
2. Copy the **contents** of this folder into the repository root; don't create another nested project folder.
3. Move the existing `chirag.jpg` to `assets/images/chirag.jpg`. The photo wasn't included in the supplied HTML file; the application also supports the old root-level photo path during migration.
4. Preview locally, especially the image and all project links.
5. Check that your GitHub Pages URL matches the default assumed in `sitemap.xml`: `https://chiragraut45.github.io/Chirag_Portfolio/`. If using a different site URL, update the sitemap and the two absolute project-base paths in `404.html`. The primary page uses relative asset paths, so it supports hosting at a subpath.

```bash
git status
git add .
git commit -m "Refactor portfolio into modular frontend architecture"
git push origin main
```

Keep the existing GitHub Pages publishing settings (main branch, root folder, if that is the existing setup). The `.nojekyll` marker is retained. GitHub's project-level `robots.txt` is included for portability; crawlers on a shared Pages hostname may use the host-root robots policy instead.

## Technology stack

HTML5 · CSS3 · JavaScript ES modules · JSON · GitHub REST API · GitHub Pages

Built and maintained by Chirag Raut.
