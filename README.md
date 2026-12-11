# Vince Nery II portfolio

A bold, colourful portfolio built as a stack of coloured layers: stickers you can move in the
hero and four project cards that land on top of each other as you scroll. Next.js, static export,
no runtime server.

`DESIGN.md` holds the concept, the palette, the type and the motion rules.

## Run it

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # writes the static site to out/

Pushing to `main` deploys `out/` to GitHub Pages.

## Edit content

Everything you'd change lives in `src/content/profile.ts`: tagline, statement, stack, roles,
projects and contact.

- Roles take an optional `at` and `when`.
- Each project has a `line` for its card, a `call` shown as a chip, two `lanes` (the parties on its
  case study) and `exchanges`: the engineering decisions, each sent by one lane.
- Each project's colour is set in `src/content/tones.ts`.
- Product screenshots live in `public/work/<project>/`. Replace `public/avatar.png` to change the portrait.

## Structure

    app/                    layout, home, /work, /work/[slug], 404, sitemap, robots
    app/globals.css         tokens and every style, in page order
    src/content/profile.ts  all copy and data
    src/content/tones.ts    which colour pair each project owns
    src/components/
      project-stack.tsx     the stacking project cards
      motion.tsx            reveals, stickers, card stacking, screenshot tilt
      site-nav.tsx, site-footer.tsx, copy-button.tsx

Internal links are plain `<a>` tags on purpose: the browser's cross-document view transitions
carry the header and project titles from page to page.

`legacy/` holds the earlier single-file HTML versions.
