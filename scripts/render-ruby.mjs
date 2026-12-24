// Run from the project root with "node scripts/render-ruby.mjs" to regenerate
// the checked-in AVIF. Sharp is installed with Astro. No ray tracing at runtime.
import sharp from 'sharp';
import { columns, tiles } from '../src/lib/ruby.mjs';

const n = 1.766;
const planes = [];
function plane(x, y, z, offset) {
  const length = Math.hypot(x, y, z);
  planes.push([x / length, y / length, z / length, offset / length]);
}

// Each facet bounds the solid by dot(normal, point) <= offset.
plane(0, 0, 1, .335); // table
for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4, b = a + Math.PI / 8;
  const x = Math.cos(a), y = Math.sin(a), u = Math.cos(b), v = Math.sin(b);
  plane(x, y, 0, 1); // girdle
  plane(.77*x, .77*y, 1, .77); // crown
  plane(.67*u, .67*v, 1, .67 / Math.cos(Math.PI / 8));
  plane(.385*x, .385*y, 1, .535);
  plane(1.7*x, 1.7*y, 1, 1.69);
  plane(.182*x, .182*y, 1, .427);
  plane(1.14*x, 1.14*y, -1, 1.172); // pavilion
  plane(.97*x, .97*y, -1, 1.122);
  plane(.887*u, .887*v, -1, .99);
  plane(.73*x, .73*y, -1, .925);
}

function fresnel(cosIn, cosOut, ratio) {
  const s = (cosIn - ratio*cosOut) / (cosIn + ratio*cosOut);
  const p = (ratio*cosIn - cosOut) / (ratio*cosIn + cosOut);
  return (s*s + p*p) / 2;
}

// Cache the surface reflection and first escaping ray for each camera sample.
function trace(X, Y) {
  let x = 0, y = 0, z = 8;
  const d = Math.hypot(X, Y, z);
  let dx = X/d, dy = Y/d, dz = -z/d;
  let t = 0, face;
  for (const p of planes) {
    const dot = p[0]*dx + p[1]*dy + p[2]*dz;
    if (dot >= -1e-8) continue;
    const hit = (p[3] - p[2]*z) / dot;
    if (hit > t) { t = hit; face = p; }
  }
  x += dx*t; y += dy*t; z += dz*t;
  if (z < -.03201) return; // outside the octagon
  const [ux, uy, uz] = face;
  const c = -(ux*dx + uy*dy + uz*dz);
  const s = Math.sqrt(1 - (1 - c*c)/(n*n));
  const f = fresnel(c, s, n);
  const surface = [dx + 2*c*ux, dy + 2*c*uy, dz + 2*c*uz, f];
  dx = dx/n + (c/n - s)*ux;
  dy = dy/n + (c/n - s)*uy;
  dz = dz/n + (c/n - s)*uz;
  let path = 0;
  for (let bounce = 0; bounce < 10; bounce++) {
    t = Infinity;
    for (const p of planes) {
      const dot = p[0]*dx + p[1]*dy + p[2]*dz;
      if (dot < 1e-7) continue;
      const hit = (p[3] - p[0]*x - p[1]*y - p[2]*z) / dot;
      if (hit > 1e-7 && hit < t) { face = p; t = hit; }
    }
    if (!Number.isFinite(t)) break;
    path += t;
    x += dx*t; y += dy*t; z += dz*t;
    const [nx, ny, nz] = face;
    const ci = nx*dx + ny*dy + nz*dz;
    const q = 1 - n*n*(1 - ci*ci);
    if (q > 0) {
      const co = Math.sqrt(q);
      const transmission = (1 - f) * (1 - fresnel(ci, co, 1/n));
      // Approximate selective absorption along the internal light path.
      return [...surface, n*dx + (co - n*ci)*nx, n*dy + (co - n*ci)*ny, n*dz + (co - n*ci)*nz,
        ...[.38, 2.55, 1.98].map(k => transmission * Math.exp(-k*path))];
    }
    dx -= 2*ci*nx; dy -= 2*ci*ny; dz -= 2*ci*nz; // total internal reflection
  }
  return [...surface, 0, 0, 0, 0, 0, 0];
}

// A soft key, narrow white strip, fill and dark surroundings.
function light(X, Y, z, ca, sa) {
  if (z < -.06) return .018;
  const x = X*ca + Y*sa, y = Y*ca - X*sa;
  const a = .961*x + .271*z - .05*y, b = .539*x + .827*z + .159*y, c = -.75*x + .54*z - .38*y;
  const peak = (v, scale) => Math.max(0, 1 - scale*Math.abs(v));
  const strip = x > 0 ? peak(y - .014, 38)*peak(z - .7, 9) : 0;
  const main = 9*Math.exp(290*(a-1)) + 1.4*Math.exp(24*(b-1)) + 48*strip;
  const fill = 3.1*Math.exp(46*(c-1)) + .12*Math.max(0, -y) + .027;
  const rim = peak(.73*x - .68*y - .12, 24)*Math.max(0, .96-z);
  const roof = peak(.89*x - .45*y - .187, 8)*peak(z - .98, 4);
  const glow = peak(.81*x + .59*y + .16, 9)*peak(z - .96, 6);
  const reflection = z > .99 ? Math.max(0, Math.min(1, (x + .4*y - .026)*73)) : 0;
  return main + fill + 5.6*rim + 1.68*roof + 1.14*glow + 1.07*reflection;
}

const size = 340, tileSize = 112;
const rays = Array.from({length: size*size}, (_, i) =>
  trace(((i % size) + .5)*2/size - 1, (Math.floor(i/size) + .5)*2/size - 1));
const encode = value => Math.round(255*(1 - Math.exp(-Math.min(8191, Math.floor(value*1024))/1024))**.46);
const layers = [];
for (let step = 0; step < tiles; step++) {
  const angle = (step/tiles - 1) * Math.PI/4;
  const ca = Math.sin(angle), sa = -Math.cos(angle);
  const pixels = Buffer.alloc(size*size*4);
  rays.forEach((ray, i) => {
    if (!ray) return;
    const h = ray[3] * light(ray[0], ray[1], ray[2], ca, sa);
    const v = light(ray[4], ray[5], ray[6], ca, sa);
    pixels[4*i] = encode(h + .007 + 4.35*v*ray[7]);
    pixels[4*i+1] = encode(h + 1.3*v*ray[8]);
    pixels[4*i+2] = encode(h + 1.85*v*ray[9] + .003);
    pixels[4*i+3] = 255;
  });
  const input = await sharp(pixels, {raw: {width:size, height:size, channels:4}})
    .resize(tileSize).png().toBuffer();
  layers.push({input, left: step % columns * tileSize, top: Math.floor(step / columns) * tileSize});
}
const side = tileSize * columns;
await sharp({create: {width: side, height: side, channels: 4, background: 'transparent'}})
  .composite(layers).avif({quality: 72, effort: 3, chromaSubsampling: '4:4:4'}).toFile('src/assets/ruby.avif');
