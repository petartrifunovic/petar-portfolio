// The tools the old development and design sections listed, grouped by discipline. Each logo is
// the one for a light ground; where that one is black, `onDark` is its white version.

export type Tool = { name: string; icon: string; onDark?: string };

export type Group = {
  n: string;
  label: string;
  say: string;
  tools: Tool[];
  badge?: 'atlassian' | 'adobe';
};

const dev = (file: string) => `/dev-icons/${file}.svg`;
const ops = (file: string) => `/dev-tools-icons/${file}.svg`;
const art = (file: string) => `/timeline-icons/${file}.svg`;

export const groups: Group[] = [
  {
    n: '01',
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
      { name: 'Next.js', icon: dev('nextjs_dark'), onDark: dev('nextjs_light') },
    ],
  },
  {
    n: '02',
    label: 'Back end',
    say: 'Data models, REST APIs and the authentication around them.',
    tools: [
      { name: 'Node.js', icon: dev('nodejs') },
      { name: 'Express', icon: dev('express_dark'), onDark: dev('express_light') },
      { name: 'MongoDB', icon: dev('mongodb') },
      { name: 'Mongoose', icon: dev('mongoose') },
    ],
  },
  {
    n: '03',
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
    n: '04',
    label: 'Workflow',
    say: 'Planned in Jira, versioned in Git, bundled and shipped.',
    badge: 'atlassian',
    tools: [
      { name: 'Jira', icon: ops('jira') },
      { name: 'GitHub', icon: ops('github_dark'), onDark: ops('github_light') },
      { name: 'GitLab', icon: ops('gitlab') },
      { name: 'npm', icon: ops('npm') },
      { name: 'Webpack', icon: ops('webpack') },
    ],
  },
  {
    n: '05',
    label: 'Design',
    say: 'Visual assets, vector work and interface prototypes.',
    badge: 'adobe',
    tools: [
      { name: 'Photoshop', icon: art('photoshop') },
      { name: 'Illustrator', icon: art('illustrator') },
      { name: 'Adobe XD', icon: art('xd') },
      { name: 'Figma', icon: art('figma') },
      { name: 'Sketch', icon: art('sketch') },
    ],
  },
];

export const allTools = groups.flatMap((group) => group.tools);
