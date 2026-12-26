// Exercise real article pages even when there are no published posts.
// Build in a separate project so these files cannot enter the Pages artifact.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const scratch = resolve('.local');
mkdirSync(scratch, { recursive: true });
const cwd = mkdtempSync(join(scratch, 'blog-test-'));
const post = (file, date, opening = '', draft = false) => {
  writeFileSync(join(cwd, 'src/posts', file + '.md'), [
    '---', 'title: ' + (file === 'zh/paired' ? 'RTL 常用语法整理' : file), 'description: Search fixture',
    'date: ' + date, 'category: Web', 'draft: ' + draft, '---',
    '', opening, '', '## Logic', '', 'Inline $x^2$ and `$signed`.', '',
    '$$', '\\frac{1}{2} + x = 3', '$$', '',
    '> Boundary at 50 ns.', '', '## Delay at 20 ps', '', 'Compare `10 ps` and **20 ps**.', '',
    '<figure><figcaption>Height 3.6 nm</figcaption></figure>', '', '| CLK | D |', '| --- | --- |', '| 1 | 0 |', '',
    '```js', 'const answer = 42;', '```',
  ].join('\n'));
};

try {
  for (const file of ['astro.config.mjs', 'package.json', 'tsconfig.json', 'public', 'src']) {
    cpSync(file, join(cwd, file), { recursive: true, filter: path => resolve(path) !== resolve('src/posts') });
  }
  for (const lang of ['en', 'zh', 'de']) mkdirSync(join(cwd, 'src/posts', lang), { recursive: true });
  post('en/paired', '2025-12-31', 'A thin film.');
  post('zh/paired', '2025-12-31', 'PPE-1 时序分析。');
  post('de/paired', '2025-12-31', 'Ein verborgener Text.');
  writeFileSync(join(cwd, 'src/lib/unlisted.json'), JSON.stringify(['/de/posts/paired/']));
  post('en/solo', '2026-01-01', 'Über is a German preposition.');
  post('zh/solo', '2026-01-01', '', true);
  const env = { ...process.env, BLOG_FIXTURE: '1', TZ: 'America/Los_Angeles' };
  console.log('Checking translations, unlisted pages and drafts in isolation');
  execFileSync(process.execPath, [resolve('node_modules/astro/bin/astro.mjs'), 'build'], { cwd, env, stdio: 'inherit' });
  execFileSync(process.execPath, ['--test', resolve('tests/site.test.mjs')], { cwd, env, stdio: 'inherit' });
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
