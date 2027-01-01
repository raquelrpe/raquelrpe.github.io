# Portfolio design system – type, colour, spacing, radii, grid and components (Dec 2026)

Fonts: Inter for everything you read; Bricolage Grotesque (SIL OFL, free) for the name, H1, H2, the homepage hero line and big stats (31 Dec 2026). Line heights sit on a 4px grid. All labels and headers use sentence case: no uppercase, no extra letter-spacing.
The visual reference is the "DS" frame on the Portfolio page in Figma. In code, these tokens live in `css/tokens.css`.

## Text styles (local styles in the Figma file)
| Style | Size / line height | Weight | Tracking | CSS class |
|---|---|---|---|---|
| Heading/H1 | 60/68 | SemiBold | -2% | `.h1` |
| Heading/Hero subtitle | 24/32 | Regular | 0 | `.hero-sub` |
| Heading/H2 | 40/48 | SemiBold | -1.5% | `.h2` |
| Heading/H3 | 28/36 | SemiBold | -1% | `.h3` |
| Heading/H4 | 20/28 | SemiBold | -0.5% | `.h4` |
| Heading/Card title | 24/32 | Medium | 0 | `.card-title` |
| Body/Lead | 22/32 | Regular | 0 | `.lead` |
| Body/Body | 18/28 | Regular | 0 | `.body` |
| Body/Caption | 14/20 | Regular | 0 | `.caption` |
| Data/Big stat | 72/80 | Medium | -2% | `.big-stat` |
| Data/Stat label | 16/24 | Regular | 0 | `.stat-label` |
| Data/Table body | 16/24 | Regular | 0 | `.table-body` |
| Data/Table header | 14/20 | SemiBold, sentence case | 0 | `.table-header` |
| Quote/Key insight | 28/36 | Medium | -1% | `.key-insight` |
| Quote/Participant quote | 24/32 | Italic | 0 | `.quote` |
| Quote/Attribution | 14/20 | Medium | +2% | `.attribution` |
| UI/Eyebrow | 14/20 | Medium, sentence case | 0 | `.eyebrow` |
| UI/Button and link | 16/24 | Medium | 0 | `.ui` |

## Colour (Figma variable collection "Colour")
Always bind fills and strokes to these variables; don't use hard-coded hex values.

| Variable | Value | Use |
|---|---|---|
| text/primary | #1A1A1A | Headings (H1–H4), card titles, big stats, emphasised text |
| text/secondary | #4A4A4A | Body, lead, stat labels, table text, subheadings |
| text/tertiary | #6B6B6B | Captions, date lines, meta labels, hero subtitle |
| text/inverse | #FFFFFF | Text on dark backgrounds, button labels |
| background/page | #FFFFFF | Page background |
| background/card | #F7F8F9 | Cards, media boxes, image backgrounds, top nav (was #F5F6F7; lightened 10 Dec 2026) |
| background/warm | #FBF6F1 | Warm tint (other case studies) |
| background/salmon | #F7EDE2 | Salmon tint (other case studies) |
| background/green | #D7D7C6 | Green tint (other case studies) |
| stroke/default | #E5E5E5 | Dividers, table rules, image outlines |
| stroke/green | #D7D7C6 | Green outline (other case studies) |
| button/primary/default | #1A1A1A (alias of text/primary) | Primary button, resting |
| button/primary/hover | #3A3A3A | Primary button on hover |
| button/primary/pressed | #000000 | Primary button while pressed |

