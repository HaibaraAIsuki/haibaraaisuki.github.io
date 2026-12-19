import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = path => readFileSync(path, 'utf8');
const css = read('src/styles/tokens.css');
const tokens = Object.fromEntries([...css.matchAll(/--([\w-]+): #([\da-f]{6})/gi)].map(([, name, hex]) =>
  [name, hex.match(/../g).map(pair => parseInt(pair, 16))]));
const blend = (a, b, t) => a.map((v, i) => v * t + b[i] * (1 - t));
const luminance = color => color.reduce((sum, channel, i) => {
  const x = channel / 255;
  return sum + [0.2126, 0.7152, 0.0722][i] * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
}, 0);
function check(foregrounds, backgrounds) {
  const samples = foregrounds.flatMap(fg => backgrounds.map(bg => {
    const [lo, hi] = [luminance(fg), luminance(bg)].sort((a,b) => a-b);
    const ratio = (hi + .05) / (lo + .05);
    assert.ok(ratio >= 4.5, fg + ' on ' + bg + ' = ' + ratio);
    return ratio;
  }));
  return Math.min(...samples);
}

test('day and night text palettes meet 4.5:1, including captions and Shiki tokens', t => {
  const c = tokens;
  const light = check([c['ink-black'], c['muted-ink'], c['ultramarine-blue'], c['royal-blue'],
    blend(c['deep-gold'], c['ink-black'], .68)],
    [c['ivory-paper'], c['parchment-yellow'], blend(c['deep-gold'], c['ivory-paper'], .1)]);
  const night = check([c['silver-white'], c['parchment-yellow'], c['gold-highlight'],
    blend(c['silver-white'], c['silver-shadow'], .38), blend(c['silver-white'], c['parchment-yellow'], .85)],
    [c['royal-blue'], blend(c['royal-blue'], c['ultramarine-blue'], .58), blend(c['antique-gold'], c['royal-blue'], .1)]);
  const code = check([c['silver-white'], c['silver-shadow'], c['gold-highlight'], c['medieval-yellow'], c['parchment-yellow']], [c['royal-blue']]);
  t.diagnostic('Minimum ratios on solid swatches (day, night, code) ' + [light, night, code].map(n=>n.toFixed(2)).join(', '));
});

test('each edition offers a static book title, language links and numbered chapters', () => {
  for (const base of ['', 'zh/', 'de/']) {
    const home = read('dist/' + base + 'index.html');
    assert.match(home, /<p class="book-title" lang="la">Aureum Codex<\/p>/);
    assert.equal((home.match(/class="lang" /g) ?? []).length, 3);
    assert.equal((home.match(/href="#lancet"/g) ?? []).length, 12);
    assert.equal((home.match(/class="number"/g) ?? []).length, (home.match(/<h3>/g) ?? []).length);
    assert.ok(home.includes('id="theme"') && home.includes('id="search"'));
  }
  assert.match(read('src/styles/site.css'), /prefers-reduced-motion:\s*reduce/);
});
