/* Bento hero + bottom dock. DOM moves only; no data or prayer logic. */
(() => {
  const grid = document.querySelector('.main-grid'), search = document.querySelector('.command-section');
  const weather = document.getElementById('weatherHeader');
  if (!grid || !search) return;
  const brand = document.createElement('div'); brand.className = 'cc-brand';
  brand.innerHTML = '<svg viewBox="40 40 432 432" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="50" stroke-linecap="round"><path d="M309.2 92.4A172 172 0 1 0 395.2 357.1"/><path d="M316.9 201.1A82 82 0 1 0 316.9 310.9"/></g><circle cx="400.3" cy="162.3" r="25.0" fill="currentColor" opacity=".65"/></svg><span></span>';
  const box = document.createElement('div'); box.className = 'cc-search';
  const input = document.getElementById('commandInput');
  if (input) { input.before(box); box.append(...[input, document.getElementById('micBtn'), document.getElementById('cmdDropdown')].filter(Boolean)); }
  search.prepend(brand); grid.prepend(search); if (weather) grid.append(weather);

  const dock = document.createElement('nav'); dock.className = 'cc-dock';
  const btn = (text, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.onclick = fn; dock.append(b); return b; };
  const dots = ['clean', 'cleandark', 'mocha', 'paper', 'ice', 'forest', 'ocean', 'dracula', 'sakura'].map((name) => {
    const b = btn('', () => { applyTheme(name); try { localStorage.setItem('cc_auto', '0'); } catch {} });
    b.dataset.theme = name; b.title = name; b.setAttribute('aria-label', name);
    b.style.setProperty('--swatch', THEME_META[name].swatch[0]); return b;
  });
  const icon = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  const gear = btn('', () => document.getElementById('themeTriggerBtn')?.click());
  const full = btn('', () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()));
  gear.innerHTML = icon('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>');
  const fsIcon = () => { full.innerHTML = icon(document.fullscreenElement ? '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>' : '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'); };
  fsIcon(); document.addEventListener('fullscreenchange', fsIcon);
  document.body.append(dock);

  const paint = () => {
    const ar = document.documentElement.lang === 'ar';
    brand.lastChild.textContent = ar ? 'مركز القيادة' : 'Command Center';
    gear.setAttribute('aria-label', ar ? 'الإعدادات' : 'Settings');
    full.setAttribute('aria-label', ar ? 'ملء الشاشة' : 'Fullscreen');
    dots.forEach((b) => b.setAttribute('aria-pressed', document.documentElement.classList.contains('theme-' + b.dataset.theme)));
  };
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'lang'] });
  paint();
})();
