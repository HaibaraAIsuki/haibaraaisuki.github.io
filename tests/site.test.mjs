import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { test } from 'node:test';
import { parseFrontmatter } from 'astro/markdown';

const origin = 'https://haibaraaisuki.github.io';
const read = path => readFileSync(path, 'utf8');
const built = path => 'dist' + path + (path.endsWith('/') ? 'index.html' : '');
const html = path => read(built(path));
const sitemap = read('dist/sitemap-0.xml');
const main = path => html(path).split('<main')[1].split('</main>')[0];
const pages = readdirSync('dist', { recursive: true })
  .filter(file => file.endsWith('.html'))
  .map(file => '/' + file.replaceAll('\\', '/').replace(/index\.html$/, ''));

test('all local navigation, styles, images and fragment targets exist', () => {
  assert.ok(pages.includes('/') && pages.includes('/zh/'));
  for (const path of pages) {
    const page = html(path);
    const refs = page.matchAll(/<(?:a|link|img|script)\s[^>]*?\b(?:href|src)="([^"]+)"/g);
    for (const [, ref] of refs) {
      const url = new URL(ref, origin + path);
      if (url.origin !== origin) continue;
      const target = decodeURIComponent(url.pathname);
      assert.ok(existsSync(built(target)), path + ' → ' + ref);
      if (url.hash && target.endsWith('/')) {
        const anchor = decodeURIComponent(url.hash.slice(1));
        assert.ok(html(target).includes('id="' + anchor + '"'), path + ' → ' + ref);
      }
    }
    if (path === '/404.html') {
      assert.match(page, /noindex/);
      assert.ok(!sitemap.includes('/404'));
    } else {
      assert.ok(page.includes('rel="canonical" href="' + origin + path + '"'), path);
      assert.ok(sitemap.includes('<loc>' + origin + path + '</loc>'), path);
    }
  }
});

test('both homepages lead with chip engineering and keep the illustration off reading pages', () => {
  for (const [base, engineer, artist] of [['/', 'Chip engineer', 'Animator'], ['/zh/', '芯片工程师', '动画师']]) {
    const home = main(base);
    const bio = home.split('</section>')[0].replace(/<[^>]+>/g, ' ');
    assert.ok(bio.includes('Henry G') && bio.includes(engineer) && bio.includes(artist), base);
    assert.ok(bio.indexOf(engineer) < bio.indexOf(artist), base);
    const assets = new Set(Array.from(home.matchAll(/url\((\/[^)]+\.webp)\)/g), m => m[1]));
    assert.equal(assets.size, 2, base + ' light and dark illustrations');
    for (const asset of assets) {
      const bytes = readFileSync(built(asset));
      assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', asset);
    }
  }
  for (const path of pages.filter(path => !['/', '/zh/'].includes(path))) {
    assert.doesNotMatch(main(path), /class="portrait"/, path);
  }
});

test('both languages show Henry G, link to About and retain the GitHub account', () => {
  const profile = 'https://github.com/HaibaraAIsuki';
  for (const [base, label] of [['/', 'About me'], ['/zh/', '关于我']]) {
    const page = html(base);
    const about = base + 'about/';
    assert.ok(page.includes('<title>Henry G</title>'), base);
    assert.ok(page.includes('property="og:title" content="Henry G"'), base);
    assert.match(main(base), /<h1[^>]*>Henry G<\/h1>/);
    assert.ok(page.split('</header>')[0].includes('href="' + about + '"'), base);
    assert.ok(main(base).includes('href="' + about + '">' + label), base);
    assert.ok(main(about).includes('Henry G'), about);
    assert.ok(main(about).includes('href="' + profile + '/haibaraaisuki.github.io"'), about);
    for (const path of [base, about]) {
      assert.ok(main(path).includes('href="' + profile + '"'), path);
      assert.match(html(path), /<footer[^>]*>.*?© \d{4} Henry G/s);
    }
    assert.ok(html(base + 'rss.xml').includes('<channel><title>Henry G · '), base);
  }
});

