# Design system

## Idea

"You bring the idea. We build the product." The site shows that change happening: something light and flat becomes something solid.

The BawdicSoft mark is a ribbon folded at 30°. That fold is the source of the visual language. Icons, diagrams and the block field all use the same isometric projection, so they read as one family with the logo.

On the homepage the visitor supplies the idea. What they type shapes the block field, opens the matching demo, stands beside the closing section and fills in the enquiry. The matching is a word list in `src/lib/matchServices.ts`. It runs in the browser and sends nothing.

## Type

One variable family, **Archivo**, using its weight and width axes.

| Role | Class | Settings |
| --- | --- | --- |
| Hero | `.type-hero` | width 112, weight 300 for the idea and 700 for the product |
| Section title | `.type-title` | width 108, weight 600 |
| Subsection title | `.type-sub` | width 104, weight 600 |
| Lead paragraph | `.type-lead` | weight 400, 1.125 to 1.375rem |
| Body | default | 1.0625rem, line height 1.6 |
| Small | `.type-small` | 0.9375rem. Nothing readable is set below 0.8125rem |

Sentence case throughout.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `ink-950` | `#0E1013` | Darkest surface |
| `ink-900` | `#14171B` | Dark sections |
| `paper` | `#F3F1EC` | Light sections |
| `paper-bright` | `#FCFBF9` | Raised light surfaces |
| `volt` | `#1B55FF` | Actions, active state, the final call to action |
| `volt-light` | `#8FB0FF` | Blue text on dark surfaces |

Components read semantic variables (`--fg`, `--muted`, `--line`, `--surface`, `--accent`). `.on-dark`, `.on-paper` and `.on-volt` set them, so a component works on any surface.

Client projects bring their own palettes. Those colours appear only inside a project's showcase.

## Layout

- 12 columns, 1360px maximum, fluid side padding (`.wrap`).
- Section spacing comes from `.section`. Dark and light alternate for rhythm.
- Lists of facts are rows with hairlines, not cards. A bordered surface means the thing inside is a product interface or a form.
- Radius: 4px for controls, 10px for product windows, none for sections.

## Motion

| Token | Value |
| --- | --- |
| `--ease-out` | `cubic-bezier(.2, .7, .2, 1)` |
| `--fast` | 180ms, hover and press |
| `--slow` | 700ms, reveals |

- One staged moment per page. The block field is the home page's. It draws only while something moves.
- Nothing passes behind headline text.
- Reveals run once, from 20px. Content is visible without JavaScript.
- Page changes and project thumbnails use the browser's view transitions.
- No scroll hijacking. Nothing loops. The hero's sample ideas play once and stop, so no pause control is needed.
- `prefers-reduced-motion` removes movement and keeps every state reachable.

## Light and wayfinding

`components/site/Polish.tsx` runs once in `SiteShell` and serves every public page. It only sets `data-*` attributes and CSS variables; the look is in the "polish" part of `site.css`.

- **Edges:** add the class `edge` to a panel and its border catches the light. `.window` has it already.
- **Headings:** `h2.type-title` and `h2.type-page` below the fold unroll once. Add `data-no-fold` to a parent to opt out.
- **Section marks:** pages with four or more named sections get marks on the right from 1280px. The name comes from `data-nav`, then `aria-label`, then the first `h2`.
- **Hints:** `data-hint="Drag"` shows that word beside the mouse. The normal cursor stays.
- **Block backdrop:** `BlockField` with `backdrop` fills its whole section and keeps moving. Used only behind the landing page opening. It stops off screen and with reduced motion.
- **Block scenes:** `components/visuals/BlockScene.tsx` turns one block shape into another. Used on About, Case studies and the 404 page. Careers shows one still shape. Shapes live in `blockShapes.ts`.

## Services page

`components/site/services`: `Explorer` (opening), `Panels` (four living panels per discipline, drawn by `components/visuals/ServiceScene.tsx` from the twelve scenes in `serviceScenes.ts`), `Assembler` (project builder), `Ways` (ways of working). `plan.tsx` shares the chosen services between them and passes them to the enquiry form.

## Interface samples

Product interfaces drawn on the site are examples of what we build, not client data, and are labelled "Illustrative interface". Screenshots are used for real projects.

## Voice

Plain, specific and confident. Say what the client gets. No superlatives, and no figure without a source.

## Where things live

| Path | Contents |
| --- | --- |
| `src/content` | All public copy and data |
| `src/components/site` | Header, footer, booking, shared pieces |
| `src/components/visuals` | Interactive demonstrations and the isometric kit |
| `src/styles/site.css` | Tokens and shared classes |
| `src/app/(site)` | Public pages |
