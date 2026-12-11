# Design

## Brief

- **Subject:** Vince Nery II, software engineer with a backend focus, founder of Kaslu.
- **Audience:** engineering leads and recruiters hiring for backend or full-stack roles.
- **Job:** show what he builds and how, and make it easy to write to him.
- **Assets:** real product screenshots, an illustrated portrait, four book covers.

## Concept card

```
Idea:        The II in his name is two lifelines. The site is the sequence diagram drawn between them.
Metaphor:    A sequence diagram: two parties, messages passing between them, top to bottom.
Signature:   On the home page the two strokes of the II grow to full height and part to the page
             edges as you scroll, becoming the lifelines every later message runs between.
Emotion:     Direct and exact, like a clean system diagram on a whiteboard.
Motion verb: Send. Lines run out from the sender with a packet at their head and land on the receiver.
Screenshot:  The name at full size with the II mid-flight, half numeral, half lifeline.
```

**Anchor:** the numeral in his name, and the way his own systems are described: "the phone
proposes, the server decides". Take away the II or the backend work and the idea stops working.

Runners-up, not built: the site as an append-only log (too close to a corner counter), and a
two-column request and response layout with no link to the name.

## System

**Palette**

| Role | Value | Use |
|---|---|---|
| ground | `#f1f2f4` | cool paper, the whiteboard |
| ink | `#0c0e13` | text, lifelines, message lines |
| muted | `#565d6b` | secondary text, passes AA on ground |
| line | ink at 14% | row dividers |
| accent | `#2440ff` | anything in flight: packets, the hover line, focus |

The product screenshots bring the rest of the colour.

**Type**

- Archivo, variable. Display at weight 800 and width 108 to 112, tracking around -0.05em, leading 0.84 to 0.95. Text at 400 to 600, normal width.
- JetBrains Mono, only for message labels and field names, because those are data.

**Grid and rhythm:** twelve columns between the two lifelines. Text hangs from column 1; second
blocks start at column 5, 6 or 8. Messages and work rows run the full width, lifeline to lifeline.

**Shape:** square corners everywhere. The only curves are things that are round in life: the portrait, device frames, packets.

**Motion**

- One ease: `cubic-bezier(.16, 1, .3, 1)`.
- Messages draw from the sender's side in about 0.95s, with a packet travelling the line.
- Links send a short line with a packet at its head. The current page keeps its packet waiting at the start.
- Buttons flood from the left. Work rows draw an accent line across and shift their title.
- Idle: a packet runs down each lifeline every few seconds.
- Page to page: cross-document view transitions. The lifelines and the header stay put, a project's title travels from its row to its case study.
- Reduced motion: everything is drawn and still. The name keeps its II and the lifelines sit at the edges.

## Pages

```
/              hero (name as image, II opens)  →  GET /who (statement, facts)
               →  GET /work (index rows)  →  GET /experience  →  GET /reading  →  your turn (contact)
/work          the same index with an introduction
/work/<slug>   title, summary, facts  →  screens  →  How it's built, as messages between two
               named parties (phone and server, customer and business, ...)  →  next project
/404           GET this page  →  404 not found
```

## Decisions worth knowing

- No loader and no WebGL. The brief is an engineer's portfolio; the craft is in type and the one moving diagram.
- Internal links are plain `<a>` tags so the browser's cross-document view transitions run on the static export.
- Above-the-fold text enters with CSS alone, so the largest paint never waits for the script.
