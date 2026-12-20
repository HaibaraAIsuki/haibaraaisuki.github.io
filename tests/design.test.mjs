import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(path, 'utf8');

test('first paint uses Ferrum unless the reader chose light or system', () => {
  for (const base of ['', 'zh/', 'de/']) {
    const head = read('dist/' + base + 'index.html').split('</head>')[0];
    const script = [...head.matchAll(/<script>([\s\S]*?)<\/script>/g)]
      .find(([, code]) => code.includes('localStorage'))?.[1];
    assert.ok(script, 'theme must resolve in the head');
    for (const osDark of [false, true]) {
      for (const saved of [null, 'dark', 'light', 'system', 'invalid', 'blocked']) {
        const dataset = {};
        runInNewContext(script, {
          document: { documentElement: { dataset } },
          localStorage: { getItem(key) {
            if (saved === 'blocked') throw new Error('storage unavailable');
            return key === 'theme' ? saved : null;
          } },
          matchMedia: () => ({ matches: osDark }),
        });
        const preference = ['light', 'system'].includes(saved) ? saved : 'dark';
        const theme = saved === 'system' ? (osDark ? 'dark' : 'light') : preference;
        assert.deepEqual(dataset, { preference, theme }, base + ' preference ' + saved);
      }
    }
    assert.match(head, /<html\b[^>]*data-theme="dark"/, 'static fallback');
  }
});

const css = read('src/styles/tokens.css');
const palette = block => Object.fromEntries([...block.matchAll(/--([\w-]+): #([\da-f]{6})/gi)].map(([, name, hex]) =>
  [name, hex.match(/../g).map(pair => parseInt(pair, 16))]));
const [day, dark] = css.split(':root[data-theme="dark"]');
const tokens = palette(day);
const ferrum = palette(dark.split('}')[0]);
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
  const binding = check([c['silver-white'], c['parchment-yellow'], c['gold-highlight'],
    blend(c['silver-white'], c['silver-shadow'], .38), blend(c['silver-white'], c['parchment-yellow'], .85)],
    [c['royal-blue'], blend(c['royal-blue'], c['ultramarine-blue'], .58), blend(c['antique-gold'], c['royal-blue'], .1)]);
  const code = check([c['silver-white'], c['silver-shadow'], c['gold-highlight'], c['medieval-yellow'], c['parchment-yellow']], [c['royal-blue']]);
  const silver = ferrum['silver-white'], steel = ferrum['gunmetal-gray'];
  const night = check([silver, ferrum['antique-gold'], blend(silver, steel, .81),
    blend(silver, steel, .64), blend(ferrum['ruby-red'], silver, .45)],
    [steel, ferrum['carbon-black'], blend(silver, steel, .06)]);
  const enamel = check([silver], [ferrum['deep-crimson']]);
  t.diagnostic('Minimum ratios on solid swatches (day, binding, code, Ferrum, enamel) ' + [light, binding, code, night, enamel].map(n=>n.toFixed(2)).join(', '));
});

test('Ferrum artwork uses the six approved inks', () => {
  const swatches = {'carbon-black':'111214','gunmetal-gray':'212326','deep-crimson':'971C29',
    'silver-white':'DFE2E6','antique-gold':'B39A64','ruby-red':'D13B47'};
  for (const [key,hex] of Object.entries(swatches)) {
    assert.deepEqual(ferrum[key], [...Buffer.from(hex, 'hex')], key);
  }
  for (const file of ['src/components/SiliconRose.astro', ...['steel','bus','retable'].map(name=>'public/ornaments/'+name+'.svg')]) {
    const colors = Array.from(read(file).matchAll(/#([\da-f]{6})\b/gi), m=>m[1].toUpperCase());
    assert.ok(colors.length, file);
    assert.ok(colors.every(c=>Object.values(swatches).includes(c)), file);
  }
});

test('production CSS keeps the scroll timeline outside the animation shorthand', () => {
  const styles = readdirSync('dist/_astro').filter(f=>f.endsWith('.css')).map(f=>read('dist/_astro/'+f)).join('\n');
  assert.match(styles,/\.reading-edge[^{]*\{[^}]*animation-timeline:\s*scroll\(root(?: block)?\)/);
  assert.doesNotMatch(styles,/animation:\s*[^;}]*scroll\(/);
});

test('each edition offers a static book title, language links and numbered chapters', () => {
  for (const base of ['', 'zh/', 'de/']) {
    const home = read('dist/' + base + 'index.html');
    assert.match(home, /<p class="book-title" lang="la">Aureum Codex<\/p>/);
    assert.match(home, /class="book-title ferrum-title" lang="la">Ferrum Codex<\/p>/);
    assert.match(home, /class="silicon"/);
    assert.equal((home.match(/data-mode="(light|dark|system)"/g) ?? []).length, 3);
    const edge = home.split('class="reading-edge"')[1].split('</div>')[0];
    assert.deepEqual([...edge.matchAll(/--radius:(\d+)px/g)].map(m=>Number(m[1])), [1,3,6,12,20]);
    assert.equal((home.match(/class="lang" /g) ?? []).length, 3);
    assert.equal((home.match(/href="#lancet"/g) ?? []).length, 12);
    assert.equal((home.match(/class="number"/g) ?? []).length, (home.match(/<h3>/g) ?? []).length);
    assert.ok(home.includes('id="theme"') && home.includes('id="search"'));
  }
  assert.match(read('src/styles/site.css'), /prefers-reduced-motion:\s*reduce/);
});
