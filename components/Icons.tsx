import type { SVGProps } from 'react';

// Line icons on a 60 by 60 grid.
const shapes = {
  scan: 'M14 2h32a4 4 0 0 1 4 4v48a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4ZM10 11h40M26 6.500h8M16 49V31h9v18M25 49V19h11v30M36 49V27h8v22M14 49h32M20.500 36v1M20.500 42v1M30.500 25v1M30.500 31v1M30.500 37v1M30.500 43v1M40 33v1M40 39v1',
  grid: 'M2 2h14v14H2ZM23 2h14v14H23ZM44 2h14v14H44ZM2 23h14v14H2ZM23 23h14v14H23ZM44 23h14v14H44ZM2 44h14v14H2ZM23 44h14v14H23ZM44 44h14v14H44Z',
  design: 'M2 11 11 2l47 47-9 9ZM15 15l5-5M22 22l7-7M38 38l5-5M45 45l7-7M36 14 46 3q3-2 6 1l4 4q3 3 1 6L47 24M24 46 15 55 2 58l3-13 9-9M42 8l10 10M5 45l10 10',
  layers: 'M5 11c0-5 11-9 25-9s25 4 25 9-11 9-25 9S5 16 5 11ZM5 11v38c0 5 11 9 25 9s25-4 25-9V11M5 25c1 2 4 3 8 4M55 25c-1 2-4 3-8 4M13 26h34v22H13ZM21 31v12M30 31v12M39 31v12M18 39h6M27 34h6M36 40h6',
  pipe: 'M2 10h16M5 10v6c0 10 7 16 18 16h3M15 10v5c0 5 4 8 9 8h2M26 20v15M31 20v15M31 23h4c12 0 19 7 19 18v9M31 32h3c7 0 10 4 10 10v8M41 50h16',
  handover: 'M2 34h9v20H2ZM11 37h8c5 0 7 4 12 4h7a4 4 0 0 1 0 8H26M42 44l11-6c4-2 7 2 4 5L41 53c-3 2-6 2-9 1L11 50M40 8a9 9 0 1 1 0 12H19l-4 4-4-4 3-3-3-3 3-3h26M50 13v2',
  calendar: 'M3 10h54v34L43 58H3ZM3 21h54M57 44H43v14M13 4v11M24 4v11M36 4v11M47 4v11M15 30h9v14h-9ZM32 30h9v14h-9Z',
  cube: 'M30 2 55 16v28L30 58 5 44V16ZM5 16l25 14 25-14M30 30v28',
  sheet: 'M2 8h56v36H2ZM30 44v8M18 52h24M11 15h22v22H11ZM22 15v9M11 28h10M27 28h6M39 16h12M39 23h12M39 30h8',
  review: 'M30 3a6 6 0 0 1 6 6c0 5-3 8-6 8s-6-3-6-8a6 6 0 0 1 6-6ZM18 27c0-6 4-8 8-9M42 27c0-6-4-8-8-9M18 27h24M14 31a6 6 0 0 1 6 6c0 5-3 8-6 8s-6-3-6-8a6 6 0 0 1 6-6ZM2 55c0-6 4-8 8-9M26 55c0-6-4-8-8-9M2 55h24M46 31a6 6 0 0 1 6 6c0 5-3 8-6 8s-6-3-6-8a6 6 0 0 1 6-6ZM34 55c0-6 4-8 8-9M58 55c0-6-4-8-8-9M34 55h24',
  deliver: 'M4 18 30 5l26 13v26L30 57 4 44ZM4 18l26 13 26-13M30 31v26M17 11.500l26 13v10M39 46l4 4 8-9',
  arrow: 'M4 30h50M36 12l18 18-18 18',
  up: 'M10 50 50 10M20 10h30v30',
  down: 'M14 22l16 16 16-16',
  left: 'M38 12 20 30l18 18',
  right: 'M22 12l18 18-18 18',
  pause: 'M18 10v40M42 10v40',
  play: 'M16 8v44l36-22Z',
  close: 'M12 12l36 36M48 12 12 48',
  home: 'M5 28 30 7l25 21M12 23v30h36V23M24 53V36h12v17',
  send: 'M55 5 26 34M55 5 37 55 26 34 5 23Z',
  help: 'M30 4a26 26 0 1 1 0 52 26 26 0 0 1 0-52ZM22 23c0-5 4-8 8-8s8 3 8 7c0 6-8 6-8 13M30 43v1',
} as const;

export type IconName = keyof typeof shapes;

export default function Icon({ name, size = 60, weight = 2.5, ...rest }: { name: IconName; size?: number; weight?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="-1 -1 62 62" fill="none" stroke="currentColor" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d={shapes[name]} />
    </svg>
  );
}

/** The arrow at the end of a .button. On hover it fades and a second one slides in before the words. */
export function Arrow() {
  return <svg className="go" width="25" height="18" viewBox="0 0 25 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1.500 9h22M16.500 2l7 7-7 7" /></svg>;
}

// Solid marks on a 24 by 24 grid, for the profile links in the footer.
const marks = {
  facebook: ['Facebook', 'M12 1a11 11 0 0 0-1.700 21.900v-7.700H7.500V12h2.800V9.600c0-2.800 1.600-4.300 4.100-4.300 1.200 0 2.500.2 2.500.2v2.700h-1.400c-1.400 0-1.800.9-1.800 1.700V12h3l-.5 3.200h-2.500v7.700A11 11 0 0 0 12 1Z'],
  instagram: ['Instagram', 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM17.300 5.500a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400Z'],
  linkedin: ['LinkedIn', 'M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm1.200 7.700V19H8V9.700ZM6.600 5.200a1.600 1.600 0 1 0 0 3.200 1.600 1.600 0 0 0 0-3.200ZM9.800 9.700V19h2.800v-4.900c0-1.300.4-2.200 1.700-2.200s1.500 1.100 1.500 2.300V19h2.800v-5.400c0-2.600-.9-4.100-3.200-4.100-1.400 0-2.300.7-2.800 1.500V9.700Z'],
  x: ['X', 'M2.500 2h5.900l4.600 6.300L18.500 2h2.400l-6.800 7.800L21.800 22h-5.900l-5.100-7L4.700 22H2.300l7.400-8.500Zm3.400 1.800 10.800 14.400h1.700L7.600 3.800Z'],
  youtube: ['YouTube', 'M4 5c2-.6 14-.6 16 0 1.500.4 2 1.600 2.200 3 .4 2.600.4 5.400 0 8-.2 1.400-.7 2.600-2.200 3-2 .6-14 .6-16 0-1.500-.4-2-1.600-2.200-3-.4-2.600-.4-5.400 0-8C2 6.600 2.500 5.400 4 5Zm6 3.800v6.400l5.500-3.200Z'],
} as const;

export type MarkName = keyof typeof marks;

export function Mark({ name }: { name: MarkName }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" role="img" aria-label={marks[name][0]}><path d={marks[name][1]} /></svg>;
}
