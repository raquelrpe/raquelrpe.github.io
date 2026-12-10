# raquelrpe.github.io

Portfolio of Raquel Riquelme Pérez, UX/UI Designer. Live at **https://raquelrpe.github.io** (English) and **https://raquelrpe.github.io/es/** (Spanish).

Plain HTML and CSS: no build step, no framework. What you see in the files is what GitHub Pages serves.

## What's where

| Path | What it is |
|---|---|
| `index.html`, `deposit-on-games.html`, `stayers-club.html`, `registration.html`, `iberia.html` | English pages |
| `es/` | Spanish pages, same file names |
| `css/tokens.css` | Design tokens from Figma: colours, spacing, radii, font. Change a value here and it changes everywhere |
| `css/site.css` | Type styles, layout and components |
| `js/site.js` | Video pause/play buttons and the collapsing "On this page" menu. The site works without it |
| `assets/img/<page>/` | Images, exported from Figma at 1× (`name.webp`) and 2× (`name@2x.webp`). Spanish-only versions sit in `assets/img/<page>/es/` |
| `assets/video/` | Iberia "Final design" videos |
| `assets/fonts/` | Inter (variable), self-hosted. Licence in `OFL.txt` |
| `cv/` | CV PDFs in English and Spanish, exported from the Figma "CV" page |
| `content/en/`, `content/es/` | All page text as Markdown, for copying into applications or reviewing wording |
| `docs/` | Design system (type, colour, spacing, grid, captions) and the Spanish glossary |
| `source/figma-exports/` | Full-size PNG exports of every image, before compression |

### Design source

The Figma file is the design source. It lives in Raquel's personal Figma account, with a `.fig` backup in her personal cloud storage. It is not in this repo: at over 500 MB it is above GitHub's 100 MB file limit.

## Edit the site

1. **Clone** (once per laptop):
   ```
   git clone https://github.com/raquelrpe/raquelrpe.github.io.git
   ```
2. **Open the folder in VS Code**: File → Open Folder.
3. **Edit** the HTML or CSS. Text is plain HTML, so search for the sentence you want to change (Ctrl/Cmd + Shift + F) and edit it. Remember to change both the English page and the Spanish page in `es/`.
4. **Preview**: install the VS Code extension "Live Server", right-click `index.html` → "Open with Live Server". Or, in a terminal in the folder: `python3 -m http.server` and open http://localhost:8000.
5. **Commit and push**: in VS Code's Source Control panel, write a short message, Commit, then Sync/Push. Or in a terminal:
   ```
   git add .
   git commit -m "Update Iberia results wording"
   git push
   ```
6. **Live in about a minute.** GitHub Pages rebuilds automatically on every push to `main`. Check progress under the repo's **Actions** tab.

### First-time GitHub Pages setup

Repo → **Settings → Pages** → Source: "Deploy from a branch" → Branch: `main`, folder `/ (root)` → Save.

## How the pages are built

Class names mirror Figma so it's easy to go back and forth:

- `.stack` is a vertical auto layout, `.row` a horizontal one. The gap is set on the element: `style="--gap:var(--space-24)"`.
- `.fill` = "Fill container". `.fixed` with `--w:532px` = fixed width (it still shrinks on small screens).
- Rows stack vertically below 900px wide unless they have `.keep`.
- Text classes match the Figma text styles: `.h1`, `.h2`, `.lead`, `.body`, `.caption`, `.big-stat` and so on (see `docs/design-system.md`).
- Heading levels follow the page outline (one `h1` per page), so a style and a tag don't always match: a Card title can be an `h3` or a `p`.

### Images

Export from Figma at 1× and 2×, convert to WebP (e.g. https://squoosh.app), and add both:

```html
<img src="assets/img/iberia/persona.webp"
     srcset="assets/img/iberia/persona.webp 1x, assets/img/iberia/persona@2x.webp 2x"
     width="1096" height="744" alt="Describe what the image shows" loading="lazy">
```

Keep `width` and `height` (they stop the page jumping while images load) and always write `alt` text in the page's language. Use `alt=""` only when the text next to the image already says the same thing.

### Videos

Iberia's "Final design" videos autoplay muted and loop, with a visible pause button. People who turn on "reduce motion" get them paused. Keep each file small (under 1 MB): export at the size shown, H.264 MP4.

### Updating the CV

Edit the CV in Figma (page "CV"), export each frame as PDF and replace the files in `cv/` with the same names, so the links keep working.

### Adding a case study

Copy an existing case study page (and its Spanish version), change the text and images, then add a row to the "Case studies" list on both homepages and update the "Previous project / Next project" links.

## Accessibility checklist

- One `h1` per page; headings in order.
- Every image has `alt` text, or `alt=""` if it's decorative.
- Links that open a new tab say so to screen readers and show ↗.
- Check colour contrast for any new colour (the tokens already pass).
- Test with the keyboard: Tab through the page, the focus ring should always be visible.
