import type { CSSProperties, ReactNode } from 'react';
import { at, dice, flat, front, line, quad, side, type P } from '@/lib/iso';
import { photos } from '@/lib/site';
import { BuildingDrawing } from './Building';
import Plan, { walls } from './Plan';
import Split from './Split';

type Tone = [top: string, front: string, side: string];
type Solid = { at: [x0: number, x1: number, y0: number, y1: number, z0: number, z1: number]; tone: Tone };

const WHITE: Tone = ['#ffffff', '#8db4d6', '#cfe3f3'];
const BLUE: Tone = ['#5cc8ff', '#0075b8', '#01adff'];
const LIME: Tone = ['#eefb9a', '#a9bf1e', '#dff73f'];
const RACK: Tone = ['#2a5f90', '#0a2d4d', '#123f68'];
const CLADDING: Tone = ['#f4f8fb', '#2d5f8b', '#4279a8'];
const STONE: Tone = ['#f1f3f5', '#a3adb8', '#cdd4da'];

// Far solids first, so near ones cover them.
const Solids = ({ list }: { list: Solid[] }) => (
  <>
    {[...list].sort((a, b) => a.at[0] + a.at[1] + a.at[2] + a.at[3] - (b.at[0] + b.at[1] + b.at[2] + b.at[3])).map(({ at: [x0, x1, y0, y1, z0, z1], tone }, i) => (
      <g key={i} strokeWidth="0.7">
        <path d={front(y1, x0, x1, z0, z1)} fill={tone[1]} stroke={tone[1]} />
        <path d={side(x1, y0, y1, z0, z1)} fill={tone[2]} stroke={tone[2]} />
        <path d={flat(z1, x0, x1, y0, y1)} fill={tone[0]} stroke={tone[0]} />
      </g>
    ))}
  </>
);

// Cuts a long run into one-metre pieces so the pieces can be sorted by depth.
function run([x0, y0, x1, y1]: number[], half: number, z0: number, z1: number, tone: Tone, gaps: number[] = []): Solid[] {
  const along = y0 === y1;
  const [from, to] = along ? [x0, x1] : [y0, y1];
  const list: Solid[] = [];
  for (let p = from; p < to; p++) {
    if (gaps.includes(p)) continue;
    const q = Math.min(p + 1, to);
    list.push({ at: along ? [p, q, y0 - half, y0 + half, z0, z1] : [x0 - half, x0 + half, p, q, z0, z1], tone });
  }
  return list;
}

const gapsFor = (wall: number[]) => (wall[1] === 6 && wall[3] === 6 ? [6, 9, 17, 21] : wall[1] === 8 && wall[3] === 8 ? [3, 12, 18] : []);
const planWalls = [
  ...walls.flatMap((wall) => run(wall, 0.12, 0, 1.7, WHITE, gapsFor(wall))),
  ...run([0, 0, 24, 0], 0.2, 0, 1.7, WHITE), ...run([0, 14, 24, 14], 0.2, 0, 1.7, WHITE),
  ...run([0, 0, 0, 14], 0.2, 0, 1.7, WHITE, [6]), ...run([24, 0, 24, 14], 0.2, 0, 1.7, WHITE, [6]),
];
const branches: [x: number, y0: number, y1: number][] = [[4, 6.5, 2], [12, 6.5, 2], [18, 6.5, 2], [22, 6.5, 2], [4, 7.5, 12], [12, 7.5, 12], [20, 7.5, 12]];
const ducts = [
  ...run([1, 7, 23, 7], 0.42, 3.6, 4.3, BLUE),
  ...branches.flatMap(([x, a, b]) => run([x, Math.min(a, b), x, Math.max(a, b)], 0.24, 3.7, 4.2, BLUE)),
  ...branches.map(([x, , y]): Solid => ({ at: [x - 0.5, x + 0.5, y - 0.5, y + 0.5, 3.3, 3.7], tone: WHITE })),
];
const pipes = [3.4, 10].flatMap((y) => [...run([1, y, 23, y], 0.12, 2.4, 2.64, LIME), ...[7, 15, 21].map((x): Solid => ({ at: [x, x + 0.5, y - 0.26, y + 0.26, 2.26, 2.78], tone: LIME }))]);

