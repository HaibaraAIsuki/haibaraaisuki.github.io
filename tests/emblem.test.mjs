import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { measureEmblem, emblemAt } from '../src/lib/emblem.mjs';

// CSS pixel measurements taken before the split. The 770-unit art is deliberately
// wider than the 396-unit face. The phone's book box is not square.
const sizes = [
  { name: 'desktop', art: { left: 417.296875, top: 124.1875, width: 590.390625, height: 303.625 },
    book: { left: 64.125, top: 17, width: 42, height: 42 }, bottom: 81, travel: 296, final: 40 },
  { name: 'phone', art: { left: 25.65625, top: 100, width: 323.6875, height: 166.453125 },
    book: { left: 16, top: 12, width: 34, height: 36 }, bottom: 65, travel: 192, final: 32 },
];

for (const { name, art, book, bottom, travel, final } of sizes) {
  const measure = (scroll, max = 1000) => measureEmblem(
    { ...art, top: art.top - scroll }, book, { bottom }, scroll, max);
  const path = measure(0);
  test(name + ' — original centre, stable target, scroll restoration and clamps', () => {
    const start = emblemAt(path, 0);
    const end = emblemAt(path, travel);
    assert.equal(path.distance, travel);
    assert.deepEqual([start.x, start.y, start.size, start.book],
      [art.left + art.width / 2, art.top + art.height / 2, art.height, 1]);
    assert.deepEqual([end.x, end.y, end.size, end.book],
      [book.left + book.width / 2, book.top + book.height / 2, final, 0]);
    assert.deepEqual(emblemAt(path, -20), start);
    assert.deepEqual(emblemAt(path, 990), end);
    assert.deepEqual(emblemAt(measure(37, 37), 37), end);
    for (const y of [0, travel / 4, travel / 2, travel, 980]) {
      assert.deepEqual(measure(y), path);
    }
  });

  test(name + ' — reversible progression without overshoot or abrupt detail changes', () => {
    const samples = Array.from({ length: travel + 1 }, (_, y) => emblemAt(path, y));
    for (let y = travel; y > 0; y--) {
      const a = samples[y - 1], b = samples[y];
      assert.deepEqual(emblemAt(measure(y), y), b);
      assert.ok(b.x < a.x && b.y < a.y && b.size < a.size);
      assert.ok(b.x - b.size / 2 > 0 && b.y - b.size / 2 > 0);
      for (const k of ['book', 'near', 'middle', 'far', 'etch', 'filigree', 'inlay']) {
        assert.ok(b[k] >= 0 && b[k] <= a[k] && a[k] - b[k] < .08, k + ' at ' + y);
      }
      assert.ok(b.near <= b.middle && b.middle <= b.far);
      assert.ok(b.etch <= b.filigree && b.filigree <= b.inlay);
    }
    const ratio = emblemAt(path, travel * .3).size / art.height;
    assert.ok(ratio > .72 && ratio < .79);
    assert.ok(samples[travel / 2].book > 0 && samples[travel / 2].book < 1);
    assert.equal(samples[travel / 2].far, 0);
    assert.equal(samples[0].etch, 1);
    assert.equal(samples[travel].filigree, 0);
    assert.ok(samples[travel].inlay > 0 && samples[travel].inlay < .4);
  });
}

test('the expanded menu does not change progress and the emblem clears its links', () => {
  const { art, book, bottom, travel } = sizes[1];
  const extra = 104;
  const closed = measureEmblem(art, book, { bottom }, 0, 1200);
  const open = measureEmblem({ ...art, top: art.top + extra }, { ...book, top: book.top - 2 },
    { bottom: bottom + extra }, 0, 1200, 108);
  for (let y = 0; y <= travel; y++) {
    const a = emblemAt(closed, y);
    const b = emblemAt(open, y);
    assert.equal(a.p, b.p);
    assert.equal(a.size, b.size);
    assert.ok(b.x + b.size / 2 < 75 || b.y - b.size / 2 > 151);
  }
  assert.equal(emblemAt(open, travel).y, 28);
});

test('the two original faces occur once on each homepage, separate from the masked leads', () => {
  for (const base of ['', 'de/', 'zh/']) {
    const read = slug => readFileSync('dist/' + base + slug + 'index.html', 'utf8');
    const home = read('');
    const svg = [...home.matchAll(/<svg\b[^>]*>[\s\S]*?<\/svg>/g)].map(m => m[0]);
    const faces = svg.filter(s => s.includes('class="face '));
    assert.equal(faces.length, 2);
    assert.ok(faces.every(s => s.includes('viewBox="-198 -198 396 396"') && !s.includes('mask=')));
    const [gold, steel] = faces;
    assert.equal((gold.match(/href="#finial"/g) ?? []).length, 8);
    assert.equal((gold.match(/href="#lancet"/g) ?? []).length, 12);
    assert.equal((steel.match(/href="#port"/g) ?? []).length, 48);
    assert.equal((steel.match(/href="#rib"/g) ?? []).length, 12);
    assert.ok(steel.includes('url(#red-enamel)'));
    const masked = svg.filter(s => s.includes('mask="url(#leads)"'));
    assert.equal(masked.length, 2);
    assert.ok(masked[0].includes('href="#frond"') && masked[1].includes('href="#pin-bank"'));
    assert.ok(!svg.find(s => s.includes('id="leads"')).includes('class="rose"'));
    assert.doesNotMatch(read('archive/'), /class="face |id="leads"/);
  }
});
