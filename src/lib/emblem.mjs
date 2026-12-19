const unit = x => Math.max(0, Math.min(1, x));
const mix = (a, b, t) => a + (b - a) * t;
function ramp(a, b, x) {
  const t = unit((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

// The full artwork includes the two leads. Only its height spans the circular viewBox.
// Source coordinates are in the document, target coordinates in the sticky header.
export function measureEmblem(art, book, header, scrollY, available, menuHeight = 0) {
  const diameter = art.height;
  const y = art.top + scrollY + diameter / 2;
  const target = Math.min(40, Math.min(book.width, book.height) - 2);
  // An expanded mobile menu adds height to both art.top and header.bottom.
  const travel = 1.25 * (y - header.bottom + book.height);
  return {
    x: art.left + art.width / 2, y, diameter, menuHeight,
    endX: book.left + book.width / 2, endY: book.top + book.height / 2, target,
    distance: Math.max(1, Math.min(available, Math.round(travel / 4) * 4)),
  };
}

// A pure function of position. No accumulated deltas, clocks or direction state.
export function emblemAt(g, scrollY) {
  const p = unit(scrollY / g.distance);
  // Move left early to pass below the navigation, then approach the book vertically.
  const across = 1 - (1 - p) ** 2.6 * (1 + 2 * p);
  const rise = p - p * (1 - p) * (.32 - .2 * p);
  const settle = unit((p - .84) / .16);
  const up = rise + 1.12 * settle * settle * (1 - p);
  // If the mobile menu is open, stay below its links until inside the left margin.
  const lift = g.menuHeight * (1 - ramp(.84, 1, p));
  const shrink = p + 1.5 * p * (1 - p) * (p - .36);
  const size = mix(g.diameter, g.target, shrink);
  return {
    p, size, x: mix(g.x, g.endX, across), y: mix(g.y - g.menuHeight, g.endY, up) + lift,
    book: 1 - ramp(.3, .8, p),
    near: 1 - ramp(0, .19, p), middle: 1 - ramp(.04, .35, p), far: 1 - ramp(.14, .5, p),
    etch: ramp(Math.min(100, g.diameter * .8), Math.min(180, g.diameter), size),
    filigree: ramp(60, 100, size), inlay: ramp(28, 60, size),
  };
}
