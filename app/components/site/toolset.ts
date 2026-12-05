// The tools, as the old development and design sections listed them, by discipline. Each logo is
// the one for a light ground; where that one is black, `onDark` is its white version.

export type Tool = { name: string; icon: string; onDark?: string };

export type Discipline = { label: string; say: string; tools: Tool[] };

const dev = (file: string) => `/dev-icons/${file}.svg`;
const ops = (file: string) => `/dev-tools-icons/${file}.svg`;
const art = (file: string) => `/timeline-icons/${file}.svg`;

export const disciplines: Discipline[] = [
  {
    label: 'Front end',
    say: 'Responsive interfaces, built straight from the design.',
    tools: [
      { name: 'HTML', icon: dev('html') },
      { name: 'CSS', icon: dev('css3') },
      { name: 'Sass', icon: dev('sass') },
      { name: 'Tailwind CSS', icon: dev('tailwind') },
      { name: 'JavaScript', icon: dev('js') },
      { name: 'TypeScript', icon: dev('ts') },
      { name: 'React', icon: dev('react') },
      {
        name: 'Next.js',
        icon: dev('nextjs_dark'),
        onDark: dev('nextjs_light'),
      },
    ],
  },
  {
    label: 'Back end',
    say: 'Data models, REST APIs and the authentication around them.',
    tools: [
      { name: 'Node.js', icon: dev('nodejs') },
      {
        name: 'Express',
        icon: '/brackets-curly.svg',
        onDark: '/brackets-curly-light.svg',
      },
      { name: 'MongoDB', icon: dev('mongodb') },
      { name: 'Mongoose', icon: dev('mongoose') },
    ],
  },
  {
    label: 'DevOps',
    say: 'Provisioning, reverse proxy, automated backups and the deploy that ties them together.',
    tools: [
      { name: 'Docker', icon: ops('docker') },
      { name: 'Linux', icon: ops('linux_dark'), onDark: ops('linux_light') },
      { name: 'Hetzner', icon: ops('hetzner') },
      { name: 'Azure', icon: ops('azure') },
      { name: 'Vercel', icon: ops('vercel_dark'), onDark: ops('vercel_light') },
    ],
  },
  {
    label: 'Workflow',
    say: 'Planned in Jira, versioned in Git, bundled and shipped.',
    tools: [
      { name: 'Jira', icon: ops('jira') },
      { name: 'GitHub', icon: ops('github_dark'), onDark: ops('github_light') },
      { name: 'GitLab', icon: ops('gitlab') },
      { name: 'npm', icon: ops('npm') },
      { name: 'Webpack', icon: ops('webpack') },
    ],
  },
  {
    label: 'Design',
    say: 'Visual assets, vector work and interface prototypes.',
    tools: [
      { name: 'Photoshop', icon: art('photoshop') },
      { name: 'Illustrator', icon: art('illustrator') },
      { name: 'Adobe XD', icon: art('xd') },
      { name: 'Figma', icon: art('figma') },
      { name: 'Sketch', icon: art('sketch') },
    ],
  },
];

// The main tools, the only ones the home page shows (DevTools) and the ones /stack-lab lays out
const MAIN = [
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Node.js',
  'Express',
  'MongoDB',
  'Docker',
  'Hetzner',
  'Vercel',
  'Figma',
  'Photoshop',
  'Illustrator',
];
const everyTool = disciplines.flatMap((discipline) => discipline.tools);
export const mainTools = MAIN.map((name) =>
  everyTool.find((tool) => tool.name === name)!,
);

// The two lines that slide past each other: what the work is built with, and what it is kept,
// planned and shipped on
export const BUILT = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Express',
  'MongoDB',
  'Tailwind CSS',
];
export const SHIPPED = [
  'GitHub',
  'Docker',
  'Jira',
  'Linux',
  'Hetzner',
  'Vercel',
  'Figma',
];
