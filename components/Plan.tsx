// Sample floor plan: 24 m by 14 m, 25 px to the metre.
const M = 25;
export const walls: [number, number, number, number][] = [[0, 6, 24, 6], [0, 8, 24, 8], [8, 0, 8, 6], [16, 0, 16, 6], [20, 0, 20, 6], [16, 8, 16, 14]];
const windowsX: [number, number, number][] = [[1.5, 6.5, 0], [9.5, 14.5, 0], [21, 23, 0], [1.5, 6.5, 14], [9.5, 14.5, 14]];
// Door position on a horizontal wall; the last value is 1 when it opens downwards.
const doors: [number, number, 1 | -1][] = [[6, 6, -1], [9, 6, -1], [17.4, 6, -1], [21.2, 6, -1], [3, 8, 1], [12, 8, 1], [18, 8, 1]];
const rooms: [string, string, number, number][] = [
  ['Meeting room', '48 m²', 4, 3], ['Office', '48 m²', 12, 3], ['WC', '24 m²', 22, 3], ['Corridor', '48 m²', 7, 7], ['Open office', '96 m²', 8, 11.2], ['Plant room', '48 m²', 20, 11.2],
];
const across: [number, number, number, string][] = [[0, 8, -1.3, '8000'], [8, 16, -1.3, '8000'], [16, 24, -1.3, '8000'], [0, 24, -2.4, '24000']];
const down: [number, number, number, string][] = [[0, 6, -1.3, '6000'], [6, 8, -1.3, '2000'], [8, 14, -1.3, '6000'], [0, 14, -2.4, '14000']];
const tick = (x: number, y: number) => `M${x - 4} ${y + 4}l8 -8`;

/** `trace` lets globals.css draw every line from its start. */
export default function Plan({ trace }: { trace?: boolean }) {
  const long = trace ? { pathLength: 1 } : {};
  return (
    <g className="plan">
      <g className="dims" stroke="#10312b" fill="none" strokeWidth="1">
        {across.map(([a, b, y, text]) => (
          <g key={`x${a}${b}`}>
            <path {...long} d={`M${a * M} ${y * M}H${b * M}${tick(a * M, y * M)}${tick(b * M, y * M)}`} />
            <text x={((a + b) / 2) * M} y={y * M - 5}>{text}</text>
          </g>
        ))}
        {down.map(([a, b, x, text]) => (
          <g key={`y${a}${b}`}>
            <path {...long} d={`M${x * M} ${a * M}V${b * M}${tick(x * M, a * M)}${tick(x * M, b * M)}`} />
            <text transform={`translate(${x * M - 5} ${((a + b) / 2) * M}) rotate(-90)`}>{text}</text>
          </g>
        ))}
      </g>
      <rect {...long} className="outer" width={24 * M} height={14 * M} fill="none" stroke="#10312b" strokeWidth="9" />
      <path {...long} className="inner" d={walls.map(([a, b, c, d]) => `M${a * M} ${b * M}L${c * M} ${d * M}`).join('')} stroke="#10312b" strokeWidth="5" />
      {windowsX.map(([a, b, y]) => (
        <g key={`${a}${y}`} className="late" stroke="#10312b">
          <rect x={a * M} y={y * M - 4.5} width={(b - a) * M} height="9" fill="#fff" />
          <path d={`M${a * M} ${y * M}H${b * M}`} />
        </g>
      ))}
      {doors.map(([x, y, way]) => (
        <g key={`${x}${y}`} className="late">
          <path d={`M${x * M} ${y * M}h${M}`} stroke="#fff" strokeWidth="7" />
          <path d={`M${x * M} ${y * M}v${way * M}A${M} ${M} 0 0 ${way === 1 ? 0 : 1} ${(x + 1) * M} ${y * M}`} fill="none" stroke="#ff5b1f" strokeWidth="1.5" />
        </g>
      ))}
      <path className="late" d={`M0 ${6.3 * M}V${7.7 * M}M${24 * M} ${6.3 * M}V${7.7 * M}`} stroke="#fff" strokeWidth="11" />
      <path {...long} className="inner" d={Array.from({ length: 11 }, (_, i) => `M${(16.6 + i * 0.28) * M} ${0.5 * M}v${3.6 * M}`).join('') + `M${16.6 * M} ${2.3 * M}h${2.8 * M}`} stroke="#10312b" fill="none" />
      {rooms.map(([name, area, x, y]) => (
        <g key={name} className="room late">
          <text x={x * M} y={y * M}>{name}</text>
          <text x={x * M} y={y * M + 15} className="area">{area}</text>
        </g>
      ))}
      <text x={18 * M} y={4.9 * M} className="area late">Stair</text>
    </g>
  );
}