/** One floor as four layers. --p (0 to 1) pulls them apart. */
export function Exploded() {
  return (
    <svg className="exploded" viewBox="-345 -215 920 830" role="img" aria-label="One floor of a building pulled apart into its floor slab, walls, pipes and ducts">
      <g data-layer="slab">
        <path d={flat(0, -1, 25, -1, 15)} fill="#0d4274" />
        <path d={quad([-1, 15, 0], [25, 15, 0], [25, 15, -0.5], [-1, 15, -0.5]) + quad([25, -1, 0], [25, 15, 0], [25, 15, -0.5], [25, -1, -0.5])} fill="#06305a" />
        <path d={Array.from({ length: 13 }, (_, i) => line([i * 2, 0, 0], [i * 2, 14, 0])).join('') + Array.from({ length: 8 }, (_, i) => line([0, i * 2, 0], [24, i * 2, 0])).join('')} stroke="#2b6298" fill="none" />
      </g>
      <g data-layer="walls"><Solids list={planWalls} /></g>
      <g data-layer="pipes">
        <Solids list={pipes} />
        <path className="flow" d={line([1, 3.4, 2.66], [23, 3.4, 2.66]) + line([1, 10, 2.66], [23, 10, 2.66])} stroke="#00284c" strokeWidth="2" fill="none" />
      </g>
      <g data-layer="ducts">
        <Solids list={ducts} />
        <path className="flow" d={line([1, 7, 4.32], [23, 7, 4.32]) + branches.map(([x, a, b]) => line([x, a, 4.22], [x, b, 4.22])).join('')} stroke="#fff" strokeWidth="3.4" fill="none" />
      </g>
    </svg>
  );
}

function ScanPlan() {
  const move = (from: number) => ({ transform: `translateX(calc((var(--split) - ${from}) * 7.2px))` });
  return (
    <svg viewBox="-84 -84 712 462" role="img" aria-label="A floor plan shown as scan points on the left and as a finished drawing on the right">
      <defs><clipPath id="sp-a"><rect x="-664" y="-400" width="1300" height="1200" style={move(100)} /></clipPath><clipPath id="sp-b"><rect x="-84" y="-400" width="1300" height="1200" style={move(0)} /></clipPath></defs>
      <rect x="-400" y="-400" width="1500" height="1200" fill="#00284c" />
      <g clipPath="url(#sp-a)" className="as-points"><Plan /></g>
      <g clipPath="url(#sp-b)"><rect x="-400" y="-400" width="1500" height="1200" fill="#fff" /><Plan /></g>
      <path d="M-84 -400V800" stroke="#dff73f" strokeWidth="3" style={move(0)} />
    </svg>
  );
}

const racks: Solid[] = [0, 3.6, 7.2].flatMap((y) => Array.from({ length: 12 }, (_, i): Solid => ({ at: [i, i + 0.94, y, y + 1.7, 0, 4.4], tone: RACK })));
const lights = (() => {
  const random = dice(11);
  const colours = ['#01adff', '#dff73f', '#99d6ff'];
  const rows: { y: number; d: string[] }[] = [];
  for (const y of [1.7, 5.3, 8.9]) {
    const d = ['', '', ''];
    for (let x = 0; x < 12; x++) for (let z = 0.4; z < 4.2; z += 0.3) if (random() > 0.3) { const a = x + 0.12 + random() * 0.3; d[Math.floor(random() * 2.99)] += line([a, y, z], [a + 0.12 + random() * 0.4, y, z]); }
    rows.push({ y, d });
  }
  return { colours, rows };
})();

function DataHall() {
  return (
    <svg viewBox="-150 -120 382 436" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Rows of server racks in a data hall">
      <rect x="-600" y="-600" width="1600" height="1600" fill="#001a33" />
      <path d={flat(0, -3, 16, -3, 14)} fill="#0b3358" />
      <path d={Array.from({ length: 20 }, (_, i) => line([i - 3, -3, 0], [i - 3, 14, 0]) + line([-3, i - 3, 0], [16, i - 3, 0])).join('')} stroke="#1c4d7a" fill="none" />
      {lights.rows.map(({ y, d }, i) => (
        <g key={y}>
          <Solids list={racks.filter((rack) => rack.at[3] === [1.7, 3.6 + 1.7, 7.2 + 1.7][i])} />
          {d.map((path, n) => <path key={n} className="blink" style={{ animationDelay: `${(i * 3 + n) * -0.43}s` }} d={path} stroke={lights.colours[n]} strokeWidth="2.4" fill="none" />)}
          <Solids list={run([-1, y + 0.9, 14, y + 0.9], 0.3, 5.2, 5.5, WHITE)} />
        </g>
      ))}
    </svg>
  );
}

