---
title: Deploying Astro to GitHub Pages
description: From an empty repository to a working site with one GitHub Actions workflow.
date: 2026-12-16
category: DevOps
---

An empty `username.github.io` repository gives you an address. What goes there? In this blog, the repository holds Markdown and Astro templates. The only directory that reaches the web server is `dist/`.

## Start with the final URL

For a user site like this one, the first path after the domain belongs to the blog. The English archive lives at `/archive/`. Adding the repository name to the path would break links to stylesheets and articles.

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://haibaraaisuki.github.io',
  trailingSlash: 'always',
});
```

A project site at `username.github.io/my-blog/` is different. Set `base: '/my-blog'` for that address and use the base when building internal links.

## Check the artifact

With Node 24 and the lockfile from this repository, run the same checks as the build job.

```sh
npm ci --ignore-scripts
npm run check
npm run build
npm test
npm run preview
```

Open `/zh/archive/` directly in the preview. Refresh the page and follow an article link. Starting at a nested URL catches relative paths that happen to work on the homepage.

## Separate the build from deployment

In **Settings → Pages**, select **GitHub Actions** as the source. The [workflow for this blog](https://github.com/HaibaraAIsuki/haibaraaisuki.github.io/blob/main/.github/workflows/pages.yml) uploads `dist/` after the tests pass. Only the deploy job gets permission to write to Pages.

If a deployment succeeds but an article still returns 404, check for `dist/posts/<slug>/index.html` locally. A missing file there points back to content or routing. If the file exists, compare the deployed commit and the URL.

[Astro’s deployment guide](https://docs.astro.build/en/guides/deploy/github/) covers both user and project sites.
