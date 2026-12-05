/*
  UNUSED, kept to go back to: the real projects and their texts as they stood until 2026-12-05,
  when items.ts named every project after its picture instead.
*/
/*
  The portfolio: every project with its picture and a few words, shown on the work page and in
  the Selected work section of the home page. For now eleven pictures stand in for all of them:
  when a project gets its own, replace its `...picture(name)` with the image's path and size.
*/

export type PortfolioItem = {
  id: number;
  title: string;
  /** What sort of work it is, shown small above the name */
  kind: string;
  description: string;
  image: string;
  /** The picture's size in px, which gives it its shape on the page before it loads */
  width: number;
  height: number;
};

// The stand-ins in public/portfolio, each with its own size; a project takes one by name
const PICTURES = {
  nun: { image: '/portfolio/black_and_white.jpg', width: 1122, height: 1402 },
  whale: { image: '/portfolio/portfolio_2.jpg', width: 1122, height: 1402 },
  mantis: {
    image: '/portfolio/orange_mantis_macro_portrait.jpg',
    width: 1122,
    height: 1402,
  },
  painting: { image: '/portfolio/portfolio_4.jpg', width: 1122, height: 1402 },
  blueWoman: { image: '/portfolio/blue_woman.jpg', width: 1122, height: 1402 },
  man: { image: '/portfolio/portfolio_5.jpg', width: 1122, height: 1402 },
  cat: { image: '/portfolio/cat_pink.jpg', width: 1122, height: 1402 },
  skull: { image: '/portfolio/skull.jpg', width: 1122, height: 1402 },
  fly: { image: '/portfolio/fly.jpg', width: 1122, height: 1402 },
  raven: { image: '/portfolio/raven.jpg', width: 1122, height: 1402 },
  horse: { image: '/portfolio/horse.jpg', width: 1122, height: 1402 },
};

// One of them
const picture = (name: keyof typeof PICTURES) => PICTURES[name];

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    kind: 'Web app',
    title: 'PayCanon Schedule Calendar',
    description:
      'Every day carries its own type: working, weekend, holiday, standby or off. Quick-select fills a whole range in one action.',
    ...picture('nun'),
  },
  {
    id: 2,
    kind: 'Web app',
    title: 'PayCanon Staffing Report',
    description:
      'Only teams over 30% absent are listed, so managers see the departments actually at risk. Key columns stay frozen while the row scrolls.',
    ...picture('blueWoman'),
  },
  {
    id: 3,
    kind: 'Brand identity',
    title: 'Camellia Brand Identity',
    description:
      'A drawn botanical mark above a wide-tracked wordmark, gold on deep green. Single-weight strokes throughout, so it survives foil stamping.',
    ...picture('mantis'),
  },
  {
    id: 4,
    kind: 'Website',
    title: 'Corals Studio Pricing Engine',
    description:
      'Pick the lines you need and the estimate builds as you go. The site and the enquiry form share one resolver, so they cannot quote different numbers.',
    ...picture('painting'),
  },
  {
    id: 5,
    kind: 'Merchandise',
    title: 'Radio Periskop Merchandise',
    description:
      'The station mark blown up and sprayed soft across the back, so it reads from across a room. Lime on black, year and handles set small.',
    ...picture('cat'),
  },
  {
    id: 6,
    kind: 'Dashboard',
    title: 'PayCanon Employee Dashboard',
    description:
      'Attendance, remote split, staffing capacity and absence overlaps on one screen. Each figure is a ring you read at a glance.',
    ...picture('raven'),
  },
  {
    id: 7,
    kind: 'Print',
    title: 'Camellia Business Card',
    description:
      'Gold foil on black stock, the mark carried alone. At this size the drawing is what people recognise, so nothing competes with it.',
    ...picture('whale'),
  },
  {
    id: 8,
    kind: 'Mobile app',
    title: 'PayCanon Mobile App',
    description:
      'Leave requests, org chart, documents, scheduling and payroll under one drawer. The open ring in the wordmark doubles as the app mark.',
    ...picture('skull'),
  },
  {
    id: 9,
    kind: 'App icon',
    title: 'Radio Periskop App Icon',
    description:
      'The same four circles as a flat two-colour icon. It holds at watch size, where the sprayed mark would turn to mush.',
    ...picture('fly'),
  },
  {
    id: 10,
    kind: 'Web app',
    title: 'Provereno Jobs Board',
    description:
      'Work in your own trades, inside the radius you set, shown as a distance rather than an address. Each card says how many have quoted, never at what price.',
    ...picture('man'),
  },
  {
    id: 11,
    kind: 'Web app',
    title: 'Provereno Messages',
    description:
      'Request, quote and acceptance sit in the same thread as the chat, so the deal and the conversation are one record. Phone numbers stay hidden until a quote is accepted.',
    ...picture('horse'),
  },
  {
    id: 12,
    kind: 'App icon',
    title: 'Provereno App Icon',
    description:
      'The v in the wordmark is drawn as a tick, and the icon keeps only that, white on a single blue. Provereno means "verified", so the mark says it before the name does.',
    ...picture('blueWoman'),
  },
];
