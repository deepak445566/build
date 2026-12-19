'use client';
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { dice } from '@/lib/iso';
import Icon from './Icons';

// One building, kept as boxes measured in metres, shown three ways: laser points, solid model, measured drawing.
type Bounds = [x0: number, x1: number, y0: number, y1: number, z0: number, z1: number];
type RGB = [number, number, number];
type Wall = 'front' | 'back' | 'right' | 'left';
type Side = Wall | 'top';
type Opening = [wall: Wall, a0: number, a1: number, z0: number, z1: number];

export const MODES = [
  { id: 'scan', label: 'Scan', note: 'Laser points, coloured by height', time: 7500 },
  { id: 'model', label: 'Model', note: 'Walls, floors and openings as solid parts', time: 7000 },
  { id: 'drawing', label: 'Drawing', note: 'Measured lines, ready for a sheet', time: 7500 },
] as const;

const TALL = 11.4;
const MID = [8.1, 4.6];
const PLATE: Bounds = [-2.5, 18.6, -2, 12, 0, 0];
const SCANNER = [17.2, 10.6];
const RAMP: RGB[] = [[47, 140, 128], [66, 178, 138], [156, 198, 90], [255, 194, 61], [255, 143, 43], [255, 91, 31]];
const INK: RGB = [16, 49, 43];
const WHITE: RGB = [255, 255, 255];
const SIGNAL: RGB = [255, 91, 31];

const paint: Record<string, Record<Side, RGB>> = {
  wall: { front: [238, 244, 240], right: [190, 208, 198], back: [206, 220, 212], left: [176, 196, 186], top: [255, 255, 255] },
  orange: { front: [255, 91, 31], right: [209, 64, 12], back: [224, 74, 20], left: [196, 60, 12], top: [255, 150, 108] },
  plant: { front: [128, 158, 146], right: [92, 124, 112], back: [104, 136, 124], left: [88, 120, 108], top: [168, 194, 182] },
};

const rows = [0, 3.3, 6.6];
const bays = (wall: Wall, floors: number[], from = [0, 1, 2, 3]): Opening[] => floors.flatMap((z) => from.map((i): Opening => [wall, i * 2 + 0.35, i * 2 + 1.65, z + 0.85, z + 2.65]));
const boxes: { at: Bounds; tone: string; glass: Opening[] }[] = [
  { at: [0, 8, 0, 8, 0, 9.9], tone: 'wall', glass: [...bays('front', rows), ...bays('back', rows), ...bays('left', rows), ...bays('right', [0, 6.6], [0]), ...bays('right', [3.3])] },
  { at: [8, 15, 2, 8, 0, 3.5], tone: 'wall', glass: [['front', 8.45, 9.8, 0.4, 2.8], ['front', 10.2, 12.8, 0, 2.8], ['front', 13.2, 14.55, 0.4, 2.8], ['right', 2.5, 4.1, 0.85, 2.65], ['right', 4.5, 5.7, 0, 2.65], ['right', 6.1, 7.6, 0.85, 2.65], ['back', 8.6, 10.6, 0.85, 2.65], ['back', 11.4, 14.2, 0.85, 2.65]] },
  { at: [8, 12.6, 3, 8, 6.6, 9.9], tone: 'orange', glass: [['front', 8.5, 12.1, 7.35, 9.25], ['right', 3.6, 7.4, 7.35, 9.25], ['back', 9, 12, 7.35, 9.25]] },
  { at: [1.5, 4.8, 1.5, 4.2, 9.9, 11.2], tone: 'plant', glass: [] },
  { at: [5.4, 6.8, 4.6, 6.4, 9.9, 10.7], tone: 'plant', glass: [] },
  { at: [9.9, 13.1, 8, 9.5, 2.85, 3.1], tone: 'orange', glass: [] },
];
const trees = [[17, 0.6, 1.5, 4.4], [-1.2, 2.2, 1.2, 3.5], [3.2, 10.6, 0.95, 2.7]];
const people = [[8.9, 10.5], [13.9, 10.4], [14.7, 10]];

type Item = { at: Bounds; box?: number; tree?: number; man?: number };
const items: Item[] = [
  ...boxes.map(({ at }, box) => ({ at, box })),
  ...trees.map(([x, y, r, top], tree) => ({ at: [x - r, x + r, y - r, y + r, 0, top] as Bounds, tree })),
  ...people.map(([x, y], man) => ({ at: [x - 0.2, x + 0.2, y - 0.2, y + 0.2, 0, 1.8] as Bounds, man })),
];

