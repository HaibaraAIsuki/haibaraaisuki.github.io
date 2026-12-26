import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { test } from 'node:test';
import { parseFrontmatter } from 'astro/markdown';

const locales = ['en', 'zh', 'de'];
const root = lang => lang === 'en' ? '/' : '/' + lang + '/';
const localeOf = path => path.match(/^\/(zh|de)\//)?.[1] ?? 'en';
const origin = 'https://haibaraaisuki.github.io';
const read = path => readFileSync(path, 'utf8');
const built = path => 'dist' + path + (path.endsWith('/') ? 'index.html' : '');
const html = path => read(built(path));
const sitemap = read('dist/sitemap-0.xml');
const unlisted = JSON.parse(read('src/lib/unlisted.json'));
const main = path => html(path).split('<main')[1].split('</main>')[0];
const pages = readdirSync('dist', { recursive: true })
  .filter(file => file.endsWith('.html'))
  .map(file => '/' + file.replaceAll('\\', '/').replace(/index\.html$/, ''));

test('all local navigation, styles, images and fragment targets exist', () => {
  for (const lang of locales) assert.ok(pages.includes(root(lang)));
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
      assert.equal(sitemap.includes('<loc>' + origin + path + '</loc>'), !unlisted.includes(path), path);
      assert.equal(page.includes('<meta name="robots" content="noindex"'), unlisted.includes(path), path);
    }
  }
});

test('all homepages lead with chip engineering and keep the illustration off reading pages', () => {
  for (const [base, engineer, artist] of [['/', 'Chip engineer', 'Animator'], ['/zh/', '芯片工程师', '动画师'], ['/de/', 'Chipentwickler', 'Animator']]) {
    const home = main(base);
    const bio = home.split('</section>')[0].replace(/<[^>]+>/g, ' ');
    assert.ok(bio.includes('JI') && bio.includes(engineer) && !bio.includes(artist), base);
    assert.ok(bio.indexOf(engineer) < bio.indexOf('RTL'), base);
    for (const page of [html(base), html(base + 'about/'), html(base + 'rss.xml')]) {
      assert.doesNotMatch(page, /Henry G|animator|animation and timing|der Animation|动画/i);
      assert.match(page, /JI/);
    }
    const assets = new Set(Array.from(home.matchAll(/url\((\/[^)]+\.webp)\)/g), m => m[1]));
    assert.equal(assets.size, 2, base + ' light and dark illustrations');
    for (const asset of assets) {
      const bytes = readFileSync(built(asset));
      assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', asset);
    }
  }
  for (const path of pages.filter(path => !locales.map(root).includes(path))) {
    assert.doesNotMatch(main(path), /class="portrait"/, path);
  }
});

test('all languages show JI, link to About and retain the GitHub account', () => {
  const profile = 'https://github.com/HaibaraAIsuki';
  for (const [base, label] of [['/', 'About me'], ['/zh/', '关于我'], ['/de/', 'Über mich']]) {
    const page = html(base);
    const about = base + 'about/';
    assert.ok(page.includes('<title>JI</title>'), base);
    assert.ok(page.includes('property="og:title" content="JI"'), base);
    assert.match(main(base), /<h1[^>]*>JI<\/h1>/);
    assert.ok(page.split('</header>')[0].includes('href="' + about + '"'), base);
    assert.ok(main(base).includes('href="' + about + '">' + label), base);
    assert.ok(main(about).includes('JI'), about);
    assert.ok(main(about).includes('href="' + profile + '/haibaraaisuki.github.io"'), about);
    for (const path of [base, about]) {
      assert.ok(main(path).includes('href="' + profile + '"'), path);
      assert.match(html(path), /<footer[^>]*>.*?© \d{4} JI/s);
    }
    assert.ok(html(base + 'rss.xml').includes('<channel><title>JI · '), base);
  }
});