Tote purple (#362237) appears only inside product screens. It is not a portfolio token and is never used for portfolio text.

## Containers: fill, outline or nothing
| Treatment | Tokens | Use for |
|---|---|---|
| Filled card | background/card, radius/container (24), layout/card-padding | Groups of visuals: sets of screens, sketches, wireframes, device mockups, before/after pairs. Featured artefacts (persona, journey map). |
| Outline only | stroke/default 1px inside, radius/card (16), no fill | A single image or diagram placed straight on the page (e.g. Stayers-style comparisons, heatmaps, flow diagrams). Text-only cards such as participant quotes. |
| No container | — | Text: findings, decisions, leads, stats rows, tables. Structure with headings and dividers instead. |

- Cards in a set share one treatment, even if each card holds a single image (e.g. sketch / wireframe / final cards stay filled together).
- Quick test: several visuals that belong together → fill; one image or a quote → outline; text → no container.

## Captions and labels (agreed 10 Dec 2026)
A missing caption should always be a choice, not an oversight.

| Element | Rule | Example |
|---|---|---|
| Figure (image, diagram, video) | Caption only if it adds something the heading and lead don't. Write it as the takeaway (what to notice), not a description of what the image is. | "Gaze followed an F-shaped scan and skipped the dropdown." |
| Figure already explained by the lead above, or paired with a title + body | No caption. The title/body does the job. | Iberia task flow; feature rows; "Return trip / Multi-city trip" |
| Set of images (sketch → wireframe → final) | Short singular label under each: Sketch, Wireframe, Tested design, Final design. A short finding can follow a colon. | "Wireframe: the Deposit button in the top bar was later removed" |
| Set of distinct options (e.g. six sketches) | One descriptive line per option. | Registration sketches |
| Table | No caption. A heading or H4 title goes above the table. | "Methods, and the limit of each" |
| Stats row, quote | No caption. Quotes use Quote/Attribution. | |

- Style: Body/Caption, text/tertiary.
- Position: below the figure, left-aligned, starting at the image's left edge (caption width = image width, height hugs). Never centred.
- Spanish: same rules; labels are Boceto, Wireframe, Diseño testeado, Diseño final.
- Body/Caption is also used for non-caption small text (stat sub-labels, journey-map cells, segment labels); these rules don't apply there.

## Grid
Content area: 1096px. 12 columns × 62px with 32px gutters (layout/grid-gutter). In Figma the grid sits on the case study frame, offset 524px, hidden by default (Ctrl+G to show).

| Layout | Widths | Columns |
|---|---|---|
| Halves | 532 + 532 | 6 + 6 |
| Thirds | 344 × 3 | 4 each |
| Quarters | 250 × 4 | 3 each |
| Label + content | 344 + 720 | 4 + 8 |
| Reading column | 720 | 8 |
| Wide list (e.g. "How might we") | 814 | 9 |

Every column split uses the 32px gutter.

### Responsive grid (agreed 10 Dec 2026)
Figma only defines the desktop grid. Smaller screens use:

| Breakpoint | Columns | Gutter | Side margin | Behaviour |
|---|---|---|---|---|
| Desktop ≥ 1100px | 12 × 62 | 32 | 24 (content centred at 1096) | As in Figma. Between 1100 and 1368px everything scales down evenly. |
| Tablet 600–1099px | 8 | 24 | 32 | Halves (6 + 6) stay side by side as 4 + 4. Thirds and quarters go two per row (4 + 4). Label + content (4 + 8) stacks. Case study side menu becomes a collapsible "On this page". |
| Phone < 600px | 4 | 16 | 20 | Everything stacks. H1 40/48, H2 32/40, H3 24/32, Big stat 56/64. |

Case study pages (agreed 13 Dec 2026): the 12-column content grid is extended by 3 columns on the left, 15 columns in all (1378px). The side menu takes 2 columns (156px), the next column and its two gutters stay empty (126px), and the content takes 12 columns (1096px). The nav and footer use the same 1378px width so their left edge lines up with the side menu. Between 1100 and 1426px everything scales down in the same proportions.

Always horizontal at every size: number badge + text, "label ··· value" rows, meta lines (Tote · Racing · 2024), journey-step chips (they wrap). The Deposit journey map keeps its matrix and scrolls sideways below 1100px.
In code: `--grid-gutter` and `--page-margin` in `css/tokens.css`; row classes `cols-2`, `cols-3`, `cols-4`, `cols-split`, `keep`.

## Spacing (Figma variable collection "Spacing")
Primitives: space-4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 112.

| Token | Value | Use |
|---|---|---|
| layout/section-gap | 112 | Between case-study sections |
| layout/divider-gap | 64 | Blocks within a section, rows split by a divider |
| layout/header-to-content | 40 | Section intro to its content |
| layout/grid-gutter | 32 | Grid gutter and all column gaps |
| layout/card-padding | 32 | Card padding |
| layout/heading-to-lead | 24 | Heading to intro paragraph |
| layout/stack-md | 16 | Text groups in cards, list items, table row padding |
| layout/stack-sm | 8 | Label to value, tight stacks |
| layout/reading-column | 720 | Max width for paragraphs (8 columns) |

## Corner radius (Figma variable collection "Radius")
| Token | Value | Use |
|---|---|---|
| radius/button | 12 | Buttons |
| radius/card | 16 | Images and cards |
| radius/container | 24 | Large containers: media boxes, hero cards, impact card |
| radius/full | 999 | Number badges |

## Components
### Button / Primary
Primary call to action, e.g. "Read case study" on the homepage case study rows.

- Variant property: State = Default, Hover, Pressed
- Text property: Label (UI/Button and link, text/inverse)
- Padding: space-12 top and bottom, space-16 left and right; radius/button
- Fills: button/primary/default, /hover, /pressed
- Prototype: Default changes to Hover on hover (150ms ease-out) and to Pressed on press (100ms); Hover changes to Pressed on press. Both revert automatically.
- Use instances only; don't detach. Change the text through the Label property.

### Language switch
Top-nav language switch, codes "EN | ES". Variants Current=English / Current=Español. Current language is plain text; the other is an underlined link. Each code needs a full accessible name in code. 48px-tall options. Placed 24px left of LinkedIn/CV on every page.

### Design Process (Deposit sketch/wireframe card)
Local component used on EN and ES Deposit only. Caption widths are set in the component (464 under the sketch, 376 under the wireframes) because instances can't override them.

### Availability line (homepage, updated 31 Dec 2026)
Under the intro: an outline location pin (18px, 1.75px stroke, round caps and joins, `--accent`) followed by a short line in Text/Secondary, 16/24. EN "Open to roles in Alicante or fully remote", ES "Disponible para puestos en Alicante o 100% en remoto". The pin replaced the 8px green dot (Raquel, 31 Dec 2026): it describes where she can work, and it matches the stroke style of the site's arrows. It is hidden from screen readers; the words carry the meaning. This is the one meaningful icon allowed by the no-decorative-icons rule.

### Top bar (19 Dec 2026)
- Desktop (≥1100px): name "Raquel Riquelme Pérez" on the left as the home link (18/24 semibold); on the right Projects, About me, Contact, then EN | ES, LinkedIn as a white 44px button (radius 12, 1px border) and CV as a matching white button reading "CV (PDF)" (same height, radius and border); the file size is in the hover note and screen-reader text.
- Phones and tablets (<1100px, with JavaScript): one 68px row. Home icon and Menu (dropdown card, radius 16) on the left; EN | ES, LinkedIn button and "CV (PDF)" (just "CV" below 370px) on the right. Without JavaScript the full bar wraps instead.
- The CV opens in a new tab (no forced download). Keep the PDFs small: rounded path coordinates and recompressed (EN 572 KB, ES 643 KB). Update the size labels in `compile.py` (`cv_size`) if the files change.

### Motion (19 Dec 2026)
All motion respects `prefers-reduced-motion` (off or reduced to an instant change).
1. Fade-up on scroll: cards, How I work steps, number cards, tool tags, case study images and the footer contact block rise 16px and fade in once (400ms ease-out; steps and number cards 80ms apart).
2. Case study card hover (mouse only): picture scales to 1.03 inside its frame and back again on mouse-out, with the same 450ms easing both ways. No dimming and no colour change on the card; the "Read case study" button only changes colour when the pointer is on the button itself.
3. Phone and tablet menu: fades and drops 6px into place (180ms), same on close.
4. Footer Copy button: turns `--status-available` green with a tick that pops in (260ms), back to "Copy" after 2 seconds.

### "On this page" on phones and tablets (19 Dec 2026)
Below 1100px (with JavaScript) the case study section list becomes a slim sticky bar under the top bar: "On this page · <current section>" with a chevron (48px tall, white, bottom border). Tapping it opens the list as a card (radius 16, max 60vh, current section highlighted); it closes on outside tap, Escape or picking a section. Anchors land below both bars. Without JavaScript the original collapsible list shows instead. Desktop keeps the side menu.

## Grid alignment (19 Dec 2026)

Every layout block starts and ends on a column line, at every width.

- **Content area (desktop):** 12 columns in 1096px. Label and text rows are 4 + 8 columns, two-up rows 6 + 6, the player survey 8 + 4. Blocks carry `--span` (how many of the 12 columns they cover), so between 1100 and 1425px, where the case study column narrows, they keep the same columns instead of a fixed pixel width.
- **Page (desktop):** 15 columns across 1378px, the same grid as the case study layout. Footer: heading in columns 1–6, email and links in columns 8–15.
- **Tablet (600–1099px):** 8 columns. Side-by-side pairs are 4 + 4 with the 24px gutter; images stacked under text span 4 columns. Footer from 900px: 3 + 5.
- **Phone (under 600px):** 4 columns. Content images span all 4.
- Internal spacing inside cards (padding, rows within a card) follows the spacing scale, not the column grid.

## Carousel (20 Dec 2026)

Used for the competitor screenshots in Deposit on Games, on phones only (under 600px). Tablet and desktop show the three operators side by side.

- Swipe, scroll with the keyboard (the strip is focusable), or use the arrow buttons, which give a single-tap alternative to swiping (WCAG 2.5.7).
- Slides are 85% wide so the next one peeks in; they snap into place.
- Controls above the strip (so people see it scrolls sideways before reaching the cards, and keyboard users reach them first): "1 of 3" on the left, arrow buttons on the right. Buttons use the secondary style of the LinkedIn and CV buttons, as 48px circles: white, 1px `--stroke-default` border, dark arrow; the border darkens to `--text-tertiary` on hover (mouse only) and when pressed, with a slight shrink. At the ends the button has no border and a pale arrow (`aria-disabled`, so it stays focusable).
- Screen readers hear "carousel", each slide as "2 of 3: William Hill", and the new slide is announced after a button press. No autoplay. Reduced motion turns off the smooth scrolling.

## Spacing rule (23 Dec 2026)
Space between groups is always larger than the space inside a group (Refactoring UI).
- Label to value: 4px (meta block, stats). Heading to its text: 8–12px. Step number to title: 16px.
- Blocks that stack on smaller screens: at least 32px apart (rows stacked below 1100px or 600px).
- A section's intro sits at least as far from its content as the items inside it are from each other (64px on desktop; 48px on phones, where sections are 64px apart).
- Spacing values come from the scale: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 112. Odd values left in buttons and the top bar are there for tap-target sizes.
- Line length: body text and captions stop at 34em (about 70 characters), leads at 32em. Set in site.css, overrides inline widths.

## Dark footer colours (24 Dec 2026)
| Token | Value | Use |
|---|---|---|
| --background-inverse | #1A1A1A | Footer background |
| --text-inverse | #FFFFFF | Headings, email, contact values |
| --text-inverse-secondary | #B3B3B3 | Intro line, labels, footer links, copyright (8.9:1) |
| --stroke-inverse | white at 15% | Every footer divider |
| --fill-inverse-subtle / -hover | white at 12% / 20% | Copy button |

## Header and footer decisions (24 Dec 2026)
- Desktop header 80px (16px above and below). Phones and tablets 68px, with the initials "RRP" (18/24 semibold) instead of a home icon.
- Current page, section and language: bold (600) and dark, no underline. Other items: regular, #6B6B6B.
- CV is the dark primary button; LinkedIn stays white.
- Case studies have no homepage section links in the header; the homepage keeps "Case studies · About me · Contact".
- Footer: no Contact link; bottom-row links start on the email's column line; name first on phones and tablets.


## Type and colour refresh (31 Dec 2026)
Direction chosen by Raquel: "elegant and simple, with something that stands out", subtle personality, greens and natural off-whites, free fonts only.

**Type**
- Display: Bricolage Grotesque, variable (opsz 12–96, wght 200–800), SIL Open Font License: free for web, PDF embedding and commercial use. Files: assets/fonts/BricolageGrotesque-latin.woff2 (87 KB) and -latin-ext.woff2 (30 KB), loaded by unicode-range.
- Used for: the name, .h1, .h2, the homepage hero line (.hero-line, 28/38, Medium), .big-stat (SemiBold, accent colour), CV page name and section labels. Token: --font-display.
- Everything else stays Inter (body, captions, UI, H3/H4, card text). Do not use the display face for running text.

**Colour** (all text pairs pass WCAG AA)
| Token | Value | Contrast | Use |
|---|---|---|---|
| --text-primary | #1F1D1A | 16.3:1 on page | Headings, emphasised text |
| --text-secondary | #514C45 | 8.2:1 | Body, lead, labels |
| --text-tertiary | #6E685F | 5.3:1 page / 4.9:1 card | Captions, dates, meta |
| --background-page | #FCFBF8 | | Page |
| --background-card | #F5F2EA | | Text cards, header, hero band |
| --background-media | #F5F2EA | | Panels behind screenshots and videos. The images' baked-in grey (#F4F6F8) was warmed to this colour on 31 Dec 2026: only the background connected to the image edges changes; device screens are untouched. Iberia images are excluded (their edges are third-party UI). |
| --stroke-default | #E6E1D6 | | Dividers, outlines |
| --accent | #2E5B45 (hover #24493A, pressed #1B372C) | 7.5:1 on page; white on accent 7.8:1 | Primary buttons, CV button, inline links, big stats, focus ring |
| --background-inverse | #22392E | white 12.4:1 | Footer (deep green, 31 Dec 2026); secondary text #B9C7B5 (7.0:1), dividers crudo at 18% |

- Neutrals are warm-tinted, not pure grey. The accent is used sparingly (about 10% of colour on a page).
- Rule: a .bg-card that contains an image or video uses --background-media (now the same warm colour as cards). New screenshot composites should be exported on #F5F2EA, not grey.

**CV PDF**: name and section headings in Bricolage Grotesque 600 (static TrueType instance, opsz 24), warm neutrals, a 2px accent line under the header. Still one page and tagged.

## Mobile header (31 Dec 2026)
- On pages with a menu (homepage, 404), "RRP" plus a chevron is the menu button (aria-label "RRP, menu" / "RRP, menú"). "Home" / "Inicio" is the first item in the menu. This replaces "RRP | Menu", which read as two equal buttons.
- On case studies and the CV page there is no menu, so "RRP" (no chevron) links home. The chevron is what tells the two apart.
- The initials use the display face (Bricolage Grotesque, 20px). The button has equal 8px padding on both sides, with a matching -8px margin so the letters sit on the content edge.

## Analytics (31 Dec 2026)
- GoatCounter (raquelrpe.goatcounter.com): cookie-free, no personal data, no consent banner needed. One script before </body> on every page, added at build time by seo.py.
- Clicks on the CV PDF links are counted as events: cv-pdf-en and cv-pdf-es.
- GoatCounter ignores visits from localhost, so local testing isn't counted. The private Claude preview strips the script.
- Footer note under the copyright: "Cookie-free analytics by GoatCounter" / "Analítica sin cookies con GoatCounter".

## Phone menu on the homepage (31 Dec 2026)
- One marker only: the section you're in gets the card background and aria-current="location". At the top of the page that's Home.
- Home scrolls to the top without reloading. On the 404 pages Home is a plain link to the homepage.
- All four items use the same weight (400, current 500) and are 44px tall, like the case-study section menu.

## About me photo (1 Jan 2027)
- Top of the right-hand column in About me, above Tools, lined up with the heading. 4:5, card corners (--radius-card), --background-media behind it while it loads.
- 312px wide on desktop; 240px on phones and tablets, after the text.
- Files: assets/img/home/raquel-riquelme-480.webp and -800.webp, with metadata removed. Alt "Raquel Riquelme Pérez".

## CV PDF sections (1 Jan 2027)
- No lines between sections: 20px of space above each section (18px above the first), more than any gap inside a section.
- Section headings in Bricolage 19/24, weight 600, clearly above company names (Inter 13.33, 600).
- The header keeps one faint 1px #E6E1D6 line instead of the 2px green one.

## About me tools (1 Jan 2027)
- One plain line at the end of the About text ("Tools I use:" / "Herramientas que uso:"), not a column of tags. The photo has the right-hand column to itself.

## CV PDF type hierarchy (1 Jan 2027)
- Name: Bricolage 28/36, 600, #1F1D1A. Section headings: Bricolage 19/24, 600, #1F1D1A. Subtitle: Inter 15/22, #514C45.
- Jobs and degrees: title on top (Inter 13.33/20, 600, #1F1D1A) with dates on the right; company or institution underneath (400, #514C45). Two roles at the same company share one company line under both titles. The title leads because the companies aren't household names.
- Metadata (dates, contact labels): Inter 12/18, #6E685F. Contact values: 12/18, 500, #1F1D1A.
- Spacing: 4px between bullets, 6px above a bullet list, 12px between jobs, 20px above each section (18px above the first).
- The Spanish PDF fills the page exactly; the English one has 20px spare.

## CV page on the website (1 Jan 2027)
- Same order as the PDF: job title on top (h3, 18/28, 600) with dates on the right, company underneath (16/24, --text-secondary). Two roles at one company share one company line.
- Section lines stay on the web page.

## Header LinkedIn button (1 Jan 2027)
- Outline secondary button: transparent on the cream header, 1px --stroke-green inset border, 44×44 (40×44 on phones), border --text-tertiary on hover. The filled green CV button stays the primary action.
- The CV button downloads the PDF in the page's language (download attribute), with a 16px download icon after the label (8px gap, 6px on phones). Screen readers hear "CV, download PDF, 48 KB". LinkedIn keeps opening in a new tab. The CV page stays live for direct links and search.

## Iberia hero (1 Jan 2027)
- The redesigned multi-city "Change search" screen (assets/img/iberia/hero-multi-city-change-search.webp, 1344×828, 2× export from Portfolio-prototypes) sits in the same CSS laptop frame as Deposit on Games (.video.laptop.lap-still, full width up to 800px so the capture shows at about 1×), with a light browser bar above it (three dots and a www.iberia.com/gb/ address pill, sized in container units so it scales with the screen, hidden from screen readers). Replaces the exported macbook.webp mockup, which had a soft screen and a dithered shadow. 

## Case study side menu (1 Jan 2027)
- "← Back" is 14/20, the same size as the section links, in --text-tertiary at weight 500; the large gap above the list separates it. The list starts at the same height as before.

## Numbered items (1 Jan 2027)
- Standalone numbered goals (Iberia research goals, Registration goals): plain number in --accent, Bricolage 24/28, weight 600, tabular figures, 20px minimum width so the text lines up. No circle.
- Circles (near-black, white number) stay only where a number sits on a screenshot (.badge-abs) and on the Stayers table numbers that refer to those markers (.badge-key).

## Stacked tables (1 Jan 2027)
- Used for comparison tables whose first column names the row (Iberia methods, Deposit on games competitors). Class `tbl-stack`, added in the build.
- Desktop: normal table; first column is a row header (`th scope="row"`), 16/24, weight 500, primary colour.
- Phones (≤599px): no sideways scroll. Each row stacks: name, then the main column with no label, then the short column as one line with an inline label ("Limit:", "Taps:"), label in secondary 500, value in tertiary.
- The inline line is 14/20 when it is a supporting detail (taps). When it carries equal weight to the main column (Iberia limits), add `tbl-stack-even` to keep it 16/24.
- Empty cells ("–") are hidden on phones.
- Avoid a small label above every value; it reads as a generated form.
- Not used for the Stayers numbered table (first column is a marker) or the five-column Iberia requirements table (still scrolls).

## Language switch keeps your place (1 Jan 2027)
- Clicking EN/ES remembers which element was at the top of the screen and returns to it on the other page (sessionStorage, site.js). The EN and ES pages share the same structure; if the element count differs, it falls back to the top.

## Cards with images in a row (1 Jan 2027)
- When card titles or descriptions wrap to different lengths, add `cards-aligned` to the row so the images stay on one line (CSS subgrid, from 600px). Used for the Iberia benchmark cards.
- Section heading to lead paragraph: 24px everywhere (Benchmark had 40).

## Text-only card rows (1 Jan 2027)
- Rows of three text cards (research goals) stay three across down to 720px; below that they stack one per row (no 2 + 1). Cards with images keep the 2-column tablet layout.
