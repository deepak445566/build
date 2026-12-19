'use client';
import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { at, dice, flat, front, quad, side, type P } from '@/lib/iso';
import Icon from './Icons';

// One building drawn twice from the same geometry: as scan points and as a solid model.
type Opening = [a0: number, a1: number, z0: number, z1: number];
const four = [0, 1, 2, 3];
const bay = (i: number, floor: number): Opening => [i * 2 + 0.35, i * 2 + 1.65, floor * 3.1 + 0.8, floor * 3.1 + 2.6];
const mainFront = [0, 1, 2].flatMap((floor) => four.map((i) => bay(i, floor)));
const mainSide = [bay(0, 0), ...[1, 2].flatMap((floor) => four.map((i) => bay(i, floor)))];
const wingFront = four.map((i): Opening => [8.6 + i * 1.28, 9.76 + i * 1.28, 0.3, 2.7]);
const wingSide: Opening[] = [[2.6, 3.8, 0.8, 2.6], [4.3, 5.7, 0, 2.6], [6.2, 7.4, 0.8, 2.6]];

const glassFront = [...mainFront, ...wingFront].map(([a, b, c, d]) => front(8, a, b, c, d)).join('');
const glassMain = mainSide.map(([a, b, c, d]) => side(8, a, b, c, d)).join('');
const glassWing = wingSide.map(([a, b, c, d]) => side(14, a, b, c, d)).join('');
// The shaded strip under each window head, which gives the walls their thickness.
const headFront = [...mainFront, ...wingFront].map(([a, b, , d]) => front(8, a, b, d - 0.22, d)).join('');
const headMain = mainSide.map(([a, b, , d]) => side(8, a, b, d - 0.22, d)).join('');

const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => (
  <>
    <path d={front(y1, x0, x1, z0, z1)} fill="#8db4d6" />
    <path d={side(x1, y0, y1, z0, z1)} fill="#cfe3f3" />
    <path d={flat(z1, x0, x1, y0, y1)} fill="#ffffff" />
  </>
);

function scanPoints() {
  const random = dice(7);
  const bands = ['', '', ''];
  const add = (x: number, y: number, z: number) => {
    const shake = () => (random() - 0.5) * 0.09;
    const p: P = [x + shake(), y + shake(), z + shake()];
    bands[z < 3.2 ? 0 : z < 6.4 ? 1 : 2] += `M${at(p)}h0`;
  };
  const line = (a: P, b: P) => {
    const count = Math.ceil((Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2])) / 0.17);
    for (let i = 0; i <= count; i++) add(a[0] + ((b[0] - a[0]) * i) / count, a[1] + ((b[1] - a[1]) * i) / count, a[2] + ((b[2] - a[2]) * i) / count);
  };
  const outline = (p: P[]) => p.forEach((point, i) => line(point, p[(i + 1) % p.length]));

  for (const [a, b, c, d] of [...mainFront, ...wingFront]) outline([[a, 8, c], [b, 8, c], [b, 8, d], [a, 8, d]]);
  for (const [a, b, c, d] of mainSide) outline([[8, a, c], [8, b, c], [8, b, d], [8, a, d]]);
  for (const [a, b, c, d] of wingSide) outline([[14, a, c], [14, b, c], [14, b, d], [14, a, d]]);
  outline([[0, 0, 9.6], [8, 0, 9.6], [8, 8, 9.6], [0, 8, 9.6]]);
  outline([[8, 2, 3.4], [14, 2, 3.4], [14, 8, 3.4], [8, 8, 3.4]]);
  for (const z of [3.1, 6.2]) line([0, 8, z], [8, 8, z]);
  line([8, 0, 6.2], [8, 8, 6.2]);
  for (const [a, b] of [[[0, 8, 0], [0, 8, 9.6]], [[8, 8, 0], [8, 8, 9.6]], [[8, 0, 0], [8, 0, 9.6]], [[14, 8, 0], [14, 8, 3.4]], [[14, 2, 0], [14, 2, 3.4]], [[0, 8, 0], [14, 8, 0]], [[14, 2, 0], [14, 8, 0]]] as [P, P][]) line(a, b);
  for (let i = 0; i < 420; i++) add(random() * 8, 8, random() * 9.6);
  for (let i = 0; i < 260; i++) add(8, random() * 8, 3.5 + random() * 6.1);
  for (let i = 0; i < 200; i++) add(random() * 8, random() * 8, 9.6);
  for (let i = 0; i < 130; i++) add(8 + random() * 6, 2 + random() * 6, 3.4);
  for (let i = 0; i < 260; i++) add(-2 + random() * 19, 8 + random() * 3, 0);
  return bands;
}
const cloud = scanPoints();

