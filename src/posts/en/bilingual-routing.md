---
title: Linking translations in a bilingual blog
description: A small routing convention keeps English and Chinese posts in sync.
date: 2026-12-16
category: Astro
---

Try switching this page to Chinese. The title changes, but the last part of the address stays the same. That shared name is enough to find the other version.

## One filename, two directories

```text
src/posts/
  en/bilingual-routing.md
  zh/bilingual-routing.md
```

The filenames give each article a stable key. A change to either title leaves the URLs intact. The English version lives at `/posts/bilingual-routing/` and its translation at `/zh/posts/bilingual-routing/`.

## Look up the other version

The first idea might be to add `/zh` to every English URL. That works until the first post goes live without a translation. Instead, build an index from the articles that will actually be published.

```js
const published = new Map(posts.map(post => [post.id, post]));

function translation(id) {
  const [lang, slug] = id.split('/');
  const other = lang === 'en' ? 'zh' : 'en';
  return published.get(`${other}/${slug}`);
}
```

If the lookup returns `undefined`, the language switch points to the other homepage. The page also omits the alternate link for the missing translation. Filtering drafts **before** building the index keeps a half-written translation out of the navigation.

## Check both directions

Visit one article, switch the language twice, and compare the final address with the starting address. Then repeat with an English-only post. That second case is the one that catches a guessed URL.
