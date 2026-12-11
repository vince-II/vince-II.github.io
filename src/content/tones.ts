/** Each project owns a colour pair: a pastel ground and its strong partner. */
export type Tone = 'blue' | 'lilac' | 'pink' | 'yellow' | 'green' | 'peach'

const BY_SLUG: Record<string, Tone> = { kasluwork: 'blue', kasludesk: 'lilac', rollnight: 'pink', popback: 'yellow' }
const SPARE: Tone[] = ['green', 'peach', 'blue', 'lilac']

export const toneOf = (slug: string, index = 0): Tone => BY_SLUG[slug] ?? SPARE[index % SPARE.length] ?? 'green'