const LEFT = -300;
const WIDTH = 735;
// Everything left of --split (0 to 100) shows the scan, everything right of it the model.
const shift = (from: number) => ({ transform: `translateX(calc((var(--split) - ${from}) * ${WIDTH / 100}px))` });

export function BuildingDrawing({ split, viewBox, label }: { split?: number; viewBox: string; label: string }) {
  const id = useId();
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} style={{ background: '#00284c', '--split': split } as CSSProperties}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#01adff" /><stop offset="1" stopColor="#005198" /></linearGradient>
        <clipPath id={`${id}s`}><rect x={LEFT} y="-320" width={WIDTH} height="720" style={shift(100)} /></clipPath>
        <clipPath id={`${id}m`}><rect x={LEFT} y="-320" width={WIDTH} height="720" style={shift(0)} /></clipPath>
      </defs>
      <path d={flat(0, -2, 17, -2, 11)} fill="#0d4274" />
      <path d={quad([-2, 11, 0], [17, 11, 0], [17, 11, -0.4], [-2, 11, -0.4])} fill="#06305a" />
      <path d={quad([17, -2, 0], [17, 11, 0], [17, 11, -0.4], [17, -2, -0.4])} fill="#0a3a69" />

      <g clipPath={`url(#${id}m)`}>
        <path d={quad([0, 8, 0], [14, 8, 0], [12.6, 10.4, 0], [-1.4, 10.4, 0])} fill="#06305a" />
        {box(0, 8, 0, 8, 0, 9.6)}
        <path d={flat(9.6, 0.4, 7.6, 0.4, 7.6)} fill="#c5dff2" />
        {box(1.6, 4.8, 1.6, 4.4, 9.6, 11)}
        {box(5.4, 6.8, 4.8, 6.6, 9.6, 10.4)}
        <path d={glassMain} fill={`url(#${id}g)`} />
        <path d={headMain} fill="#00284c" opacity=".55" />
        {box(8, 14, 2, 8, 0, 3.4)}
        <path d={flat(3.4, 8.3, 13.7, 2.3, 7.7)} fill="#c5dff2" />
        {[8.9, 10.6, 12.3].map((a) => <path key={a} d={flat(3.4, a, a + 1, 3, 7)} fill="#01adff" />)}
        <path d={glassFront} fill={`url(#${id}g)`} />
        <path d={headFront} fill="#00284c" opacity=".55" />
        <path d={glassWing} fill={`url(#${id}g)`} />
        {box(14, 15.1, 4, 6, 2.6, 2.85)}
        <path d={`M${at([8, 8, 0])}L${at([8, 8, 9.6])}M${at([14, 8, 0])}L${at([14, 8, 3.4])}M${at([0, 8, 9.6])}L${at([8, 8, 9.6])}L${at([8, 0, 9.6])}`} stroke="#fff" strokeWidth="1.6" fill="none" />
      </g>

      <g clipPath={`url(#${id}s)`} fill="none" strokeLinecap="round" strokeWidth="2.3">
        {cloud.map((d, i) => <path key={i} d={d} stroke={['#dff73f', '#99d6ff', '#ffffff'][i]} />)}
      </g>
      <path d={`M${LEFT} -292V364`} stroke="#dff73f" strokeWidth="2" style={shift(0)} />
    </svg>
  );
}

// Sits where the film is on the landing page. It sweeps between scan and model by itself until it is paused or dragged.
export default function Building() {
  const id = useId();
  const box = useRef<HTMLElement>(null);
  const turn = useRef(-0.18);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const film = box.current;
    if (!playing || !film) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setPlaying(false); return; }
    const slider = film.querySelector('input')!;
    let frame = 0;
    let last = 0;
    const step = (now: number) => {
      turn.current += last ? (now - last) / 2200 : 0;
      last = now;
      const split = 50 + 38 * Math.sin(turn.current);
      film.style.setProperty('--split', split.toFixed(2));
      slider.value = String(Math.round(split));
      frame = requestAnimationFrame(step);
    };
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    watcher.observe(film);
    return () => { watcher.disconnect(); cancelAnimationFrame(frame); };
  }, [playing]);

  return (
    <figure className="film" ref={box} style={{ '--split': 43 } as CSSProperties}>
      <BuildingDrawing viewBox="-770 -318 1249 704" label="A three-storey building shown as laser scan points on the left and as a solid BIM model on the right" />
      <button type="button" aria-label={playing ? 'Pause the animation' : 'Play the animation'} onClick={() => setPlaying(!playing)}><Icon name={playing ? 'pause' : 'play'} size={18} weight={7} /></button>
      <figcaption>
        <strong>Scan to model</strong>
        <label htmlFor={id}>Drag to compare</label>
        <input id={id} type="range" min="0" max="100" defaultValue={43} onInput={(event) => { setPlaying(false); box.current?.style.setProperty('--split', event.currentTarget.value); }} />
      </figcaption>
    </figure>
  );
}
