# Aureum Codex · Henry G

[English](https://haibaraaisuki.github.io/) · [中文](https://haibaraaisuki.github.io/zh/) · [Deutsch](https://haibaraaisuki.github.io/de/) · [Actions](https://github.com/HaibaraAIsuki/haibaraaisuki.github.io/actions/workflows/pages.yml)

An English-first technical notebook built with Astro. The default branch is `main`. GitHub Actions checks the source, builds the static pages, tests the output and publishes `dist/` to GitHub Pages.

## Publish a post

1. Create a Markdown file in [src/posts/en](src/posts/en), for example `my-first-note.md`. Use lowercase letters, numbers and hyphens in the filename.
2. Fill in the metadata and write the article below the second `---`.
3. Use the same filename in [src/posts/zh](src/posts/zh) and [src/posts/de](src/posts/de) for translations. Each edition can stand alone. The switch links to the translated article when available and the target homepage otherwise. Only published translations get alternate metadata.
4. Commit to `main`. The navigation, categories, archive, language-specific RSS and sitemap update automatically.

```markdown
---
title: "My first note"
description: "A short summary that appears in the index and search."
date: 2026-12-16
category: JavaScript
tags: [Web, TypeScript]
draft: false
---

Write the post here.
```

Use a calendar date in `YYYY-MM-DD` format. The date controls ordering, not scheduled publication. Set `draft: true` to omit a post from the built site. **All files pushed to this repository are public**, including drafts. Keep private notes outside the repository.

## 写文章

在 `src/posts/en/` 下新建英文 Markdown 文件，复制上面的模板并修改标题、摘要、日期、分类和正文。中文译文放在 `src/posts/zh/`，德文译文放在 `src/posts/de/`，保持文件名相同。只写一种语言也可以。提交到 `main` 后查看 Actions 的部署结果。`draft: true` 只会让文章不出现在网站上，公开仓库里的文件仍然可见。

## Artikel veröffentlichen

Lege die deutsche Markdown-Datei in `src/posts/de/` ab. Verwende für Übersetzungen denselben Dateinamen wie im Original. Titel, Kurzbeschreibung und Kategorie erscheinen in der Suche. Die Schlagwörter unter `tags` sind optional. Entwürfe gehören nur dann ins öffentliche Repository, wenn ihr Inhalt öffentlich sein darf.

## Layout and typesetting

- The root URL remains English. The three editions share the template in `src/layouts/Site.astro` and the labels and URL helpers in `src/lib/blog.ts`.
- The day palette and Midnight Cathedral theme share `src/styles/tokens.css`. Decorative SVGs live in `public/ornaments/` and `src/components/`. The existing two portraits appear beside the author links below the contents.
- The contents page numbers posts newest first within each language. Archive, categories and detail pages share those numbers. URLs stay independent of numbering.
- The title page and article typography live in `src/styles/title-page.css` and `src/styles/reader.css`. Fonts are served locally. Font notices are included in `public/font-licenses.txt`.
- Add second- or third-level headings for a collapsible table of contents. Use `$x^2# Aureum Codex · Henry G

[English](https://haibaraaisuki.github.io/) · [中文](https://haibaraaisuki.github.io/zh/) · [Deutsch](https://haibaraaisuki.github.io/de/) · [Actions](https://github.com/HaibaraAIsuki/haibaraaisuki.github.io/actions/workflows/pages.yml)

An English-first technical notebook built with Astro. The default branch is `main`. GitHub Actions checks the source, builds the static pages, tests the output and publishes `dist/` to GitHub Pages.

## Publish a post

1. Create a Markdown file in [src/posts/en](src/posts/en), for example `my-first-note.md`. Use lowercase letters, numbers and hyphens in the filename.
2. Fill in the metadata and write the article below the second `---`.
3. Use the same filename in [src/posts/zh](src/posts/zh) and [src/posts/de](src/posts/de) for translations. Each edition can stand alone. The switch links to the translated article when available and the target homepage otherwise. Only published translations get alternate metadata.
4. Commit to `main`. The navigation, categories, archive, language-specific RSS and sitemap update automatically.

```markdown
---
title: "My first note"
description: "A short summary that appears in the index and search."
date: 2026-12-16
category: JavaScript
tags: [Web, TypeScript]
draft: false
---

Write the post here.
```

Use a calendar date in `YYYY-MM-DD` format. The date controls ordering, not scheduled publication. Set `draft: true` to omit a post from the built site. **All files pushed to this repository are public**, including drafts. Keep private notes outside the repository.

## 写文章

在 `src/posts/en/` 下新建英文 Markdown 文件，复制上面的模板并修改标题、摘要、日期、分类和正文。中文译文放在 `src/posts/zh/`，德文译文放在 `src/posts/de/`，保持文件名相同。只写一种语言也可以。提交到 `main` 后查看 Actions 的部署结果。`draft: true` 只会让文章不出现在网站上，公开仓库里的文件仍然可见。

 inline or put a pair of dollar signs on separate lines around a display formula. Sätteri parses the Markdown and KaTeX generates HTML and MathML at build time. Wrap technical literals like `$signed` in code spans or fences.
- Press / to search the current edition. Enter opens the first result and Escape dismisses the dialog. The theme uses the system preference until a reader makes a selection.

## Run locally

Use Node.js 24 with its bundled npm. No keys or environment files are required.

```sh
npm ci --ignore-scripts
npm run dev
```

To reproduce the deployment checks and preview the result, stop the development server and run the following commands.

```sh
npm run check
npm run build
npm test
npm run preview
```

Edit the site text in [src/lib/blog.ts](src/lib/blog.ts), the [About page](src/pages/%5B...lang%5D/about.astro) and the [stylesheet](src/styles/site.css). The publishing source under **Settings → Pages** is **GitHub Actions**.
