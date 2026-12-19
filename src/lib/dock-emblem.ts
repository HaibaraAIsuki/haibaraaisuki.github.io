import { emblemAt, measureEmblem } from './emblem.mjs';

const stage = document.querySelector<HTMLElement>('.illumination')!;
const art = stage.querySelector<SVGSVGElement>('.rose')!;
const faces = stage.querySelectorAll<SVGSVGElement>('.face');
const header = document.querySelector('header')!;
const nav = header.querySelector('nav')!;
const menu = header.querySelector<HTMLElement>('#menu')!;
const brand = header.querySelector<HTMLAnchorElement>('.brand')!;
const book = brand.querySelector('img')!;
const motion = matchMedia('screen and (prefers-reduced-motion: no-preference)');
const layer = document.createElement('div');
layer.className = window.scrollY ? 'emblem' : 'emblem initial';
layer.setAttribute('aria-hidden', 'true');

let geometry: ReturnType<typeof measureEmblem>;
let previous: ReturnType<typeof emblemAt> | undefined;
let frame = 0;

function draw() {
  frame = 0;
  const state = emblemAt(geometry, window.scrollY);
  if (previous?.p === state.p) return;
  if (state.p > 0 && !previous?.p) layer.classList.remove('initial');
  const { diameter } = geometry;
  const { x, y, size } = state;
  layer.style.transform = `translate(${x - diameter / 2}px,${y - diameter / 2}px) scale(${size / diameter})`;
  if (state.book !== previous?.book) book.style.opacity = String(state.book);
  for (const key of ['near', 'middle', 'far', 'etch', 'filigree', 'inlay'] as const) {
    if (state[key] === previous?.[key]) continue;
    const owner = key === 'near' || key === 'middle' || key === 'far' ? stage : layer;
    owner.style.setProperty('--' + key, String(state[key]));
  }
  previous = state;
}

function measure() {
  if (!motion.matches) return;
  cancelAnimationFrame(frame);
  geometry = measureEmblem(art.getBoundingClientRect(), book.getBoundingClientRect(),
    header.getBoundingClientRect(), window.scrollY, document.documentElement.scrollHeight - innerHeight,
    menu.offsetWidth && nav.classList.contains('show') ? nav.getBoundingClientRect().height : 0);
  layer.style.width = geometry.diameter + 'px';
  previous = undefined;
  draw();
}

function onScroll() {
  if (frame || (previous?.p === 1 && window.scrollY >= geometry.distance)) return;
  frame = requestAnimationFrame(draw);
}

// The header is already sticky and above the blur. Its children are in front
// of its backdrop. Move the actual SVG nodes once, outside the clipped hero.
function mount() {
  if (motion.matches) {
    layer.append(...faces);
    header.append(layer);
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
  } else {
    window.removeEventListener('scroll', onScroll);
    cancelAnimationFrame(frame);
    frame = 0;
    stage.append(...faces);
    layer.remove();
    book.style.removeProperty('opacity');
    for (const key of ['near', 'middle', 'far']) stage.style.removeProperty('--' + key);
  }
}

brand.addEventListener('click', event => {
  if (event.button || event.ctrlKey || event.altKey || event.shiftKey || event.metaKey) return;
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: motion.matches ? 'smooth' : 'auto' });
});
mount();
motion.addEventListener('change', mount);
const observer = new ResizeObserver(measure);
for (const node of [art, header, brand, document.body]) observer.observe(node);
new MutationObserver(measure).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
document.fonts.ready.then(measure);
window.addEventListener('pageshow', measure);
window.addEventListener('resize', measure);
