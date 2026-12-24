// One 45° interval covers the entire octagon. Tile 0 is the upper-left key light.
export const columns = 4;
export const tiles = columns ** 2;
export const width = 68; // SVG units, across the flats

function tile(index) {
  const turns = Math.floor(index / tiles);
  const cell = index - turns * tiles;
  const x = -(cell % columns) * width;
  const y = -Math.floor(cell / columns) * width;
  return `rotate(${turns * 45}) translate(${x} ${y})`;
}

// Pointer coordinates are normalized to [-1,1]. Scroll is the existing docking
// progress. Blend adjacent light samples, including across octant boundaries.
export function rubyAt(x, y, progress) {
  const sample = tiles * (1.4 * x + .55 * y + 2.5 * progress);
  const first = Math.floor(sample);
  const sweep = Math.min(1, progress / .68);
  return {
    lower: tile(first), upper: tile(first + 1), mix: sample - first,
    glint: -48 + 96 * sweep,
  };
}
