export type Point = readonly [number, number];
export type Quad = readonly [Point, Point, Point, Point];

export function blend(a: number, b: number, progress: number) {
  return a + (b - a) * progress;
}

export function blendQuad(from: Quad, to: Quad, progress: number): Quad {
  const point = (index: number): Point => [
    blend(from[index][0], to[index][0], progress),
    blend(from[index][1], to[index][1], progress),
  ];
  return [point(0), point(1), point(2), point(3)];
}

// Maps a flat page to four screen corners, clockwise from its top-left.
export function project(width: number, height: number, quad: Quad): string {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = quad;
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const dy3 = y0 - y1 + y2 - y3;
  const determinant = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / determinant;
  const h = (dx1 * dy3 - dx3 * dy1) / determinant;
  const matrix = [
    (x1 - x0 + g * x1) / width, (y1 - y0 + g * y1) / width, 0, g / width,
    (x3 - x0 + h * x3) / height, (y3 - y0 + h * y3) / height, 0, h / height,
    0, 0, 1, 0,
    x0, y0, 0, 1,
  ];
  return `matrix3d(${matrix.join(',')})`;
}
