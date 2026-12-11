# Vince Nery II portfolio

A portfolio drawn as a sequence diagram. The II in the name becomes two lifelines, and every
section is a message passing between them. Next.js, static export, no runtime server.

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
- Each project has a `line` for the work index, a `call` shown on its row, two `lanes` (the
  parties on its case study) and `exchanges`: the engineering decisions, each sent by one lane.
- Product screenshots live in `public/work/<project>/`. Replace `public/avatar.png` to change the portrait.

## Structure

    app/                    layout, home, /work, /work/[slug], 404, sitemap, robots
    app/globals.css         tokens and every style, in page order
    src/content/profile.ts  all copy and data
    src/components/
      message.tsx           one arrow of the sequence
      rails.tsx             the two lifelines
      work-list.tsx         the project index and its pointer preview
      motion.tsx            reveals, the II opening on scroll, the preview follower
      site-nav.tsx, site-footer.tsx, copy-button.tsx

Internal links are plain `<a>` tags on purpose: the browser's cross-document view transitions
carry the lifelines and project titles from page to page.

`legacy/` holds the earlier single-file HTML versions.
