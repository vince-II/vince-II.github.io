export type ProjectStatus = 'live' | 'building'

export type ProjectKind = 'product' | 'client website'

export type Project = {
  slug: string
  name: string
  /** Public URL. Leave out while there is nothing to visit yet. */
  url?: string
  status: ProjectStatus
  kind: ProjectKind
  /** What the product is, then who builds it. */
  summary?: string[]
  /** How it's built: engineering decisions, one line each. */
  highlights?: string[]
  /** Screenshots under public/. `phone` shots are bare screens and get a device frame. */
  shots?: { src: string; alt: string; kind: 'phone' | 'device' | 'desktop'; width: number; height: number }[]
  /** What you did on it. */
  role?: string
  stack?: string[]
}

export type Role = {
  title: string
  at?: string
  when?: string
  work?: string
  /** Slugs of case studies in `projects`, shown as links. */
  projects?: string[]
}

export type Contact = {
  email: string
  linkedin: { label: string; url: string }
  github: { label: string; url: string }
}

export type Book = {
  slug: string
  title: string
  author: string
  /** Path under public/. */
  cover: string
}

export type Profile = {
  name: string
  tagline: string
  roles: string[]
  focus: string[]
  interests: string[]
  /** Tools grouped by layer; each group is one line in about.ts. */
  stack: { key: string; items: string[] }[]
  openToWork: boolean
  closingNote: [string, string]
  experience: Role[]
  projects: Project[]
  books: Book[]
  contact: Contact
}

