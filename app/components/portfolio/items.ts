/*
  The portfolio: every project with its picture and a few words, shown on the work page and in
  the Selected work section of the home page. Each picture is its project's key visual, and the
  project is named for what the picture is and what it brings to mind. The real projects' texts
  are kept in items-real.ts. The last four are real projects, with their texts from the Corals
  studio's site, and a link to the live product where there is one (site).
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
  /** The live product, where there is one: the work shows a link to it (Visit website) */
  site?: string;
};

// The pictures in public/portfolio, each with its own size; a project takes one by name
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
  brick: { image: '/portfolio/missing_brick_wall.jpg', width: 1122, height: 1402 },
  sheep: { image: '/portfolio/sheep.jpg', width: 1122, height: 1402 },
  camera: { image: '/portfolio/canon.jpg', width: 1122, height: 1402 },
  typewriter: { image: '/portfolio/typewriter.jpg', width: 1122, height: 1402 },
  paperFace: { image: '/portfolio/paper_face.jpg', width: 1122, height: 1402 },
  ballet: { image: '/portfolio/balet.jpg', width: 1122, height: 1402 },
  happy: { image: '/portfolio/happy.jpg', width: 1122, height: 1402 },
  owl: { image: '/portfolio/owl.jpg', width: 1122, height: 1402 },
  letters: { image: '/portfolio/letters_texture.jpg', width: 1122, height: 1402 },
  provereno: { image: '/portfolio/provereno_symbol.jpg', width: 1122, height: 1402 },
  zhurka: { image: '/portfolio/zhurka.jpg', width: 1122, height: 1402 },
  paycanon: { image: '/portfolio/paycanon_wordmark.jpg', width: 1122, height: 1402 },
  radioPeriskop: { image: '/portfolio/radio_perikop.jpg', width: 1122, height: 1402 },
  camellia: { image: '/portfolio/camellia_symbol.jpg', width: 1122, height: 1402 },
};

