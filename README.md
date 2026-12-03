# 3-2-1-reset

A three-day reset for a busy mind — short daily exercises that run entirely in the browser.

**Live site:** [3-2-1-reset.com](https://3-2-1-reset.com)

## What it is

Three days, three themes, about twenty minutes a day:

| Day | Theme | Page |
| --- | --- | --- |
| 1 | Untangle | `day-1.html` |
| 2 | Focus | `day-2.html` |
| 3 | Lift | `day-3.html` |

Around the program there are two smaller extras: a daily tip (`tip.html`) and a short set of focus exercises (`train.html`). `progress.html` shows which days have been completed.

## How it is built

Plain HTML, CSS and vanilla JavaScript. No framework, no build step, no package manager, no analytics.

Progress is stored client-side in `localStorage` — only the "done" ticks for each day. Anything typed into the exercises stays in the page and is never saved or sent anywhere.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | Overview page and entry point |
| `day-1.html` … `day-3.html` | The three daily programs |
| `train.html`, `train.js` | Focus exercises |
| `tip.html`, `tip.js` | Daily tip |
| `progress.html`, `progress.js` | Progress overview, reads and renders the saved ticks |
| `3-2-1-reset.css`, `reset-day.css`, `train.css`, `tip.css`, `progress.css` | Styles, one file per page group |
| `reset-assets/` | Illustrations (WebP) |

## Running it locally

Open `index.html` in a browser, or serve the folder statically:

```sh
python -m http.server 8000
```

then visit <http://localhost:8000>.

## Background

The first version of this project was a prototype generated with an AI tool. It was then rewritten by hand as a static multi-page site, which is what this repository contains: the markup, styles and scripts here were written and organised manually, mostly to understand every line rather than to keep code that merely worked.
