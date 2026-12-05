import { topics } from '../components/site/Expertise';

/* The four areas as the lab shows them: the site's own copy, a running number, the link made
   absolute (the rows it leads to live on the home page) and a few parts of each service. */

const PARTS: Record<string, string[]> = {
  '#development': ['Architecture & APIs', 'Front & Back End', 'Testing & QA'],
  '#web-design': ['User Flows', 'Interface Design', 'Design Systems'],
  '#graphic-design': ['Logo & Identity', 'Typography & Colour', 'Print'],
  '#care': ['Hosting', 'Backups', 'Security', 'Support'],
};

export type Area = {
  n: string;
  title: string[];
  description: string;
  icon: string;
  href: string;
  parts: string[];
};

export const areas: Area[] = topics.map((topic, index) => ({
  ...topic,
  n: String(index + 1).padStart(2, '0'),
  href: `/${topic.href}`,
  parts: PARTS[topic.href] ?? [],
}));