const Tree = ({ p, r = 22 }: { p: P; r?: number }) => {
  const [x, y] = at(p).split(' ').map(Number);
  return <g><path d={`M${x} ${y}v${-r * 1.4}`} stroke="#5b4a40" strokeWidth="5" /><g><circle cx={x} cy={y - r * 2} r={r} fill="#3e7e5c" /><circle cx={x + r * 0.25} cy={y - r * 2.25} r={r * 0.7} fill="#68a878" /></g></g>;
};

function Campus() {
  const bays = Array.from({ length: 9 }, (_, i) => i * 1.9 + 0.5);
  return (
    <svg viewBox="-150 -240 575 656" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A two-storey school building with a glazed entrance">
      <rect x="-600" y="-600" width="1600" height="1600" fill="#c4d8e8" />
      <path d={flat(0, -20, 40, 11.4, 14)} fill="#aebfcd" />
      <path d={flat(0, 6.2, 8.8, 6, 12)} fill="#e4edf4" />
      <Tree p={[-1.6, 3, 0]} /><Tree p={[19, -1, 0]} r={26} />
      <Solids list={[{ at: [0, 17.6, 0, 6, 0, 6.4], tone: CLADDING }]} />
      <path d={flat(6.4, 0.5, 17.1, 0.5, 5.5)} fill="#b9c1c8" />
      {[0.9, 3.9].map((z) => <path key={z} d={bays.map((x) => front(6, x, x + 1.4, z, z + 1.8)).join('')} fill="#9ad3f5" stroke="#f1f3f5" strokeWidth="2" />)}
      {[0, 1, 2].map((n) => <path key={n} className="blink slow" style={{ animationDelay: `${n * -1.9}s` }} d={bays.filter((_, i) => i % 3 === n).map((x, i) => { const z = (i + n) % 2 ? 0.9 : 3.9; return front(6, x, x + 1.4, z, z + 1.8); }).join('')} fill="#eefb9a" stroke="#f1f3f5" strokeWidth="2" />)}
      {[0.9, 3.9].map((z) => <path key={z} d={[0.6, 2.4, 4.2].map((y) => side(17.6, y, y + 1.2, z, z + 1.8)).join('')} fill="#5fb2e6" stroke="#f1f3f5" strokeWidth="2" />)}
      <Solids list={[{ at: [5.8, 9.2, 6, 8, 0, 6.9], tone: STONE }]} />
      <path d={[0, 1, 2].flatMap((i) => [0.2, 2.3, 4.4].map((z) => front(8, 6.1 + i * 0.98, 6.98 + i * 0.98, z, z + 1.9))).join('')} fill="#2f86c1" />
      <path d={[0.2, 2.3, 4.4].map((z) => side(9.2, 6.3, 7.7, z, z + 1.9)).join('')} fill="#5fb2e6" />
      <Tree p={[2, 9.6, 0]} r={18} /><Tree p={[13.4, 9.4, 0]} r={20} /><Tree p={[17, 10, 0]} r={16} />
    </svg>
  );
}

