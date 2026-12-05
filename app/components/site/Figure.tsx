import { cn } from '@/app/utils/cn';

/*
  Figures drawn in thin outline digits: Font Awesome Pro 7.3.1, Light
  (https://fontawesome.com/license, commercial licence). Every glyph sits in a 640 square with
  the digit standing from y 96 to 544; `x` is its ink from left to right. The plus is drawn to
  match, with the same 32-unit stroke.
*/
const GLYPHS: Record<string, { x: [number, number]; d: string }> = {
  '0': {
    x: [160, 480],
    d: 'M160 256C160 167.6 231.6 96 320 96C408.4 96 480 167.6 480 256L480 384C480 472.4 408.4 544 320 544C231.6 544 160 472.4 160 384L160 256zM320 128C249.3 128 192 185.3 192 256L192 384C192 454.7 249.3 512 320 512C390.7 512 448 454.7 448 384L448 256C448 185.3 390.7 128 320 128z',
  },
  '1': {
    x: [192, 448],
    d: 'M194 96L336 96L336 512L448 512L448 544L192 544L192 512L304 512L304 128L194 128L194 96z',
  },
  '2': {
    x: [160, 488],
    d: 'M176 96L389.9 96C444.1 96 488 139.9 488 194.1C488 233.2 464.8 268.6 428.9 284.1L259.5 357.3C218.5 375 192 415.4 192 460.1L192 512L480 512L480 544L160 544L160 460.1C160 402.7 194.1 350.7 246.8 327.9L416.1 254.7C440.3 244.2 455.9 220.4 455.9 194.1C455.9 157.6 426.3 128 389.8 128L176 128L176 96z',
  },
  '3': {
    x: [160, 480],
    d: 'M360 336L208 336L208 304L360 304C408.6 304 448 264.6 448 216C448 167.4 408.6 128 360 128L160 128L160 96L360 96C426.3 96 480 149.7 480 216C480 260.5 455.8 299.3 419.9 320C455.8 340.7 480 379.5 480 424C480 490.3 426.3 544 360 544L160 544L160 512L360 512C408.6 512 448 472.6 448 424C448 375.4 408.6 336 360 336z',
  },
  '4': {
    x: [128, 512],
    d: 'M160 112L160 96L128 96L128 416L416 416L416 544L448 544L448 416L512 416L512 384L448 384L448 96L416 96L416 384L160 384L160 112z',
  },
  '5': {
    x: [160, 480],
    d: 'M164.8 96L448 96L448 128L196.8 128L196.8 288L352 288C422.7 288 480 345.3 480 416C480 486.7 422.7 544 352 544L160 544L160 512L352 512C405 512 448 469 448 416C448 363 405 320 352 320L164.8 320L164.8 96z',
  },
  '6': {
    x: [144, 480],
    d: 'M400 96L416 96L416 128L280 128C222.6 128 176 174.6 176 232L176 320.4C200.9 290.8 238.3 272 280 272L344 272C419.1 272 480 332.9 480 408C480 483.1 419.1 544 344 544L280 544C204.9 544 144 483.1 144 408C144 406 144 404 144.1 402C144 401.3 144 400.7 144 400L144 232C144 156.9 204.9 96 280 96L400 96zM176 408C176 465.4 222.6 512 280 512L344 512C401.4 512 448 465.4 448 408C448 350.6 401.4 304 344 304L280 304C222.6 304 176 350.6 176 408z',
  },
  '7': {
    x: [160, 480],
    d: 'M464 96L480 96L480 116.4L477.7 120.2L224.2 544L186.9 544L435.8 128L160 128L160 96L464 96z',
  },
  '8': {
    x: [160, 480],
    d: 'M464 216C464 149.7 410.3 96 344 96L296 96C229.7 96 176 149.7 176 216C176 257.4 196.9 293.9 228.8 315.4C188.1 334.6 160 376 160 424C160 490.3 213.7 544 280 544L360 544C426.3 544 480 490.3 480 424C480 376 451.9 334.6 411.2 315.4C443.1 293.8 464 257.3 464 216zM344.1 336L360 336C408.6 336 448 375.4 448 424C448 472.6 408.6 512 360 512L280 512C231.4 512 192 472.6 192 424C192 375.4 231.4 336 280 336L344.1 336zM344.1 304L296 304C247.4 304 208.1 264.6 208.1 216C208.1 167.4 247.5 128 296.1 128L344.1 128C392.7 128 432.1 167.4 432.1 216C432.1 264.6 392.7 304 344.2 304z',
  },
  '9': {
    x: [144, 480],
    d: 'M336 384C381.2 384 421.6 363.1 448 330.5L448 408C448 465.4 401.4 512 344 512L208 512L208 544L344 544C419.1 544 480 483.1 480 408L480 239.9C480 160.4 415.5 96 336 96L288 96C208.5 96 144 160.5 144 240C144 319.5 208.5 384 288 384L336 384zM448 240C448 301.9 397.9 352 336 352L288 352C226.1 352 176 301.9 176 240C176 178.1 226.1 128 288 128L336 128C397.9 128 448 178.1 448 240z',
  },
  // small, standing on the digits' foot, its strokes as thick as theirs
  '+': {
    x: [240, 400],
    d: 'M304 384L336 384L336 448L400 448L400 480L336 480L336 544L304 544L304 480L240 480L240 448L304 448Z',
  },
};

/** Room either side of a glyph, in glyph units, so neighbours sit a stroke and a half apart. */
const SIDE = 24;
/** Height of a digit in glyph units: one em on screen. */
const HEIGHT = 448;

/**
 * A number such as "15+" drawn glyph by glyph. The digits are one em tall and take the text
 * colour; the plus carries the class `plus`. Screen readers get the value as text.
 */
const Figure = ({ value, className = '' }: { value: string; className?: string }) => (
  <span className={cn('figure', className)}>
    <span className='sr-only'>{value}</span>
    {[...value].map((char, index) => {
      const glyph = GLYPHS[char];
      if (!glyph) return null;
      const [left, right] = glyph.x;
      const width = right - left + SIDE * 2;
      return (
        <svg
          key={`${char}-${index}`}
          aria-hidden='true'
          viewBox={`${left - SIDE} 96 ${width} ${HEIGHT}`}
          fill='currentColor'
          className={char === '+' ? 'plus' : undefined}
          style={{ width: `${(width / HEIGHT).toFixed(4)}em` }}
        >
          <path d={glyph.d} />
        </svg>
      );
    })}
  </span>
);

export default Figure;
