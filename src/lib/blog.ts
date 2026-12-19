import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export const languages = ['en', 'zh', 'de'] as const;
export type Lang = typeof languages[number];
export const labels = { en: 'English', zh: '中文', de: 'Deutsch' };
export const name = 'Henry G';
export const github = 'https://github.com/HaibaraAIsuki';
export const locales = () => languages.map(lang => ({
  params: { lang: lang === 'en' ? undefined : lang }, props: { lang },
}));
export const home = (lang: Lang) => lang === 'en' ? '/' : '/' + lang + '/';
export const language = (post: Post) => post.id.split('/')[0] as Lang;
export const slug = (post: Post) => post.id.slice(post.id.indexOf('/') + 1);
export const postUrl = (post: Post) => home(language(post)) + 'posts/' + slug(post) + '/';

export async function entries(lang?: Lang) {
  const all = await getCollection('posts', ({id, data}) =>
    !data.draft && (!lang || id.startsWith(lang + '/')));
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}

export function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(lang === 'zh' ? 'zh-CN' : lang === 'de' ? 'de-DE' : 'en-US', {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
  });
}

export function roman(number: number) {
  const digits = ['M','CM','D','CD','C','XC','L','XL','X','IX','V','IV','I'];
  let label = '';
  for (const [index, value] of [1000,900,500,400,100,90,50,40,10,9,5,4,1].entries()) {
    label += digits[index].repeat(Math.floor(number / value));
    number %= value;
  }
  return label;
}

// Number the full volume even on a filtered category page or a six-entry excerpt.
export const numbers = (posts: Post[]) =>
  new Map(posts.map((post, i) => [post.id, roman(i + 1)]));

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
    copy: 'Copy code', done: 'Copied', failed: 'Select code to copy',
    chapter: 'Chapter', contents: 'In this chapter', top: 'Back to top',
    fallback: 'Translation unavailable. Open the homepage in',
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
    copy: '复制代码', done: '已复制', failed: '请选中代码复制',
    chapter: '章节', contents: '本章目录', top: '回到页首',
    fallback: '暂无译文，前往对应语言首页',
  },
  de: {
    nav: ['Start','Kategorien','Archiv','Über mich'],
    aboutMe: 'Über mich',
    engineer: 'Chipentwickler', artist: 'Animator',
    intro: 'Ich schreibe über RTL-Entwurf und Verifikation, gelegentlich auch über Bewegung und Timing in der Animation.',
    title: 'Technische Notizen',
    latest: 'Neueste Beiträge', archive: 'Zum Archiv', back: 'Alle Beiträge',
    unpublished: 'Noch keine Beiträge.',
    search: 'Beiträge suchen', placeholder: 'Titel, Thema oder Stichwort suchen…',
    empty: 'Keine Beiträge gefunden.', theme: 'Dunkelmodus umschalten', menu: 'Menü',
    skip: 'Zum Inhalt', close: 'Schließen', rss: 'RSS-Feed',
    copy: 'Code kopieren', done: 'Kopiert', failed: 'Code zum Kopieren markieren',
    chapter: 'Kapitel', contents: 'In diesem Kapitel', top: 'Nach oben',
    fallback: 'Keine Übersetzung verfügbar. Zur Startseite auf',
  },
};