function Bridge() {
  const towers = [5, 17];
  const stays = (y: number) => towers.flatMap((x) => [2, 3.6, 5.2].flatMap((reach, i) => [line([x, y, 12.6 - i * 1.3], [x - reach, y, 5.7]), line([x, y, 12.6 - i * 1.3], [x + reach, y, 5.7])])).join('');
  const legs = (y: number): Solid[] => towers.map((x) => ({ at: [x - 0.35, x + 0.35, y - 0.3, y + 0.3, 0, 13], tone: STONE }));
  return (
    <svg viewBox="-120 -330 600 685" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A cable-stayed road bridge over a river">
      <rect x="-600" y="-700" width="1600" height="1600" fill="#2a6ea3" />
      <path d={flat(0, -60, -1, -60, 60)} fill="#c4d8e8" /><path d={flat(0, 23, 80, -60, 60)} fill="#8fb8a0" />
      <path d={[-9, -5, 7, 11, 15].map((y, i) => line([1 + i, y, 0], [6 + i * 2, y, 0]) + line([12 - i, y + 1.5, 0], [17 + i, y + 1.5, 0])).join('')} stroke="#7fb4dc" strokeWidth="2" fill="none" />
      <Solids list={legs(0)} />
      <path d={stays(0.2)} stroke="#e9eef2" strokeWidth="1.6" fill="none" />
      <Solids list={[[-3, -2], [10.4, 11.4], [24, 25]].map(([a, b]): Solid => ({ at: [a, b, 0.8, 3.2, 0, 5], tone: STONE }))} />
      <Solids list={run([-14, 2, 40, 2], 1.8, 5, 5.7, ['#59636d', '#8c98a3', '#b4bec7'])} />
      <path d={Array.from({ length: 26 }, (_, i) => line([i * 2 - 12, 2, 5.7], [i * 2 - 11, 2, 5.7])).join('')} stroke="#fff" strokeWidth="2" fill="none" />
      {[WHITE, LIME, BLUE].map((tone, i) => <g key={i} className="car" style={{ animationDelay: `${i * -3.1}s` }}><Solids list={[{ at: [-14, -12.2, 2.5, 3.3, 5.8, 6.3], tone }, { at: [-13.6, -12.6, 2.55, 3.25, 6.3, 6.7], tone: WHITE }]} /></g>)}
      <Solids list={legs(4.1)} />
      <path d={stays(4)} stroke="#fff" strokeWidth="1.8" fill="none" />
    </svg>
  );
}

// Small pictures for the six kinds of model. They take their shades from the plot they stand on.
const SHADE: Tone = ['var(--t)', 'var(--f)', 'var(--r)'];
const DUCT: Tone = ['var(--dt)', 'var(--df)', 'var(--dr)'];
const box = (...at: Solid['at']): Solid => ({ at, tone: SHADE });
const panes = (top: number, levels: number[]) => levels.filter((z) => z < top).map((z) => [0.5, 2.1, 3.7].map((a) => front(5.4, a, a + 1.1, z, z + 1.3) + side(5.4, a, a + 1.1, z, z + 1.3)).join('')).join('');

