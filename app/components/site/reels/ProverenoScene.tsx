import type { CSSProperties, ReactNode } from 'react';
import { useId } from 'react';
import { Open_Sans } from 'next/font/google';
import { P_UI } from './proverenoApp';
import './provereno.css';

// The app's heading face (home-services, components/typography/Fonts.tsx). Its body face, Inter, is
// already the site's --font-body.
const heading = Open_Sans({
  variable: '--font-pv-heading',
  subsets: ['latin'],
  weight: ['700', '800'],
  display: 'swap',
  preload: false,
});

// The verified seal and its tick (home-services, features/VerifiedBadge.tsx).
const SEAL =
  'M273.2 63.5L243.3 32.8C237.3 56.6 228.2 92.2 216.2 139.8C169 126.5 133.6 116.5 110 109.8C116.7 133.4 126.7 168.8 140 216C92.4 228.1 56.8 237.1 33 243.1C50.6 260.2 76.9 285.9 112.1 320.1C76.9 354.3 50.6 380 33 397.1C56.8 403.1 92.4 412.2 140 424.2C126.7 471.4 116.7 506.8 110 530.4C133.6 523.7 169 513.7 216.2 500.4C228.3 548 237.3 583.6 243.3 607.4C260.4 589.8 286.1 563.5 320.3 528.3C354.5 563.5 380.2 589.8 397.3 607.4C403.3 583.6 412.4 548 424.4 500.4C471.6 513.7 507 523.7 530.6 530.4C523.9 506.8 513.9 471.4 500.6 424.2C548.2 412.1 583.8 403.1 607.6 397.1C590 380 563.7 354.3 528.5 320.1C563.7 285.9 590 260.2 607.6 243.1C583.8 237.1 548.2 228 500.6 216C513.9 168.8 523.9 133.4 530.6 109.8C507 116.5 471.6 126.5 424.4 139.8C412.3 92.2 403.3 56.6 397.3 32.8C380.2 50.4 354.5 76.7 320.3 111.9L273.2 63.5z';
const SEAL_TICK =
  'M557 152.9L538.2 178.8L282.2 530.8L260.2 561.1C259.5 560.4 208 508.9 105.7 406.6L83 384L128.3 338.7C130.2 340.6 171.6 382 252.4 462.8L486.4 141.1L505.2 115.2L557 152.8z';

// Heating & AC as the steps show it (server/dev-data services.json).
const KINDS = [
  [
    'Air conditioning',
    'Split and multi-split systems and ventilation: fitting, cleaning, recharging and repair.',
  ],
  ['Heating', 'Boilers, radiators, underfloor heating, stoves and heat pumps.'],
] as const;
const JOBS = [
  ['AC installation', 'Fitting a new split unit, indoor and outdoor.'],
  ['AC servicing & cleaning', 'Seasonal clean, filter change and gas check.'],
  ['AC repair', 'Diagnosing and fixing a unit that is not cooling.'],
  ['Multi-split systems', 'Multiple indoor units on one outdoor condenser.'],
  ['Ventilation duct cleaning', 'Cleaning the ducts, grilles and fans of a ventilation system.'],
] as const;

// The steps for a service with more than one kind of work (features/home/ServiceSteps.tsx), and what
// the drawer's title says at each.
const STEPS = ['Kind of work', 'The job', 'How to go on', 'Professionals'];
const TITLES = ['Heating & AC', 'Air conditioning', 'AC installation'];

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

const Ui = ({ name, className, fill }: { name: string; className?: string; fill?: string }) => (
  <svg viewBox={P_UI[name].viewBox} className={className} fill={fill ?? 'currentColor'}>
    {P_UI[name].paths.map((path) => (
      <path key={path.d} d={path.d} opacity={path.o} />
    ))}
  </svg>
);

// A finger on the glass: where and when it taps, in the scene's seconds.
const Touch = ({ t, x = '50%', y = '50%' }: { t: number; x?: string; y?: string }) => (
  <span className="pv-touch" style={v({ '--t': `${t}s`, left: x, top: y })} />
);