const corners = ([x0, x1, y0, y1, z0, z1]: Bounds, side: Side): number[] =>
  side === 'front' ? [x0, y1, z0, x1, y1, z0, x1, y1, z1, x0, y1, z1]
  : side === 'back' ? [x0, y0, z0, x1, y0, z0, x1, y0, z1, x0, y0, z1]
  : side === 'right' ? [x1, y0, z0, x1, y1, z0, x1, y1, z1, x1, y0, z1]
  : side === 'left' ? [x0, y0, z0, x0, y1, z0, x0, y1, z1, x0, y0, z1]
  : [x0, y0, z1, x1, y0, z1, x1, y1, z1, x0, y1, z1];
const pane = (box: Bounds, [wall, a0, a1, z0, z1]: Opening, top: number): Bounds =>
  wall === 'front' || wall === 'back' ? [a0, a1, box[2], box[3], z0, Math.min(z1, top)] : [box[0], box[1], a0, a1, z0, Math.min(z1, top)];

const SIDES: Side[] = ['front', 'back', 'right', 'left', 'top'];

/** Laser points on every outside face, with few on the glass, grouped so each group shares a colour. */
function scan() {
  const random = dice(5);
  const groups = new Map<string, { side: number; band: number; list: number[] }>();
  const add = (x: number, y: number, z: number, side: number) => {
    const band = Math.max(0, Math.min(5, Math.floor((z / 10.6) * 6)));
    const key = `${side}-${band}`;
    if (!groups.has(key)) groups.set(key, { side, band, list: [] });
    const shake = () => (random() - 0.5) * 0.08;
    const turn = (Math.atan2(y - SCANNER[1], x - SCANNER[0]) + Math.PI * 2.5) % (Math.PI * 2);
    groups.get(key)!.list.push(x + shake(), y + shake(), z + shake(), turn / (Math.PI * 2));
  };
  const along = (a: number[], b: number[], side: number, gap: number) => {
    const count = Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / gap);
    for (let i = 0; i <= count; i++) add(a[0] + ((b[0] - a[0]) * i) / count, a[1] + ((b[1] - a[1]) * i) / count, a[2] + ((b[2] - a[2]) * i) / count, side);
  };
  for (const { at, glass } of boxes) {
    SIDES.forEach((side, s) => {
      const c = corners(at, side);
      const wide = Math.hypot(c[3] - c[0], c[4] - c[1]);
      const high = side === 'top' ? at[3] - at[2] : at[5] - at[4];
      const holes = glass.filter(([wall]) => wall === side);
      const first = side === 'front' || side === 'back' ? at[0] : at[2];
      for (let i = 0; i < wide * high * 10; i++) {
        const u = random();
        const v = random();
        const p = [0, 1, 2].map((k) => c[k] + (c[3 + k] - c[k]) * u + (c[9 + k] - c[k]) * v);
        const a = first + u * wide;
        if (side !== 'top' && holes.some(([, a0, a1, z0, z1]) => a > a0 && a < a1 && p[2] > z0 && p[2] < z1) && random() > 0.06) continue;
        add(p[0], p[1], p[2], s);
      }
      for (let i = 0; i < 4; i++) along(c.slice(i * 3, i * 3 + 3), c.slice(((i + 1) % 4) * 3, ((i + 1) % 4) * 3 + 3), s, 0.17);
      for (const hole of holes) { const g = corners(pane(at, hole, 99), side); for (let i = 0; i < 4; i++) along(g.slice(i * 3, i * 3 + 3), g.slice(((i + 1) % 4) * 3, ((i + 1) % 4) * 3 + 3), s, 0.24); }
    });
  }
  for (const [x, y, r, top] of trees) {
    for (let i = 0; i < r * 190; i++) { const a = random() * 6.283; const b = Math.acos(random() * 2 - 1); const d = r * (0.8 + random() * 0.25); add(x + Math.cos(a) * Math.sin(b) * d, y + Math.sin(a) * Math.sin(b) * d, top - r + Math.cos(b) * d, 5); }
    along([x, y, 0], [x, y, top - r * 1.6], 5, 0.12);
  }
  // A scanner on a tripod leaves rings on the ground.
  for (let ring = 1.1; ring < 23; ring *= 1.13) for (let a = 0; a < 6.283; a += 0.13 / Math.sqrt(ring)) {
    const x = SCANNER[0] + Math.cos(a) * ring;
    const y = SCANNER[1] + Math.sin(a) * ring;
    if (x < PLATE[0] || x > PLATE[1] || y < PLATE[2] || y > PLATE[3] || (x > 0 && x < 8 && y > 0 && y < 8) || (x > 8 && x < 15 && y > 2 && y < 8)) continue;
    if (random() > 0.12) add(x, y, 0, 6);
  }
  return [...groups.values()].map(({ side, band, list }) => ({ side, band, list: new Float32Array(list) }));
}

