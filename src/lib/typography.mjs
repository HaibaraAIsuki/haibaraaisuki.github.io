import { parseFragment } from 'parse5';

// A literal space and a complete unit only. In particular, leave PPE-1 V9.2,
// pFET and existing author-supplied spacing alone.
const units = [
  'ps|ns|[µμu]s|ms|s|[kMG]?Hz', 'nm|[µμu]m|mm|cm|km',
  '[µμm]?V|[µμm]A|[µμm]?W|[fpnµμ]F|[kM]?Ω', '°C|℃|[kKMGT][bB]',
  '[纳微毫厘]米|[纳微毫]?秒|分钟|小时|赫兹|伏特|欧姆',
].join('|');
// Latin includes e.g. the ä in “3.2 Wärmeverteilung”. Han text may follow a unit directly.
const quantity = new RegExp(String.raw`(?<![\w.])(\d+(?:[.,]\d+)*) (?:${units})(?![\w\p{Script=Latin}\p{M}])`, 'gu');
const prose = new Set(['p', 'li', 'figcaption', 'output', 'button', 'th', 'td', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
const literal = new Set(['code', 'pre', 'kbd', 'samp', 'script', 'style', 'textarea', 'svg', 'math']);

// Work on the rendered fragment so hand-written captions and Markdown share
// the same rules. Edit only source text, preserving attributes and heading IDs.
export function typeset(html) {
  if (!/\d /.test(html)) return html;
  const root = parseFragment(html, { sourceCodeLocationInfo: true });
  // Both indices below and the parser's source offsets count UTF-16 code units.
  const output = html.split('');
  function visit(node, inProse) {
    if (literal.has(node.tagName) || node.attrs?.some(a => a.name === 'class' && /\bkatex\b/.test(a.value))) return;
    if (inProse && node.nodeName === '#text' && node.sourceCodeLocation) {
      const { startOffset, endOffset } = node.sourceCodeLocation;
      const text = html.slice(startOffset, endOffset);
      for (const match of text.matchAll(quantity)) {
        output[startOffset + match.index + match[1].length] = '\u00a0';
      }
    }
    for (const child of node.childNodes ?? []) visit(child, inProse || prose.has(node.tagName));
  }
  visit(root, false);
  return output.join('');
}