const Choice = ({
  label,
  note,
  tap,
  lift = false,
}: {
  label: string;
  note: string;
  tap?: number;
  lift?: boolean;
}) => (
  <div
    className={`pv-choice${tap ? ' pv-choice--pick' : ''}${lift ? ' pv-choice--lift' : ''}`}
    style={tap ? v({ '--t': `${tap + 0.1}s` }) : undefined}>
    <span className="pv-radio" />
    <span className="pv-choice__text">
      <span className="pv-choice__label">{label}</span>
      <span className="pv-choice__note">{note}</span>
    </span>
    {tap && <Touch t={tap} x="58%" />}
  </div>
);

// One step of ServiceSteps as its drawer shows it: the title, the step line and its progress, then
// the step's own body. Here each one is a card of its own, out of the phone.
const Sheet = ({ step, children }: { step: number; children: ReactNode }) => (
  <div className={`pv-sheet pv-sheet--${step}`}>
    <div className="pv-dhead">
      <span className="pv-title">{TITLES[step - 1]}</span>
      <Ui name="xmark" className="pv-close" />
    </div>
    <div className="pv-dbody">
      <div className="pv-progress">
        <div className="pv-progress__text">
          <b>
            Step {step} of {STEPS.length} · {STEPS[step - 1]}
          </b>
          <span>Next: {STEPS[step]}</span>
        </div>
        <ol>
          {STEPS.map((name, k) => (
            <li
              key={name}
              className={
                k < step ? (k === step - 1 && k > 0 ? 'pv-seg pv-seg--new' : 'pv-seg') : undefined
              }
            />
          ))}
        </ol>
      </div>
      {children}
    </div>
  </div>
);

