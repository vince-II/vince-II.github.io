# Design

## Brief

- **Subject:** Vince Nery II, software engineer with a backend focus, founder of Kaslu.
- **Audience:** engineering leads and recruiters hiring for backend or full-stack roles.
- **Job:** show what he builds and how, and make it easy to write to him.
- **Direction from Vince:** bold, with strong and pastel colours, and far more motion than the previous version.
- **Assets:** real product screenshots, an illustrated portrait, four book covers.

## Concept card

```
Idea:        Full stack, taken literally: the site is a stack of coloured layers and cards.
Metaphor:    A desk of stickers and cut paper. Flat colour, thick outlines, hard shadows.
Signature:   The four products are cards that land on top of each other as you scroll,
             each in its own colour, with its screenshot straightening as it arrives.
Emotion:     Friendly and confident. A backend engineer who is fun to work with.
Motion verb: Drop. Things fall into place and settle; buttons press down into their shadow.
Screenshot:  The hero: the name at poster size, the II on a pink block, stack stickers around it.
```

**Anchor:** his own line, "full stack when the product needs it", and the four products he is
building at once. Every project owns one colour pair across the whole site.

Runners-up, not built: a single long colour gradient that shifts per project (too soft for "bold"),
and a grid of equal tiles (no order, no signature moment).

## System

**Palette:** every colour comes as a strong and pastel pair.

| Name | Strong | Pastel | Used for |
|---|---|---|---|
| pink | `#ff5c93` | `#ffd6e4` | the II block, RollNight, contact |
| blue | `#5b7cff` | `#d4dcff` | Kaslu Work |
| lilac | `#a17bff` | `#e6dbff` | KasluDesk, reading |
| yellow | `#ffc93c` | `#fff1b8` | Popback, primary buttons, the ticker |
| green | `#19c37d` | `#cdf5df` | status, experience |
| orange | `#ff7a3d` | `#ffe0cc` | about |

Ground is cream `#fff8ea`. All text is ink `#17142a`, on every colour, so contrast holds everywhere.

**Type:** Bricolage Grotesque for everything, weight 800 with tight tracking for display.
JetBrains Mono only on small chips that carry data (status, stack, the parties in a case study).

**Shape:** 2px ink outline, hard offset shadow with no blur, pills for chips and buttons, large
radius on cards and section tops.

**Layout:** each section is a slab with a rounded top that overlaps the one before it, so the page
reads as layers. Section titles are set large at the top left of each slab.

**Motion**

- One ease: `cubic-bezier(.2, .8, .2, 1)`. Nothing bounces.
- Hero: letters drop in one by one, shapes and stickers pop in after them.
- Stickers bob at rest, drift at different speeds on scroll, and can be picked up and moved with a mouse.
- The ticker under the hero runs continuously.
- Work cards are sticky. As the next card lands, the one under it scales back and its screenshot straightens.
- Sections and cards drop in once as they enter the viewport.
- Buttons lift on hover, invert to ink with a pink shadow, and press flat on click. Nav pills fill with colour.
- Page to page: cross-document view transitions. The header stays put and a project's title travels
  from its card to its case study.
- Reduced motion: everything is drawn and still.

## Pages

```
/              hero (name, stickers, ticker)  →  About (statement, stack cards)
               →  Work (four stacking cards)  →  Experience  →  Reading  →  Say hello
/work          the same card stack with an introduction
/work/<slug>   title on the project's colour, summary and facts  →  screens
               →  How it's built: one card per engineering decision, with who sends what to whom
               →  next project
/404           a large 404 with a pink zero
```

## Decisions worth knowing

- No loader, no WebGL, no smooth-scroll library. The motion is CSS plus GSAP ScrollTrigger and Draggable.
- Internal links are plain `<a>` tags so the browser's cross-document view transitions run on the static export.
- Stickers are not draggable on touch screens, so a swipe over one still scrolls the page.
- Project colours live in `src/content/tones.ts`.
