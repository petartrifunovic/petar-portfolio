import type { CSSProperties } from 'react';
import { Merriweather_Sans } from 'next/font/google';
import './paycanon.css';

// The card titles' face in Paycanon (hr-app, components/typography/Fonts.ts). Its body face, Inter,
// is already the site's --font-body.
const heading = Merriweather_Sans({
  variable: '--font-pc-heading',
  subsets: ['latin'],
  weight: '700',
  display: 'swap',
});

type Tone = 'success' | 'warning' | 'error' | 'primary';
type Segment = { name: string; value: number; tone: Tone };
type Donut = {
  key: string;
  title: string;
  sub?: string;
  value: number;
  unit?: string;
  label: string[];
  segments: Segment[];
  // Said in place of the legend when there is nothing to break down.
  empty?: string;
  // When its ring starts drawing, in seconds: one after another while the whole dashboard is in
  // view. Employee Status Today draws again once it has lifted off (paycanon.css).
  at: number;
};

// The charts on Paycanon's dashboard (hr-app, app/(private)/dashboard: TodayStatusCard and the
// Upcoming Overlaps, Team Absences and Staffing Capacity cards), with the figures from its demo
// company as the portfolio shows them.
const DONUTS: Donut[] = [
  {
    key: 'status',
    title: 'Employee Status Today',
    value: 21,
    label: ['Total'],
    segments: [
      { name: 'Working Today', value: 18, tone: 'success' },
      { name: 'Vacation & Away', value: 1, tone: 'warning' },
      { name: 'Sick Leave', value: 2, tone: 'error' },
    ],
    at: 1.4,
  },
  {
    key: 'place',
    title: 'Remote / In Office',
    value: 18,
    label: ['Total'],
    segments: [
      { name: 'In Office', value: 13, tone: 'success' },
      { name: 'Remote', value: 5, tone: 'primary' },
    ],
    at: 0.95,
  },
  {
    key: 'overlaps',
    title: 'Upcoming Overlaps',
    sub: 'Next 14 days',
    value: 0,
    label: ['Total people', 'out of office'],
    segments: [{ name: 'All clear', value: 1, tone: 'success' }],
    empty: 'No overlapping absences in the next two weeks.',
    at: 1.1,
  },
  {
    key: 'absences',
    title: 'Team Absences',
    sub: 'Away, starting & returning soon',
    value: 3,
    label: ['Away', 'right now'],
    segments: [
      { name: 'Currently Away', value: 3, tone: 'error' },
      { name: 'Returning Soon', value: 1, tone: 'success' },
    ],
    at: 1.55,
  },
  {
    key: 'staffing',
    title: 'Staffing Capacity',
    sub: 'Flagged teams today',
    value: 73,
    unit: '%',
    label: ['Flagged', 'capacity'],
    segments: [
      { name: 'Present', value: 8, tone: 'success' },
      { name: 'Absent', value: 3, tone: 'error' },
    ],
    at: 1.25,
  },
];

// The ring as the app's DonutChart draws it with Recharts: 112 across, 5 thick, 4 degrees between
// slices, round ends, starting at three o'clock and going anticlockwise.
const SIZE = 112;
const RADIUS = 51.5;
const THICKNESS = 5;
const GAP = 4;
// How far a round end reaches past its slice's end along the ring, in degrees, so each slice is
// drawn short by that much and its ends land where Recharts' rounded corners do.
const CAP = (THICKNESS / 2 / RADIUS) * (180 / Math.PI);

// The delay before the first card comes up, and how long one ring takes to draw.
const CARD_IN = 0.45;
const DRAW = 0.9;

const slices = (segments: Segment[]) => {
  const gap = segments.length > 1 ? GAP : 0;
  const share = 360 - segments.length * gap;
  const sum = segments.reduce((total, s) => total + s.value, 0);
  let end = 0;
  return segments.map((segment, k) => {
    const start = k === 0 ? 0 : end + gap;
    const sweep = (segment.value / sum) * share;
    end = start + sweep;
    return { ...segment, start, sweep };
  });
};

