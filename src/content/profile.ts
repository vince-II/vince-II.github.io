export type ProjectStatus = 'live' | 'building'

export type ProjectKind = 'product' | 'client website'

/** One message on a case study's sequence: who sends it, what it is called, what it means. */
export type Exchange = {
  /** Index into the project's `lanes`: which of the two parties sends this one. */
  from: 0 | 1
  label: string
  text: string
}

export type Shot = { src: string; alt: string; kind: 'phone' | 'device' | 'desktop'; width: number; height: number }

export type Project = {
  slug: string
  /** Short name for headings and lists. */
  title: string
  /** Public URL. Leave out while there is nothing to visit yet. */
  url?: string
  status: ProjectStatus
  kind: ProjectKind
  /** One line for the work index. */
  line: string
  /** The message this project is known by, shown on its row. */
  call: string
  /** The two parties on its case study, left then right. */
  lanes: [string, string]
  /** What the product is, then who builds it. */
  summary: [string, string]
  /** How it's built: engineering decisions, as messages between the two lanes. */
  exchanges: Exchange[]
  /** Screenshots under public/. */
  shots: Shot[]
  role: string
  stack: string[]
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
  url: string
  tagline: string
  /** The long answer on the home page. */
  statement: string
  focus: string[]
  interests: string[]
  /** Tools grouped by layer. */
  stack: { key: string; items: string[] }[]
  openToWork: boolean
  experience: Role[]
  projects: Project[]
  books: Book[]
  contact: Contact
}

