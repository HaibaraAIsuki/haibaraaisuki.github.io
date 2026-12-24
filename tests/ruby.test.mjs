import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import sharp from 'sharp';
import { rubyAt } from '../src/lib/ruby.mjs';

test('the first light matches the static stone, and mouse and scroll each relight it', () => {
  const start = rubyAt(0, 0, 0);
  assert.deepEqual(start, {
    lower: 'rotate(0) translate(0 0)', upper: 'rotate(0) translate(-68 0)', mix: 0, glint: -48,
  });
  for (const [x, y] of [[.5, 0], [-.5, 0], [0, .5], [0, -.5]]) {
    const moved = rubyAt(x, y, 0);
    assert.notEqual(moved.lower, start.lower);
    assert.equal(moved.glint, start.glint);
  }
  const mid = rubyAt(0, 0, .34);
  assert.notEqual(mid.lower, start.lower);
  assert.equal(mid.glint, 0);
  assert.equal(rubyAt(0, 0, .68).glint, 48);
  assert.equal(rubyAt(0, 0, 1).glint, 48);
  assert.deepEqual(rubyAt(0, 0, 0), start);
});

test('light interpolation stays on the sheet on both sides of every octant seam', () => {
  for (let i = -2; i <= 4; i++) {
    const x = Math.min(0, i / 2), p = (i - 1.4*x) / 2.5;
    const a = rubyAt(x, -1e-7, p), b = rubyAt(x, 1e-7, p);
    assert.ok(a.mix > .999 && b.mix < .001);
    assert.equal(a.upper, b.lower);
    assert.equal(b.lower, `rotate(${45*i}) translate(0 0)`);
  }
  for (let i = 0; i <= 500; i++) {
    const {lower, upper, mix} = rubyAt(2*i/500 - 1, Math.sin(i), i/500);
    for (const tile of [lower, upper]) {
      assert.match(tile, /translate\((0|-68|-136|-204) (0|-68|-136|-204)\)$/);
    }
    assert.ok(mix >= 0 && mix < 1);
  }
});

test('all homepages share a decodable atlas, with highlights inside the Ferrum setting only', async () => {
  const assets = new Set();
  for (const base of ['', 'zh/', 'de/']) {
    const page = readFileSync('dist/' + base + 'index.html', 'utf8');
    const lights = [...page.matchAll(/<image class="ruby-light" href="([^"]+)"[^>]*opacity="([01])"/g)];
    assert.deepEqual(lights.map(m => m[2]), ['1', '0']);
    for (const light of lights) assets.add(light[1]);
    assert.match(page, /class="face ferrum"[^]*?clip-path="url\(#ruby-cut\)"[^]*?id="ruby-glint"/);
    assert.doesNotMatch(readFileSync('dist/' + base + 'archive/index.html', 'utf8'), /ruby-light/);
  }
  assert.equal(assets.size, 1);
  const {data, info} = await sharp('dist' + [...assets][0]).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  assert.deepEqual([info.width, info.height, info.channels], [448,448,4]);
  const signatures = new Set();
  for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) {
    const at = (x,y) => 4*((112*row + y)*info.width + 112*col + x);
    assert.equal(data[at(0,0)+3], 0);
    let red = 0, green = 0, min = 255, max = 0;
    const samples = [];
    for (let y = 18; y < 94; y += 3) for (let x = 18; x < 94; x += 3) {
      const k = at(x,y);
      assert.equal(data[k+3], 255);
      red += data[k]; green += data[k+1];
      min = Math.min(min, data[k]); max = Math.max(max, data[k]);
      samples.push(data[k]);
    }
    assert.ok(red > 2*green && max - min > 120);
    signatures.add(samples.join(','));
  }
  assert.equal(signatures.size, 16);
});