const vars = (values: Record<string, string | number>) => values as CSSProperties;

const DonutCard = ({ donut, order }: { donut: Donut; order: number }) => {
  const ring = donut.at;
  const parts = slices(donut.segments);
  const whole = parts.length === 1;

  return (
    <div
      className={`pc-card pc-card--${donut.key}`}
      style={vars({ '--d': `${CARD_IN + order * 0.09}s` })}>
      <div>
        <b className={donut.sub ? 'pc-title has-sub' : 'pc-title'}>{donut.title}</b>
        {donut.sub && <span className="pc-sub">{donut.sub}</span>}
      </div>
      <div className="pc-body">
        <div className="pc-donut">
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`}>
            {parts.map((part) => (
              <circle
                key={part.name}
                className={`pc-slice pc-tone--${part.tone}`}
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS}
                pathLength={360}
                style={vars({
                  '--a': whole ? 0 : part.start + CAP,
                  '--l': whole ? 360 : Math.max(0.01, part.sweep - 2 * CAP),
                  '--del': `${(ring + (part.start / 360) * DRAW).toFixed(3)}s`,
                  '--dur': `${((part.sweep / 360) * DRAW).toFixed(3)}s`,
                })}
              />
            ))}
          </svg>
          <div className="pc-centre">
            <span className="pc-value" style={vars({ '--to': donut.value, '--del': `${ring}s` })}>
              {donut.unit}
            </span>
            <span className="pc-label">
              {donut.label.map((line, k) => (
                <span key={line}>
                  {k > 0 && <br />}
                  {line}
                </span>
              ))}
            </span>
          </div>
        </div>
        {donut.empty ? (
          <p className="pc-empty" style={vars({ '--del': `${ring + 0.35}s` })}>
            {donut.empty}
          </p>
        ) : (
          <div className="pc-legend">
            {parts.map((part) => (
              <div
                key={part.name}
                className="pc-row"
                style={vars({ '--del': `${(ring + (part.start / 360) * DRAW).toFixed(3)}s` })}>
                <span className="pc-name">
                  <i className={`pc-tone--${part.tone}`} />
                  <span>{part.name}</span>
                </span>
                <b>{part.value}</b>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// The Staffing Capacity Today card under the charts (hr-app, dashboard/components/
// StaffingWarningsCard.tsx), with the demo company's figures as the portfolio shows them: the
// summary tiles, the Departments tab and its table, offices listed under their department.
type Severity = 'critical' | 'warning';
type Team = {
  name: string;
  severity: Severity;
  absent: number;
  of: number;
  group: string;
  reason: string;
  returns: string;
  share: string;
  // An office of the department above it, indented under it.
  office?: boolean;
  // A department whose offices are showing under it.
  open?: boolean;
};

const TEAMS: Team[] = [
  {
    name: 'Product',
    severity: 'critical',
    absent: 2,
    of: 3,
    group: 'All US offices',
    reason: '2 Vacation',
    returns: 'Tomorrow',
    share: '66.7',
    open: true,
  },
  {
    name: 'San Francisco HQ (US)',
    severity: 'warning',
    absent: 1,
    of: 2,
    group: 'San Francisco HQ (US)',
    reason: '1 Vacation',
    returns: 'Aug 14',
    share: '50',
    office: true,
  },
  {
    name: 'Austin Office (US)',
    severity: 'critical',
    absent: 1,
    of: 1,
    group: 'Austin Office (US)',
    reason: '1 Vacation',
    returns: 'Tomorrow',
    share: '100',
    office: true,
  },
  {
    name: 'Customer Support',
    severity: 'critical',
    absent: 2,
    of: 3,
    group: 'Austin Office (US)',
    reason: '1 Sick, 1 Vacation',
    returns: 'Aug 15',
    share: '66.7',
  },
  {
    name: 'Engineering',
    severity: 'warning',
    absent: 3,
    of: 6,
    group: 'All US offices',
    reason: '3 Vacation',
    returns: 'Aug 15',
    share: '50',
    open: true,
  },
  {
    name: 'San Francisco HQ (US)',
    severity: 'warning',
    absent: 2,
    of: 4,
    group: 'San Francisco HQ (US)',
    reason: '2 Vacation',
    returns: 'Aug 16',
    share: '50',
    office: true,
  },
  {
    name: 'Austin Office (US)',
    severity: 'warning',
    absent: 1,
    of: 2,
    group: 'Austin Office (US)',
    reason: '1 Vacation',
    returns: 'Aug 15',
    share: '50',
    office: true,
  },
  {
    name: 'Sales',
    severity: 'warning',
    absent: 2,
    of: 4,
    group: 'All US offices',
    reason: '2 Vacation',
    returns: 'Aug 14',
    share: '50',
    open: true,
  },
  {
    name: 'San Francisco HQ (US)',
    severity: 'warning',
    absent: 1,
    of: 2,
    group: 'San Francisco HQ (US)',
    reason: '1 Vacation',
    returns: 'Aug 14',
    share: '50',
    office: true,
  },
  {
    name: 'Austin Office (US)',
    severity: 'warning',
    absent: 1,
    of: 2,
    group: 'Austin Office (US)',
    reason: '1 Vacation',
    returns: 'Aug 16',
    share: '50',
    office: true,
  },
  {
    name: 'Finance',
    severity: 'warning',
    absent: 1,
    of: 2,
    group: 'San Francisco HQ (US)',
    reason: '1 Sick',
    returns: 'Aug 17',
    share: '50',
  },
  {
    name: 'People Ops',
    severity: 'warning',
    absent: 1,
    of: 2,
    group: 'San Francisco HQ (US)',
    reason: '1 Paid',
    returns: 'Tomorrow',
    share: '50',
  },
];

// Each severity's word and colour: the Status badge, the dot, the bar and the percentage.
const STATUS: Record<Severity, { label: string; tone: 'error' | 'warning' }> = {
  critical: { label: 'Critical', tone: 'error' },
  warning: { label: 'At risk', tone: 'warning' },
};

type TileTone = 'primary' | 'gray' | 'success' | 'error' | 'warning';
const TILES: { label: string; value: string; sub: string; tone: TileTone; ring?: number }[] = [
  { label: 'Flagged Capacity', value: '45%', sub: '9 of 20 present', tone: 'primary', ring: 45 },
  { label: 'Flagged Team Size', value: '20', sub: 'People in under-staffed teams', tone: 'gray' },
  { label: 'Present (Flagged)', value: '9', sub: '45% of flagged', tone: 'success' },
  { label: 'Absent (Flagged)', value: '11', sub: '55% of flagged', tone: 'error' },
  { label: 'Lowest Capacity', value: '0%', sub: 'Product (US)', tone: 'warning', ring: 0 },
];

// The tiles' CapacityRing as Recharts' RadialBarChart lays it out: a 68px disc, the 3px bar on a
// radius of 32.75px (so the disc's edge trims it a hair), from twelve o'clock clockwise, round
// ends kept inside the arc. In hundredths of the ring, like its pathLength.
const TILE_RADIUS = 32.75;
const TILE_CAP = ((1.5 / TILE_RADIUS) * (180 / Math.PI)) / 3.6;

// When the camera reaches the table, its rings draw; the bars fill as it reaches them, row by row.
const TILES_AT = 3.3;
const BARS_AT = 5;

// HeadcountBar, 6px high with round ends, drawn rather than boxed so every row's bar keeps the
// same height when the camera is in close. It runs the width of its cell (169px at this table's
// width), stretched to it, so an end's 3px radius is this much of the 100 across.
const BAR_RX = (3 / 169) * 100;

const CapacityRing = ({ value }: { value: number }) => (
  <span className="pc-ring">
    <svg viewBox="0 0 68 68">
      <circle className="pc-ring__track" cx={34} cy={34} r={TILE_RADIUS} />
      {value > 0 && (
        <circle
          className="pc-ring__bar"
          cx={34}
          cy={34}
          r={TILE_RADIUS}
          pathLength={100}
          style={vars({ '--a': TILE_CAP, '--l': value - 2 * TILE_CAP, '--del': `${TILES_AT}s` })}
        />
      )}
    </svg>
    <b>{value}%</b>
  </span>
);

// DataTable's LockIcon, the icon the app marks its frozen columns with
const Lock = () => (
  <svg className="pc-lock" viewBox="0 0 640 640" aria-hidden="true">
    <path d="M320 96C355.3 96 384 124.7 384 160L384 224L256 224L256 160C256 124.7 284.7 96 320 96zM192 160L192 224C156.7 224 128 252.7 128 288L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 288C512 252.7 483.3 224 448 224L448 160C448 89.3 390.7 32 320 32C249.3 32 192 89.3 192 160zM344 360L344 440C344 453.3 333.3 464 320 464C306.7 464 296 453.3 296 440L296 360C296 346.7 306.7 336 320 336C333.3 336 344 346.7 344 360z" />
  </svg>
);

// Hugeicons' chevron-down, arrow-left-01 and arrow-right-01, the app's icon set
const Stroke = ({ className, d }: { className: string; d: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d={d}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);
const CHEVRON = 'M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9';
const LEFT = 'M15 6C15 6 9.00001 10.4189 9 12C8.99999 13.5812 15 18 15 18';
const RIGHT = 'M9.00005 6C9.00005 6 15 10.4189 15 12C15 13.5812 9 18 9 18';

const StaffingCard = () => (
  <div className="pc-staff">
    <b className="pc-staff__title">Staffing Capacity Today</b>
    <div className="pc-staff__body">
      <p className="pc-note">
        Figures below cover only teams with 30%+ absent today, not your whole company. See
        &quot;Employee Status Today&quot; above for company-wide numbers.
      </p>
      <div className="pc-tiles">
        {TILES.map((tile) => (
          <div key={tile.label} className={`pc-tile pc-t--${tile.tone}`}>
            <div>
              <p className="pc-tile__label">{tile.label}</p>
              <p className="pc-tile__value">{tile.value}</p>
              <p className="pc-tile__sub">{tile.sub}</p>
            </div>
            {tile.ring !== undefined && <CapacityRing value={tile.ring} />}
          </div>
        ))}
        {/* Flagged Capacity again, drawn two and a half times the size and set small over its tile,
            so it stays sharp when it lifts off and comes forward (paycanon.css) */}
        <div className="pc-tile pc-t--primary pc-float">
          <div>
            <p className="pc-tile__label">{TILES[0].label}</p>
            <p className="pc-tile__value pc-tile__count" style={vars({ '--to': 45 })}>
              %
            </p>
            <p className="pc-tile__sub">{TILES[0].sub}</p>
          </div>
          <CapacityRing value={45} />
        </div>
      </div>
      <div className="pc-tabs">
        <div className="pc-tablist">
          <span className="pc-tab is-on">
            Departments<i>2</i>
          </span>
          <span className="pc-tab">
            Positions<i>7</i>
          </span>
        </div>
        <div className="pc-chips">
          <p>6 flagged departments</p>
          <div>
            <span className="pc-badge pc-t--primary">All 6</span>
            <span className="pc-badge pc-t--error">Critical 2</span>
            <span className="pc-badge pc-t--warning">At risk 4</span>
            <span className="pc-badge pc-t--success">Stable 0</span>
          </div>
        </div>
        <div className="pc-panel">
          <div className="pc-table">
            <table>
              <colgroup>
                <col className="pc-col--name" />
                <col className="pc-col--status" />
                <col className="pc-col--absent" />
                <col className="pc-col--pin" />
                <col className="pc-col--group" />
                <col className="pc-col--reason" />
                <col className="pc-col--returns" />
                <col />
                <col className="pc-col--share" />
              </colgroup>
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Absent</th>
                  <th className="pc-pin">
                    <Lock />
                  </th>
                  <th>Group</th>
                  <th>Reason</th>
                  <th>Returns</th>
                  <th>Absence</th>
                  <th className="pc-share">Absent %</th>
                </tr>
              </thead>
              <tbody>
                {TEAMS.map((team, k) => {
                  const status = STATUS[team.severity];
                  return (
                    <tr
                      key={k}
                      className={`pc-t--${status.tone}${team.office ? ' is-office' : ''}`}>
                      <td>
                        <div className="pc-dept">
                          <svg className="pc-dot" viewBox="0 0 4 4" aria-hidden="true">
                            <circle cx={2} cy={2} r={2} />
                          </svg>
                          <span>{team.name}</span>
                          {team.open && <Stroke className="pc-chev" d={CHEVRON} />}
                        </div>
                      </td>
                      <td>
                        <span className="pc-badge">{status.label}</span>
                      </td>
                      <td>
                        {team.absent} of {team.of}
                      </td>
                      <td className="pc-pin" />
                      <td>
                        <span className="pc-badge pc-badge--plain">{team.group}</span>
                      </td>
                      <td className="pc-reason">{team.reason}</td>
                      <td>{team.returns}</td>
                      <td>
                        <svg
                          className="pc-bar"
                          viewBox="0 0 100 30"
                          preserveAspectRatio="none"
                          aria-hidden="true">
                          <rect
                            className="pc-bar__track"
                            y={12}
                            width={100}
                            height={6}
                            rx={BAR_RX}
                            ry={3}
                          />
                          <rect
                            className="pc-bar__fill"
                            y={12}
                            width={(team.absent / team.of) * 100}
                            height={6}
                            rx={BAR_RX}
                            ry={3}
                            style={vars({ '--del': `${(BARS_AT + k * 0.05).toFixed(2)}s` })}
                          />
                        </svg>
                      </td>
                      <td className="pc-share">{team.share}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="pc-foot">
            <span>
              <Lock />
              Department, Status and Absent columns are frozen for quick scanning.
            </span>
            <span>
              <Stroke className="pc-arrow" d={LEFT} />
              Scroll horizontally to view more columns
              <Stroke className="pc-arrow" d={RIGHT} />
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Web design and development, second build: Paycanon's dashboard in the app's dark theme, laid
// out as the app lays it out on a laptop (two across, Staffing Capacity the full width) or, in a
// wide panel, as on a desktop (two across, then three), seen in perspective (2026-12-03, Petar).
// The cards come up and the rings draw as the dashboard tilts up to face you; the camera scrolls
// down to the Staffing Capacity table, goes in on the frozen columns and their padlock, across to
// the absence bars as they fill, and climbs back up to the card's tiles. There Flagged Capacity
// lifts off, comes forward, turned, and draws its ring and counts its figure again; then the
// camera whips back up to the charts and the card drops into the free place beside Staffing
// Capacity, the grid giving under it. On a desktop the dashboard leans toward the pointer (WebReel).
const PaycanonScene = () => (
  <div className={`reel__scene reel__em scn-b ${heading.variable}`}>
    <div className="pc-bg">
      <div className="reel__em reel__stage pc-stage">
        <div className="pc-cam">
          <div className="pc-app">
            {DONUTS.map((donut, k) => (
              <DonutCard key={donut.key} donut={donut} order={k} />
            ))}
            {/* The free place beside Staffing Capacity, where Flagged Capacity lands once it has
                lifted off the table below (2026-12-04, Petar) */}
            <div className="pc-slot">
              <div className="pc-card pc-card--flag pc-t--primary">
                <div>
                  <p className="pc-tile__label">{TILES[0].label}</p>
                  <p className="pc-tile__value">{TILES[0].value}</p>
                  <p className="pc-tile__sub">{TILES[0].sub}</p>
                </div>
                <CapacityRing value={45} />
              </div>
            </div>
          </div>
          <div className="pc-below">
            <StaffingCard />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default PaycanonScene;
