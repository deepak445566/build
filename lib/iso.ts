// Small helpers that turn building coordinates (metres) into an isometric SVG drawing.
export type P = [x: number, y: number, z: number];
export const U = 26;
export const at = ([x, y, z]: P) => `${((x - y) * 0.866 * U).toFixed(1)} ${(((x + y) / 2 - z) * U).toFixed(1)}`;
export const quad = (...points: P[]) => `M${points.map(at).join('L')}Z`;
export const line = (...points: P[]) => `M${points.map(at).join('L')}`;
export const front = (y: number, x0: number, x1: number, z0: number, z1: number) => quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);
export const side = (x: number, y0: number, y1: number, z0: number, z1: number) => quad([x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]);
export const flat = (z: number, x0: number, x1: number, y0: number, y1: number) => quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]);

// The same sequence every time, so the server and the browser draw the same picture.
export function dice(seed: number) {
  return () => (seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 0x7fffffff;
}
