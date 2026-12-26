import assert from 'node:assert/strict';
import { test } from 'node:test';
import { typeset } from '../src/lib/typography.mjs';

test('keep technical quantities intact in multilingual prose', () => {
  const html = '<p>⚙️ −0.119 ns，1,753 Ω·μm，3,6 nm/s，12 µm，4 μm，50 MHz，−40 °C，60 秒。</p>';
  const expected = html.replace(/(\d) /g, '$1\u00a0');
  assert.equal(typeset(html), expected);
  assert.equal(typeset(expected), expected);
  assert.equal(typeset('<li><a href="/50-ns/">50 ns</a></li>'), '<li><a href="/50-ns/">50\u00a0ns</a></li>');
});

test('preserve literal content, markup, identifiers and unrelated spaces', () => {
  const html = [
    '<p>PPE-1 V9.2, 4 pFET, 3.2 Wärmeverteilung, 8 SRAM, 2 mmWave, 3  nm, 7&nbsp;ps, 5\nns</p>',
    '<p><code>1 ps</code><kbd>5 s</kbd><span class="katex"><span>2 nm</span></span></p>',
    '<pre><code>const delay = "10 ns";</code></pre>',
    '<figure><img alt="10 nm"><figcaption title="50 MHz">Caption</figcaption></figure>',
    '<li><script>const x = "10 nm"</script><svg><text>1 mm</text></svg></li>',
  ].join('');
  assert.equal(typeset(html), html);
});
