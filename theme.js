// Тема сайта ставится до отрисовки, чтобы экран не мигал. На книги клиента тема не влияет
window.MKT = (() => {
  const T = { m: ['#ffeded', '#1f2914'], i: ['#eceeea', '#192120'], s: ['#eef2f8', '#141b33'] }, e = document.documentElement, dark = matchMedia('(prefers-color-scheme:dark)');
  let t = 'm', d = '';
  try { [t, d] = (localStorage.getItem('mk-tema') || 'm,').split(','); } catch { }
  const put = () => { if (!Object.hasOwn(T, t)) t = 'm'; if (d != 'l' && d != 'd') d = ''; e.dataset.t = t; if (d) e.dataset.d = d; else delete e.dataset.d; let m = document.querySelector('meta[name=theme-color]'); if (!m) { m = document.createElement('meta'); m.name = 'theme-color'; document.head.append(m); } m.content = T[t][+(d ? d == 'd' : e.dataset.theme ? e.dataset.theme == 'dark' : dark.matches)]; };
  put(); dark.addEventListener?.('change', put);
  return { get: () => [t, d], set: (a, b) => { t = a; d = b; put(); try { localStorage.setItem('mk-tema', t + ',' + d); } catch { } return [t, d]; } };
})();