const mix = (a: RGB, b: RGB, t: number, alpha = 1) => `rgba(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')},${alpha})`;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => v * v * (3 - 2 * v);

type View = { yaw: number; pitch: number; rise: number; ink: number; dims: number; seen: number; time: number };

function draw(c: CanvasRenderingContext2D, w: number, h: number, cloud: ReturnType<typeof scan>, view: View) {
  const { yaw, pitch, time } = view;
  const ink = smooth(view.ink);
  const top = smooth(view.rise) * TALL;
  const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
  const unit = Math.min(w / 25.5, h / 19.4);
  const ox = w / 2;
  const oy = h / 2 + unit * 3.6;
  const camera = [sy * cp, cy * cp, sp];
  const px = (x: number, y: number) => ox + ((x - MID[0]) * cy - (y - MID[1]) * sy) * unit;
  const py = (x: number, y: number, z: number) => oy + (((x - MID[0]) * sy + (y - MID[1]) * cy) * sp - z * cp) * unit;
  const shape = (p: number[]) => { c.beginPath(); for (let i = 0; i < p.length; i += 3) c.lineTo(px(p[i], p[i + 1]), py(p[i], p[i + 1], p[i + 2])); c.closePath(); };
  const stroke = (p: number[]) => { c.beginPath(); for (let i = 0; i < p.length; i += 3) c.lineTo(px(p[i], p[i + 1]), py(p[i], p[i + 1], p[i + 2])); c.stroke(); };

  c.clearRect(0, 0, w, h);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  if (top > 0) {
    const ground = clamp(view.rise * 4) * (1 - ink);
    if (ground > 0.01) {
      c.globalAlpha = ground;
      shape(corners(PLATE, 'top'));
      c.fillStyle = '#c9d9d0';
      c.fill();
      c.strokeStyle = 'rgba(255,255,255,.55)';
      c.lineWidth = 1;
      for (let x = 0; x <= 18; x += 2) stroke([x, PLATE[2], 0, x, PLATE[3], 0]);
      for (let y = 0; y <= 12; y += 2) stroke([PLATE[0], y, 0, PLATE[1], y, 0]);
      // Shadows fall to the back left.
      c.fillStyle = '#a9c0b4';
      for (const { at } of boxes.slice(0, 3)) {
        const z = Math.min(at[5], top);
        if (z <= at[4]) continue;
        const foot = [[at[0], at[2]], [at[1], at[2]], [at[1], at[3]], [at[0], at[3]]];
        const far = foot.map(([x, y]) => [Math.max(PLATE[0], x - z * 0.34), Math.max(PLATE[2], y - z * 0.22)]);
        for (let i = 0; i < 4; i++) { const n = (i + 1) % 4; shape([...foot[i], 0, ...foot[n], 0, ...far[n], 0, ...far[i], 0]); c.fill(); }
        shape(far.flatMap((p) => [...p, 0])); c.fill();
      }
      c.globalAlpha = 1;
    }

    // Draw far things first. Two boxes always have a flat gap between them on some axis, and that tells which is nearer.
    const before = (a: Bounds, b: Bounds) => {
      for (let k = 0; k < 3; k++) {
        if (Math.abs(camera[k]) < 0.002) continue;
        if (a[k * 2 + 1] <= b[k * 2] + 0.01) return camera[k] > 0;
        if (b[k * 2 + 1] <= a[k * 2] + 0.01) return camera[k] < 0;
      }
      return false;
    };
    const left = [...items];
    while (left.length) {
      const next = Math.max(0, left.findIndex((item) => !left.some((other) => other !== item && before(other.at, item.at))));
      const [item] = left.splice(next, 1);
      c.lineWidth = 0.6 + ink * 0.7;
      if (item.box !== undefined) {
        const { at, tone, glass } = boxes[item.box];
        if (at[4] >= top) continue;
        const cut: Bounds = [at[0], at[1], at[2], at[3], at[4], Math.min(at[5], top)];
        for (const side of SIDES) {
          const facing = side === 'top' ? camera[2] : side === 'front' ? camera[1] : side === 'back' ? -camera[1] : side === 'right' ? camera[0] : -camera[0];
          if (facing <= 0.001) continue;
          const fill = side === 'top' && at[5] > top ? SIGNAL : paint[tone][side];
          shape(corners(cut, side));
          c.fillStyle = mix(fill, WHITE, ink);
          c.fill();
          c.strokeStyle = mix(fill, INK, ink);
          c.stroke();
          for (const hole of glass) {
            if (hole[0] !== side || hole[3] >= top) continue;
            const g = pane(at, hole, top);
            shape(corners(g, side));
            c.fillStyle = mix(side === 'front' ? [38, 110, 104] : [24, 78, 72], [226, 236, 230], ink);
            c.fill();
            c.strokeStyle = mix(side === 'front' ? [38, 110, 104] : [24, 78, 72], INK, ink);
            c.stroke();
            if (hole[4] > top) continue;
            // A light edge along the sill, and a mullion in the middle once the pane is wide enough.
            const a = (hole[1] + hole[2]) / 2;
            const z = [g[4], g[5]];
            const spot = side === 'front' ? [a, at[3]] : side === 'back' ? [a, at[2]] : side === 'right' ? [at[1], a] : [at[0], a];
            c.strokeStyle = mix([168, 214, 202], INK, ink, 0.75);
            stroke([spot[0], spot[1], z[0], spot[0], spot[1], z[1]]);
          }
        }
      } else if (item.tree !== undefined) {
        const [x, y, r, high] = trees[item.tree];
        // The right-hand tree makes way for the level marks.
        c.globalAlpha = item.tree ? 1 : 1 - ink;
        const grow = clamp(top / high);
        const size = r * unit * grow;
        const cx = px(x, y);
        const cz = py(x, y, (high - r) * grow);
        c.strokeStyle = mix([122, 88, 62], INK, ink);
        c.lineWidth = Math.max(1, unit * 0.16 * (1 - ink * 0.6));
        stroke([x, y, 0, x, y, (high - r) * grow]);
        c.lineWidth = 1.2;
        c.beginPath(); c.arc(cx, cz, size, 0, 7); c.fillStyle = mix([47, 142, 108], WHITE, ink); c.fill(); if (ink > 0.02) { c.strokeStyle = mix([47, 142, 108], INK, ink); c.stroke(); }
        c.beginPath(); c.arc(cx + size * 0.28, cz - size * 0.28, size * 0.6, 0, 7); c.fillStyle = mix([112, 190, 120], WHITE, ink); c.fill(); if (ink > 0.5) c.stroke();
        c.globalAlpha = 1;
      } else {
        const [x, y] = people[item.man!];
        if (top < 1.8) continue;
        c.strokeStyle = mix(item.man === 1 ? SIGNAL : [16, 49, 43], INK, ink);
        c.lineWidth = Math.max(1.5, unit * 0.28);
        stroke([x, y, 0.15, x, y, 1.15]);
        c.beginPath(); c.arc(px(x, y), py(x, y, 1.6), Math.max(1.2, unit * 0.15), 0, 7); c.fillStyle = c.strokeStyle; c.fill();
      }
    }
    // The plane that turns points into solids on its way up.
    if (view.rise > 0.001 && view.rise < 0.999) {
      shape([PLATE[0], PLATE[2], top, PLATE[1], PLATE[2], top, PLATE[1], PLATE[3], top, PLATE[0], PLATE[3], top]);
      c.fillStyle = 'rgba(255,91,31,.14)'; c.fill();
      c.strokeStyle = 'rgb(255,91,31)'; c.lineWidth = 1.6; c.stroke();
    }
  }

  if (view.rise < 0.999) {
    const dot = Math.max(1.15, unit * 0.056);
    const sweep = (time * 0.16) % 1.25;
    const rays: number[] = [];
    for (const { side, band, list } of cloud) {
      const facing = side === 0 ? camera[1] : side === 1 ? -camera[1] : side === 2 ? camera[0] : side === 3 ? -camera[0] : 1;
      c.globalAlpha = facing > 0 ? (side === 6 ? 0.75 : 1) : 0.16;
      c.fillStyle = mix(RAMP[band], WHITE, 0);
      for (let i = 0; i < list.length; i += 4) {
        const z = list[i + 2];
        if (z < top || list[i + 3] > view.seen) continue;
        const X = px(list[i], list[i + 1]);
        const Y = py(list[i], list[i + 1], z);
        const near = sweep - list[i + 3];
        const lit = near > 0 && near < 0.035 && facing > 0;
        const size = lit ? dot * 2 : dot;
        c.fillRect(X, Y, size, size);
        if (lit && side !== 6 && rays.length < 44 && i % 52 === 0) rays.push(X, Y);
      }
    }
    c.globalAlpha = clamp(1 - view.rise * 5);
    if (c.globalAlpha > 0) {
      const [x, y] = SCANNER;
      c.strokeStyle = 'rgba(255,194,61,.5)';
      c.lineWidth = 0.8;
      for (let i = 0; i < rays.length; i += 2) { c.beginPath(); c.moveTo(px(x, y), py(x, y, 1.7)); c.lineTo(rays[i], rays[i + 1]); c.stroke(); }
      c.strokeStyle = '#f3f6f4';
      c.lineWidth = Math.max(1.4, unit * 0.07);
      for (const a of [0.4, 2.5, 4.6]) stroke([x, y, 1.4, x + Math.cos(a) * 0.6, y + Math.sin(a) * 0.6, 0]);
      c.fillStyle = '#ff5b1f';
      const s = Math.max(5, unit * 0.46);
      c.fillRect(px(x, y) - s / 2, py(x, y, 1.75) - s / 2, s, s);
    }
    c.globalAlpha = 1;
  }

  if (view.dims > 0) {
    // Dimensions stand just in front of the building, each line drawn a little after the one before.
    const y = 8.2;
    let n = 0;
    const part = () => clamp(view.dims * 2.2 - n++ * 0.1);
    const text = Math.max(9.5, Math.min(15, unit * 0.46));
    c.font = `600 ${text}px "Instrument Sans", sans-serif`;
    c.textAlign = 'center';
    c.lineWidth = 1;
    c.strokeStyle = c.fillStyle = `rgb(${INK.join(',')})`;
    const across = (x0: number, x1: number, z: number, label: string) => {
      const t = smooth(part());
      if (!t) return;
      const X0 = px(x0, y); const X1 = px(x0 + (x1 - x0) * t, y); const Y = py(x0, y, z);
      c.beginPath(); c.moveTo(X0, Y); c.lineTo(X1, py(x1, y, z)); c.stroke();
      for (const X of [X0, X1]) { c.beginPath(); c.moveTo(X - 4, Y + 4); c.lineTo(X + 4, Y - 4); c.stroke(); }
      c.globalAlpha = t; c.fillText(label, (px(x0, y) + px(x1, y)) / 2, Y - 5); c.globalAlpha = 1;
    };
    const drop = Math.max(1.12, (text + 5) / unit);
    across(0, 8, -drop, '8000'); across(8, 15, -drop, '7000'); across(0, 15, -drop * 2, '15000');
    c.textAlign = 'left';
    for (const [z, label] of [[0, '0.000'], [3.3, '+3.300'], [6.6, '+6.600'], [9.9, '+9.900']] as const) {
      const t = smooth(part());
      if (!t) continue;
      const X = px(15.7, y); const Y = py(15.7, y, z); const far = X + (px(19.4, y) - X) * t;
      c.beginPath(); c.moveTo(X, Y); c.lineTo(far, Y); c.stroke();
      c.globalAlpha = t;
      c.fillStyle = 'rgb(255,91,31)';
      c.beginPath(); c.moveTo(X + 8, Y); c.lineTo(X + 3, Y - 7); c.lineTo(X + 13, Y - 7); c.closePath(); c.fill();
      c.fillStyle = c.strokeStyle;
      c.fillText(label, X + 17, Y - 5);
      c.globalAlpha = 1;
    }
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    [[0, 'A'], [8, 'B'], [15, 'C']].forEach(([x, label]) => {
      const t = smooth(part());
      if (!t) return;
      const X = px(+x, y); const Y = py(+x, y, 12.5); const r = text * 0.95;
      c.setLineDash([9, 4, 2, 4]);
      c.globalAlpha = 0.6; c.beginPath(); c.moveTo(X, Y + r); c.lineTo(X, Y + r + (py(+x, y, 0) - Y - r) * t); c.stroke();
      c.setLineDash([]);
      c.globalAlpha = t; c.beginPath(); c.arc(X, Y, r, 0, 7); c.stroke(); c.fillText(String(label), X, Y + 1); c.globalAlpha = 1;
    });
    c.textBaseline = 'alphabetic';
  }
}

