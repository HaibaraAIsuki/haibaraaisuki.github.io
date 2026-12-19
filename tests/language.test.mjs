import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routeReader } from '../src/lib/language.mjs';

const origin = 'https://haibaraaisuki.github.io';
function browser(country, path = '/') {
  const values = new Map();
  const visits = [], requests = [];
  const links = ['en','zh','de'].map(hreflang => Object.assign(new EventTarget(), {
    hreflang, pathname: hreflang === 'en' ? '/' : '/' + hreflang + '/',
  }));
  const win = Object.assign(new EventTarget(), {
    location: Object.assign(new URL(path, origin), {replace: target => visits.push(target)}),
    document: {referrer:'', querySelectorAll: () => links},
    localStorage: { getItem: key => values.get(key), setItem: (key,v) => values.set(key,v) },
    setTimeout, clearTimeout,
    async fetch(url,options) {
      requests.push([url,options]);
      return {ok:true, json:async()=>({country,ip:'192.0.2.1'})};
    },
  });
  return {win, values, visits, requests, links};
}

test('country detection uses only the root document and only stores an edition', async () => {
  for (const country of ['DE','CN','US','GB','AU','CA','IN','NZ','ZA','JP']) {
    const {win, visits, requests, values} = browser(country);
    await routeReader(win);
    const expected = country === 'DE' ? ['/de/'] : country === 'CN' ? ['/zh/'] : [];
    assert.deepEqual(visits, expected, country);
    const [[url,options]] = requests;
    assert.equal(url, 'https://api.country.is/');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.referrerPolicy, 'no-referrer');
    assert.deepEqual([...values.values()],[expected[0]?.slice(1,3) ?? 'en']);
    await routeReader(win);
    assert.equal(requests.length,1);
    assert.deepEqual(visits,[...expected,...expected]);
  }
});
test('direct links, explicit queries and local builds never consult IP geolocation', async () => {
  for (const path of ['/zh/','/de/','/archive/','/posts/post/','/de/about/','/#main','/?lang=en','http://localhost:4321/']) {
    const {win, requests, visits} = browser('CN',path);
    await routeReader(win);
    assert.deepEqual(requests,[]);
    assert.deepEqual(visits,[]);
  }
});
test('a manual language selection takes precedence, including English after a German suggestion', async () => {
  for (const [id,choice,destination] of [[0,'en',[]],[1,'zh',['/zh/']],[2,'de',['/de/']]]) {
    const {win, links, values, visits, requests} = browser('DE','/de/about/');
    values.set('suggested-edition','de');
    await routeReader(win);
    links[id].dispatchEvent(new Event('click'));
    assert.equal(values.get('edition'),choice);
    win.location.pathname = '/';
    await routeReader(win);
    assert.deepEqual(visits,destination);
    assert.equal(requests.length,0);
  }
});
test('no delayed navigation after interaction, API errors, invalid results or timeout', async () => {
  for (const cause of ['pointerdown','wheel','keydown','pagehide','fetch','invalid','429','array','timeout']) {
    const {win,visits} = browser('DE');
    if (cause === 'timeout') win.setTimeout = fn => {fn(); return 1;};
    win.fetch = async () => {
      if (cause === 'fetch') throw new Error('offline');
      win.dispatchEvent(new Event(cause));
      return {ok:cause!=='429',json:async()=>({country:cause==='invalid'?null:cause==='array'?['DE']:'DE'})};
    };
    await routeReader(win);
    assert.deepEqual(visits,[],cause);
  }
});

test('the 1600 ms deadline aborts a pending lookup without saving a suggestion', async () => {
  const {win,visits,values} = browser('CN');
  let expire, signal, delay;
  win.setTimeout = (fn, ms) => { expire = fn; delay = ms; return 1; };
  win.fetch = (_, options) => {
    signal = options.signal;
    return new Promise((_,reject)=>signal.addEventListener('abort',()=>reject(new Error('timeout'))));
  };
  const pending = routeReader(win);
  assert.equal(delay,1600);
  assert.equal(signal.aborted,false);
  expire();
  assert.equal(signal.aborted,true);
  await pending;
  assert.deepEqual(visits,[]);
  assert.equal(values.size,0);
});
test('a click during lookup wins, even when English must bypass disabled storage', async () => {
  for (const blocked of [true,false]) {
    const {win,links,visits,values} = browser('CN');
    if (blocked) Object.defineProperty(win,'localStorage',{get(){throw new Error('blocked');}});
    const pending = routeReader(win);
    links[0].dispatchEvent(new Event('click'));
    await pending;
    assert.deepEqual(visits,[]);
    if (blocked) assert.equal(links[0].search,'?lang=en');
    else assert.equal(values.get('edition'),'en');
  }
});
test('returning to the English root from an article does not trigger a new lookup', async () => {
  const {win,requests,visits} = browser('DE');
  win.document.referrer = origin + '/posts/example/';
  await routeReader(win);
  assert.deepEqual(requests,[]);
  assert.deepEqual(visits,[]);
});
