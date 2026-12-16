import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { copy, entries, locales, name, postUrl, type Lang } from '../../lib/blog';

export const getStaticPaths = locales;
export async function GET({props, site}: APIContext) {
  const lang: Lang = props.lang;
  const posts = await entries(lang);
  return rss({
    title: name + ' · ' + copy[lang].title,
    description: copy[lang].intro,
    site: new URL(lang === 'en' ? '/' : '/zh/', site!),
    customData: ' <language>' + lang + '</language>',
    items: posts.map(post => ({
      title: post.data.title, description: post.data.description, pubDate: post.data.date,
      link: new URL(postUrl(post), site!).href,
    })),
  });
}
