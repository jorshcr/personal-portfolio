# Personal portfolio

A static portfolio published with GitHub Pages. It uses plain HTML, CSS, and JavaScript and has no build step.

## Preview locally

From this folder, run the command below, then open http://localhost:8000/ in your browser. On Windows, use `py` in place of `python` if needed.

```powershell
python -m http.server 8000
```

The local server lets the background and page navigation load the same way they do on GitHub Pages. Press Ctrl+C to stop it.

## Where to make changes

| Change | File or folder |
| --- | --- |
| Introduction, project list, skills, and project links | `index.html` |
| More page | `more-about-me.html` |
| Individual project write-ups | `project-*.html` |
| Fonts, type sizes, and shared colors | `assets/css/design.css` and `assets/fonts/` |
| Layout and project styling | `assets/css/` |
| Project gallery media, order, and captions | `assets/js/gallery.js` and `assets/` |
| Slide viewer and presentation PDF | `unit-slide-deck.html` and `assets/unit-slides/` |
| Third-party code and attribution | `assets/vendor/` |
| Layout comparisons and draft editors | `previews/` |
| Earlier styles, editor scripts, and screenshots | `previews/archive/` |

`projects.html` redirects older links to Home. Use relative internal links so the site also works at a repository URL such as `username.github.io/repository/`.

## Publish on GitHub Pages

GitHub Pages deploys from the root of `gh-pages`. The working files are on `main`. Publish the public pages and the assets they use, with `.nojekyll` at the root. Leave design experiments in `previews/` on the working branch.

After publishing, open Home and More, expand a project, open and close a gallery using the keyboard, and follow a project link. Check the published page with the [W3C validator](https://validator.w3.org/) and [PageSpeed Insights](https://pagespeed.web.dev/).