export const profile = {
  name: 'Vince Nery II',
  tagline: 'Software engineer with a backend focus. Full stack when the product needs it.',
  roles: ['Software Engineer', 'Backend', 'Full Stack'],
  focus: ['APIs', 'messaging', 'AI features'],
  interests: ['mechanical keyboards', 'gaming', 'AI news'],
  stack: [
    { key: 'backend', items: ['Go', 'Node.js', 'TypeScript', 'Python'] },
    { key: 'data', items: ['Postgres', 'SQL'] },
    { key: 'aws', items: ['SNS', 'SQS', 'Aurora RDS'] },
    { key: 'patterns', items: ['DDD'] },
    { key: 'frontend', items: ['React', 'Next.js'] },
  ],
  openToWork: true,
  closingNote: [
    'About two years as a software engineer. Mostly backend: APIs, queues and data models.',
    'Full stack when the product needs it, AI features included.',
  ],
  // Add company names and dates here, e.g. { title, at: 'Acme AI', when: '2024 - now', work }
  experience: [
    { title: 'Founder, Software Engineer', at: 'Kaslu (kaslu.com.au), my studio', projects: ['kasluwork', 'kasludesk', 'rollnight', 'popback'] },
    { title: 'Software Engineer, Freelance', at: 'AI startups', work: 'full-stack builds, LLM features' },
    { title: 'Software Engineer, Full Stack', work: 'web apps from database to UI' },
  ],
  projects: [
    {
      slug: 'kasluwork',
      name: 'kasluwork.com.au',
      url: 'https://kasluwork.com.au',
      status: 'building',
      kind: 'product',
      role: 'Founder, design and engineering',
      stack: ['TypeScript', 'React Native (Expo)', 'Next.js', 'Postgres + PostGIS (Supabase)', 'Cloudflare Workers'],
      summary: [
        'Rostering and geofenced clock-in for Australian hospitality: cafés, restaurants and pubs. Managers cost every shift under the venue\'s award, and staff clock in only from inside the venue.',
        'A Kaslu product, built by a small team. I founded it and lead its design and engineering.',
      ],
      highlights: [
        'The server decides every clock-in. The phone proposes one, and a Postgres function accepts, rejects or flags it in a single transaction after a PostGIS check against the venue\'s fence.',
        'Clock events are append-only. A correction is a new row that supersedes the old one, so the timesheet history holds up as payroll evidence.',
        'Offline-first: the phone, the staff web app and the venue tablet each queue clock-ins locally and send them when the connection returns.',
        'Every table is tenant-scoped with row-level security, and database tests prove one venue cannot read another\'s data.',
        'Award costing and roster rules live in one shared, separately tested TypeScript package.',
      ],
      shots: [
        { src: '/work/kasluwork/dashboard.webp', alt: 'Kaslu manager dashboard across four venues', kind: 'desktop', width: 1400, height: 1058 },
        { src: '/work/kasluwork/clock-in.webp', alt: 'Kaslu staff app clock-in screen, on site at Bar Rosa', kind: 'device', width: 480, height: 989 },
        { src: '/work/kasluwork/roster.webp', alt: 'Kaslu weekly roster for The Oxford Hotel with wage costs per person', kind: 'desktop', width: 1400, height: 656 },
      ],
    },
    {
      slug: 'kasludesk',
      name: 'KasluDesk',
      status: 'building',
      kind: 'product',
      role: 'Founder, design and engineering',
      stack: ['TypeScript', 'Next.js', 'Cloudflare Workers', 'D1 (SQLite)', 'R2'],
      summary: [
        'The app Kaslu sets up for each client business: enquiries, jobs, quotes, invoices and reviews in one place, with automations that send replies and reminders under the business\'s own name.',
        'Part of Kaslu, my studio at kaslu.com.au, which builds websites and automations for small businesses.',
      ],
      highlights: [
        'Customer email replies land back in the right thread. Each customer gets a private reply address, and the Worker\'s email handler routes incoming mail to their conversation.',
        'One codebase serves every client business. Each query is scoped to the signed-in business, and a request for another business\'s record returns a 404.',
        'Sign-in uses passkeys, with separate owner and staff roles. Staff can\'t change settings or delete work.',
        'Automations run as scheduled jobs that check their own on/off switch and record every run.',
        'Moved from Laravel to Next.js on Cloudflare Workers in November 2026. Tests run inside the Workers runtime against the database, with browser and accessibility checks on desktop and phone.',
      ],
      shots: [
        { src: '/work/kasludesk/today.webp', alt: 'KasluDesk Today screen for Harlow Carpentry, with example data', kind: 'desktop', width: 1400, height: 972 },
      ],
    },
    {
      slug: 'rollnight',
      name: 'rollnight.app',
      url: 'https://rollnight.app',
      status: 'building',
      kind: 'product',
      role: 'Founder, iOS app and backend',
      stack: ['Swift 6', 'SwiftUI', 'AVFoundation', 'Core Image', 'Cloudflare Workers', 'D1', 'R2'],
      summary: [
        'The event camera guests scan into. A disposable-camera night for birthdays, weddings and parties: the host sets the look and the number of shots, and nobody sees the photos until the reveal time.',
        'A Kaslu product. iPhone only for now.',
      ],
      highlights: [
        'Photos are saved on the phone first and sent by a background upload session, so they still arrive after a bad connection or after the app is closed.',
        'Each photo gets its own short-lived signed upload URL and a client-generated ID, so a retry never creates a duplicate.',
        'The film looks are rendered on the device with Core Image. The server stores photos and never processes them.',
        'A scheduled job enforces the 7 or 30 day expiry: it deletes the files, then the records, then sweeps again for uploads that arrived late.',
      ],
      shots: [
        { src: '/work/rollnight/event-card.webp', alt: 'RollNight event invite for Sam turns 30, with a Step inside button', kind: 'phone', width: 480, height: 1044 },
        { src: '/work/rollnight/camera.webp', alt: 'RollNight camera with 27 shots left', kind: 'phone', width: 480, height: 1044 },
        { src: '/work/rollnight/gallery.webp', alt: 'RollNight gallery after the reveal, with the most loved photos first', kind: 'phone', width: 480, height: 1044 },
      ],
    },
    {
      slug: 'popback',
      name: 'popback',
      status: 'building',
      kind: 'product',
      role: 'Founder, product and engineering',
      stack: ['TypeScript', 'Next.js', 'Cloudflare Workers', 'Postgres (Supabase)', 'OpenAPI'],
      summary: [
        'Loyalty cards and marketing that bring customers back to independent venues. Customers join from a QR code at the counter with a first name and an email or mobile, and staff scan the card to add stamps or points.',
        'A Kaslu product, sister to Kaslu Work and sold to the same venues.',
      ],
      highlights: [
        'The loyalty ledger is append-only. Balances are derived from it, and a correction is a new row that reverses an earlier one.',
        'Tests fire two scans at the same moment to prove a reward is never given twice.',
        'Consent is stored as a record of channel, time, source and exact wording. Every message goes through one send path that checks consent, frequency and quiet hours.',
        'The API is contract-first: types and validators are generated from an OpenAPI spec, and the build fails if the code drifts from it.',
      ],
      shots: [
        { src: '/work/popback/join.webp', alt: 'Popback join page for Brew Lane Surry Hills', kind: 'phone', width: 480, height: 923 },
        { src: '/work/popback/card.webp', alt: 'Popback loyalty card with 2 of 10 stamps', kind: 'phone', width: 480, height: 892 },
      ],
    },
  ],
  books: [
    { slug: 'atomic-habits', title: 'Atomic Habits', author: 'James Clear', cover: '/books/atomic-habits.jpg' },
    { slug: 'deep-work', title: 'Deep Work', author: 'Cal Newport', cover: '/books/deep-work.jpg' },
    { slug: 'polymath', title: 'Polymath', author: 'Peter Hollins', cover: '/books/polymath.jpg' },
    { slug: 'metamorphosis', title: 'The Metamorphosis', author: 'Franz Kafka', cover: '/books/metamorphosis.jpg' },
  ],
  contact: {
    email: 'vincentneryii@gmail.com',
    linkedin: { label: 'linkedin.com/in/vincenery-ii', url: 'https://www.linkedin.com/in/vincenery-ii/' },
    github: { label: 'github.com/vince-II', url: 'https://github.com/vince-II' },
  },
} satisfies Profile