const minis: Record<string, () => ReactNode> = {
  'as-built': () => {
    const random = dice(3);
    const d = ['', ''];
    for (let i = 0; i < 520; i++) { const [a, z] = [random() * 5.4, 3.2 + random() * 3.6]; d[i % 2] += `M${at(i % 2 ? [a, 5.4, z] : [5.4, a, z])}h0`; }
    for (let i = 0; i <= 40; i++) for (const p of [[i * 0.135, 5.4, 6.8], [5.4, i * 0.135, 6.8], [0, i * 0.135, 6.8], [i * 0.135, 0, 6.8], [5.4, 5.4, 3.2 + i * 0.09], [0, 5.4, 3.2 + i * 0.09], [5.4, 0, 3.2 + i * 0.09]] as P[]) d[0] += `M${at(p)}h0`;
    return <><Solids list={[box(0, 5.4, 0, 5.4, 0, 3.2)]} /><path d={panes(3.2, [0.8])} fill="var(--d)" opacity=".8" /><g strokeLinecap="round" strokeWidth="2.6" fill="none" stroke="var(--a)"><path d={d[0]} /><path d={d[1]} opacity=".6" /></g><path className="bob" d={flat(3.3, -0.8, 6.2, -0.8, 6.2)} fill="#fff" fillOpacity=".45" stroke="var(--a)" strokeWidth="1.6" /></>;
  },
  feasibility: () => <><Solids list={[box(0, 2.6, 0, 5.6, 0, 6.4), box(3.4, 7, 0, 2.2, 0, 3.4), box(3.6, 6, 3.2, 5.6, 0, 1.8)]} /><path d={`${front(5.6, 3.6, 6, 1.8, 5)}${side(6, 3.2, 5.6, 1.8, 5)}${flat(5, 3.6, 6, 3.2, 5.6)}`} fill="none" stroke="var(--d)" strokeWidth="1.8" strokeDasharray="6 5" className="march" /></>,
  design: () => <>{[0, 1, 2].map((n) => <g key={n}><Solids list={[0, 2.6, 5.2].flatMap((x) => [0, 2.6, 5.2].map((y) => box(x, x + 0.34, y, y + 0.34, n * 2.3, n * 2.3 + 2)))} /><Solids list={[box(-0.3, 5.9, -0.3, 5.9, n * 2.3 + 2, n * 2.3 + 2.3)]} /></g>)}<path d={[0.17, 2.77, 5.37].map((x) => line([x, 5.9, 0], [x, 7.4, 0]) + line([5.9, x, 0], [7.4, x, 0])).join('')} stroke="var(--d)" strokeDasharray="9 4 2 4" fill="none" />{[0.17, 2.77, 5.37].map((x, i) => { const [cx, cy] = at([x, 7.9, 0]).split(' '); return <g key={x}><circle cx={cx} cy={cy} r="11" fill="none" stroke="var(--d)" /><text x={cx} y={+cy + 4.5} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--d)">{'ABC'[i]}</text></g>; })}</>,
  constructability: () => <><Solids list={[...run([-2, 3, 3, 3], 0.7, 3.2, 4.6, DUCT), ...run([-2, 5, 3, 5], 0.2, 1.2, 1.6, DUCT)]} /><Solids list={[box(3, 3.4, -0.4, 6.4, 0, 6)]} /><path d={side(3.4, 2.15, 3.85, 3.05, 4.75) + side(3.4, 4.65, 5.35, 1.05, 1.75)} fill="var(--d)" opacity=".35" /><Solids list={[...run([3.4, 3, 8.4, 3], 0.7, 3.2, 4.6, DUCT), ...run([3.4, 5, 8.4, 5], 0.2, 1.2, 1.6, DUCT)]} />{(() => { const [cx, cy] = at([3.4, 3, 3.9]).split(' '); return <circle className="ping" cx={cx} cy={cy} r="34" fill="none" stroke="var(--a)" strokeWidth="3" />; })()}</>,
  fabrication: () => <><Solids list={[box(0, 1.6, 1.8, 3.4, 0, 0.3)]} /><Solids list={[box(0.35, 1.25, 2.15, 3.05, 0.3, 1.5)]} /><Solids list={[box(0.1, 1.5, 1.9, 3.3, 1.5, 1.85)]} /><Solids list={[box(0.35, 1.25, 2.15, 3.05, 1.85, 4.6)]} /><Solids list={[box(1.25, 3.4, 2.15, 3.05, 3.7, 4.6)]} /><Solids list={[box(3.4, 3.75, 1.9, 3.3, 3.45, 4.85)]} /><Solids list={[box(3.75, 6.25, 2.15, 3.05, 3.7, 4.6)]} /><Solids list={[box(6.25, 6.6, 1.9, 3.3, 3.45, 4.85)]} /><path d={side(6.6, 2.2, 3, 3.75, 4.55)} fill="var(--d)" /><path d={line([0.8, 5.2, 0], [6.6, 5.2, 0]) + line([0.8, 4.9, 0], [0.8, 5.5, 0]) + line([6.6, 4.9, 0], [6.6, 5.5, 0])} stroke="var(--d)" strokeWidth="1.8" fill="none" /></>,
  'final-as-built': () => <><Solids list={[box(0, 5.4, 0, 5.4, 0, 6.8)]} /><path d={flat(6.8, 0.4, 5, 0.4, 5)} fill="var(--d)" opacity=".12" /><path d={panes(6.8, [0.7, 2.8, 4.9])} fill="var(--d)" opacity=".85" /><path d={front(5.4, 2.1, 3.2, 2.8, 4.1) + side(5.4, 3.7, 4.8, 4.9, 6.2) + front(5.4, 0.5, 1.6, 4.9, 6.2)} fill="var(--w)" /><Solids list={[box(1, 2.8, 1, 2.6, 6.8, 7.9)]} /></>,
};

const PITCH = 14.4;
const GROUND: Tone = ['var(--g1)', 'var(--g2)', 'var(--g3)'];
// The order of the models goes along the back row and returns along the front row, so the camera never has far to go.
const places = [[0, 0], [1, 0], [2, 0], [2, 1], [1, 1], [0, 1]];
const middle = (x: number, y: number, z: number) => at([x + 3, y + 3, z]).split(' ').map(Number);
const [midX, midY] = middle(PITCH, PITCH / 2, 2);

function Shrub({ p, r }: { p: P; r: number }) {
  const [x, y] = at(p).split(' ').map(Number);
  return <g fill="var(--leaf)"><path d={`M${x} ${y}v${-r * 1.5}`} stroke="var(--d)" strokeWidth="3" /><circle cx={x} cy={y - r * 2} r={r} /><circle cx={x + r * 0.25} cy={y - r * 2.25} r={r * 0.66} fill="#fff" opacity=".28" /></g>;
}

/** The site map: six plots with a kind of model on each. Kinds.tsx moves the camera and marks the chosen plot. */
export function City({ ids }: { ids: string[] }) {
  const road = PITCH - 1.4;
  const dashes = [[-40, road, 80, road], [road, -40, road, 60], [road + PITCH, -40, road + PITCH, 60], [-1.4 - 2.7, -40, -1.4 - 2.7, 60], [-40, -4.1, 80, -4.1], [-40, road + PITCH, 80, road + PITCH], [road + PITCH * 2, -40, road + PITCH * 2, 60]];
  const row = (n: number) => places.map(([c, r], i) => ({ i, x: c * PITCH, y: r * PITCH, r })).filter((plot) => plot.r === n).sort((a, b) => a.x - b.x).map(({ i, x, y }) => {
    const [cx, cy] = middle(x, y, 2);
    return (
      <g key={i} transform={`translate(${at([x, y, 0])})`}><g data-plot={i} data-x={(cx - midX).toFixed(1)} data-y={(cy - midY).toFixed(1)} data-here={i === 0 ? '' : undefined} style={{ '--i': i } as CSSProperties}>
        <path className="shade" d={flat(0, -2.7, 8.7, -2.7, 8.7)} />
        <g className="lift">
          <Solids list={[{ at: [-2.7, 8.7, -2.7, 8.7, -0.5, 0], tone: GROUND }]} />
          <Shrub p={[7.6, -1.7, 0]} r={15} />
          {minis[ids[i]]()}
          <Shrub p={[-1.5, 7.4, 0]} r={18} />
        </g>
      </g></g>
    );
  });
  return (
    <svg viewBox="-500 -500 1000 1000" preserveAspectRatio="xMidYMid slice" data-live="" role="img" aria-label="A small site map with six plots, each with a different kind of building model on it">
      <g className="camera"><g transform={`translate(${-midX} ${-midY})`}>
        <path d={dashes.map(([x0, y0, x1, y1]) => line([x0, y0, -0.5], [x1, y1, -0.5])).join('')} stroke="#c3d7e6" strokeWidth="2" strokeDasharray="16 14" fill="none" />
        {row(0)}
        <g className="car"><Solids list={[{ at: [-24, -22.2, road + 0.4, road + 1.2, -0.4, 0.1], tone: BLUE }, { at: [-23.6, -22.6, road + 0.45, road + 1.15, 0.1, 0.5], tone: WHITE }]} /></g>
        {row(1)}
      </g></g>
    </svg>
  );
}

const drawings = {
  intro: <svg viewBox="-92 -92 722 468" role="img" aria-label="A sample floor plan with rooms, doors and dimensions"><Plan trace /></svg>,
  scanToBim: <Split><BuildingDrawing whole viewBox="-330 -320 790 700" label="A building shown half as scan points and half as a BIM model" /></Split>,
  scanToPlan: <Split><ScanPlan /></Split>,
  showcase: <Exploded />,
  dataCenters: <DataHall />,
  education: <Campus />,
  infrastructure: <Bridge />,
} satisfies Record<keyof typeof photos, ReactNode>;

/** Your photo if one is set in lib/site.ts, otherwise the drawing. */
export default function Art({ name, className = '' }: { name: keyof typeof photos; className?: string }) {
  const photo = photos[name];
  return <div className={`art ${className}`} data-live="">{photo ? <img src={photo.src} alt={photo.alt} loading="lazy" /> : drawings[name]}</div>;
}