// One of them
const picture = (name: keyof typeof PICTURES) => PICTURES[name];

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    kind: 'Editorial design',
    title: 'Bad Habits',
    description:
      "A cover series for a magazine about the rules we keep breaking. A nun's habit and a bad habit in one frame, kept in black and white so nothing softens it.",
    ...picture('nun'),
  },
  {
    id: 2,
    kind: 'E-commerce',
    title: 'Cobalt',
    description:
      'An online store for a label that makes one coat in one colour each season. The page, the backdrop and the coat share the same blue, so the cut is all that is left to look at.',
    ...picture('blueWoman'),
  },
  {
    id: 3,
    kind: 'Dashboard',
    title: 'Mantis',
    description:
      'A monitoring dashboard that behaves like its namesake: perfectly still until something really moves, then quick and exact. Alerts fire on real change, never on noise.',
    ...picture('mantis'),
  },
  {
    id: 4,
    kind: 'Web app',
    title: 'Black Sheep',
    description:
      'A hiring platform for the people who do not fit the template. Every profile opens on one face, looking straight at you: no crowd, no flock, just the one who stands out. The work comes first, the CV after.',
    ...picture('sheep'),
  },
  {
    id: 5,
    kind: 'Mobile app',
    title: 'Nine Lives',
    description:
      'An app that backs up your phone and laptop by itself. A cat has nine lives and always lands on its feet, and this one, eyes shut on soft pink, is the calm the app promises.',
    ...picture('cat'),
  },
  {
    id: 6,
    kind: 'Crypto wallet',
    title: 'Corvid',
    description:
      'A self-custody wallet with a dark, quiet interface. Ravens hide what they keep and remember every face, and so does the app: your keys never leave the device, and trusted addresses are marked.',
    ...picture('raven'),
  },
  {
    id: 7,
    kind: 'Website',
    title: 'Atelier Terra',
    description:
      "A site for a painter's studio where the work sets the palette. Every page takes its colours from the canvas it shows, so the frame never fights the painting.",
    ...picture('painting'),
  },
  {
    id: 8,
    kind: 'Brand identity',
    title: 'Leviathan',
    description:
      'An identity for a data platform that moves enormous loads without a sound. The whale is drawn in smoke, so something huge still feels light, the way a good pipeline should.',
    ...picture('whale'),
  },
  {
    id: 9,
    kind: 'Developer tool',
    title: 'Dead Code',
    description:
      'A tool that finds the code nobody runs any more and shows what is safe to delete. A classical bust slipping into glitch: everything built to last becomes legacy one day.',
    ...picture('skull'),
  },
  {
    id: 10,
    kind: 'Campaign',
    title: 'Impossible to scroll past.',
    description:
      'The web is an ocean of near identical pages. I build the one that holds the eye. A small red fly on a storm of white water: the smallest thing on the screen, and the first thing anyone sees. People stop to brush it off, and by then they are already reading.',
    ...picture('fly'),
  },
  {
    id: 11,
    kind: 'UX design',
    title: 'The Way In',
    description:
      'An onboarding flow where only the next step is lit and everything else waits in the dark. New users never meet a menu before they need one.',
    ...picture('man'),
  },
  {
    id: 12,
    kind: 'Web app',
    title: 'Gambit',
    description:
      'A planning tool for development teams: map the moves before writing the code. The knight is the only piece that never moves in a straight line, and neither does good architecture.',
    ...picture('horse'),
  },
  {
    id: 13,
    kind: 'Product design',
    title: 'Missing Brick',
    description:
      'Empty states for a project management app, the screens people meet before there is anything in them. One missing brick says it best: something belongs here, and here is how to add it.',
    ...picture('brick'),
  },
  {
    id: 14,
    kind: 'Mobile app',
    title: '36 Exposures',
    description:
      'A camera app that gives you one roll a day: 36 shots, no preview, no retakes. The pictures develop overnight, so you take fewer of them and look harder at each one, the way film taught people to.',
    ...picture('camera'),
  },
  {
    id: 15,
    kind: 'Web app',
    title: 'First Draft',
    description:
      'A writing app with no backspace until the draft is done. Like a typewriter, it only moves forward: get the words down first, then switch to editing and make them good.',
    ...picture('typewriter'),
  },
  {
    id: 16,
    kind: 'Design system',
    title: 'Fold',
    description:
      'A design system built from a few flat pieces. Buttons, fields and cards are folded together into every screen, the way this face is one sheet of paper: no new parts, only new folds.',
    ...picture('paperFace'),
  },
  {
    id: 17,
    kind: 'Motion design',
    title: 'Pirouette',
    description:
      'A motion system for a web app, choreographed like a dance. Every transition has its count and its easing, so screens hand over to each other instead of jumping. Done well, you see the movement and never the effort.',
    ...picture('ballet'),
  },
  {
    id: 18,
    kind: 'Web app',
    title: 'Hello, World',
    description:
      'A coding course for children where the first lesson ends with something moving on the screen. That laugh is the moment a first program runs, and every lesson is built to reach it sooner.',
    ...picture('happy'),
  },
  {
    id: 19,
    kind: 'Editor theme',
    title: 'Barn Owl',
    description:
      'A dark theme for code editors, made for the hours after midnight. Deep green instead of pure black, so the eyes can rest, and one warm colour kept for what matters most, like the moon behind the owl.',
    ...picture('owl'),
  },
  {
    id: 24,
    kind: 'Brand identity',
    title: 'Close Knit',
    description:
      'An identity for a family-run knitwear label, built on letters alone. The serif was drawn to keep its shape in stitches as well as on screen, and it is knitted into the cloth itself: the name is not printed on the work, it is made into it.',
    ...picture('letters'),
  },
  {
    id: 20,
    kind: 'Marketplace',
    title: 'Provereno',
    description:
      'A marketplace for home services where every professional is verified. Describe the job once, get offers, compare profiles, prices and ratings, and hire the one who suits you.',
    ...picture('provereno'),
    site: 'https://provereno.rs/sr',
  },
  {
    id: 21,
    kind: 'Social app',
    title: 'Zhurka',
    description:
      'A social network for nights out. People and venues post, run challenges and offers, and book a table, all in one app.',
    ...picture('zhurka'),
    site: 'https://zhurka.com/',
  },
  {
    id: 25,
    kind: 'HR & payroll',
    title: 'Paycanon',
    description:
      'HR, scheduling and payroll for companies with offices in more than one country. Leave, overtime, public holidays and gross-to-net pay follow the labour law each employee is hired under, with the Serbian law built in full, down to the last contribution. Coming soon.',
    ...picture('paycanon'),
    site: 'https://paycanon.com',
  },
  {
    id: 22,
    kind: 'Brand identity',
    title: 'Radio Periskop',
    description:
      'A modern brand identity for Radio Periskop, a trusted local radio station combining reliable journalism, music, and 24/7 digital broadcasting.',
    ...picture('radioPeriskop'),
  },
  {
    id: 23,
    kind: 'Brand identity',
    title: 'Camellia',
    description:
      'Camellia is a luxury brand identity for a high-end jewelry house with a strong connection to fashion and Fashion Week culture.',
    ...picture('camellia'),
  },
];