export const profile: Profile = {
  name: 'Vince Nery II',
  url: 'https://vince-ii.github.io',
  tagline: 'Software engineer with a backend focus. Full stack when the product needs it.',
  statement:
    'I\'m a software engineer, about two years in. Most of my work sits behind the screen: APIs, queues and data models. I go full stack when the product needs it, AI features included.',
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
  // Add company names and dates here, e.g. { title, at: 'Acme AI', when: '2024 to now', work }
  experience: [
    { title: 'Founder, software engineer', at: 'Kaslu, my studio (kaslu.com.au)', projects: ['kasluwork', 'kasludesk', 'rollnight', 'popback'] },
    { title: 'Software engineer, freelance', at: 'AI startups', work: 'Full-stack builds and LLM features.' },
    { title: 'Software engineer, full stack', work: 'Web apps from database to UI.' },
  ],
  projects: [
    {
      slug: 'kasluwork',
      title: 'Kaslu Work',
      url: 'https://kasluwork.com.au',
      status: 'building',
      kind: 'product',
      line: 'Rostering and geofenced clock-in for hospitality.',
      call: 'propose clock-in',
      lanes: ['phone', 'server'],
      role: 'Founder, design and engineering',
      stack: ['TypeScript', 'React Native (Expo)', 'Next.js', 'Postgres + PostGIS (Supabase)', 'Cloudflare Workers'],
      summary: [
        'Rostering and geofenced clock-in for Australian hospitality: cafés, restaurants and pubs. Managers cost every shift under the venue\'s award, and staff clock in only from inside the venue.',
        'A Kaslu product, built by a small team. I founded it and lead its design and engineering.',
      ],
      exchanges: [
        {
          from: 0,
          label: 'propose clock-in',
          text: 'The server decides every clock-in. The phone proposes one, and a Postgres function accepts, rejects or flags it in a single transaction after a PostGIS check against the venue\'s fence.',
        },
        {
          from: 1,
          label: 'append, never update',
          text: 'Clock events are append-only. A correction is a new row that supersedes the old one, so the timesheet history holds up as payroll evidence.',
        },
        {
          from: 0,
          label: 'queued while offline',
          text: 'The phone, the staff web app and the venue tablet each queue clock-ins locally and send them when the connection returns.',
        },
        {
          from: 1,
          label: 'row-level security',
          text: 'Every table is scoped to its venue, and database tests prove one venue cannot read another\'s data.',
        },
        {
          from: 1,
          label: 'one rules package',
          text: 'Award costing and roster rules live in one shared, separately tested TypeScript package.',
        },
      ],
      shots: [
        { src: '/work/kasluwork/dashboard.webp', alt: 'Kaslu manager dashboard across four venues', kind: 'desktop', width: 1400, height: 1058 },
        { src: '/work/kasluwork/clock-in.webp', alt: 'Kaslu staff app clock-in screen, on site at Bar Rosa', kind: 'device', width: 480, height: 989 },
        { src: '/work/kasluwork/roster.webp', alt: 'Kaslu weekly roster for The Oxford Hotel with wage costs per person', kind: 'desktop', width: 1400, height: 656 },
      ],
    },
    {
      slug: 'kasludesk',
      title: 'KasluDesk',
      status: 'building',
      kind: 'product',
      line: 'The back office Kaslu sets up for each client business.',
      call: 'route the reply',
      lanes: ['customer', 'business'],
      role: 'Founder, design and engineering',
      stack: ['TypeScript', 'Next.js', 'Cloudflare Workers', 'D1 (SQLite)', 'R2'],
      summary: [
        'The app Kaslu sets up for each client business: enquiries, jobs, quotes, invoices and reviews in one place, with automations that send replies and reminders under the business\'s own name.',
        'Part of Kaslu, my studio at kaslu.com.au, which builds websites and automations for small businesses.',
      ],
      exchanges: [
        {
          from: 0,
          label: 'email reply',
          text: 'Customer replies land back in the right thread. Each customer gets a private reply address, and the Worker\'s email handler routes incoming mail to their conversation.',
        },
        {
          from: 1,
          label: 'scoped query',
          text: 'One codebase serves every client business. Each query is scoped to the signed-in business, and a request for another business\'s record returns a 404.',
        },
        {
          from: 1,
          label: 'passkey sign-in',
          text: 'Owners and staff sign in with passkeys and get separate roles. Staff can\'t change settings or delete work.',
        },
        {
          from: 1,
          label: 'scheduled job',
          text: 'Automations run as scheduled jobs that check their own on/off switch and record every run.',
        },
        {
          from: 1,
          label: 'laravel to workers',
          text: 'Moved from Laravel to Next.js on Cloudflare Workers in November 2026. Tests run inside the Workers runtime against the database, with browser and accessibility checks on desktop and phone.',
        },
      ],
      shots: [
        { src: '/work/kasludesk/today.webp', alt: 'KasluDesk Today screen for Harlow Carpentry, with example data', kind: 'desktop', width: 1400, height: 972 },
      ],
    },
    {
      slug: 'rollnight',
      title: 'RollNight',
      url: 'https://rollnight.app',
      status: 'building',
      kind: 'product',
      line: 'The event camera guests scan into.',
      call: 'upload photo',
      lanes: ['guest', 'server'],
      role: 'Founder, iOS app and backend',
      stack: ['Swift 6', 'SwiftUI', 'AVFoundation', 'Core Image', 'Cloudflare Workers', 'D1', 'R2'],
      summary: [
        'The event camera guests scan into. A disposable-camera night for birthdays, weddings and parties: the host sets the look and the number of shots, and nobody sees the photos until the reveal time.',
        'A Kaslu product. iPhone only for now.',
      ],
      exchanges: [
        {
          from: 0,
          label: 'save, then upload',
          text: 'Photos are saved on the phone first and sent by a background upload session, so they still arrive after a bad connection or after the app is closed.',
        },
        {
          from: 1,
          label: 'signed url, one per photo',
          text: 'Each photo gets its own short-lived signed upload URL and a client-generated ID, so a retry never creates a duplicate.',
        },
        {
          from: 0,
          label: 'render the look',
          text: 'The film looks are rendered on the device with Core Image. The server stores photos and never processes them.',
        },
        {
          from: 1,
          label: 'expire',
          text: 'A scheduled job enforces the 7 or 30 day expiry: it deletes the files, then the records, then sweeps again for uploads that arrived late.',
        },
      ],
      shots: [
        { src: '/work/rollnight/event-card.webp', alt: 'RollNight event invite for Sam turns 30, with a Step inside button', kind: 'phone', width: 480, height: 1044 },
        { src: '/work/rollnight/camera.webp', alt: 'RollNight camera with 27 shots left', kind: 'phone', width: 480, height: 1044 },
        { src: '/work/rollnight/gallery.webp', alt: 'RollNight gallery after the reveal, with the most loved photos first', kind: 'phone', width: 480, height: 1044 },
      ],
    },
    {
      slug: 'popback',
      title: 'Popback',
      status: 'building',
      kind: 'product',
      line: 'Loyalty cards that bring customers back to independent venues.',
      call: 'scan card',
      lanes: ['counter', 'ledger'],
      role: 'Founder, product and engineering',
      stack: ['TypeScript', 'Next.js', 'Cloudflare Workers', 'Postgres (Supabase)', 'OpenAPI'],
      summary: [
        'Loyalty cards and marketing that bring customers back to independent venues. Customers join from a QR code at the counter with a first name and an email or mobile, and staff scan the card to add stamps or points.',
        'A Kaslu product, sister to Kaslu Work and sold to the same venues.',
      ],
      exchanges: [
        {
          from: 0,
          label: 'scan card',
          text: 'The loyalty ledger is append-only. Balances are derived from it, and a correction is a new row that reverses an earlier one.',
        },
        {
          from: 0,
          label: 'two scans at once',
          text: 'Tests fire two scans at the same moment to prove a reward is never given twice.',
        },
        {
          from: 1,
          label: 'check consent',
          text: 'Consent is stored as a record of channel, time, source and exact wording. Every message goes through one send path that checks consent, frequency and quiet hours.',
        },
        {
          from: 1,
          label: 'contract first',
          text: 'Types and validators are generated from an OpenAPI spec, and the build fails if the code drifts from it.',
        },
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
    linkedin: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/vincenery-ii/' },
    github: { label: 'GitHub', url: 'https://github.com/vince-II' },
  },
}