const content = ['en', 'zh'].flatMap(lang => {
  const dir = 'src/posts/' + lang;
  const base = lang === 'en' ? '/' : '/zh/';
  return readdirSync(dir).filter(file => file.endsWith('.md')).map(file => {
    const { frontmatter: data, content } = parseFrontmatter(read(dir + '/' + file));
    const path = base + 'posts/' + file.slice(0,-3) + '/';
    return { lang, file, path, data, content };
  });
});
const published = content.filter(post => !post.data.draft);
test('only published posts get routes and reciprocal translation links', () => {
  const routes = pages.filter(path => path.includes('/posts/'));
  if (process.env.BLOG_FIXTURE === '1') {
    assert.ok(published.length > 0);
    assert.equal(published.length, 3);
    assert.equal(content.length, 4);
  }
  assert.deepEqual(routes.sort(), published.map(post => post.path).sort());
  const indexed = Array.from(sitemap.matchAll(/<loc>[^<]*?(\/(?:zh\/)?posts\/[^<]+)<\/loc>/g), m => m[1]);
  assert.deepEqual(indexed.sort(), routes);
  for (const post of published) {
    const other = post.lang === 'en' ? 'zh' : 'en';
    const translation = published.find(item => item.lang === other && item.file === post.file);
    const destination = translation?.path ?? (other === 'zh' ? '/zh/' : '/');
    const page = html(post.path);
    assert.ok(page.includes('class="lang" href="' + destination + '"'), post.path);
    assert.equal(page.includes('rel="alternate" hreflang="' + other + '"'), !!translation, post.path);
    if (/^```js(?:\s|$)/m.test(post.content)) {
      assert.match(main(post.path), /<pre[^>]*data-language="js"><code><span/);
    }
  }
});

for (const lang of ['en', 'zh']) {
  test(lang + ' home, archive, categories and RSS use this language and newest-first dates', () => {
    const base = lang === 'en' ? '/' : '/zh/';
    const home = main(base);
    const archive = main(base + 'archive/');
    const categories = main(base + 'categories/');
    const rss = html(base + 'rss.xml');
    const posts = published.filter(p => p.lang === lang).sort((a,b) =>
      Date.parse(b.data.date) - Date.parse(a.data.date) || a.file.localeCompare(b.file));
    const expected = posts.map(post => post.path);
    const links = fragment => Array.from(fragment.matchAll(/href="([^"]*\/posts\/[^"]+)"/g), m => m[1]);
    assert.ok(html(base).includes('<html lang="' + (lang === 'zh' ? 'zh-CN' : 'en') + '"'));
    assert.deepEqual(links(home), expected.slice(0,6));
    assert.deepEqual(links(archive), expected);
    assert.deepEqual(links(categories).sort(), [...expected].sort());
    for (const path of pages.filter(path => path.startsWith('/zh/') === (lang === 'zh'))) {
      const dialog = html(path).split('<dialog')[1].split('</dialog>')[0];
      assert.deepEqual(links(dialog), expected, path + ' search index');
    }
    if (posts.length === 0) {
      const empty = lang === 'en' ? 'No posts yet.' : '暂无文章。';
      for (const section of [home, archive, categories]) assert.ok(section.includes(empty));
      assert.doesNotMatch(rss, /<item\b/);
    }
    assert.ok(rss.includes('<language>' + lang + '</language>'));
    assert.deepEqual(Array.from(rss.matchAll(/<item>.*?<link>([^<]+)<\/link>/gs), m => m[1]),
      expected.map(path => origin + path));
    for (const { path, data } of posts) {
      const date = new Date(data.date);
      assert.ok(archive.includes('<h2>' + date.getUTCFullYear() + '</h2>'));
      assert.ok(main(path).includes('datetime="' + date.toISOString() + '"'));
      assert.ok(main(path).includes('categories/#' + encodeURIComponent(data.category)));
    }
  });
}
