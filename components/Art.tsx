import type { ReactNode } from 'react';
import { at, dice, flat, front, line, side, type P } from '@/lib/iso';
import { photos } from '@/lib/site';
import { BuildingDrawing } from './Building';
import Plan, { walls } from './Plan';

type Tone = [top: string, front: string, side: string];
type Solid = { at: [x0: number, x1: number, y0: number, y1: number, z0: number, z1: number]; tone: Tone };

const WHITE: Tone = ['#ffffff', '#8db4d6', '#cfe3f3'];
const BLUE: Tone = ['#5cc8ff', '#0075b8', '#01adff'];
const LIME: Tone = ['#eefb9a', '#a9bf1e', '#dff73f'];
const RACK: Tone = ['#2a5f90', '#0a2d4d', '#123f68'];
const BRICK: Tone = ['#d9dde1', '#a34a34', '#c4634a'];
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
const ducts = [
  ...run([1, 7, 23, 7], 0.42, 3.6, 4.3, BLUE),
  ...[4, 12, 18, 22].flatMap((x) => run([x, 2, x, 6.5], 0.24, 3.7, 4.2, BLUE)),
  ...[4, 12, 20].flatMap((x) => run([x, 7.5, x, 12], 0.24, 3.7, 4.2, BLUE)),
  ...[[4, 2], [12, 2], [18, 2], [22, 2], [4, 12], [12, 12], [20, 12]].map(([x, y]): Solid => ({ at: [x - 0.5, x + 0.5, y - 0.5, y + 0.5, 3.3, 3.7], tone: WHITE })),
];
const pipes = [...run([1, 10, 23, 10], 0.1, 3, 3.2, LIME), ...run([1, 3.4, 23, 3.4], 0.1, 3, 3.2, LIME)];

function Floor() {
  return (
    <>
      <path d={flat(0, -1, 25, -1, 15)} fill="#0d4274" />
      <path d={Array.from({ length: 13 }, (_, i) => line([i * 2, 0, 0], [i * 2, 14, 0])).join('') + Array.from({ length: 8 }, (_, i) => line([0, i * 2, 0], [24, i * 2, 0])).join('')} stroke="#2b6298" fill="none" />
      <Solids list={planWalls} />
      <Solids list={pipes} />
      <Solids list={ducts} />
    </>
  );
}

function Showcase() {
  return (
    <svg viewBox="0 0 1385 650" preserveAspectRatio="xMidYMid slice" role="img" aria-label="One floor of a building as a 3D model with ducts and pipes, next to the 2D plan drawn from it">
      <rect width="1385" height="650" fill="#00284c" />
      <path d={Array.from({ length: 23 }, (_, i) => `M${i * 64} 0V650`).join('') + Array.from({ length: 11 }, (_, i) => `M0 ${i * 64}H1385`).join('')} stroke="#fff" strokeOpacity=".06" />
      <svg x="30" y="20" width="850" height="610" viewBox="-345 -125 920 660"><Floor /></svg>
      <g transform="translate(905 110)">
        <rect x="10" y="10" width="430" height="430" fill="#001a33" />
        <rect width="430" height="430" fill="#fff" />
        <svg x="14" y="14" width="402" height="290" viewBox="-82 -82 700 472"><Plan /></svg>
        <path d="M14 14H416V416H14ZM14 330H416M280 330V416M280 373H416" fill="none" stroke="#00284c" />
        <g fill="#00284c" fontSize="14"><text x="28" y="362" fontWeight="700" fontSize="18">Ground floor plan</text><text x="28" y="390">Sample drawing, dimensions in mm</text><text x="292" y="357">Sheet A-101</text><text x="292" y="400">Scale 1:100</text></g>
      </g>
    </svg>
  );
}

function ScanPlan() {
  return (
    <svg viewBox="-20 -14 640 322" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A floor plan shown as scan points on the left and as a finished drawing on the right">
      <defs><clipPath id="sp-a"><rect x="-200" y="-200" width="490" height="800" /></clipPath><clipPath id="sp-b"><rect x="290" y="-200" width="700" height="800" /></clipPath></defs>
      <rect x="-200" y="-200" width="1100" height="800" fill="#00284c" />
      <g clipPath="url(#sp-a)" className="as-points"><Plan /></g>
      <g clipPath="url(#sp-b)"><rect x="-200" y="-200" width="1100" height="800" fill="#fff" /><Plan /></g>
      <path d="M290 -200V600" stroke="#dff73f" strokeWidth="3" />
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
          {d.map((path, n) => <path key={n} d={path} stroke={lights.colours[n]} strokeWidth="2.4" fill="none" />)}
          <Solids list={run([-1, y + 0.9, 14, y + 0.9], 0.3, 5.2, 5.5, WHITE)} />
        </g>
      ))}
    </svg>
  );
}

