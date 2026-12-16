import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type Lang = 'en' | 'zh';
export const name = 'Henry G';
export const github = 'https://github.com/HaibaraAIsuki';
export const locales = () => [
  { params: { lang: undefined }, props: { lang: 'en' as const } },
  { params: { lang: 'zh' }, props: { lang: 'zh' as const } },
];
export const home = (lang: Lang) => lang === 'en' ? '/' : '/zh/';
export const slug = (post: Post) => post.id.slice(3);
export const postUrl = (post: Post) => home(post.id.startsWith('en/') ? 'en' : 'zh') + 'posts/' + slug(post) + '/';

export async function entries(lang?: Lang) {
  const all = await getCollection('posts', ({id, data}) =>
    !data.draft && (!lang || id.startsWith(lang + '/')));
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}

export function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(lang === 'en' ? 'en-US' : 'zh-CN', {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
  });
}

export const copy = {
  en: {
    nav: ['Home','Categories','Archive','About'],
    aboutMe: 'About me',
    engineer: 'Chip engineer', artist: 'Animator',
    intro: 'I write about RTL design and verification, with occasional notes on animation and timing.',
    title: 'Technical Notes',
    latest: 'Latest posts', archive: 'View archive', back: 'All posts',
    unpublished: 'No posts yet.',
    search: 'Search posts', placeholder: 'Search by title, topic, or keyword…',
    empty: 'No posts found.', theme: 'Toggle dark mode', menu: 'Menu',
    skip: 'Skip to content', close: 'Close', rss: 'RSS feed',
    fallback: 'Chinese home', copy: 'Copy code', done: 'Copied', failed: 'Select code to copy',
  },
  zh: {
    nav: ['首页','分类','归档','关于'],
    aboutMe: '关于我',
    engineer: '芯片工程师', artist: '动画师',
    intro: '主要写 RTL 设计与硬件验证，偶尔也聊聊动画里的动作和节奏。',
    title: '技术笔记',
    latest: '最新文章', archive: '查看归档', back: '全部文章',
    unpublished: '暂无文章。',
    search: '搜索文章', placeholder: '搜索标题、分类或关键词…',
    empty: '没有找到相关文章。', theme: '切换深色模式', menu: '菜单',
    skip: '跳到正文', close: '关闭', rss: 'RSS 订阅',
    fallback: '英文首页', copy: '复制代码', done: '已复制', failed: '请选中代码复制',
  },
};