/** The opening screen. `children` is the text beside the building; its colours follow the mode that is showing. */
export default function Stage({ children, still }: { children: ReactNode; still: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState(0);
  const [playing, setPlaying] = useState(true);
  const live = useRef({ mode: 0, playing: true, spent: 0, turn: 0, wake: () => {} });

  const show = (next: number) => { live.current.mode = next; live.current.spent = 0; live.current.turn = 0; setMode(next); live.current.wake(); };
  const play = (value: boolean) => { live.current.playing = value; setPlaying(value); live.current.wake(); };

  useEffect(() => {
    const element = canvas.current!;
    const c = element.getContext('2d')!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = live.current;
    const cloud = scan();
    const view: View = { yaw: 0.5, pitch: 0.5, rise: 0, ink: 0, dims: 0, seen: calm ? 1 : 0, time: 0 };
    let [w, h, frame, last] = [0, 0, 0, 0];
    if (calm) { state.playing = false; setPlaying(false); }

    const step = (value: number, goal: number, change: number) => (value < goal ? Math.min(goal, value + change) : Math.max(goal, value - change));
    const tick = (now: number) => {
      const gap = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      if (state.playing) {
        view.time += gap;
        state.spent += gap * 1000;
        if (state.spent > MODES[state.mode].time) { state.mode = (state.mode + 1) % 3; state.spent = 0; state.turn = 0; setMode(state.mode); }
      }
      const { mode: m } = state;
      const pace = calm ? 99 : 1;
      view.seen = step(view.seen, 1, gap / 1.5);
      view.rise = step(view.rise, m === 0 ? 0 : 1, (gap * pace) / (m === 0 ? 1.4 : 2));
      view.ink = step(view.ink, m === 2 ? 1 : 0, (gap * pace) / 1.1);
      view.dims = step(view.dims, m === 2 && view.ink > 0.8 ? 1 : 0, (gap * pace) / (m === 2 ? 1.6 : 0.25));
      const ease = calm ? 1 : 1 - Math.exp(-gap * 2.6);
      view.yaw += ((m === 2 ? 0 : 0.68 + 0.5 * Math.sin(view.time * 0.3)) + state.turn - view.yaw) * ease;
      view.pitch += ((m === 2 && Math.abs(state.turn) < 0.05 ? 0 : 0.5) - view.pitch) * ease;
      draw(c, w, h, cloud, view);
      if (!calm) frame = requestAnimationFrame(tick);
    };
    const start = () => { cancelAnimationFrame(frame); last = calm ? performance.now() - 50 : 0; frame = requestAnimationFrame(tick); };
    // With reduced motion nothing runs by itself, so a change is drawn at once.
    state.wake = () => { if (calm) { start(); requestAnimationFrame(start); } };

    const size = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      w = element.clientWidth; h = element.clientHeight;
      element.width = w * ratio; element.height = h * ratio;
      c.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (calm) state.wake(); else draw(c, w, h, cloud, view);
    });
    size.observe(element);
    const watcher = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) start(); else cancelAnimationFrame(frame); });
    watcher.observe(element);
    return () => { size.disconnect(); watcher.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  const grip = useRef<{ x: number; turn: number } | null>(null);
  const grab = (event: PointerEvent) => { grip.current = { x: event.clientX, turn: live.current.turn }; event.currentTarget.setPointerCapture(event.pointerId); };
  const turn = (event: PointerEvent) => { if (grip.current) { live.current.turn = grip.current.turn + (event.clientX - grip.current.x) * 0.009; live.current.spent = 0; live.current.wake(); } };
  const drop = () => { grip.current = null; };

  return (
    <section className="hero" data-mode={MODES[mode].id}>
      {children}
      <div className="stage">
        <canvas ref={canvas} role="img" aria-label={`A three-storey building shown as a ${MODES[mode].label.toLowerCase()}`} onPointerDown={grab} onPointerMove={turn} onPointerUp={drop} onPointerCancel={drop} />
        <noscript>{still}</noscript>
      </div>
      <div className="modes" data-paused={playing ? undefined : ''}>
        <p aria-live="off">{MODES[mode].note}</p>
        <div>
          {MODES.map((item, i) => (
            <button key={item.id} type="button" aria-pressed={mode === i} onClick={() => show(i)}>
              {item.label}{mode === i && <i key={mode} style={{ animationDuration: `${item.time}ms` }} />}
            </button>
          ))}
          <button type="button" className="hold" aria-label={playing ? 'Pause the animation' : 'Play the animation'} onClick={() => play(!playing)}><Icon name={playing ? 'pause' : 'play'} size={16} weight={8} /></button>
        </div>
      </div>
    </section>
  );
}