const Tree = ({ p, r = 22 }: { p: P; r?: number }) => {
  const [x, y] = at(p).split(' ').map(Number);
  return <g><path d={`M${x} ${y}v${-r * 1.4}`} stroke="#6d4c36" strokeWidth="5" /><circle cx={x} cy={y - r * 2} r={r} fill="#5c8f22" /><circle cx={x + r * 0.25} cy={y - r * 2.25} r={r * 0.7} fill="#83c410" /></g>;
};

function Campus() {
  const bays = Array.from({ length: 9 }, (_, i) => i * 1.9 + 0.5);
  return (
    <svg viewBox="-150 -240 575 656" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A two-storey school building with a glazed entrance">
      <rect x="-600" y="-600" width="1600" height="1600" fill="#8dbb4a" />
      <path d={flat(0, -20, 40, 11.4, 14)} fill="#c9ced3" />
      <path d={flat(0, 6.2, 8.8, 6, 12)} fill="#dfe3e6" />
      <Tree p={[-1.6, 3, 0]} /><Tree p={[19, -1, 0]} r={26} />
      <Solids list={[{ at: [0, 17.6, 0, 6, 0, 6.4], tone: BRICK }]} />
      <path d={flat(6.4, 0.5, 17.1, 0.5, 5.5)} fill="#b9c1c8" />
      {[0.9, 3.9].map((z) => <path key={z} d={bays.map((x) => front(6, x, x + 1.4, z, z + 1.8)).join('')} fill="#9ad3f5" stroke="#f1f3f5" strokeWidth="2" />)}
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
      <path d={flat(0, -60, -1, -60, 60)} fill="#b9a583" /><path d={flat(0, 23, 80, -60, 60)} fill="#a9b86a" />
      <path d={[-9, -5, 7, 11, 15].map((y, i) => line([1 + i, y, 0], [6 + i * 2, y, 0]) + line([12 - i, y + 1.5, 0], [17 + i, y + 1.5, 0])).join('')} stroke="#7fb4dc" strokeWidth="2" fill="none" />
      <Solids list={legs(0)} />
      <path d={stays(0.2)} stroke="#e9eef2" strokeWidth="1.6" fill="none" />
      <Solids list={[[-3, -2], [10.4, 11.4], [24, 25]].map(([a, b]): Solid => ({ at: [a, b, 0.8, 3.2, 0, 5], tone: STONE }))} />
      <Solids list={run([-14, 2, 40, 2], 1.8, 5, 5.7, ['#59636d', '#8c98a3', '#b4bec7'])} />
      <path d={Array.from({ length: 26 }, (_, i) => line([i * 2 - 12, 2, 5.7], [i * 2 - 11, 2, 5.7])).join('')} stroke="#fff" strokeWidth="2" fill="none" />
      <Solids list={legs(4.1)} />
      <path d={stays(4)} stroke="#fff" strokeWidth="1.8" fill="none" />
    </svg>
  );
}

const drawings = {
  intro: <svg viewBox="-92 -92 452 488" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Part of a sample floor plan with rooms, doors and dimensions"><rect x="-300" y="-300" width="1400" height="1200" fill="#fff" /><Plan /></svg>,
  scanToBim: <BuildingDrawing split={52} viewBox="-426 -306 980 492" label="A building shown half as scan points and half as a BIM model" />,
  scanToPlan: <ScanPlan />,
  showcase: <Showcase />,
  dataCenters: <DataHall />,
  education: <Campus />,
  infrastructure: <Bridge />,
} satisfies Record<keyof typeof photos, ReactNode>;

/** Your photo if one is set in lib/site.ts, otherwise the drawing. */
export default function Art({ name, className = '' }: { name: keyof typeof photos; className?: string }) {
  const photo = photos[name];
  return <div className={`art ${className}`}>{photo ? <img src={photo.src} alt={photo.alt} loading="lazy" /> : drawings[name]}</div>;
}