// Provereno: finding a service, step by step (home-services, features/home/ServiceSteps.tsx), in
// English and without the phone, close up, each step shot its own way (2026-12-03, Petar): the first
// rises out of the depth and the camera pushes in on the kinds, the one tapped lifts off the card and
// flies out through the screen; the job swings up off the table and is swiped away; how to go on
// turns in like a page, the way tapped lifts and the card steps back. Then the cards from its join
// section (features/home/JoinCta.tsx) zoom in one after another as the camera orbits round them.
const ProverenoScene = () => {
  const uid = `pv${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <div className={`reel__scene reel__em scn-pv ${heading.variable}`}>
      <svg className="pv-sprite" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-primary`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4392F9" />
            <stop offset="100%" stopColor="#0060C2" />
          </linearGradient>
          <linearGradient id={`${uid}-accent`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFCC00" />
            <stop offset="100%" stopColor="#8C6300" />
          </linearGradient>
        </defs>
      </svg>

      <div className="pv-arch">
        <div className="reel__em reel__stage pv-stage">
          <div className="pv-space">
            <Sheet step={1}>
              <div className="pv-proof">
                <span className="pv-proof__row">
                  <span className="pv-faces">
                    {['MJ', 'DS', 'NP'].map((face) => (
                      <span key={face}>
                        <span>{face}</span>
                      </span>
                    ))}
                  </span>
                  <span className="pv-rating">
                    <Ui name="star-solid" />
                    <b>
                      4.8<span>/5</span>
                    </b>
                    <span>(96)</span>
                  </span>
                </span>
                <b className="pv-proof__count">24 professionals offer this service</b>
              </div>
              <h5>What kind of work?</h5>
              <div className="pv-choices">
                {KINDS.map(([label, note], k) => (
                  <Choice
                    key={label}
                    label={label}
                    note={note}
                    tap={k === 0 ? 1.75 : undefined}
                    lift={k === 0}
                  />
                ))}
              </div>
            </Sheet>

            <Sheet step={2}>
              <h5>What needs doing?</h5>
              <div className="pv-choices">
                {JOBS.slice(0, 4).map(([label, note], k) => (
                  <Choice key={label} label={label} note={note} tap={k === 0 ? 3.95 : undefined} />
                ))}
              </div>
            </Sheet>

            <Sheet step={3}>
              <div className="pv-strip">
                <span>Air conditioning · AC installation</span>
                <b>Change</b>
              </div>
              <h5>How would you like to go on?</h5>
              <div className="pv-ways">
                <div className="pv-way">
                  <span className="pv-way__top">
                    <span className="pv-way__ic">
                      <Ui name="user-group-light" />
                    </span>
                    <b>Choose a professional</b>
                    <Ui name="chevron-right" className="pv-way__go" />
                  </span>
                  <span className="pv-way__body">
                    Compare profiles, prices and ratings, then hire the one who suits you.
                  </span>
                </div>
                <div className="pv-way pv-way--tap">
                  <span className="pv-way__top">
                    <span className="pv-way__ic pv-way__ic--post">
                      <Ui name="paper-plane-light" />
                    </span>
                    <b>Post the job for free</b>
                    <Ui name="chevron-right" className="pv-way__go" />
                  </span>
                  <span className="pv-way__body">
                    Describe the job once and professionals send you offers. You pick the one that
                    suits you.
                  </span>
                  <Touch t={6.1} x="55%" y="40%" />
                </div>
              </div>
            </Sheet>
          </div>
        </div>
      </div>

      {/* The join cards, in front of the steps */}
      <div className="reel__em reel__stage pv-stage">
        <div className="pv-cards">
          <div className="pv-orbit">
            <div className="pv-card pv-card--offer">
              <span className="pv-badges">
                <span className="pv-badge pv-badge--verified">
                  <svg viewBox="0 0 640 640">
                    <path fill={`url(#${uid}-primary)`} d={SEAL} />
                    <path fill="#EDF5FF" transform="translate(160 151) scale(0.5)" d={SEAL_TICK} />
                  </svg>
                  <span>Verified</span>
                </span>
                <span className="pv-badge pv-badge--guarantee">
                  <Ui name="guarantees-the-work" fill={`url(#${uid}-accent)`} />
                  <span>Guarantee</span>
                </span>
              </span>
              <span className="pv-save">
                <span className="pv-save__ring" />
                <Ui name="bookmark-regular" className="pv-save__off" />
                <Ui name="bookmark-solid" className="pv-save__on" />
              </span>
              <span className="pv-who">
                <span className="pv-av pv-av--mj">
                  <span>MJ</span>
                </span>
                <span className="pv-who__text">
                  <span className="pv-who__name">Michael J.</span>
                  <span className="pv-price">Air conditioner installation · 9,000 RSD</span>
                </span>
              </span>
              <span className="pv-meta">
                <span>
                  <Ui name="star-solid" className="pv-meta__star" />
                  <b>4.9/5</b>
                  <span className="pv-meta__muted">(12)</span>
                </span>
                <span className="pv-meta__city">
                  <Ui name="location-dot-solid" className="pv-meta__pin" />
                  Belgrade
                </span>
              </span>
            </div>

            <div className="pv-card pv-card--accepted">
              <span className="pv-hand">
                <Ui name="handshake-light" />
              </span>
              <span className="pv-acc">
                <b>Offer accepted</b>
                <span>9,000 RSD · tomorrow at 10:00</span>
              </span>
            </div>

            <div className="pv-card pv-card--review">
              <span className="pv-rev">
                <span className="pv-av pv-av--ap">
                  <span>AP</span>
                </span>
                <span className="pv-rev__text">
                  <b>Amanda P.</b>
                  <span className="pv-stars">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Ui key={star} name="star-solid" className="pv-star" />
                    ))}
                  </span>
                </span>
              </span>
              <span className="pv-lines">
                {[0, 1, 2].map((line) => (
                  <span key={line} style={v({ '--i': line })} />
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProverenoScene;
