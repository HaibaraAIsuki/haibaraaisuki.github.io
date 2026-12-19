// Entry routing only. A reader who has chosen an edition always wins.
const paths = { en: '/', de: '/de/', zh: '/zh/' };
const known = code => Object.hasOwn(paths, code);
export const byCountry = country => country === 'DE' ? 'de' : country === 'CN' ? 'zh' : 'en';

export async function routeReader(win) {
  const { document, location } = win;
  const read = key => { try { return win.localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { win.localStorage.setItem(key, value); } catch {} };
  let cancelled = false;
  const cancel = () => { cancelled = true; };
  for (const link of document.querySelectorAll('a.lang')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      cancel();
      const code = link.hreflang;
      if (known(code)) {
        save('edition', code);
        // Also works with storage disabled, even for a direct click to English.
        if (code === 'en' && link.pathname === '/' && read('edition') !== 'en') link.search = '?lang=en';
      }
    });
  }
  if (location.pathname !== '/' || location.hash || location.search || location.hostname !== 'haibaraaisuki.github.io') return;
  const go = code => {
    if (!cancelled && known(code) && code !== 'en') location.replace(paths[code]);
  };
  const preference = read('edition');
  if (known(preference)) return go(preference);
  // Internal links and explicit language URLs already identify the intended edition.
  if (document.referrer && new URL(document.referrer).origin === location.origin) return;
  const cached = read('suggested-edition');
  if (known(cached)) return go(cached);
  const events = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'pagehide', 'hashchange'];
  const controller = new AbortController();
  const deadline = win.setTimeout(() => controller.abort(), 1600);
  for (const type of events) win.addEventListener(type, cancel, { once: true, passive: true });
  try {
    const result = await win.fetch('https://api.country.is/', {
      credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', signal: controller.signal,
    });
    if (!result.ok) return;
    const { country } = await result.json();
    if (controller.signal.aborted || typeof country !== 'string' || !/^[A-Z]{2}$/.test(country)) return;
    const lang = byCountry(country);
    save('suggested-edition', lang);
    if (!known(read('edition')) && !location.hash) go(lang);
  } catch {
    // Preserve the original English document on network errors or rejected requests.
  } finally {
    win.clearTimeout(deadline);
    for (const type of events) win.removeEventListener(type, cancel);
  }
}
