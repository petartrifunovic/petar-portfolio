import Image from 'next/image';

const tools = [
  {
    title: 'Adobe Photoshop',
    description:
      'Creating polished visual assets for digital and print, including marketing materials, banners, posters, social media graphics, and presentation visuals with strong attention to detail and brand consistency.',
    icon: '/timeline-icons/photoshop.svg',
  },
  {
    title: 'Adobe Illustrator',
    description:
      'Designing clean vector graphics, icons, illustrations, logos, and scalable visual elements for websites, publications, technical materials, and brand-focused design projects.',
    icon: '/timeline-icons/illustrator.svg',
  },
  {
    title: 'Adobe XD',
    description:
      'Building interactive wireframes, prototypes, and interface mockups that connect structure, visual design, and user flow into a clear and functional digital experience.',
    icon: '/timeline-icons/xd.svg',
  },
  {
    title: 'Figma',
    description:
      'Designing modern user interfaces, responsive layouts, design systems, and interactive prototypes that support collaboration, consistency, and efficient handoff to development.',
    icon: '/timeline-icons/figma.svg',
  },
  {
    title: 'Sketch',
    description:
      'Creating high-quality UI layouts, reusable components, wireframes, and polished interface concepts focused on usability, visual clarity, and smooth user experience.',
    icon: '/timeline-icons/sketch.svg',
  },
];

// The design tools as an index: number, mark and name on the left, what each is used for on the right.
const Toolkit = () => (
  <section id='toolkit' className='sec light' aria-labelledby='toolkit-title'>
    <div className='wrap'>
      <div data-reveal className='max-w-5xl'>
        <p className='eyebrow'>Creativity, strategy, experience</p>
        <h2 id='toolkit-title' className='h2 mt-6'>
          Turning ideas into <span className='text-primary'>exceptional</span>{' '}
          digital experiences
        </h2>
      </div>

      <ol className='mt-14 border-t border-(--line) lg:mt-20'>
        {tools.map((tool, index) => (
          <li
            key={tool.title}
            data-reveal
            className='group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 gap-y-4 border-b border-(--line) py-7 transition-colors duration-300 hover:bg-title/[0.035] sm:gap-x-8 lg:grid-cols-[3rem_minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-9'
          >
            <span className='hidden text-sm text-muted tabular-nums lg:block'>
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className='col-span-2 flex items-center gap-5 lg:col-span-1'>
              <span className='glass corner-sm grid h-16 w-16 shrink-0 place-items-center'>
                <Image
                  src={tool.icon}
                  alt=''
                  width={40}
                  height={40}
                  className='h-9 w-9 object-contain'
                />
              </span>
              <h3 className='text-[clamp(26px,2.7vw,44px)] leading-none tracking-[-0.045em] text-title transition-transform duration-500 ease-(--ease) group-hover:translate-x-2'>
                {tool.title}
              </h3>
            </div>
            <p className='col-span-2 max-w-[56ch] text-[17px] leading-relaxed font-medium text-title lg:col-span-1'>
              {tool.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Toolkit;