const content = locales.flatMap(lang => {
  const dir = 'src/posts/' + lang;
  const base = root(lang);
  return readdirSync(dir).filter(file => file.endsWith('.md')).map(file => {
    const { frontmatter: data, content } = parseFrontmatter(read(dir + '/' + file));
    const path = base + 'posts/' + file.slice(0,-3) + '/';
    return { lang, file, path, data, content };
  });
});
const published = content.filter(post => !post.data.draft);
const listed = published.filter(post => !unlisted.includes(post.path));
test('unlisted pages remain readable without entering navigation or search', () => {
  assert.ok(Array.isArray(unlisted));
  assert.equal(new Set(unlisted).size, unlisted.length);
  for (const path of unlisted) {
    const post = published.find(post => post.path === path);
    assert.ok(post, 'Unlisted path must point to a published article: ' + path);
    const article = main(path);
    assert.match(article, /<h1>.+<\/h1>/);
    assert.match(article, /class="manuscript[^"]*">\s*<\w/);
    assert.doesNotMatch(article, /class="chapter"/);
    assert.ok(article.includes('datetime="' + new Date(post.data.date).toISOString() + '"'));
    for (const tag of post.data.tags ?? []) assert.ok(article.includes('<span>' + tag + '</span>'));
    for (const other of pages) {
      if (other === path) continue;
      // Authored links inside another manuscript are still ordinary direct links.
      const navigation = html(other).replace(/<div class="manuscript[^"]*">[\s\S]*?<div class="end">/, '');
      assert.ok(!navigation.includes(path), other + ' links to ' + path);
    }
  }
});
test('published posts get routes, but only listed translations are discoverable', () => {
  const routes = pages.filter(path => path.includes('/posts/'));
  if (process.env.BLOG_FIXTURE === '1') {
    assert.ok(published.length > 0);
    assert.equal(listed.length, 3);
    assert.equal(published.length, 4);
    assert.equal(content.length, 5);
    assert.deepEqual(unlisted, ['/de/posts/paired/']);
  }
  assert.deepEqual(routes.sort(), published.map(post => post.path).sort());
  const indexed = Array.from(sitemap.matchAll(/<loc>[^<]*?(\/(?:(?:zh|de)\/)?posts\/[^<]+)<\/loc>/g), m => m[1]);
  assert.deepEqual(indexed.sort(), listed.map(post => post.path).sort());
  for (const post of published) {
    const page = html(post.path);
    for (const other of locales) {
      const translation = other === post.lang ? post : listed.find(item => item.lang === other && item.file === post.file);
      const destination = translation?.path ?? root(other);
      assert.ok(page.includes('class="lang" href="' + destination + '" lang="' + other + '"'), post.path);
      assert.equal(page.includes('rel="alternate" hreflang="' + other + '"'), !!translation, post.path);
      if (translation) {
        assert.ok(page.includes('hreflang="' + other + '" href="' + origin + destination + '"'), destination);
      }
    }
    if (process.env.BLOG_FIXTURE === '1') {
      const article = main(post.path);
      const opening = post.content.trimStart().split('\n')[0];
      assert.ok(article.includes('<p>' + opening + '</p>'));
      assert.equal(article.includes('class="manuscript initial"'), !opening.startsWith('PPE-1'), opening);
      assert.match(article, /class="katex-display"/);
      assert.equal((article.match(/class="katex-mathml"/g) ?? []).length, 2);
      assert.ok(article.includes('<mi>x</mi>') && article.includes('<mfrac>'));
      assert.ok(article.includes('<code>$signed</code>'));
      assert.match(article, /<table>/);
      assert.match(article, /<blockquote>/);
      assert.match(article, /<details class="toc">/);
      assert.ok(article.includes('href="#logic"'));
      assert.ok(article.includes('Boundary at 50\u00a0ns.'));
      assert.ok(article.includes('<code>10 ps</code> and <strong>20\u00a0ps</strong>'));
      assert.ok(article.includes('<figcaption>Height 3.6\u00a0nm</figcaption>'));
      assert.ok(article.includes('href="#delay-at-20-ps">Delay at 20\u00a0ps</a>'));
      assert.ok(article.includes('id="delay-at-20-ps">Delay at 20\u00a0ps</h2>'));
      if (post.lang === 'zh') assert.ok(article.includes('<h1>RTL <span class="title-phrase">常用语法整理</span></h1>'));
    }
    if (/^```js(?:\s|$)/m.test(post.content)) {
      assert.match(main(post.path), /<pre[^>]*data-language="js"><code><span/);
    }
  }
});

for (const lang of locales) {
  test(lang + ' home, archive, categories and RSS use this language and newest-first dates', () => {
    const base = root(lang);
    const home = main(base);
    const archive = main(base + 'archive/');
    const categories = main(base + 'categories/');
    const rss = html(base + 'rss.xml');
    const posts = listed.filter(p => p.lang === lang).sort((a,b) =>
      Date.parse(b.data.date) - Date.parse(a.data.date) || a.file.localeCompare(b.file));
    const expected = posts.map(post => post.path);
    const links = fragment => Array.from(fragment.matchAll(/href="([^"]*\/posts\/[^"]+)"/g), m => m[1]);
    assert.ok(html(base).includes('<html lang="' + (lang === 'zh' ? 'zh-CN' : lang) + '"'));
    assert.deepEqual(links(home), expected.slice(0,6));
    assert.deepEqual(links(archive), expected);
    assert.deepEqual(links(categories).sort(), [...expected].sort());
    for (const path of pages.filter(path => localeOf(path) === lang)) {
      const dialog = html(path).split('<dialog')[1].split('</dialog>')[0];
      assert.deepEqual(links(dialog), expected, path + ' search index');
    }
    if (posts.length === 0) {
      const empty = lang === 'en' ? 'No posts yet.' : lang === 'de' ? 'Noch keine Beiträge.' : '暂无文章。';
      for (const section of [home, archive, categories]) assert.ok(section.includes(empty));
      assert.doesNotMatch(rss, /<item\b/);
    }
    assert.ok(rss.includes('<language>' + lang + '</language>'));
    assert.deepEqual(Array.from(rss.matchAll(/<item>.*?<link>([^<]+)<\/link>/gs), m => m[1]),
      expected.map(path => origin + path));
    for (const [index, { path, data }] of posts.entries()) {
      assert.ok(main(path).includes('class="chapter"'), path);
      if (index === 0) assert.match(main(path), /(?:第 I 章|Chapter I|Kapitel I)<\/div>/);
      const date = new Date(data.date);
      for (const tag of data.tags ?? []) {
        assert.ok(main(path).includes('<span>' + tag + '</span>'), path);
        assert.ok(categories.includes('<span>' + tag + '</span>'), path);
        assert.ok(html(path).split('<dialog')[1].includes(tag), path + ' searchable tag');
      }
      assert.ok(archive.includes('<h2>' + date.getUTCFullYear() + '</h2>'));
      assert.ok(main(path).includes('datetime="' + date.toISOString() + '"'));
      assert.ok(main(path).includes('categories/#' + encodeURIComponent(data.category)));
    }
  });
}
