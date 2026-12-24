import { emblemAt, measureEmblem } from './emblem.mjs';
import { rubyAt } from './ruby.mjs';

const stage = document.querySelector<HTMLElement>('.illumination')!;
const art = stage.querySelector<SVGSVGElement>('.rose')!;
const faces = stage.querySelectorAll<SVGSVGElement>('.face');
const [lower, upper] = stage.querySelectorAll<SVGImageElement>('.ruby-light');
const glint = stage.querySelector<SVGRectElement>('#ruby-glint')!;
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
let targetX = 0, targetY = 0, xLight = 0, yLight = 0;
let lastTick = 0;

function setLight(x: number, y: number, progress: number) {
  const light = rubyAt(x, y, progress);
  lower.setAttribute('transform', light.lower);
  upper.setAttribute('transform', light.upper);
  upper.setAttribute('opacity', String(light.mix));
  glint.setAttribute('transform', `translate(${light.glint} 0)`);
}

function resetLight() {
  targetX = targetY = xLight = yLight = lastTick = 0;
  setLight(0, 0, 0);
}

function onPointer(event: PointerEvent) {
  if (event.pointerType === 'touch' || !previous?.filigree ||
      document.documentElement.dataset.theme !== 'dark') return;
  targetX = 2 * event.clientX / innerWidth - 1;
  targetY = 2 * event.clientY / innerHeight - 1;
  if (!frame) frame = requestAnimationFrame(draw);
}

function onLeave() {
  if (!targetX && !targetY) return;
  targetX = targetY = 0;
  if (!frame) frame = requestAnimationFrame(draw);
}

// Only the pointer eases. The glint follows scroll exactly, in both directions.
function illuminate(state: ReturnType<typeof emblemAt>, now: number) {
  if (!state.filigree || document.documentElement.dataset.theme !== 'dark') {
    if (previous?.filigree || !previous) resetLight();
    return;
  }
  const weight = 1 - Math.exp(-(lastTick ? now - lastTick : 16) / 48);
  xLight += (targetX - xLight) * weight;
  yLight += (targetY - yLight) * weight;
  if (Math.abs(targetX - xLight) + Math.abs(targetY - yLight) > .001) {
    lastTick = now;
    frame = requestAnimationFrame(draw);
  } else {
    xLight = targetX;
    yLight = targetY;
    lastTick = 0;
  }
  setLight(xLight, yLight, state.p);
}

function draw(now = performance.now()) {
  frame = 0;
  const state = emblemAt(geometry, window.scrollY);
  illuminate(state, now);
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
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
  } else {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('pointermove', onPointer);
    document.documentElement.removeEventListener('pointerleave', onLeave);
    window.removeEventListener('blur', onLeave);
    cancelAnimationFrame(frame);
    frame = 0;
    resetLight();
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
