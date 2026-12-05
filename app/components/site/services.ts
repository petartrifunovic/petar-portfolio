// The four services: on the home page (Offer.tsx) and on the pages of development and design,
// which each show the two that are theirs. The ids are the anchors the rest of the site links to.

export type Service = {
  id: string;
  mark: string;
  name: string;
  say: string;
  parts: string[];
};

export const SERVICES: Service[] = [
  {
    id: 'development',
    mark: 'A',
    name: 'Full-stack development',
    say: 'I build web applications end to end - data models, APIs and the interfaces on top, made to be fast, secure and ready to grow.',
    parts: [
      'Proof of Concept',
      'Architecture & APIs',
      'Front & Back End',
      'Testing & QA',
      'Product Implementation',
    ],
  },
  {
    id: 'web-design',
    mark: 'B',
    name: 'Web design',
    say: 'I design intuitive, accessible interfaces - from the first wireframe to a responsive build, so what people see is exactly what ships.',
    parts: [
      'User Flows & Wireframes',
      'Interface Design',
      'Design Systems',
      'Responsive Layouts',
      'Prototyping in Figma',
    ],
  },
  {
    id: 'graphic-design',
    mark: 'C',
    name: 'Graphic design',
    say: 'I shape visual identities that give brands a clear, confident voice - logos, type and colour that work as well in print as on screen.',
    parts: [
      'Logo & Identity',
      'Typography & Colour',
      'Print & Stationery',
      'Merchandise',
      'App Icons',
    ],
  },
  {
    id: 'care',
    mark: 'D',
    name: 'Launch & care',
    say: 'I stay on after launch - servers, deploys, backups and steady improvements that keep a product fast, safe and growing.',
    parts: [
      'Deployment & Hosting',
      'Automated Backups',
      'Security Hardening',
      'Performance Tuning',
      'Maintenance & Support',
    ],
  },
];
